import { useCallback, useMemo } from "react";
import { useCalendar } from "../context/CalendarContext";

// ── Notes Panel (compound wrapper) ────────────────────────────────────────────
export function CalendarNotes({ children }) {
  const { isDark, rangeLabel, clearRange, activeNote, setActiveNote, theme } = useCalendar();

  return (
    <section
      className="cal-notes"
      aria-label="Notes"
      style={{
        flex: "0 0 200px",
        borderRight: isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid #e0dbd0",
        padding: "18px 16px",
        display: "flex",
        flexDirection: "column",
        background: isDark ? "#111118" : "#f4f0e8",
      }}
    >
      <h2 style={{
        margin: "0 0 10px",
        fontSize: 9,
        fontWeight: 400,
        textTransform: "uppercase",
        letterSpacing: "0.2em",
        color: isDark ? "rgba(255,255,255,0.3)" : "#bbb",
        fontFamily: "Palatino, serif",
      }}>
        Notes
      </h2>

      <textarea
        value={activeNote}
        onChange={(e) => setActiveNote(e.target.value)}
        placeholder={rangeLabel ? "Note for selected range…" : "General notes for the month…"}
        aria-label="Note text"
        style={{
          flex: 1,
          resize: "none",
          border: "none",
          borderBottom: isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid #ccc",
          background: "transparent",
          fontSize: 12,
          color: isDark ? "rgba(255,255,255,0.8)" : "#333",
          fontFamily: "Palatino, serif",
          lineHeight: 1.9,
          outline: "none",
          padding: "4px 0",
          minHeight: 110,
        }}
      />

      {/* Injected via compound pattern: <AddNoteButton /> and <NotesList /> */}
      {children}

      {/* Range badge */}
      {rangeLabel && (
        <div style={{
          marginTop: 10,
          padding: "8px 10px",
          background: isDark ? `${theme.accent}20` : `${theme.accent}12`,
          borderLeft: `3px solid ${theme.accent}`,
          borderRadius: 2,
          fontSize: 10,
          color: isDark ? "rgba(255,255,255,0.6)" : "#555",
          lineHeight: 1.6,
        }}>
          <div style={{
            fontSize: 9, opacity: 0.6,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: 3,
          }}>
            Range
          </div>
          {rangeLabel}
          <button
            onClick={clearRange}
            aria-label="Clear date range"
            style={{
              display: "block",
              marginTop: 6,
              background: "none",
              border: "none",
              color: theme.accent,
              cursor: "pointer",
              fontSize: 9,
              letterSpacing: "0.08em",
              padding: 0,
              fontFamily: "Palatino, serif",
            }}
          >
            ✕ Clear
          </button>
        </div>
      )}
    </section>
  );
}

// ── Save Note Button ──────────────────────────────────────────────────────────
export function AddNoteButton() {
  const { dispatchNotes, noteKey, activeNote, theme } = useCalendar();
  const disabled = !activeNote.trim();

  const save = useCallback(() => {
    if (!disabled) {
      dispatchNotes({ type: "SAVE", key: noteKey, text: activeNote.trim() });
    }
  }, [activeNote, noteKey, dispatchNotes, disabled]);

  return (
    <button
      onClick={save}
      disabled={disabled}
      aria-label="Save note"
      style={{
        marginTop: 8,
        background: theme.accent,
        color: "#fff",
        border: "none",
        borderRadius: 2,
        padding: "5px 12px",
        fontSize: 10,
        cursor: disabled ? "not-allowed" : "pointer",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        alignSelf: "flex-start",
        fontFamily: "Palatino, serif",
        opacity: disabled ? 0.45 : 1,
        transition: "opacity 0.2s",
      }}
    >
      Save
    </button>
  );
}

// ── Notes History List ────────────────────────────────────────────────────────
export function NotesList() {
  const { notes, noteKey, isDark, theme } = useCalendar();

  const entries = useMemo(
    () => Object.entries(notes).filter(([k, v]) => v && k !== noteKey),
    [notes, noteKey]
  );

  if (!entries.length) return null;

  return (
    <ul style={{ margin: "10px 0 0", padding: 0, listStyle: "none" }}>
      {entries.slice(0, 3).map(([k, v]) => (
        <li
          key={k}
          style={{
            fontSize: 10,
            color: isDark ? "rgba(255,255,255,0.3)" : "#aaa",
            borderLeft: `2px solid ${theme.accent}55`,
            paddingLeft: 6,
            marginBottom: 6,
            lineHeight: 1.4,
          }}
        >
          <span style={{
            fontSize: 9,
            display: "block",
            marginBottom: 2,
            letterSpacing: "0.08em",
            opacity: 0.6,
          }}>
            {k.replace(/^month_/, "").replace(/_/g, " → ")}
          </span>
          {v.length > 42 ? v.slice(0, 42) + "…" : v}
        </li>
      ))}
    </ul>
  );
}

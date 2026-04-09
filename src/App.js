import { useCalendar, CalendarProvider } from "./context/CalendarContext";
import CalendarSpirals from "./components/CalendarSpirals";
import CalendarImage   from "./components/CalendarImage";
import CalendarMonth   from "./components/CalendarMonth";
import CalendarGrid    from "./components/CalendarGrid";
import ThemeToggle     from "./components/ThemeToggle";
import KeyboardHint    from "./components/KeyboardHint";
import { CalendarNotes, AddNoteButton, NotesList } from "./components/CalendarNotes";

// ─── Layout shell (reads isDark from context) ─────────────────────────────────
function AppShell() {
  const { isDark } = useCalendar();

  return (
    <div style={{
      minHeight: "100vh",
      background: isDark
        ? "radial-gradient(ellipse at 30% 20%, #1a1a2e 0%, #0d0d14 100%)"
        : "radial-gradient(ellipse at 30% 20%, #e8e2d8 0%, #d4cec4 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px 16px",
      transition: "background 0.5s",
    }}>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; }
        .cal-top, .cal-bottom  { flex-direction: row !important; }

        @media (max-width: 680px) {
          .cal-top, .cal-bottom  { flex-direction: column !important; }
          .cal-image             { min-height: 200px !important; flex: none !important; }
          .cal-month-header      { flex: none !important; min-height: 90px !important; }
          .cal-notes {
            flex: none !important;
            border-right: none !important;
            border-bottom: 1px solid rgba(128,128,128,0.12) !important;
          }
        }

        [role="button"]:focus-visible { outline-offset: -2px; }
      `}</style>

      <main style={{
        width: "100%",
        maxWidth: 980,
        background: isDark ? "#13131c" : "#faf7f2",
        borderRadius: 3,
        boxShadow: isDark
          ? "0 48px 96px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.04)"
          : "0 48px 96px rgba(0,0,0,0.2), 0 8px 24px rgba(0,0,0,0.08)",
        overflow: "hidden",
        position: "relative",
      }}>

        <ThemeToggle />
        <CalendarSpirals />

        {/* Top panel: hero image + month name */}
        <div className="cal-top" style={{ display: "flex" }}>
          <CalendarImage />
          <CalendarMonth />
        </div>

        {/* Bottom panel: notes + date grid */}
        <div className="cal-bottom" style={{ display: "flex" }}>
          <CalendarNotes>
            <AddNoteButton />
            <NotesList />
          </CalendarNotes>
          <CalendarGrid />
        </div>

        <KeyboardHint />
      </main>
    </div>
  );
}

// ─── Root: wrap everything in the Context provider ────────────────────────────
export default function App() {
  return (
    <CalendarProvider>
      <AppShell />
    </CalendarProvider>
  );
}

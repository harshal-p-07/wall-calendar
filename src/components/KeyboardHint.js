import { useCalendar } from "../context/CalendarContext";

const HINTS = [
  ["Arrows",       "Move focus"],
  ["Enter",        "Select date"],
  ["Shift+Arrows", "Extend range"],
  ["Escape",       "Clear range"],
];

export default function KeyboardHint() {
  const { isDark } = useCalendar();

  return (
    <footer style={{
      padding: "6px 20px 8px",
      borderTop: isDark ? "1px solid rgba(255,255,255,0.05)" : "1px solid rgba(0,0,0,0.06)",
      display: "flex",
      gap: 20,
      flexWrap: "wrap",
      background: isDark ? "rgba(0,0,0,0.2)" : "rgba(0,0,0,0.02)",
    }}>
      {HINTS.map(([key, desc]) => (
        <span
          key={key}
          style={{
            fontSize: 9,
            letterSpacing: "0.08em",
            color: isDark ? "rgba(255,255,255,0.22)" : "#bbb",
            fontFamily: "Palatino, serif",
          }}
        >
          <strong style={{ color: isDark ? "rgba(255,255,255,0.4)" : "#999" }}>
            {key}
          </strong>{" "}
          {desc}
        </span>
      ))}
    </footer>
  );
}

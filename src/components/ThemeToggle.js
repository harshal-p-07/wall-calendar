import { useCalendar } from "../context/CalendarContext";

export default function ThemeToggle() {
  const { isDark, setIsDark } = useCalendar();

  return (
    <button
      onClick={() => setIsDark((v) => !v)}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      style={{
        position: "absolute",
        top: 36,
        right: 14,
        zIndex: 20,
        background: "rgba(255,255,255,0.15)",
        border: "none",
        borderRadius: 20,
        padding: "4px 14px",
        color: "#fff",
        cursor: "pointer",
        fontSize: 10,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        fontFamily: "Palatino, serif",
        backdropFilter: "blur(4px)",
        transition: "background 0.2s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.28)")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.15)")}
    >
      {isDark ? "☀ Light" : "🌙 Dark"}
    </button>
  );
}

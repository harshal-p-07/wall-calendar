import { useCalendar } from "../context/CalendarContext";
import { MONTHS } from "../utils/dateUtils";

export default function CalendarMonth() {
  const { year, month, theme, animating, goPrev, goNext } = useCalendar();

  return (
    <div
      className="cal-month-header"
      style={{
        flex: "0 0 200px",
        background: theme.accent,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: "20px 22px 22px",
        position: "relative",
        overflow: "hidden",
        transition: "background 0.6s ease",
      }}
    >
      {/* Decorative diagonal overlay */}
      <div style={{
        position: "absolute", top: 0, left: 0,
        width: "100%", height: "55%",
        background: "rgba(0,0,0,0.18)",
        clipPath: "polygon(0 0, 100% 0, 0 100%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.12) 0%, transparent 60%)",
        pointerEvents: "none",
      }} />

      {/* Navigation buttons */}
      <nav
        aria-label="Month navigation"
        style={{ position: "absolute", top: 14, right: 14, display: "flex", gap: 6, zIndex: 5 }}
      >
        {[["‹", goPrev, "Previous month"], ["›", goNext, "Next month"]].map(([label, fn, title]) => (
          <button
            key={label}
            onClick={fn}
            title={title}
            aria-label={title}
            style={{
              background: "rgba(255,255,255,0.2)",
              border: "none",
              borderRadius: "50%",
              width: 30, height: 30,
              color: "#fff",
              cursor: "pointer",
              fontSize: 17,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background 0.2s",
              fontFamily: "serif",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.38)")}
            onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.2)")}
          >
            {label}
          </button>
        ))}
      </nav>

      {/* Year + Month name — fades during animation */}
      <div style={{
        position: "relative", zIndex: 2,
        opacity: animating ? 0 : 1,
        transform: animating ? "translateY(8px)" : "none",
        transition: "opacity 0.25s, transform 0.25s",
      }}>
        <div style={{
          color: "rgba(255,255,255,0.65)",
          fontSize: 14,
          letterSpacing: "0.2em",
          marginBottom: 4,
          fontFamily: "Palatino, serif",
        }}>
          {year}
        </div>
        <div style={{
          color: "#fff",
          fontSize: 28,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          lineHeight: 1,
          fontFamily: "Palatino, 'Book Antiqua', serif",
        }}>
          {MONTHS[month]}
        </div>
      </div>
    </div>
  );
}

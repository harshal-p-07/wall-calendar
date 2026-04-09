import { useCalendar } from "../context/CalendarContext";

export default function CalendarSpirals() {
  const { isDark } = useCalendar();

  return (
    <div style={{
      height: 26,
      background: isDark ? "#1a1a22" : "#2c2c2c",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 1,
      flexShrink: 0,
      zIndex: 10,
    }}>
      {Array.from({ length: 28 }, (_, i) => (
        <svg key={i} width="20" height="26" viewBox="0 0 20 26" aria-hidden="true">
          <ellipse cx="10" cy="8" rx="7" ry="6"
            stroke={isDark ? "#666" : "#bbb"} strokeWidth="1.5" fill="none" />
          <ellipse cx="10" cy="8" rx="4" ry="3"
            fill={isDark ? "#333" : "#888"} opacity="0.5" />
          <rect x="3" y="13" width="14" height="8" rx="2"
            fill={isDark ? "#555" : "#aaa"} opacity="0.25" />
        </svg>
      ))}
    </div>
  );
}

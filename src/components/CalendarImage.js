import { useEffect, useState } from "react";
import { useCalendar } from "../context/CalendarContext";

export default function CalendarImage() {
  const { theme, isDark, animating } = useCalendar();
  const [loaded, setLoaded] = useState(false);

  
  useEffect(() => { setLoaded(false); }, [theme.img]);

  return (
    <div
      className="cal-image"
      style={{ flex: "1 1 58%", position: "relative", overflow: "hidden", minHeight: 240 }}
    >
      
      <div style={{
        position: "absolute", inset: 0,
        background: isDark ? "#0e0e14" : "#c8c4bc",
        opacity: loaded ? 0 : 1,
        transition: "opacity 0.4s",
        zIndex: 1,
        pointerEvents: "none",
      }} />

      <img
        key={theme.img}
        src={theme.img}
        alt={theme.label}
        onLoad={() => setLoaded(true)}
        style={{
          position: "absolute", inset: 0,
          width: "100%", height: "100%",
          objectFit: "cover",
          opacity: loaded && !animating ? 1 : 0,
          transition: "opacity 0.7s ease",
        }}
      />

      
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 55%)",
        zIndex: 2,
        pointerEvents: "none",
      }} />

      <p style={{
        position: "absolute", bottom: 14, left: 16, margin: 0,
        zIndex: 3,
        color: "rgba(255,255,255,0.75)",
        fontSize: 10,
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        fontFamily: "Palatino, 'Book Antiqua', serif",
      }}>
        {theme.label}
      </p>
    </div>
  );
}

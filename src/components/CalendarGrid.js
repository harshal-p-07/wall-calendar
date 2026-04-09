import { useMemo } from "react";
import { useCalendar } from "../context/CalendarContext";
import { HOLIDAYS } from "../data/constants";
import { MONTHS, DAYS_SHORT, mkDate, sameDay, daysInMonth, firstDayOfMonth } from "../utils/dateUtils";

export default function CalendarGrid() {
  const {
    year, month, isDark, theme, animating,
    dateRange: { state: dr, isInRange, isRangeEdge, clickDate, hoverDate },
  } = useCalendar();

  const today       = useMemo(() => new Date(), []);
  const totalDays   = daysInMonth(year, month);
  const startOffset = firstDayOfMonth(year, month);

  const cells = useMemo(() => {
    const result = [];

    
    for (let i = 0; i < startOffset; i++) {
      result.push(<div key={`blank-${i}`} />);
    }

    for (let d = 1; d <= totalDays; d++) {
      const date    = mkDate(year, month, d);
      const dow     = (startOffset + d - 1) % 7;
      const weekend = dow === 5 || dow === 6;
      const holiday = HOLIDAYS[`${month}-${d}`];

      const isToday =
        d === today.getDate() &&
        month === today.getMonth() &&
        year === today.getFullYear();

      const edge    = isRangeEdge(date);
      const inRange = isInRange(date);
      const focused = sameDay(date, dr.focusedDate);
      const isStart = sameDay(date, dr.start);
      const isEnd   = sameDay(date, dr.end);

      result.push(
        <div
          key={d}
          role="button"
          tabIndex={0}
          aria-label={[
            `${d} ${MONTHS[month]}`,
            holiday && holiday,
            isToday && "today",
          ].filter(Boolean).join(", ")}
          aria-pressed={edge}
          onClick={() => clickDate(date)}
          onMouseEnter={() => hoverDate(date)}
          onMouseLeave={() => hoverDate(null)}
          onKeyDown={(e) => e.key === "Enter" && clickDate(date)}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: 36,
            cursor: "pointer",
            userSelect: "none",
            fontSize: 13,
            position: "relative",
            fontFamily: "Palatino, serif",
            transition: "background 0.12s, color 0.12s",

            
            borderRadius: inRange && !edge
              ? isStart ? "0 2px 2px 0"
                : isEnd ? "2px 0 0 2px"
                : 0
              : 2,

            
            background: edge
              ? theme.accent
              : inRange
                ? `${theme.accent}22`
                : "transparent",

            
            color: edge
              ? "#fff"
              : weekend
                ? (isDark ? "#88aaee" : "#4466bb")
                : holiday
                  ? (isDark ? "#ee9966" : "#cc4422")
                  : isDark
                    ? "rgba(255,255,255,0.85)"
                    : "#222",

            fontWeight: edge || isToday ? 700 : 400,
            boxShadow: edge ? `0 2px 8px ${theme.accent}55` : "none",

            
            outline: focused
              ? `2px solid ${theme.accent}`
              : isToday
                ? `1.5px solid ${theme.accent}88`
                : "none",
            outlineOffset: -2,
          }}
        >
          {d}
          {holiday && (
            <span
              aria-hidden="true"
              title={holiday}
              style={{
                position: "absolute",
                bottom: 3,
                width: 3,
                height: 3,
                borderRadius: "50%",
                background: edge
                  ? "rgba(255,255,255,0.7)"
                  : isDark ? "#ee9966" : "#cc4422",
              }}
            />
          )}
        </div>
      );
    }

    return result;
  }, [year, month, isDark, theme, dr, isInRange, isRangeEdge, today, totalDays, startOffset, clickDate, hoverDate]);

  return (
    <div
      role="grid"
      aria-label={`${MONTHS[month]} ${year}`}
      style={{
        flex: 1,
        padding: "16px 20px 22px",
        opacity: animating ? 0 : 1,
        transform: animating ? "translateX(16px)" : "none",
        transition: "opacity 0.25s, transform 0.25s",
      }}
    >
      
      <div role="row" style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", marginBottom: 4 }}>
        {DAYS_SHORT.map((d, i) => (
          <div
            key={d}
            role="columnheader"
            aria-label={d}
            style={{
              textAlign: "center",
              fontSize: 9,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              padding: "6px 0",
              fontFamily: "Palatino, serif",
              color: i >= 5
                ? (isDark ? "#88aaee" : "#4466bb")
                : (isDark ? "rgba(255,255,255,0.28)" : "#bbb"),
            }}
          >
            {d}
          </div>
        ))}
      </div>

      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2 }}>
        {cells}
      </div>
    </div>
  );
}

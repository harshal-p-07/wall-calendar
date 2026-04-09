import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";

import useDateRange   from "../hooks/useDateRange";
import useKeyboardRange from "../hooks/useKeyboardRange";
import { MONTH_THEMES } from "../data/constants";
import { toTs, fmtDate, MONTHS } from "../utils/dateUtils";


function notesReducer(state, action) {
  switch (action.type) {
    case "SAVE": return { ...state, [action.key]: action.text };
    case "DELETE": {
      const next = { ...state };
      delete next[action.key];
      return next;
    }
    default: return state;
  }
}


const CalendarCtx = createContext(null);


export function useCalendar() {
  const ctx = useContext(CalendarCtx);
  if (!ctx) throw new Error("useCalendar must be used inside <CalendarProvider>");
  return ctx;
}


export function CalendarProvider({ children }) {
  const today = useMemo(() => new Date(), []);

  const [year,       setYear]       = useState(today.getFullYear());
  const [month,      setMonth]      = useState(today.getMonth());
  const [isDark,     setIsDark]     = useState(false);
  const [animating,  setAnimating]  = useState(false);
  const [notes,      dispatchNotes] = useReducer(notesReducer, {});
  const [activeNote, setActiveNote] = useState("");

  const dateRange = useDateRange();

  
  useKeyboardRange({
    keyMove:     dateRange.keyMove,
    keySelect:   dateRange.keySelect,
    clearRange:  dateRange.clearRange,
    focusedDate: dateRange.state.focusedDate,
    enabled:     true,
  });

  const theme = MONTH_THEMES[month];

  
  const changeMonth = useCallback((delta) => {
    setAnimating(true);
    setTimeout(() => {
      setMonth((m) => {
        const next = m + delta;
        if (next < 0)  { setYear((y) => y - 1); return 11; }
        if (next > 11) { setYear((y) => y + 1); return 0;  }
        return next;
      });
      dateRange.clearRange();
      setAnimating(false);
    }, 260);
  }, [dateRange.clearRange]);

  const goPrev = useCallback(() => changeMonth(-1), [changeMonth]);
  const goNext = useCallback(() => changeMonth(+1), [changeMonth]);

  
  const noteKey = useMemo(() => {
    const { start, end } = dateRange.state;
    if (start && end) {
      const f = (d) => `${d.y}-${d.m + 1}-${d.d}`;
      return `${f(start)}_${f(end)}`;
    }
    return `month_${year}_${month}`;
  }, [dateRange.state.start, dateRange.state.end, year, month]);

  
  useEffect(() => {
  setActiveNote(notes[noteKey] ?? "");
  }, [noteKey]);
  
  const rangeLabel = useMemo(() => {
    const { start, end, hover, isSelecting } = dateRange.state;
    const eff = isSelecting ? hover : end;
    if (!start) return null;
    if (!eff)   return fmtDate(start);
    const [s, e] = toTs(start) <= toTs(eff) ? [start, eff] : [eff, start];
    return `${fmtDate(s)} → ${fmtDate(e)}`;
  }, [dateRange.state]);

  
  const ctx = useMemo(() => ({
    year, month, theme, isDark, setIsDark, animating,
    goPrev, goNext,
    notes, dispatchNotes, noteKey, activeNote, setActiveNote,
    rangeLabel, clearRange: dateRange.clearRange,
    dateRange,
  }), [
    year, month, theme, isDark, animating,
    goPrev, goNext,
    notes, noteKey, activeNote,
    rangeLabel, dateRange,
  ]);

  return (
    <CalendarCtx.Provider value={ctx}>
      {children}
    </CalendarCtx.Provider>
  );
}

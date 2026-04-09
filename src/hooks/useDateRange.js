import { useCallback, useMemo, useReducer } from "react";
import { toTs, sameDay, addDays, mkDate } from "../utils/dateUtils";

// ─── Initial state ───────────────────────────────────────────────────────────
const RANGE_INIT = {
  start:       null,
  end:         null,
  hover:       null,
  focusedDate: null,
  isSelecting: false, // true while awaiting the second click
};

// ─── Reducer ─────────────────────────────────────────────────────────────────
function rangeReducer(state, action) {
  switch (action.type) {

    case "CLICK_DATE": {
      const { date } = action;
      // No start yet, or a complete range → begin fresh selection
      if (!state.isSelecting) {
        return { ...state, start: date, end: null, hover: null, isSelecting: true };
      }
      // Same date clicked twice → cancel
      if (sameDay(date, state.start)) return { ...RANGE_INIT };
      // Complete the range — always store chronologically (lo → hi)
      const fwd = toTs(date) >= toTs(state.start);
      return {
        ...state,
        start: fwd ? state.start : date,
        end:   fwd ? date        : state.start,
        hover: null,
        isSelecting: false,
      };
    }

    case "HOVER_DATE":
      // Only track hover while a selection is in progress
      if (!state.isSelecting) return state;
      return { ...state, hover: action.date };

    case "CLEAR":
      return { ...RANGE_INIT };

    case "KEYBOARD_MOVE": {
      const base = state.focusedDate || state.start;
      if (!base) return state;
      const next = addDays(base, action.delta);
      if (action.extend && state.start) {
        // Shift+Arrow: extend / shrink the range endpoint
        const fwd = toTs(next) >= toTs(state.start);
        return {
          ...state,
          focusedDate: next,
          start: fwd ? state.start : next,
          end:   fwd ? next        : state.start,
          isSelecting: false,
        };
      }
      return { ...state, focusedDate: next };
    }

    case "KEYBOARD_SELECT": {
      const { date } = action;
      if (!state.isSelecting) {
        return { ...state, start: date, end: null, isSelecting: true };
      }
      if (sameDay(date, state.start)) return { ...RANGE_INIT };
      const fwd = toTs(date) >= toTs(state.start);
      return {
        ...state,
        start: fwd ? state.start : date,
        end:   fwd ? date        : state.start,
        isSelecting: false,
      };
    }

    default:
      return state;
  }
}

// ─── Hook ────────────────────────────────────────────────────────────────────
/**
 * useDateRange
 * Exposes full range state + memoised O(1) per-date selectors.
 * Zero UI logic — pure state management.
 */
export default function useDateRange() {
  const [state, dispatch] = useReducer(rangeReducer, RANGE_INIT);

  /**
   * isInRange(date) → boolean
   * Recalculates only when start / end / hover / isSelecting change.
   * Uses hover as the live preview endpoint while the user is selecting.
   */
  const isInRange = useMemo(() => {
    const { start, end, hover, isSelecting } = state;
    const effectiveEnd = isSelecting ? hover : end;
    if (!start || !effectiveEnd) return () => false;
    const lo = Math.min(toTs(start), toTs(effectiveEnd));
    const hi = Math.max(toTs(start), toTs(effectiveEnd));
    return (date) => {
      const t = toTs(date);
      return t > lo && t < hi;
    };
  }, [state.start, state.end, state.hover, state.isSelecting]);

  /** isRangeEdge(date) → boolean — true for the start or end cell. */
  const isRangeEdge = useMemo(() => {
    const { start, end } = state;
    return (date) => sameDay(date, start) || sameDay(date, end);
  }, [state.start, state.end]);

  const clickDate  = useCallback((date)          => dispatch({ type: "CLICK_DATE",      date }),         []);
  const hoverDate  = useCallback((date)          => dispatch({ type: "HOVER_DATE",      date }),         []);
  const clearRange = useCallback(()              => dispatch({ type: "CLEAR" }),                         []);
  const keyMove    = useCallback((delta, extend) => dispatch({ type: "KEYBOARD_MOVE",   delta, extend }),[]);
  const keySelect  = useCallback((date)          => dispatch({ type: "KEYBOARD_SELECT", date }),         []);

  return { state, isInRange, isRangeEdge, clickDate, hoverDate, clearRange, keyMove, keySelect };
}

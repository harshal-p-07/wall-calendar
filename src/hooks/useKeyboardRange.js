import { useEffect, useRef } from "react";

const KEY_DELTA = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 7, ArrowUp: -7 };

/**
 * useKeyboardRange
 * Attaches a single stable keydown listener.
 * Uses a ref so callbacks are always current without re-registering the listener.
 *
 * Keys:
 *   Arrow keys        → move focused date
 *   Shift + Arrow     → extend range endpoint
 *   Enter             → select focused date
 *   Escape            → clear range
 */
export default function useKeyboardRange({ keyMove, keySelect, clearRange, focusedDate, enabled }) {
  // Ref keeps latest callback values without causing the effect to re-run
  const cb = useRef({ keyMove, keySelect, clearRange, focusedDate });
  useEffect(() => {
    cb.current = { keyMove, keySelect, clearRange, focusedDate };
  });

  useEffect(() => {
    if (!enabled) return;

    const handler = (e) => {
      const { keyMove, keySelect, clearRange, focusedDate } = cb.current;

      if (KEY_DELTA[e.key] !== undefined) {
        e.preventDefault();
        keyMove(KEY_DELTA[e.key], e.shiftKey);
        return;
      }
      if (e.key === "Enter"  && focusedDate) { keySelect(focusedDate); return; }
      if (e.key === "Escape")               { clearRange();            return; }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [enabled]); // intentionally stable — ref keeps values fresh
}

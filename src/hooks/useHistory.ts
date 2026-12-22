import { useCallback, useState } from 'react';

interface HistoryState<T> {
  past: T[];
  present: T;
  future: T[];
}

const MAX_HISTORY = 40;

export function useHistory<T>(initialValue: T | (() => T)) {
  const [state, setState] = useState<HistoryState<T>>(() => ({
    past: [],
    present:
      typeof initialValue === 'function' ? (initialValue as () => T)() : initialValue,
    future: [],
  }));

  const set = useCallback((updater: T | ((prev: T) => T), recordHistory = true) => {
    setState((curr) => {
      const next = typeof updater === 'function' ? (updater as (p: T) => T)(curr.present) : updater;
      if (Object.is(next, curr.present)) return curr;
      if (!recordHistory) {
        return { ...curr, present: next };
      }
      const nextPast = [...curr.past, curr.present];
      if (nextPast.length > MAX_HISTORY) nextPast.shift();
      return {
        past: nextPast,
        present: next,
        future: [],
      };
    });
  }, []);

  const undo = useCallback(() => {
    setState((curr) => {
      if (curr.past.length === 0) return curr;
      const previous = curr.past[curr.past.length - 1];
      const newPast = curr.past.slice(0, -1);
      return {
        past: newPast,
        present: previous,
        future: [curr.present, ...curr.future],
      };
    });
  }, []);

  const redo = useCallback(() => {
    setState((curr) => {
      if (curr.future.length === 0) return curr;
      const next = curr.future[0];
      const newFuture = curr.future.slice(1);
      return {
        past: [...curr.past, curr.present],
        present: next,
        future: newFuture,
      };
    });
  }, []);

  const reset = useCallback((value: T) => {
    setState((curr) => ({
      past: [...curr.past.slice(-MAX_HISTORY + 1), curr.present],
      present: value,
      future: [],
    }));
  }, []);

  return {
    state: state.present,
    set,
    undo,
    redo,
    reset,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    historyCount: state.past.length,
  };
}

"use client";

import { useEffect, useState } from "react";

// Navigation, refresh and Back/Forward all select the same panel.
export function useAnchor(items: readonly { id: string }[], initial: number) {
  const [index, setIndex] = useState(initial);
  useEffect(() => {
    function sync() {
      const next = items.findIndex(item => item.id === window.location.hash.slice(1));
      if (next !== -1) setIndex(next);
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [items]);

  function select(next: number) {
    setIndex(next);
    window.history.replaceState(window.history.state, "", "#" + items[next].id);
  }
  return [index, select] as const;
}

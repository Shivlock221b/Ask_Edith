"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Icon } from "./icons";

export function Dialog({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const popup = ref.current!;
    popup.showModal();
    return () => popup.close();
  }, []);
  return <dialog ref={ref} className="viewer" aria-label={title}
    onCancel={onClose} onClick={e => { if (e.target === ref.current) onClose(); }}>
    <div className="viewer-content">
      <div className="viewer-head"><strong>{title}</strong>
        <button aria-label="Close" onClick={onClose}><Icon name="close" /></button>
      </div>
      {children}
    </div>
  </dialog>;
}

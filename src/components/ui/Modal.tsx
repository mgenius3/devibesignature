"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

/** Native dialog: focus trap, Escape and stacking come from the browser. */
export function Modal({
  open,
  onClose,
  label,
  variant = "sheet",
  children,
  onKeyDown,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  variant?: "sheet" | "full";
  children: ReactNode;
  onKeyDown?: (event: React.KeyboardEvent) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  // A layout effect, so the dialog opens before its content asks for focus. Otherwise opening it would move focus to
  // the first button, and the calendar could not be used from the keyboard straight away.
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Pages stay mounted but hidden after navigation, so close on the way out.
  useLayoutEffect(() => {
    const dialog = ref.current;
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={variant}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {open ? children : null}
    </dialog>
  );
}

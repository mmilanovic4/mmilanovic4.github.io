"use client";
import { useRef } from "react";

// Opens or closes every collapsible email in the thread it sits in. Each
// email stays a native <details>, so this only flips their `open`.
export function EmailThreadControls() {
  const ref = useRef(null);

  const setAll = (open) => {
    ref.current
      ?.closest(".email-thread")
      ?.querySelectorAll("details")
      .forEach((details) => {
        details.open = open;
      });
  };

  const button =
    "hover:text-accent text-muted cursor-pointer text-xs whitespace-nowrap select-none md:text-sm";

  return (
    <div ref={ref} className="flex gap-3">
      <button type="button" className={button} onClick={() => setAll(true)}>
        [ expand all ]
      </button>
      <button type="button" className={button} onClick={() => setAll(false)}>
        [ collapse all ]
      </button>
    </div>
  );
}

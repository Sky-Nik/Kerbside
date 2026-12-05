"use client";
import { useState } from "react";
import { Icon } from "./Icon";

/** On phones, tucks secondary sections behind one button; on desktop they always show. */
export function MobileFold({ label, children }: { label: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button type="button" className="btn-secondary w-full lg:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Show less" : label}<Icon name="chevron" size={16} className={open ? "-rotate-90" : "rotate-90"} />
      </button>
      <div className={`${open ? "mt-6" : "hidden"} space-y-6 lg:mt-0 lg:block`}>{children}</div>
    </div>
  );
}

"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./Icon";
import { NAV_HELP } from "@/lib/help";

export const NAV = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/income", label: "Income", icon: "income" },
  { href: "/expenses", label: "Expenses", icon: "receipt" },
  { href: "/logbook", label: "Logbook", icon: "car" },
  { href: "/bas", label: "BAS", icon: "bas" },
  { href: "/tax", label: "Tax", icon: "tax" },
  { href: "/insights", label: "Insights", icon: "chart" },
  { href: "/documents", label: "Documents", icon: "folder" },
  { href: "/settings", label: "Settings", icon: "gear" },
] as const;

const isOn = (path: string, href: string) => (href === "/" ? path === "/" : path.startsWith(href));

/** Desktop: inline links in the black bar. */
export function TopNav() {
  const path = usePathname();
  return (
    <nav className="hidden items-center gap-1 lg:flex">
      {NAV.map((n) => (
        <Link key={n.href} href={n.href} title={NAV_HELP[n.href]}
          className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${isOn(path, n.href) ? "bg-white text-black" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>
          {n.label}
        </Link>
      ))}
    </nav>
  );
}

const MAIN = ["/", "/income", "/expenses", "/logbook"];

/** Phones: a floating pill bar with the four everyday tabs; the active one shows its name. Everything else is under More. */
export function BottomNav() {
  const path = usePathname();
  const [more, setMore] = useState(false);
  const extra = NAV.filter((n) => !MAIN.includes(n.href));
  const moreOn = extra.some((n) => isOn(path, n.href));
  return (
    <>
      {more && (
        <div className="fixed inset-0 z-40 flex items-end bg-black/40 lg:hidden" onClick={() => setMore(false)}>
          <div className="w-full rounded-t-3xl bg-white p-5 pb-[calc(6.5rem+env(safe-area-inset-bottom))]" onClick={(e) => e.stopPropagation()}>
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-line" />
            <div className="grid grid-cols-3 gap-3">
              {extra.map((n) => (
                <Link key={n.href} href={n.href} onClick={() => setMore(false)}
                  className={`flex flex-col items-center gap-2 rounded-2xl p-4 text-sm font-medium ${isOn(path, n.href) ? "bg-ink text-white" : "bg-wash"}`}>
                  <Icon name={n.icon} size={22} />{n.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
      <nav className="fixed inset-x-4 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-md items-center gap-1 rounded-full bg-white/90 p-1.5 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.35)] ring-1 ring-line backdrop-blur-md lg:hidden">
        {NAV.filter((n) => MAIN.includes(n.href)).map((n) => {
          const on = isOn(path, n.href) && !more;
          return (
            <Link key={n.href} href={n.href} title={NAV_HELP[n.href]} aria-label={n.label} aria-current={on ? "page" : undefined}
              className={`flex h-12 items-center justify-center gap-2 rounded-full text-sm font-bold transition-all ${on ? "flex-[2.2] bg-ink text-white" : "flex-1 text-mute-2"}`}>
              <Icon name={n.icon} size={21} />{on && n.label}
            </Link>
          );
        })}
        <button type="button" aria-label="More" aria-expanded={more} onClick={() => setMore(!more)}
          className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${more || moreOn ? "bg-warn text-black" : "bg-wash-2 text-ink"}`}>
          <Icon name={more ? "x" : "grid"} size={20} />
        </button>
      </nav>
    </>
  );
}

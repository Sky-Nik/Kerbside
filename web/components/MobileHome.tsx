import Link from "next/link";
import { aud } from "@/lib/fmt";
import { Icon } from "./Icon";

export type Day = { date: string; letter: string; n: number; today: boolean; drove: boolean; due: string | null };
export type Todo = { key: string; href: string; icon: string; title: string; detail?: string; warn?: boolean };
export type Upcoming = { key: string; href: string; icon: string; title: string; when: string; amount: number | null; tone: "warn" | "car" | "plain"; note?: string };
export type Activity = { key: string; href: string; kind: "income" | "expense" | "trip"; title: string; sub: string; value: string };

const TILE = { warn: "bg-warn text-black", car: "bg-[#e6f0ff] text-accent", plain: "bg-wash-2 text-ink" };
const ACT = { income: ["income", "bg-[#e5f6ec] text-pos", "text-pos"], expense: ["receipt", "bg-[#ffeceb] text-neg", "text-neg"], trip: ["car", "bg-wash-2 text-ink", "text-ink"] } as const;

function Row({ href, tile, icon, title, sub, right, rightSub }: { href: string; tile: string; icon: string; title: string; sub?: string; right?: React.ReactNode; rightSub?: string }) {
  return (
    <li>
      <Link href={href} className="-mx-2 flex items-center gap-3 rounded-xl px-2 py-2.5 active:bg-wash">
        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tile}`}><Icon name={icon} size={18} /></span>
        <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{title}</span>{sub && <span className="block truncate text-[12.5px] text-mute">{sub}</span>}</span>
        {right != null && <span className="text-right"><span className="block text-sm font-bold tabular-nums">{right}</span>{rightSub && <span className="block text-[11px] text-mute">{rightSub}</span>}</span>}
      </Link>
    </li>
  );
}

/** Phone-only home sections under the shift and earnings cards: this week, quick actions, to-dos, what's coming, what you logged. */
export function MobileHome({ week, shifts, km, todos, upcoming, recent }: { week: Day[]; shifts: number; km: number; todos: Todo[]; upcoming: Upcoming[]; recent: Activity[] }) {
  return (
    <div className="space-y-3 lg:hidden">
      <section className="card !py-4">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-sm font-bold">This week</h2>
          <p className="text-xs text-mute">{shifts ? `${shifts} shift${shifts === 1 ? "" : "s"} · ${km.toLocaleString("en-AU")} km` : "No shifts logged yet"}</p>
        </div>
        <ol className="grid grid-cols-7 gap-1 text-center">
          {week.map((d) => (
            <li key={d.date} title={d.due ?? undefined}>
              <span className="block text-[11px] font-medium text-mute">{d.letter}</span>
              <span className={`mx-auto mt-1 grid h-9 w-9 place-items-center rounded-full text-sm font-bold tabular-nums ${d.today ? "bg-ink text-white" : d.drove ? "bg-wash-2" : ""}`}>{d.n}</span>
              <span className="mt-1 flex h-1.5 justify-center gap-0.5">
                {d.drove && <span className="h-1.5 w-1.5 rounded-full bg-pos" />}
                {d.due && <span className="h-1.5 w-1.5 rounded-full bg-warn" />}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
        {[["/income", "income", "Add earnings"], ["/expenses", "plus", "Add expense"], ["/expenses", "camera", "Snap receipt"], ["/logbook", "car", "Log a trip"], ["/documents", "upload", "Upload summary"]].map(([href, icon, label]) => (
          <Link key={label} href={href} className="flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-medium ring-1 ring-line active:bg-wash">
            <Icon name={icon} size={16} />{label}
          </Link>
        ))}
      </div>

      {todos.length > 0 && (
        <section className="card !py-3">
          <h2 className="mb-1 text-sm font-bold">Needs attention</h2>
          <ul className="divide-y divide-wash-2">
            {todos.map((r) => <Row key={r.key} href={r.href} tile={r.warn ? TILE.warn : TILE.plain} icon={r.icon} title={r.title} sub={r.detail} right={<Icon name="chevron" size={16} className="text-mute-2" />} />)}
          </ul>
        </section>
      )}

      {upcoming.length > 0 && (
        <section className="card !py-3">
          <h2 className="mb-1 text-sm font-bold">Coming up</h2>
          <ul className="divide-y divide-wash-2">
            {upcoming.map((u) => <Row key={u.key} href={u.href} tile={TILE[u.tone]} icon={u.icon} title={u.title} sub={u.when} right={u.amount != null ? aud(u.amount) : undefined} rightSub={u.note} />)}
          </ul>
        </section>
      )}

      {recent.length > 0 && (
        <section className="card !py-3">
          <h2 className="mb-1 text-sm font-bold">Recently logged</h2>
          <ul className="divide-y divide-wash-2">
            {recent.map((a) => <Row key={a.key} href={a.href} tile={ACT[a.kind][1]} icon={ACT[a.kind][0]} title={a.title} sub={a.sub} right={<span className={ACT[a.kind][2]}>{a.value}</span>} />)}
          </ul>
        </section>
      )}
    </div>
  );
}

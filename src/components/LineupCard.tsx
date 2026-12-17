import Link from "next/link";
import type { Lineup } from "@/data/lineups";

/** 道具类型标签颜色：电箭偏蓝，手雷偏橙 */
const TYPE_STYLE = {
  电箭: "bg-sky-400/15 text-sky-300",
  手雷: "bg-orange-400/15 text-orange-300",
} as const;

export default function LineupCard({ lineup }: { lineup: Lineup }) {
  return (
    <Link
      href={`/lineup/${lineup.id}`}
      className="block rounded-xl border border-white/10 bg-white/[0.03] p-4 active:bg-white/[0.08] sm:hover:border-accent/60"
    >
      <div className="flex items-center gap-2 text-xs">
        <span className={`rounded px-2 py-0.5 font-semibold ${TYPE_STYLE[lineup.type]}`}>
          {lineup.type}
        </span>
        <span className="text-white/50">{lineup.map}</span>
      </div>
      <h2 className="mt-2 text-lg font-bold leading-snug">{lineup.title}</h2>
      <p className="mt-1 text-sm text-white/60">{lineup.summary}</p>
      <div className="mt-3 flex gap-2 text-xs text-accent">
        <span className="rounded border border-accent/40 px-2 py-0.5">蓄力 {lineup.charge} 格</span>
        <span className="rounded border border-accent/40 px-2 py-0.5">
          {lineup.bounces === 0 ? "直射" : `反弹 ${lineup.bounces} 次`}
        </span>
      </div>
    </Link>
  );
}

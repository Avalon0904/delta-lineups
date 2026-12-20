import Link from "next/link";
import type { Lineup, LineupType } from "@/data/lineups";

/** 道具类型标签颜色 */
const TYPE_STYLE: Record<LineupType, string> = {
  电箭: "bg-sky-400/15 text-sky-300",
  探测箭: "bg-emerald-400/15 text-emerald-300",
  手雷: "bg-orange-400/15 text-orange-300",
  电刺: "bg-violet-400/15 text-violet-300",
  燃烧弹: "bg-rose-400/15 text-rose-300",
  虎蹲炮: "bg-amber-400/15 text-amber-300",
};

export default function LineupCard({ lineup }: { lineup: Lineup }) {
  const showBounces = (lineup.type === "电箭" || lineup.type === "探测箭") && lineup.bounces !== undefined;
  const showCookTime = lineup.type === "手雷" && Boolean(lineup.cookTime);
  const showParams = lineup.charge !== undefined || showBounces || showCookTime;

  return (
    <Link
      href={`/lineup/${lineup.id}`}
      className="block rounded-xl border border-white/10 bg-white/[0.03] p-4 active:bg-white/[0.08] sm:hover:border-accent/60"
    >
      <div className="flex items-center gap-2 text-xs">
        <span className={`rounded px-2 py-0.5 font-semibold ${TYPE_STYLE[lineup.type]}`}>
          {lineup.type}
        </span>
        <span className="text-white/50">
          {lineup.map}
          {lineup.area ? ` · ${lineup.area}` : ""}
        </span>
      </div>
      <h2 className="mt-2 text-lg font-bold leading-snug">{lineup.title}</h2>
      <p className="mt-1 text-sm text-white/60">{lineup.summary}</p>
      {showParams && (
        <div className="mt-3 flex flex-wrap gap-2 text-xs text-accent">
          {lineup.charge !== undefined && (
            <span className="rounded border border-accent/40 px-2 py-0.5">蓄力 {lineup.charge} 格</span>
          )}
          {showBounces && (
            <span className="rounded border border-accent/40 px-2 py-0.5">
              {lineup.bounces === 0 ? "不反弹" : "反弹 1 次"}
            </span>
          )}
          {showCookTime && (
            <span className="rounded border border-orange-400/40 px-2 py-0.5 text-orange-300">
              {lineup.cookTime}
            </span>
          )}
        </div>
      )}
    </Link>
  );
}

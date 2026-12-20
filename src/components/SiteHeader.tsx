import Link from "next/link";

/** 全站顶栏：左侧站名（点击回首页），右侧“Made by 药丸&多多”胶囊徽章 */
export default function SiteHeader() {
  return (
    <div className="border-b border-white/10 bg-black/30">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 py-2.5">
        <Link href="/" className="text-sm font-semibold text-white/70">
          三角洲点位速查
        </Link>
        <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-cyan-400/50 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.25)]">
          {/* 蓝色光点 */}
          <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_2px_rgba(34,211,238,0.8)]" aria-hidden />
          Made by 药丸&amp;多多
        </span>
      </div>
    </div>
  );
}

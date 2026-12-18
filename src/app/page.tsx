import LineupBrowser from "@/components/LineupBrowser";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-6">
      <header className="mb-5">
        <h1 className="text-2xl font-extrabold">
          <span className="text-accent">▌</span>三角洲行动 · 点位速查
        </h1>
        <p className="mt-1 text-sm text-white/50">干员道具 / 投掷物，3 秒找到点位</p>
      </header>
      <LineupBrowser />
    </main>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import ImageZoom from "@/components/ImageZoom";
import { LINEUPS, getLineup } from "@/data/lineups";

// 构建时为每个点位生成一个静态页面；不存在的 id 直接 404
export const dynamicParams = false;
export function generateStaticParams() {
  return LINEUPS.map((l) => ({ id: l.id }));
}

export default async function LineupPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lineup = getLineup(id);
  if (!lineup) notFound();

  const steps = [
    { no: "①", name: "站位", hint: "站在哪儿", data: lineup.steps.stand },
    { no: "②", name: "瞄点", hint: "瞄哪儿（点击图片放大看准星）", data: lineup.steps.aim },
    { no: "③", name: "落点效果", hint: "最终落在哪", data: lineup.steps.land },
  ];

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-6">
      <Link href="/" className="inline-block py-2 text-sm text-accent">
        ← 返回列表
      </Link>

      <p className="mt-2 text-sm text-white/50">
        {lineup.map} · {lineup.type}
      </p>
      <h1 className="mt-1 text-2xl font-extrabold leading-snug">{lineup.title}</h1>
      <p className="mt-2 text-white/70">{lineup.summary}</p>

      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        <span className="rounded border border-accent/40 px-3 py-1 text-accent">蓄力 {lineup.charge} 格</span>
        <span className="rounded border border-accent/40 px-3 py-1 text-accent">
          {lineup.bounces === 0 ? "直射" : `反弹 ${lineup.bounces} 次`}
        </span>
      </div>
      <p className="mt-4 rounded-lg bg-accent/10 px-4 py-3 text-accent">要点：{lineup.tip}</p>

      <div className="mt-6 space-y-6">
        {steps.map((s) => (
          <section key={s.name}>
            <h2 className="mb-2 text-lg font-bold">
              <span className="text-accent">{s.no}</span> {s.name}
              <span className="ml-2 text-xs font-normal text-white/40">{s.hint}</span>
            </h2>
            <ImageZoom src={s.data.image} alt={`${lineup.title} - ${s.name}`} />
            <p className="mt-2 text-white/80">{s.data.text}</p>
          </section>
        ))}
      </div>
    </main>
  );
}

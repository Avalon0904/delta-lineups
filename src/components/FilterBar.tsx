"use client";

import { MAPS, type LineupType, type MapName } from "@/data/lineups";

export type TypeFilter = "全部" | LineupType;
const TYPES: TypeFilter[] = ["全部", "电箭", "手雷"];

interface Props {
  map: MapName | "全部";
  type: TypeFilter;
  keyword: string;
  onMap: (m: MapName | "全部") => void;
  onType: (t: TypeFilter) => void;
  onKeyword: (k: string) => void;
}

/** 一个“胶囊按钮”，选中时高亮 */
function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 rounded-full border px-4 py-2 text-sm ${
        active ? "border-accent bg-accent text-black font-semibold" : "border-white/15 text-white/70"
      }`}
    >
      {children}
    </button>
  );
}

export default function FilterBar({ map, type, keyword, onMap, onType, onKeyword }: Props) {
  return (
    <div className="space-y-3">
      <input
        type="search"
        value={keyword}
        onChange={(e) => onKeyword(e.target.value)}
        placeholder="搜索点位名称、描述…"
        className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-base outline-none focus:border-accent"
      />
      {/* 手机上一行放不下时可横向滑动 */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {(["全部", ...MAPS] as const).map((m) => (
          <Chip key={m} active={map === m} onClick={() => onMap(m)}>
            {m}
          </Chip>
        ))}
      </div>
      <div className="flex gap-2">
        {TYPES.map((t) => (
          <Chip key={t} active={type === t} onClick={() => onType(t)}>
            {t}
          </Chip>
        ))}
      </div>
    </div>
  );
}

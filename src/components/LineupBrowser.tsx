"use client";

import { useMemo, useState } from "react";
import { LINEUPS, type MapName } from "@/data/lineups";
import FilterBar, { type TypeFilter } from "./FilterBar";
import LineupCard from "./LineupCard";

/** 首页主体：保存筛选状态，算出要显示的卡片（全部在浏览器里完成，不请求服务器） */
export default function LineupBrowser() {
  const [map, setMap] = useState<MapName | "全部">("全部");
  const [area, setArea] = useState("全部");
  const [type, setType] = useState<TypeFilter>("全部");
  const [keyword, setKeyword] = useState("");

  const handleMapChange = (nextMap: MapName | "全部") => {
    setMap(nextMap);
    setArea("全部");
  };

  const results = useMemo(() => {
    const k = keyword.trim().toLowerCase();
    return LINEUPS.filter(
      (l) =>
        (map === "全部" || l.map === map) &&
        (area === "全部" || (area === "其他" ? !l.area || l.area === "其他" : l.area === area)) &&
        (type === "全部" || l.type === type) &&
        (k === "" || `${l.title} ${l.area ?? ""} ${l.summary} ${l.tip}`.toLowerCase().includes(k)),
    );
  }, [map, area, type, keyword]);

  return (
    <div className="space-y-5">
      <FilterBar
        map={map}
        area={area}
        type={type}
        keyword={keyword}
        onMap={handleMapChange}
        onArea={setArea}
        onType={setType}
        onKeyword={setKeyword}
      />
      <p className="text-sm text-white/50">共 {results.length} 个点位</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((l) => (
          <LineupCard key={l.id} lineup={l} />
        ))}
      </div>
      {results.length === 0 && <p className="py-10 text-center text-white/40">没有符合条件的点位</p>}
    </div>
  );
}

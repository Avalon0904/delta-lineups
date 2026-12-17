"use client";
// 浏览器端组件：需要点击交互，所以顶部写 "use client"

import { useState } from "react";

/** 可点击放大的图片：点图 → 全屏黑底大图，再点任意处关闭 */
export default function ImageZoom({ src, alt }: { src: string; alt: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="block w-full overflow-hidden rounded-lg border border-white/10"
        aria-label={`放大查看：${alt}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="w-full" />
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex cursor-zoom-out flex-col items-center justify-center bg-black/95 p-3"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="max-h-[90vh] max-w-full object-contain" />
          <p className="mt-3 text-sm text-white/60">点击任意处关闭</p>
        </div>
      )}
    </>
  );
}

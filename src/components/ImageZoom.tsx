"use client";
// 浏览器端组件：需要点击和键盘交互，所以顶部写 "use client"

import { useEffect, useState } from "react";

/** 可点击放大的图片：点图 → 全屏黑底大图；点任意处或按 Esc 关闭 */
export default function ImageZoom({ src, alt }: { src: string; alt: string }) {
  const [open, setOpen] = useState(false);

  // 放大时：监听 Esc 关闭，并锁住底层页面滚动；关闭时恢复
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="block w-full overflow-hidden rounded-lg border border-white/10 bg-black/40"
        aria-label={`放大查看：${alt}`}
      >
        {/* aspect-video 固定 16:9 占位，图片加载前页面不跳动；object-contain 不裁切 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" className="aspect-video w-full object-contain" />
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex cursor-zoom-out flex-col items-center justify-center bg-black/95 p-3"
          role="dialog"
          aria-modal="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="max-h-[90vh] max-w-full object-contain" />
          <p className="mt-3 text-sm text-white/60">点击任意处或按 Esc 关闭</p>
        </div>
      )}
    </>
  );
}

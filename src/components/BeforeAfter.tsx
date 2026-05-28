"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "./icons";

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  }, []);

  const onDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    update(e.clientX);
  };
  const onMove = (e: React.PointerEvent) => {
    if (dragging.current) update(e.clientX);
  };
  const onUp = () => {
    dragging.current = false;
  };

  return (
    <section
      id="beforeafter"
      className="relative overflow-hidden bg-brand py-20 text-white md:py-28"
    >
      {/* hexagon decorations */}
      <span className="hexagon pointer-events-none absolute left-[6%] top-16 h-24 w-24 border border-white/10 opacity-60" />
      <span className="hexagon pointer-events-none absolute right-[8%] top-24 h-16 w-16 bg-white/[0.05]" />
      <span className="hexagon pointer-events-none absolute bottom-12 left-[12%] h-20 w-20 border border-white/10 opacity-50" />
      <span className="hexagon pointer-events-none absolute bottom-20 right-[14%] h-10 w-10 bg-white/[0.06]" />

      <div className="wrap relative">
        <div className="text-center">
          <h2 className="text-[28px] font-extrabold leading-tight sm:text-[38px]">
            눈으로 확인하는 치료 변화
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-white/85 sm:text-[17px]">
            환자 개개인에 맞춘 진료 계획과 섬세한 치료 과정이 만든 변화를
            확인해보세요.
          </p>
        </div>

        <div className="mt-12 flex items-center justify-center gap-3 sm:gap-6">
          <button
            type="button"
            onClick={() => setPos((p) => Math.max(0, p - 12))}
            className="hidden h-12 w-12 shrink-0 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white sm:grid"
            aria-label="이전"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>

          {/* comparison slider */}
          <div
            ref={ref}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            className="relative aspect-[400/272] w-full max-w-[720px] cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl shadow-[0_30px_70px_-30px_rgba(0,0,0,0.6)]"
          >
            <Image
              src="/images/after.png"
              alt="치료 후"
              fill
              sizes="(max-width: 768px) 90vw, 720px"
              className="object-cover"
              draggable={false}
            />
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              <Image
                src="/images/before.png"
                alt="치료 전"
                fill
                sizes="(max-width: 768px) 90vw, 720px"
                className="object-cover"
                draggable={false}
              />
            </div>

            {/* labels */}
            <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3.5 py-1 text-[12px] font-bold tracking-wide backdrop-blur">
              BEFORE
            </span>
            <span className="absolute bottom-3 right-3 rounded-full bg-brand px-3.5 py-1 text-[12px] font-bold tracking-wide">
              AFTER
            </span>

            {/* handle */}
            <div
              className="pointer-events-none absolute inset-y-0 w-0.5 bg-white"
              style={{ left: `${pos}%` }}
            >
              <span className="absolute top-1/2 left-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-brand shadow-lg">
                <ChevronLeft className="h-4 w-4" />
                <ChevronRight className="absolute right-1 h-4 w-4" />
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPos((p) => Math.min(100, p + 12))}
            className="hidden h-12 w-12 shrink-0 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white sm:grid"
            aria-label="다음"
          >
            <ChevronRight className="h-7 w-7" />
          </button>
        </div>

        <p className="mt-8 text-center text-[12px] text-white/55">
          ※ 사진 촬영 및 게재에 대한 동의를 받았으며, 동일 조건에서 촬영되었습니다.
          치료 결과는 개인에 따라 차이가 있을 수 있습니다.
        </p>
      </div>
    </section>
  );
}

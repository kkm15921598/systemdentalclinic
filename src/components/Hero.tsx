import Image from "next/image";
import { ClockIcon, PhoneIcon, PinIcon, CalendarIcon } from "./icons";

const HOURS = [
  { d: "평일", t: "09:30 ~ 19:30" },
  { d: "토요일", t: "09:30 ~ 14:30" },
  { d: "점심시간", t: "13:00 ~ 14:30" },
];

export default function Hero() {
  return (
    <>
      <section id="top" className="relative h-[88vh] min-h-[640px] w-full overflow-hidden">
        <Image
          src="/images/hero-bg.png"
          alt="시스템치과 내부 전경"
          fill
          priority
          sizes="100vw"
          className="scale-[1.15] object-cover object-center blur-[8px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-deep/78 via-ink-deep/60 to-ink-deep/88" />

        <div className="wrap relative z-10 flex h-full flex-col items-center justify-center text-center">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-[13px] font-semibold tracking-wide text-white/90 backdrop-blur">
            SYSTEM DENTAL CLINIC · 명동
          </p>
          <h1 className="text-balance text-[34px] font-extrabold leading-[1.25] text-white sm:text-[44px] md:text-[56px]">
            명동 21년 한자리에
            <br />
            위치한 치과입니다
          </h1>
          <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-[17px] md:text-[19px]">
            임플란트, 아직도 망설이시나요?
            <br />
            가격 거품은 걷어내고 품질은 더했습니다.
          </p>
        </div>
      </section>

      {/* Floating info bar */}
      <div className="wrap relative z-20 -mt-14 md:-mt-20">
        <div className="grid gap-px overflow-hidden rounded-2xl bg-line shadow-[0_18px_50px_-20px_rgba(0,0,0,0.35)] md:grid-cols-[1.4fr_1fr_auto]">
          {/* hours */}
          <div className="bg-white p-6 md:p-7">
            <div className="mb-3 flex items-center gap-2">
              <ClockIcon className="h-5 w-5 text-brand" />
              <span className="text-[15px] font-bold text-ink">진료시간 안내</span>
              <span className="ml-1 rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand">
                야간진료 및 주말진료
              </span>
            </div>
            <dl className="flex flex-wrap gap-x-8 gap-y-1.5">
              {HOURS.map((h) => (
                <div key={h.d} className="flex items-center gap-2.5">
                  <dt className="text-[13px] font-semibold text-ink/55">{h.d}</dt>
                  <dd className="text-[14px] font-bold tabular-nums text-ink">{h.t}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* phone */}
          <div className="flex items-center gap-3 bg-white p-6 md:p-7">
            <PhoneIcon className="h-5 w-5 text-brand" />
            <div>
              <p className="text-[12px] font-semibold text-ink/55">전화상담</p>
              <a
                href="tel:0507-1470-2875"
                className="text-[20px] font-extrabold tracking-tight text-ink"
              >
                0507-1470-2875
              </a>
            </div>
          </div>

          {/* actions */}
          <div className="grid grid-cols-2 md:flex">
            <a
              href="#location"
              className="flex flex-col items-center justify-center gap-1.5 bg-ink px-7 py-6 text-white transition-colors hover:bg-ink-deep md:px-9"
            >
              <PinIcon className="h-6 w-6" />
              <span className="text-[14px] font-bold">오시는 길</span>
            </a>
            <a
              href="#consult"
              className="flex flex-col items-center justify-center gap-1.5 bg-brand px-7 py-6 text-white transition-colors hover:bg-brand-dark md:px-9"
            >
              <CalendarIcon className="h-6 w-6" />
              <span className="text-[14px] font-bold">네이버 예약</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

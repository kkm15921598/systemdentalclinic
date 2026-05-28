import Image from "next/image";
import {
  ClockIcon,
  PlayIcon,
  PinIcon,
  PhoneIcon,
  ToothIcon,
} from "./icons";

const HOURS = [
  { d: "평일", t: "09:30 - 19:30" },
  { d: "토요일", t: "09:30 - 14:30" },
  { d: "점심시간", t: "13:00 - 14:30" },
];

export default function Footer() {
  return (
    <>
      {/* 오시는 길 */}
      <section id="location" className="bg-white py-20 md:py-28">
        <div className="wrap">
          <div className="text-center">
            <p className="text-[13px] font-bold tracking-[0.24em] text-brand">
              LOCATION
            </p>
            <h2 className="mt-3 text-[28px] font-extrabold text-ink sm:text-[36px]">
              오시는 길
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {/* hours */}
            <div className="rounded-2xl border border-line bg-soft p-7">
              <div className="mb-5 flex items-center gap-2">
                <ClockIcon className="h-5 w-5 text-brand" />
                <h3 className="text-[17px] font-bold text-ink">진료시간 안내</h3>
              </div>
              <dl className="space-y-3.5">
                {HOURS.map((h) => (
                  <div
                    key={h.d}
                    className="flex items-center justify-between border-b border-line pb-3 last:border-0"
                  >
                    <dt className="text-[14px] font-semibold text-ink/55">{h.d}</dt>
                    <dd className="text-[15px] font-bold tabular-nums text-ink">
                      {h.t}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-[13px] text-ink/45">
                ※ 일요일 및 공휴일은 휴진입니다.
              </p>
            </div>

            {/* video */}
            <figure className="group relative overflow-hidden rounded-2xl">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/youtube.png"
                  alt="시스템치과 찾아오는 방법 영상"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/15" />
                <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand/95 text-white shadow-lg">
                  <PlayIcon className="ml-0.5 h-7 w-7" />
                </span>
              </div>
              <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-[14px] font-semibold text-white">
                시스템치과 위치 &amp; 찾아오는 방법 (을지로입구역 2번 출구)
              </figcaption>
            </figure>

            {/* map */}
            <div className="relative overflow-hidden rounded-2xl border border-line">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/map.png"
                  alt="시스템치과 위치 지도"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 shadow-md backdrop-blur">
                <PinIcon className="h-4 w-4 text-brand" />
                <span className="text-[13px] font-bold text-ink">
                  을지로입구역 2번 출구
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* dark footer */}
      <footer className="bg-ink-deep py-14 text-white/70">
        <div className="wrap grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-white">
                <ToothIcon className="h-5 w-5" />
              </span>
              <span className="leading-none">
                <span className="block text-[19px] font-extrabold text-white">
                  시스템치과
                </span>
                <span className="block text-[10px] font-semibold tracking-[0.22em] text-white/45">
                  SYSTEM DENTAL CLINIC
                </span>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-white/55">
              명동 21년 한자리에서, 정확한 진단과 1:1 맞춤 치료로
              환자 한 분 한 분의 건강한 미소를 책임집니다.
            </p>
          </div>

          <div>
            <h4 className="text-[14px] font-bold text-white">진료시간</h4>
            <ul className="mt-4 space-y-2 text-[14px] text-white/55">
              <li>평일 09:30 - 19:30</li>
              <li>토요일 09:30 - 14:30</li>
              <li>점심 13:00 - 14:30</li>
              <li>일요일 · 공휴일 휴진</li>
            </ul>
          </div>

          <div>
            <h4 className="text-[14px] font-bold text-white">연락처 · 위치</h4>
            <ul className="mt-4 space-y-3 text-[14px] text-white/55">
              <li className="flex items-center gap-2">
                <PhoneIcon className="h-4 w-4 text-brand" />
                <a href="tel:0507-1470-2875" className="hover:text-white">
                  0507-1470-2875
                </a>
              </li>
              <li className="flex items-start gap-2">
                <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                서울특별시 중구 명동 (을지로입구역 2번 출구)
              </li>
            </ul>
          </div>
        </div>

        <div className="wrap mt-12 border-t border-white/10 pt-6 text-[12px] text-white/35">
          © {new Date().getFullYear()} 시스템치과 (SYSTEM DENTAL CLINIC). All rights
          reserved.
        </div>
      </footer>
    </>
  );
}

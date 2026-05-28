import Image from "next/image";
import Reveal from "./Reveal";
import { ArrowRight } from "./icons";

const POINTS = [
  "서울대학교 교수 출신 의료진",
  "구강악안면외과 전문의",
  "통합치의학과 전문의",
];

export default function Doctors() {
  return (
    <section id="doctors" className="bg-soft py-20 md:py-28">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="text-[14px] font-bold tracking-wide text-brand">
            시스템 치과 의료진 소개
          </p>
          <h2 className="mt-3 text-[44px] font-extrabold leading-none tracking-tight text-ink sm:text-[56px]">
            SD <span className="text-brand">Doctor</span>
          </h2>
          <p className="mt-6 max-w-md text-[16px] leading-relaxed text-ink/65 sm:text-[17px]">
            각 분야 전문 의료진이 정확한 진단부터 치료, 사후관리까지
            1:1로 책임지고 진료합니다.
          </p>

          <ul className="mt-7 space-y-2.5">
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[15px] font-semibold text-ink/80">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                {p}
              </li>
            ))}
          </ul>

          <a
            href="#consult"
            className="mt-9 inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-3 text-[15px] font-bold text-ink transition-colors hover:border-brand hover:text-brand"
          >
            자세히보기 <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="relative mx-auto aspect-[786/516] w-full max-w-[560px] overflow-hidden rounded-3xl bg-white shadow-[0_24px_60px_-28px_rgba(0,0,0,0.3)]">
            <Image
              src="/images/doctors.png"
              alt="시스템치과 의료진"
              fill
              sizes="(max-width: 1024px) 90vw, 560px"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-1/2 hidden -translate-x-1/2 rounded-full bg-brand px-7 py-3 text-[14px] font-bold text-white shadow-lg sm:block">
            분야별 전문 의료진 협진 시스템
          </div>
        </Reveal>
      </div>
    </section>
  );
}

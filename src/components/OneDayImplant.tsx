import Reveal from "./Reveal";
import {
  ClockIcon,
  ShieldIcon,
  ToothIcon,
  CheckIcon,
  ArrowRight,
} from "./icons";

const FEATURES = [
  { icon: ClockIcon, label: "하루완성 지향" },
  { icon: ShieldIcon, label: "구강외과 · 통합치의학 전문의" },
  { icon: ToothIcon, label: "1:1 맞춤 치료" },
];

const CHECKS = [
  {
    title: "진단부터 수술, 보철까지 원스톱 진행",
    desc: "디지털 진단으로 치아 상태를 정밀하게 계획하고, 당일 식립부터 기능 회복까지 한 흐름으로 진행합니다.",
  },
  {
    title: "자체 기공소 운영",
    desc: "자체 기공 시스템으로 보철물 제작 과정을 단축해, 비용은 낮추고 더 안전한 진료 서비스를 제공합니다.",
  },
  {
    title: "안정성을 고려한 체계적인 시스템",
    desc: "다년간의 임상 경험과 체계적인 시스템으로 안전하고 예측 가능한 치료 결과를 지향합니다.",
  },
];

export default function OneDayImplant() {
  return (
    <section id="implant" className="relative overflow-hidden bg-ink py-20 text-white md:py-28">
      {/* subtle backdrop */}
      <div className="pointer-events-none absolute -right-32 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-white/[0.03]" />

      <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
        {/* left */}
        <Reveal>
          <p className="text-[14px] font-bold tracking-[0.18em] text-brand">
            One-Day Implant
          </p>
          <h2 className="mt-3 text-[34px] font-extrabold leading-tight tracking-tight sm:text-[42px]">
            원데이 임플란트
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-white/65 sm:text-[18px]">
            당일 즉시 식립을 지향하는
            <br className="hidden sm:block" /> 빠르고 편리한 임플란트
          </p>

          <ul className="mt-12 grid grid-cols-3 gap-4 sm:gap-6">
            {FEATURES.map((f) => (
              <li key={f.label} className="flex flex-col items-center text-center">
                <span className="grid h-20 w-20 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-brand sm:h-24 sm:w-24">
                  <f.icon className="h-9 w-9 sm:h-10 sm:w-10" />
                </span>
                <span className="mt-4 text-[13px] font-semibold leading-snug text-white/85 sm:text-[14px]">
                  {f.label}
                </span>
              </li>
            ))}
          </ul>

          <a
            href="#consult"
            className="mt-12 inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-[15px] font-bold text-white transition-colors hover:border-brand hover:bg-brand"
          >
            자세히보기 <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>

        {/* right */}
        <ul className="flex flex-col justify-center gap-8">
          {CHECKS.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 100}>
              <div className="flex items-center gap-2.5">
                <span className="grid h-6 w-6 place-items-center rounded-md bg-brand text-white">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <span className="text-[13px] font-bold tracking-wide text-brand">
                  Check {i + 1}
                </span>
              </div>
              <h3 className="mt-3 border-l-2 border-brand pl-4 text-[19px] font-bold sm:text-[21px]">
                {c.title}
              </h3>
              <p className="mt-2 pl-4 text-[15px] leading-relaxed text-white/55">
                {c.desc}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

import Image from "next/image";
import Reveal from "./Reveal";
import {
  ScanIcon,
  CubeIcon,
  FactoryIcon,
  ToothIcon,
  RobotIcon,
  ArrowRight,
} from "./icons";

const CARDS = [
  { icon: ScanIcon, title: "3D-CT", desc: "컴퓨터 분석으로 정확한 3차원 진단" },
  { icon: CubeIcon, title: "3D CAD/CAM", desc: "보철물을 정밀하게 설계하고 직접 제작" },
  { icon: FactoryIcon, title: "자체기공소", desc: "자체 기공소를 통한 원활한 임플란트 치료" },
  { icon: ToothIcon, title: "3D 구강스캐너", desc: "본뜨는 과정 대신, 3D로 정밀 구강 스캔" },
  { icon: RobotIcon, title: "3D 치아로봇", desc: "바로 그 자리에서 치아 보철물 제작" },
];

export default function DigitalSystem() {
  return (
    <section id="digital" className="bg-white py-20 md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* left visual */}
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-soft to-white p-8 sm:p-10">
            <div className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_50%_40%,rgba(161,45,46,0.06),transparent_60%)]" />
            <div className="relative mx-auto aspect-[535/660] w-full max-w-[360px]">
              <Image
                src="/images/equipment.png"
                alt="디지털 치과 진단 장비"
                fill
                sizes="(max-width: 1024px) 80vw, 360px"
                className="object-contain"
              />
            </div>
            <div className="relative mt-2">
              <h2 className="text-[34px] font-medium italic leading-none text-brand sm:text-[40px]">
                Digital
              </h2>
              <h2 className="text-[34px] font-extrabold leading-tight tracking-tight text-ink sm:text-[40px]">
                Dental System
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ink/60 sm:text-[16px]">
                첨단 디지털 장비 기반의
                <br />
                빠르고 정교한 치료 시스템
              </p>
              <a
                href="#consult"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-brand px-6 py-3 text-[15px] font-bold text-brand transition-colors hover:bg-brand hover:text-white"
              >
                자세히보기 <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* right cards */}
        <ul className="flex flex-col justify-center gap-4">
          {CARDS.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 80}>
              <div className="group flex items-center gap-5 rounded-2xl border border-line bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-[0_18px_40px_-24px_rgba(161,45,46,0.45)]">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  <c.icon className="h-7 w-7" />
                </span>
                <div className="min-w-0 border-l border-line pl-5">
                  <h3 className="text-[18px] font-bold text-ink">{c.title}</h3>
                  <p className="mt-1 text-[14px] leading-snug text-ink/55">{c.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

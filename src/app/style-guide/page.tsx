import type { Metadata } from "next";
import Link from "next/link";
import {
  ToothIcon,
  PhoneIcon,
  PinIcon,
  ClockIcon,
  CalendarIcon,
  CheckIcon,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  UserIcon,
  PercentIcon,
  GiftIcon,
  ScanIcon,
  CubeIcon,
  RobotIcon,
  FactoryIcon,
  ShieldIcon,
  PlayIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "디자인 시스템 | 시스템치과",
  description: "시스템치과 홈페이지 디자인 시스템 가이드",
};

const COLORS = [
  { name: "Brand", varName: "--color-brand", hex: "#A12D2E", use: "주요 버튼 · 강조 · 레드 섹션", on: "white" },
  { name: "Brand Dark", varName: "--color-brand-dark", hex: "#87211F", use: "호버 상태", on: "white" },
  { name: "Brand Soft", varName: "--color-brand-soft", hex: "#F7ECEC", use: "아이콘 타일 배경", on: "ink" },
  { name: "Ink", varName: "--color-ink", hex: "#2B2A29", use: "본문 텍스트 · 다크 섹션", on: "white" },
  { name: "Ink Deep", varName: "--color-ink-deep", hex: "#1C1B1A", use: "푸터 · 히어로 오버레이", on: "white" },
  { name: "Soft", varName: "--color-soft", hex: "#F4F3F2", use: "섹션 배경(라이트)", on: "ink" },
  { name: "Line", varName: "--color-line", hex: "#E6E4E2", use: "테두리 · 구분선", on: "ink" },
  { name: "White", varName: "—", hex: "#FFFFFF", use: "기본 배경", on: "ink" },
];

const ICONS = [
  { C: ToothIcon, n: "Tooth" },
  { C: PhoneIcon, n: "Phone" },
  { C: PinIcon, n: "Pin" },
  { C: ClockIcon, n: "Clock" },
  { C: CalendarIcon, n: "Calendar" },
  { C: CheckIcon, n: "Check" },
  { C: ArrowRight, n: "ArrowRight" },
  { C: ChevronLeft, n: "ChevronLeft" },
  { C: ChevronRight, n: "ChevronRight" },
  { C: UserIcon, n: "User" },
  { C: PercentIcon, n: "Percent" },
  { C: GiftIcon, n: "Gift" },
  { C: ScanIcon, n: "Scan" },
  { C: CubeIcon, n: "Cube" },
  { C: RobotIcon, n: "Robot" },
  { C: FactoryIcon, n: "Factory" },
  { C: ShieldIcon, n: "Shield" },
  { C: PlayIcon, n: "Play" },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-12">
      <h2 className="mb-8 text-[22px] font-extrabold text-ink">{title}</h2>
      {children}
    </section>
  );
}

export default function StyleGuide() {
  return (
    <main className="bg-white">
      {/* header */}
      <div className="bg-ink-deep py-16 text-white">
        <div className="wrap">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center bg-brand text-[13px] font-extrabold tracking-tight text-white">
              SD
            </span>
            <span className="text-[13px] font-bold tracking-[0.22em] text-white/60">
              SYSTEM DENTAL CLINIC
            </span>
          </div>
          <h1 className="mt-5 text-[34px] font-extrabold sm:text-[44px]">
            디자인 시스템 가이드
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/60">
            시스템치과 홈페이지에 사용된 색상 · 타이포그래피 · 버튼 · 컴포넌트 ·
            아이콘을 정리한 리빙 스타일가이드입니다. 실제 코드 토큰과 동기화됩니다.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 border border-white/25 px-5 py-2.5 text-[14px] font-bold transition-colors hover:bg-white/10"
          >
            <ChevronLeft className="h-4 w-4" /> 홈으로 돌아가기
          </Link>
        </div>
      </div>

      <div className="wrap">
        {/* Colors */}
        <Section title="01 · 컬러 (Color)">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {COLORS.map((c) => (
              <div key={c.name} className="overflow-hidden border border-line">
                <div
                  className="flex h-24 items-end p-3"
                  style={{
                    background: c.hex,
                    color: c.on === "white" ? "#fff" : "#2B2A29",
                  }}
                >
                  <span className="text-[13px] font-bold">{c.name}</span>
                </div>
                <div className="p-3">
                  <p className="font-mono text-[12px] font-bold text-ink">{c.hex}</p>
                  <p className="mt-0.5 font-mono text-[10px] text-ink/40">{c.varName}</p>
                  <p className="mt-1.5 text-[11px] leading-snug text-ink/55">{c.use}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Typography */}
        <Section title="02 · 타이포그래피 (Typography)">
          <p className="mb-6 text-[13px] text-ink/50">
            서체 : A2Z (에이투지체) — 한글/영문 공용 · 폴백 Pretendard
          </p>
          <div className="space-y-4">
            <TypeRow label="Display / 56" cls="text-[56px] font-extrabold leading-none">
              명동 21년 한자리에
            </TypeRow>
            <TypeRow label="H2 / 40" cls="text-[40px] font-extrabold">
              눈으로 확인하는 치료 변화
            </TypeRow>
            <TypeRow label="H3 / 21" cls="text-[21px] font-bold">
              진단부터 수술, 보철까지 원스톱 진행
            </TypeRow>
            <TypeRow label="Body / 16" cls="text-[16px] text-ink/70">
              첨단 디지털 장비 기반의 빠르고 정교한 치료 시스템을 제공합니다.
            </TypeRow>
            <TypeRow label="Caption / 13" cls="text-[13px] text-ink/50">
              ※ 치료 결과는 개인에 따라 차이가 있을 수 있습니다.
            </TypeRow>
            <TypeRow label="Eyebrow / 13" cls="text-[13px] font-bold tracking-[0.24em] text-brand">
              SPECIAL EVENT
            </TypeRow>
          </div>
        </Section>

        {/* Buttons */}
        <Section title="03 · 버튼 (Button)">
          <p className="mb-6 text-[13px] text-ink/50">
            모든 버튼·카드는 <b className="text-ink">직각(모서리 0)</b> — 병원 시안의 각진 톤을 따릅니다.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button className="bg-brand px-6 py-3 text-[15px] font-bold text-white">
              Primary · 상담예약
            </button>
            <button className="inline-flex items-center gap-2 border border-brand px-6 py-3 text-[15px] font-bold text-brand">
              Outline · 자세히보기 <ArrowRight className="h-4 w-4" />
            </button>
            <button className="bg-ink px-6 py-3 text-[15px] font-bold text-white">
              Dark · 오시는 길
            </button>
            <button className="inline-flex items-center gap-2 border border-white/25 bg-ink px-6 py-3 text-[15px] font-bold text-white">
              On-dark Outline
            </button>
          </div>
        </Section>

        {/* Components */}
        <Section title="04 · 컴포넌트 (Components)">
          <div className="grid gap-6 md:grid-cols-3">
            {/* feature card */}
            <div className="flex items-center gap-5 border border-line border-l-[3px] border-l-brand bg-white p-5">
              <span className="grid h-14 w-14 shrink-0 place-items-center bg-brand-soft text-brand">
                <ScanIcon className="h-7 w-7" />
              </span>
              <div className="border-l border-line pl-5">
                <h3 className="text-[18px] font-bold text-ink">3D-CT</h3>
                <p className="mt-1 text-[14px] text-ink/55">컴퓨터 분석으로 정확한 3차원 진단</p>
              </div>
            </div>

            {/* badge + chips */}
            <div className="border border-line bg-white p-5">
              <div className="flex flex-wrap gap-2">
                <span className="bg-brand-soft px-3 py-1 text-[12px] font-semibold text-brand">
                  야간진료
                </span>
                <span className="bg-brand px-3 py-1 text-[12px] font-bold text-white">
                  AFTER
                </span>
                <span className="bg-ink px-3 py-1 text-[12px] font-bold text-white">
                  BEFORE
                </span>
              </div>
              <span className="mt-4 inline-flex items-center gap-2 border border-white/30 bg-ink px-4 py-1.5 text-[12px] font-semibold text-white">
                SYSTEM DENTAL CLINIC · 명동
              </span>
            </div>

            {/* input */}
            <div className="border border-line bg-white p-5">
              <label className="mb-1.5 block text-[14px] font-semibold text-ink">
                이름<span className="ml-0.5 text-brand">*</span>
              </label>
              <input className="dental-input" placeholder="성함을 입력해 주세요" />
            </div>
          </div>
        </Section>

        {/* Icons */}
        <Section title="05 · 아이콘 (Icons)">
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {ICONS.map(({ C, n }) => (
              <div
                key={n}
                className="flex flex-col items-center gap-2 border border-line py-5 text-ink"
              >
                <C className="h-7 w-7 text-brand" />
                <span className="text-[11px] text-ink/55">{n}</span>
              </div>
            ))}
          </div>
        </Section>

        {/* Spacing */}
        <Section title="06 · 레이아웃 · 간격 (Layout)">
          <ul className="space-y-2 text-[14px] text-ink/70">
            <li>· 콘텐츠 최대 너비 : <b className="text-ink">1240px</b> (.wrap, 좌우 패딩 24px / 모바일 18px)</li>
            <li>· 섹션 상하 여백 : <b className="text-ink">py-20</b> (모바일) → <b className="text-ink">py-28</b> (md 이상)</li>
            <li>· 반응형 분기 : 모바일 기본 → <b className="text-ink">sm 640</b> · <b className="text-ink">lg 1024</b></li>
            <li>· 모서리 : <b className="text-ink">직각 (radius 0)</b> — 카드·버튼·이미지 모두 각짐</li>
            <li>· 원형은 예외 : 아이콘 배지 · 슬라이더 핸들 · 재생 버튼만 원형</li>
          </ul>
        </Section>

        <div className="py-12 text-[12px] text-ink/40">
          © {new Date().getFullYear()} 시스템치과 디자인 시스템.
        </div>
      </div>
    </main>
  );
}

function TypeRow({
  label,
  cls,
  children,
}: {
  label: string;
  cls: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid items-baseline gap-2 border-b border-line/70 pb-4 sm:grid-cols-[140px_1fr]">
      <span className="font-mono text-[12px] text-ink/40">{label}</span>
      <span className={cls}>{children}</span>
    </div>
  );
}

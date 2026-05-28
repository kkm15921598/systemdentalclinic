"use client";

import { useState } from "react";
import {
  UserIcon,
  PercentIcon,
  ToothIcon,
  GiftIcon,
  CalendarIcon,
  ArrowRight,
  CheckIcon,
} from "./icons";

const INFO = [
  { icon: UserIcon, label: "참여 대상", value: "임플란트 시술이 필요한 건강한 성인 누구나" },
  { icon: PercentIcon, label: "할인 대상", value: "만 40세 이상" },
  { icon: ToothIcon, label: "시술 부분", value: "임플란트 (국내 정품)" },
  { icon: GiftIcon, label: "시술 혜택", value: "임플란트 비용 할인 · 무이자 3~10개월 가능" },
  { icon: CalendarIcon, label: "혜택 기간", value: "2026년 3월 31일까지" },
  { icon: GiftIcon, label: "참여 혜택", value: "상담 신청 후 방문 시 당일 추가 할인 적용" },
];

export default function EventConsult() {
  const [done, setDone] = useState(false);
  const [agree, setAgree] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agree) return;
    setDone(true);
  };

  return (
    <section id="event" className="border-t-4 border-brand bg-soft py-20 md:py-28">
      <div className="wrap">
        {/* heading */}
        <div className="text-center">
          <p className="text-[13px] font-bold tracking-[0.24em] text-brand">
            SPECIAL EVENT
          </p>
          <h2 className="mt-3 text-[28px] font-extrabold leading-tight text-ink sm:text-[40px]">
            임플란트 최대 <span className="text-brand">49%</span> 할인 이벤트
          </h2>
          <p className="mt-4 text-[15px] text-ink/60 sm:text-[17px]">
            홈페이지 신청자 한정, 국내 정품 임플란트 할인 혜택
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_460px] lg:gap-16">
          {/* info list */}
          <ul className="grid gap-7 self-center sm:grid-cols-2 lg:grid-cols-1">
            {INFO.map((it) => (
              <li key={it.label} className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-brand shadow-sm">
                  <it.icon className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-[15px] font-bold text-ink">{it.label}</p>
                  <p className="mt-0.5 text-[14px] leading-snug text-ink/60">
                    {it.value}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          {/* form card */}
          <div id="consult" className="relative scroll-mt-28 rounded-3xl bg-white p-7 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.3)] sm:p-9">
            <span className="absolute -top-7 left-1/2 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full bg-brand text-white shadow-lg">
              <ToothIcon className="h-7 w-7" />
            </span>

            {done ? (
              <div className="flex flex-col items-center py-12 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-soft text-brand">
                  <CheckIcon className="h-8 w-8" />
                </span>
                <h3 className="mt-5 text-[20px] font-bold text-ink">
                  상담 신청이 접수되었습니다
                </h3>
                <p className="mt-2 text-[14px] text-ink/60">
                  입력해 주신 연락처로 빠르게 연락드리겠습니다.
                </p>
                <button
                  type="button"
                  onClick={() => setDone(false)}
                  className="mt-6 rounded-full border border-line px-5 py-2.5 text-[14px] font-bold text-ink"
                >
                  다시 신청하기
                </button>
              </div>
            ) : (
              <>
                <h3 className="mt-3 text-center text-[20px] font-extrabold text-ink sm:text-[22px]">
                  임플란트 할인 혜택 상담 신청
                </h3>
                <form onSubmit={onSubmit} className="mt-6 space-y-4">
                  <Field label="이름" required>
                    <input
                      required
                      type="text"
                      placeholder="성함을 입력해 주세요"
                      className="dental-input"
                    />
                  </Field>
                  <Field label="연락처" required>
                    <input
                      required
                      type="tel"
                      placeholder="연락처를 입력해 주세요"
                      className="dental-input"
                    />
                  </Field>
                  <Field label="상담 내용" required>
                    <textarea
                      required
                      rows={3}
                      placeholder="궁금하신 내용을 입력해 주세요"
                      className="dental-input resize-none"
                    />
                  </Field>
                  <Field label="전화 상담 가능 시간">
                    <input
                      type="text"
                      placeholder="통화 가능한 시간을 입력해 주세요"
                      className="dental-input"
                    />
                  </Field>

                  <label className="flex items-start gap-2.5 pt-1 text-[13px] text-ink/65">
                    <input
                      type="checkbox"
                      checked={agree}
                      onChange={(e) => setAgree(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[var(--color-brand)]"
                    />
                    <span>
                      <b className="font-bold text-brand">[필수]</b> 개인정보 수집 및
                      이용에 동의합니다.
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={!agree}
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-4 text-[16px] font-bold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    혜택 상담 신청하기 <ArrowRight className="h-5 w-5" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[14px] font-semibold text-ink">
        {label}
        {required && <span className="ml-0.5 text-brand">*</span>}
      </span>
      {children}
    </label>
  );
}

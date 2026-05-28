"use client";

import { useEffect, useState } from "react";
import { ToothIcon, PhoneIcon, MenuIcon, CloseIcon } from "./icons";

const NAV = [
  { label: "치과소개", href: "#doctors" },
  { label: "임플란트", href: "#implant" },
  { label: "심미보철", href: "#beforeafter" },
  { label: "일반진료", href: "#event" },
  { label: "디지털진료시스템", href: "#digital" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-white/95 backdrop-blur shadow-[0_1px_0_rgba(0,0,0,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div className="wrap flex h-[76px] items-center justify-between">
        {/* Logo */}
        <a href="#top" className="flex items-center gap-2.5" aria-label="시스템치과 홈">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-white">
            <ToothIcon className="h-5 w-5" />
          </span>
          <span className="leading-none">
            <span
              className={`block text-[20px] font-extrabold tracking-tight ${
                solid ? "text-ink" : "text-white"
              }`}
            >
              시스템치과
            </span>
            <span
              className={`block text-[10px] font-semibold tracking-[0.22em] ${
                solid ? "text-brand" : "text-white/70"
              }`}
            >
              SYSTEM DENTAL CLINIC
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={`text-[15px] font-semibold transition-colors hover:text-brand ${
                solid ? "text-ink/80" : "text-white/90"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="tel:0507-1470-2875"
            className={`flex items-center gap-2 text-[15px] font-bold ${
              solid ? "text-ink" : "text-white"
            }`}
          >
            <PhoneIcon className="h-4 w-4 text-brand" />
            0507-1470-2875
          </a>
          <a
            href="#consult"
            className="rounded-full bg-brand px-5 py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-brand-dark"
          >
            상담예약
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`lg:hidden ${solid ? "text-ink" : "text-white"}`}
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
        >
          {open ? <CloseIcon className="h-7 w-7" /> : <MenuIcon className="h-7 w-7" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden border-t border-line bg-white transition-[max-height] duration-300 ${
          open ? "max-h-[420px]" : "max-h-0"
        }`}
      >
        <nav className="wrap flex flex-col py-2">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="border-b border-line/70 py-3.5 text-[16px] font-semibold text-ink"
            >
              {n.label}
            </a>
          ))}
          <div className="flex gap-3 py-4">
            <a
              href="tel:0507-1470-2875"
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-line py-3 text-[15px] font-bold text-ink"
            >
              <PhoneIcon className="h-4 w-4 text-brand" /> 전화상담
            </a>
            <a
              href="#consult"
              onClick={() => setOpen(false)}
              className="flex-1 rounded-full bg-brand py-3 text-center text-[15px] font-bold text-white"
            >
              상담예약
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

# 시스템치과 디자인 시스템

홈 메인에 사용된 디자인 토큰과 컴포넌트 규칙입니다.
실시간 가이드는 개발 서버에서 **`/style-guide`** 로 확인하세요.

---

## 1. 컬러

| 토큰 | HEX | 용도 |
|------|------|------|
| `--color-brand` | `#A12D2E` | 주요 버튼 · 강조 · 레드 섹션 배경 |
| `--color-brand-dark` | `#87211F` | 버튼 호버 |
| `--color-brand-soft` | `#F7ECEC` | 아이콘 타일 배경 |
| `--color-ink` | `#2B2A29` | 본문 텍스트 · 다크 섹션 배경 |
| `--color-ink-deep` | `#1C1B1A` | 푸터 · 히어로 오버레이 |
| `--color-soft` | `#F4F3F2` | 라이트 섹션 배경 |
| `--color-line` | `#E6E4E2` | 테두리 · 구분선 |
| `#FFFFFF` | `#FFFFFF` | 기본 배경 |

토큰은 `src/app/globals.css` 의 `@theme` 블록에 정의되어 있으며,
Tailwind 유틸(`bg-brand`, `text-ink`, `border-line` 등)로 바로 사용합니다.

## 2. 타이포그래피

- 서체: **A2Z (에이투지체)** — `public/fonts/` 셀프호스팅(woff2, weight 400~800), 폴백 Pretendard → system-ui
- Display 56 / H2 40 / H3 21 / Body 16 / Caption 13 / Eyebrow 13(자간 0.24em, 브랜드 컬러)
- 기본 자간 `-0.01em`, 굵기는 `font-extrabold`(제목) · `font-bold` · `font-semibold` 위주

## 3. 버튼

> 병원 시안 톤에 맞춰 **모든 버튼은 직각(모서리 0)**.

| 종류 | 스타일 |
|------|--------|
| Primary | `bg-brand text-white` (호버 `bg-brand-dark`) |
| Outline | `border border-brand text-brand` (호버 채움) |
| Dark | `bg-ink text-white` |
| On-dark Outline | `border-white/25 text-white` |

## 4. 컴포넌트

- **카드**: `border border-line bg-white` (직각), 호버 시 살짝 떠오르며 그림자
- **Digital 카드**: 좌측 `border-l-[3px] border-l-brand` 빨간 라인 + 정사각 아이콘 타일
- **아이콘 타일**: `bg-brand-soft text-brand` 정사각 (44~56px)
- **칩/뱃지**: 직각 작은 라벨 (야간진료, BEFORE/AFTER 등)
- **폼 인풋**: `.dental-input` 직각, 포커스 시 브랜드 컬러 링
- **로고**: 빨간 정사각 `SD` 마크 + `시스템치과` / `SYSTEM DENTAL CLINIC`

## 5. 레이아웃 · 반응형

- 콘텐츠 폭: `.wrap` = max **1240px**, 좌우 패딩 24px(모바일 18px)
- 섹션 여백: `py-20` (모바일) → `py-28` (md+)
- 브레이크포인트: 모바일 기본 → `sm 640` → `lg 1024`
- **모서리: 직각(radius 0)** — 카드·버튼·이미지·인풋 모두 각짐. 원형은 아이콘 배지·슬라이더 핸들·재생 버튼만 예외
- 섹션 배경은 라이트(soft/white) ↔ 다크(ink) ↔ 레드(brand) 를 교차해 리듬 생성

## 6. 아이콘

`src/components/icons.tsx` 에 라인 스타일 SVG 세트로 관리
(Tooth, Phone, Pin, Clock, Calendar, Check, Arrow, Chevron, User, Percent,
Gift, Scan, Cube, Robot, Factory, Shield, Play).

## 7. 모션

- 스크롤 진입 시 `Reveal` 컴포넌트로 fade-up (`IntersectionObserver`)
- `prefers-reduced-motion` 존중 (애니메이션 비활성화)

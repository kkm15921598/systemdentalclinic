# 시스템치과 (SYSTEM DENTAL CLINIC)

명동 시스템치과 홈페이지 리뉴얼 프로젝트. 피그마 디자인 기반의 반응형 홈 메인.

## 기술 스택

- **Next.js 16** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS v4** (디자인 토큰은 `src/app/globals.css` 의 `@theme`)
- 서체: **Pretendard**

## 실행

```bash
npm install
npm run dev
```

→ http://localhost:3000

```bash
npm run build && npm run start   # 프로덕션
```

## 구조

```
src/
  app/
    page.tsx          # 홈 메인 (섹션 조립)
    layout.tsx        # 루트 레이아웃 · 메타데이터
    globals.css       # 디자인 토큰 · 글로벌 스타일
    style-guide/      # 디자인 시스템 가이드 페이지 (/style-guide)
  components/
    Header.tsx        # 반응형 헤더 + 모바일 드로어
    Hero.tsx          # 히어로 + 진료정보 바
    Doctors.tsx       # SD Doctor 의료진
    OneDayImplant.tsx # 원데이 임플란트 (다크)
    DigitalSystem.tsx # Digital Dental System
    BeforeAfter.tsx   # 치료 변화 비교 슬라이더
    EventConsult.tsx  # 이벤트 + 상담 신청 폼
    Footer.tsx        # 오시는 길 + 푸터
    icons.tsx         # SVG 아이콘 세트
    Reveal.tsx        # 스크롤 진입 애니메이션
public/images/        # 디자인에서 추출한 사진 에셋
design-reference/     # 원본 피그마 디자인 PNG (참고용)
```

## 디자인 시스템

[`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) 참고. 실시간 가이드는 `/style-guide`.

## 배포

[Vercel](https://vercel.com) 연결 권장 — GitHub 저장소를 import 하면 자동 빌드/배포됩니다.

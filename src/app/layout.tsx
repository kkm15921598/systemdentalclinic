import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "시스템치과 | 정확한 진단과 1:1 맞춤 치료",
  description:
    "디지털 장비 기반의 정밀 진단과 풍부한 임상 경험. 시스템치과는 환자 한 분 한 분께 정확하고 믿을 수 있는 치료를 약속합니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-ink">
        {children}
      </body>
    </html>
  );
}

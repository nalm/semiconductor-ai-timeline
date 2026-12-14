import Script from "next/script";
import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const mono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "반도체 × AI 발전 타임라인 — 문제, 해결, 그리고 다음 문제",
  description:
    "트랜지스터부터 HBM·LLM까지, 반도체와 AI가 각 시대의 문제를 어떻게 해결하고 새로운 병목을 낳았는지 한눈에 보는 블루프린트 타임라인.",
  keywords: [
    "반도체",
    "AI 반도체",
    "트랜지스터",
    "무어의 법칙",
    "GPU",
    "HBM",
    "Transformer",
    "NVIDIA",
    "삼성전자",
    "SK하이닉스",
    "TSMC",
  ],
  authors: [{ name: "nalm" }],
  openGraph: {
    title: "반도체 × AI 발전 타임라인",
    description:
      "문제 → 원리 → 해결 → 다음 문제. 반도체·AI 발전의 인과적 연쇄를 한눈에.",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={mono.variable}>
      <body>
        {/* Pretendard (한국어 본문) — CDN 로드, 실패 시 시스템 한글 폰트로 폴백 */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
          precedence="default"
        />
        {children}
      <Script src="/public-project-analytics.js" strategy="lazyOnload" /></body>
    </html>
  );
}

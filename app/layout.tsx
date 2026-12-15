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
  title: "반도체 × AI 발전 타임라인",
  description: "트랜지스터에서 HBM·LLM까지, 문제와 해결, 새로운 병목의 흐름을 따라갑니다.",
  alternates: {
    canonical: "https://semiconductor-ai-timeline.vercel.app/",
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "nalm",
    url: "https://semiconductor-ai-timeline.vercel.app/",
    title: "반도체 × AI 발전 타임라인",
    description: "트랜지스터에서 HBM·LLM까지, 문제와 해결, 새로운 병목의 흐름을 따라갑니다.",
    images: [{"url": "https://www.nalm.info/assets/work-og/semiconductor-ai.png", "alt": "반도체 × AI 발전 타임라인"}],
  },
  twitter: {
    card: "summary_large_image",
    title: "반도체 × AI 발전 타임라인",
    description: "트랜지스터에서 HBM·LLM까지, 문제와 해결, 새로운 병목의 흐름을 따라갑니다.",
    images: ["https://www.nalm.info/assets/work-og/semiconductor-ai.png"],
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

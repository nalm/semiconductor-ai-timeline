# 반도체 × AI 발전 타임라인

> **문제를 해결하면, 새로운 문제가 시작된다.**
> 트랜지스터에서 HBM·LLM까지, 반도체와 AI 발전의 인과적 연쇄를 한눈에 보는 블루프린트(설계도) 스타일 인포그래픽.

각 시대는 **문제 → 원리(현상) → 해결 → 부상한 인물·기업 → ↓ 다음 문제** 의 구조로 표현되며,
한 시대의 *다음 문제*가 곧 다음 시대의 *문제*가 되도록 한 줄의 사슬로 이어져 있습니다.

## 시대 노드 (11개)

| 시기 | 시대 | 핵심 |
|------|------|------|
| 1947 | 트랜지스터의 탄생 | 진공관 → 고체 스위치 (Bell Labs) |
| 1958–59 | 집적회로 (IC) | Tyranny of Numbers → 단일 칩 집적 |
| 1965–2004 | 무어의 법칙 & Dennard Scaling | 미세화 = 성능·경제성 |
| 2005–2011 | 멀티코어 & 파워월 | 전력 벽 → 코어 병렬화 |
| 2006–2011 | GPU · CUDA 부상 | GPGPU 개방 (NVIDIA) |
| 2012 | 딥러닝 빅뱅 | AlexNet, GPU 기반 학습 |
| 2013–2016 | HBM 등장 | Memory Wall 돌파 (TSV 적층) |
| 2017 | Transformer 혁명 | self-attention, 병렬 학습 |
| 2018–2022 | 분산 학습 & LLM 시대 | GPU 클러스터, ChatGPT |
| 2023–현재 | 병목 시대 | 칩렛·CoWoS·GAA·HBM4 |
| 다음 | 다음 프런티어 | CFET·아날로그 가속기·광컴퓨팅 |

## 기술 스택

- **Next.js 16** (App Router) + **TypeScript**
- 글로벌 CSS 핸드라이팅 (블루프린트 그리드, CSS 변수)
- 한국어 본문: **Pretendard** (CDN) / 스키매틱 라벨: **IBM Plex Mono** (`next/font`)
- 인터랙션: `IntersectionObserver` 기반 스크롤 리빌 + sticky 시대 퀵네비 (프레임워크 없음)

## 구조

```
app/
  layout.tsx       폰트·메타데이터 (lang="ko")
  page.tsx         Header / JumpNav / Timeline / Footer 조립
  globals.css      블루프린트 테마 전체
components/
  Header / Legend / JumpNav / Timeline / EraNode
data/
  eras.ts          11개 시대 노드 — 콘텐츠의 단일 진실 원천
```

콘텐츠를 바꾸려면 `data/eras.ts`의 배열만 편집하면 됩니다.

## 로컬 실행

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 프로덕션 빌드
npm run start
```

## 자료 출처

내용은 `반도체.md`(반도체·AI 통합 개요)의 용어와 구조를 기반으로 재구성했습니다.

## 배포

[Vercel](https://vercel.com) 에 최적화되어 있으며, 저장소를 연결하면 push 시 자동 배포됩니다.

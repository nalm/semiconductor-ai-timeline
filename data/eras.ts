/* ======================================================================
   반도체 × AI 발전 타임라인 — 시대 데이터
   각 노드의 nextProblem 이 곧 다음 노드의 problem 이 되도록 사슬을 엮었다.
   용어는 원문 반도체.md 를 인용.
   ====================================================================== */

export type Era = {
  /** anchor id (#era-<id>) */
  id: string;
  /** 좌표용 연도 표시 */
  year: string;
  /** 한국어 시대 타이틀 */
  title: string;
  /** 영문 부제(모노 대문자) */
  titleEn: string;
  /** "미래" 노드 스타일 */
  variant?: "future";
  /** 해결해야 할 문제(이전 시대가 남긴 것) */
  problem: string;
  /** 원리 · 현상 */
  principle: string;
  /** 해결 방법 */
  solution: string;
  /** 새롭게 부상한 인물 */
  people: string[];
  /** 새롭게 부상한 기업 */
  companies: string[];
  /** 이 해결이 낳은 다음 문제(→ 다음 시대로 연결) */
  nextProblem: string;
};

export const eras: Era[] = [
  {
    id: "transistor",
    year: "1947",
    title: "트랜지스터의 탄생",
    titleEn: "Birth of the Transistor",
    problem:
      "컴퓨터의 뇌 역할을 한 진공관은 부피가 크고, 느리고, 깨지기 쉬우며 엄청난 열을 냈다. 최초의 범용 컴퓨터 ENIAC은 방 하나를 가득 채운 1만 8천여 개의 진공관으로 동작했다.",
    principle:
      "밴드갭 · 도핑 · p-n 접합. 반도체(게르마늄·실리콘)에 불순물을 미량 첨가하면, 전기장(게이트)으로 전자의 흐름을 켜고 끌 수 있는 고체 스위치가 된다.",
    solution:
      "Bell Labs이 점접합 트랜지스터를 발명. 진공관을 대체하는 소형·저전력·고신뢰 스위치로 전자기기의 소형화가 시작됐다.",
    people: ["존 바딘", "월터 브래튼", "윌리엄 쇼클리"],
    companies: ["Bell Labs"],
    nextProblem:
      "부품 수가 수백·수천 개로 폭증 — 이를 일일이 손으로 납땜해 연결하는 것은 불가능해졌다 (Tyranny of Numbers).",
  },
  {
    id: "ic",
    year: "1958–59",
    title: "집적회로 (IC)",
    titleEn: "Integrated Circuit",
    problem:
      "트랜지스터 폭발로 부품 수가 늘었지만 수동 배선의 한계(Tyranny of Numbers)에 걸려 신뢰성은 떨어지고 비용은 폭등했다.",
    principle:
      "평판 공정 · 리소그래피 · 식각 · 증착. 트랜지스터와 배선을 하나의 반도체 기판 위에 한꺼번에 새겨 만든다.",
    solution:
      "킬비의 하이브리드 IC와 노이스의 평면형 단일 칩 IC. 부품과 배선을 단일 실리콘 칩에 집적해 '납땜 없는' 대량 생산의 시대를 열었다.",
    people: ["잭 킬비", "로버트 노이스"],
    companies: ["Texas Instruments", "Fairchild Semiconductor"],
    nextProblem:
      "“칩에 얼마나 많은 트랜지스터를, 얼마나 잘게 새겨 넣을 수 있는가” — 집적의 방향과 속도를 가늠할 관측이 필요해졌다.",
  },
  {
    id: "moore",
    year: "1965–2004",
    title: "무어의 법칙 & Dennard Scaling",
    titleEn: "Moore's Law & Dennard Scaling",
    problem: "집적의 방향성과 속도를 예측할 경험칙이 필요했다.",
    principle:
      "무어의 법칙 — 트랜지스터 수가 약 2년마다 2배. Dennard Scaling — 칩이 작아져도 전압을 함께 낮추면 면적당 전력 소모는 일정하게 유지된다.",
    solution:
      "미세화(축소)가 곧 성능이자 경제성. 매 세대 클럭은 올리고 칩은 싸지며, PC와 서버 시대가 폭발적으로 성장했다.",
    people: ["고든 무어", "로버트 데나드"],
    companies: ["Intel", "AMD"],
    nextProblem:
      "2004년경 전압을 더 내리지 못해 Dennard Scaling이 붕괴. 클럭을 올리면 누설 전류와 발열이 폭증해 '전력 벽(Power Wall)'에 부딪혔고 클럭 속도는 정체됐다 (Dark Silicon).",
  },
  {
    id: "multicore",
    year: "2005–2011",
    title: "멀티코어 전환 & 파워월",
    titleEn: "Multicore & The Power Wall",
    problem:
      "단일 코어의 클럭을 더 올리지 못하게 만든 전력 벽. 빈도를 올려 성능을 끌어올리던 시대가 멈췄다.",
    principle:
      "전력은 클럭(주파수)에 대략 세제곱에 비례. 그래서 빈도를 올리는 대신 코어를 여러 개 병렬로 늘려 총 처리량(스루풋)을 키운다.",
    solution:
      "듀얼·쿼드코어 CPU로의 전환. 순차 로직에 강했던 CPU는 이제 병렬 소프트웨어의 시대로 진입했다.",
    people: ["산업 전반의 아키텍처 전환"],
    companies: ["Intel", "AMD"],
    nextProblem:
      "CPU는 복잡한 제어 흐름에 특화돼, 그래픽·과학계산 같은 '단순하고 대규모인' 병렬 연산에는 제어 오버헤드가 컸다.",
  },
  {
    id: "gpu",
    year: "2006–2011",
    title: "GPU · CUDA 의 부상",
    titleEn: "GPU & CUDA Rising",
    problem:
      "그래픽과 HPC의 대규모 병렬 연산 수요에, 제어 중심의 CPU는 비효율적이었다.",
    principle:
      "SIMD / SIMT. 수천 개의 단순 코어가 하나의 명령으로 방대한 데이터를 동시에 처리. 그래픽의 픽셀 계산과 수학의 행렬곱이 본질적으로 같다.",
    solution:
      "NVIDIA가 CUDA를 발표해 GPU를 그래픽이 아닌 범용 병렬 연산(GPGPU)으로 개방. GPU가 '그림 그리는 기계'에서 '만능 연산기'로 재탄생했다.",
    people: ["젠슨 황"],
    companies: ["NVIDIA"],
    nextProblem:
      "GPU 연산력은 폭발했지만, 데이터를 공급하는 메모리 대역폭이 따라가지 못해 연산기가 데이터를 기다리는 '메모리 벽(Memory Wall)'이 본격화됐다.",
  },
  {
    id: "alexnet",
    year: "2012",
    title: "딥러닝 빅뱅",
    titleEn: "The Deep Learning Big Bang",
    problem: "오랜 'AI 겨울' 속 기존 알고리즘은 성능 한계에 맞닿아 있었다.",
    principle:
      "딥러닝의 핵심 연산은 행렬곱(MAC). 이는 GPU의 대규모 병렬 구조와 정확히 일치한다.",
    solution:
      "AlexNet이 GPU 2대로 학습돼 ImageNet 이미지 인식 오류율을 파괴적으로 낮췄다. 'GPU로 딥러닝을 학습한다'는 패러다임이 처음 증명됐다.",
    people: ["페이페이 리", "제프리 힌튼", "알렉스 크리제프스키"],
    companies: ["ImageNet (학계)", "NVIDIA"],
    nextProblem:
      "모델이 커질수록 가중치를 읽어오는 메모리 대역폭 병목이 심해져, GPU가 제 성능을 내지 못했다.",
  },
  {
    id: "hbm",
    year: "2013–2016",
    title: "HBM 등장 · Memory Wall 돌파",
    titleEn: "HBM vs. The Memory Wall",
    problem:
      "GDDR은 속도는 높지만 칩 바깥으로 빠져나가는 핀 수가 많아 전력 소모가 크고, 핀 수 한계로 대역폭 확장에 한계가 왔다.",
    principle:
      "낮은 클럭 · 넓은 버스. TSV(실리콘 관통 배선)로 DRAM 다이를 수직 적층하고 수천 개의 와이드 I/O로 한 번에 보낸다. 좁은 길을 빨리 가는 대신, 아주 넓은 길을 느리게 가는 것.",
    solution:
      "HBM. 압도적 대역폭에 전력은 줄이고, GPU와 한 패키지에 나란히 배치(2.5D · 인터포저)해 연산기 활용도(utilization)를 끌어올렸다.",
    people: ["메모리·패키징 엔지니어링"],
    companies: ["SK하이닉스", "AMD", "NVIDIA"],
    nextProblem:
      "당시 주류 모델(RNN/LSTM)은 순차 처리라 병렬화가 어렵고, 긴 문맥을 다루는 데 한계가 있었다.",
  },
  {
    id: "transformer",
    year: "2017",
    title: "Transformer 혁명",
    titleEn: "The Transformer Revolution",
    problem:
      "RNN/LSTM 은 순차적으로 처리해 병렬화와 긴 문맥 파악에 한계가 있었다.",
    principle:
      "self-attention. 시퀀스 안의 모든 토큰 쌍 사이 관계를 한 번에(병렬로) 계산해 문맥을 파악한다. 이는 대규모 행렬곱이라 GPU에 최적화돼 있다.",
    solution:
      "“Attention is All You Need.” 어텐션으로 인코더·디코더를 통합한 Transformer. 병렬 학습이 가능해지자 '모델을 키울수록 성능이 좋아진다'는 스케일링 법칙이 발견됐다.",
    people: ["아시시 바스와니 등"],
    companies: ["Google"],
    nextProblem:
      "모델이 수십억~수조 파라미터로 거대화하며, 단일 GPU 메모리에 더 이상 담기지 않게 됐다.",
  },
  {
    id: "llm",
    year: "2018–2022",
    title: "분산 학습 인프라 & LLM 시대",
    titleEn: "Scale-out Infrastructure & LLMs",
    problem: "모델이 단일 GPU 메모리 한계를 넘어섰다.",
    principle:
      "병렬화. 서버 안은 NVLink/NVSwitch 로, 서버 사이는 InfiniBand 로 묶어 수만 GPU를 하나의 컴퓨터처럼. 데이터·텐서·파이프라인 병렬로 모델을 쪼개 학습한다.",
    solution:
      "GPU 클러스터 + CUDA/NCCL/cuDNN 생태계. GPT-3(2020)·ChatGPT(2022)가 LLM 시대를 열었고, AI의 단위는 '칩'이 아닌 '데이터센터'가 됐다.",
    people: ["샘 알트만", "젠슨 황"],
    companies: ["OpenAI", "NVIDIA"],
    nextProblem:
      "수억 명이 쓰는 '추론' 비용이 학습 비용을 추월. KV cache 폭증, 전력·열, 그리고 비용 병목이 동시에 터졌다.",
  },
  {
    id: "bottleneck",
    year: "2023–현재",
    title: "병목 시대 & 시스템 최적화",
    titleEn: "The Bottleneck Era & System Optimization",
    problem:
      "메모리(대역폭·용량) · 전력 · 제조의 다중 병목이 동시에 나타났다.",
    principle:
      "단순 미세화에서 '시스템·패키징 최적화'로 전환. 칩렛(chiplet)으로 쪼개고 이종집적으로 조립해 최적의 PPA(전력·성능·면적)를 만든다.",
    solution:
      "HBM3E/4, 칩렛 + CoWoS(2.5D/3D)·하이브리드 본딩, GAA 트랜지스터, 백사이드 전원, co-packaged optics, FP8/FP4 양자화로 병목을 하나씩 돌파하는 중이다.",
    people: ["팹리스·메모리·네트워크 생태계 전반"],
    companies: ["NVIDIA", "SK하이닉스", "삼성전자", "TSMC", "AMD", "Broadcom", "Google"],
    nextProblem:
      "미세화는 양자 터널링에, HBM 은 적층 두께와 열에, 데이터센터는 전력 한계에 닿는 물리적 종착지가 다가온다.",
  },
  {
    id: "future",
    year: "다음",
    title: "다음 프런티어",
    titleEn: "The Next Frontier",
    variant: "future",
    problem: "미세화·메모리·전력의 물리적 한계가 종착지로 다가온다.",
    principle:
      "기존 패러다임을 넘어서는 새 구조와 새 물리. 수직 집적, 아날로그 연산, 빛으로 통신하고 연산한다.",
    solution:
      "CFET 구조, 아날로그 AI 가속기(PIM/MRAM/ReRAM), 웨이퍼 스케일 칩, 실리콘 포토닉스·광컴퓨팅, 온디바이스·물리 AI(로봇·자율주행)로 다음 반세기를 설계 중이다.",
    people: ["오픈 경쟁"],
    companies: ["TSMC", "삼성전자", "Intel", "Cerebras", "Google"],
    nextProblem:
      "(열린 질문) 다음 벽은 무엇일까 — 그리고 누가 그 벽을 무너뜨릴 것인가.",
  },
];

import { Legend } from "./Legend";

/** 히어로 — 타이틀 + 도입 + 범례 */
export function Header() {
  return (
    <header className="hero">
      <div className="shell">
        <div className="hero-eyebrow">Blueprint · 반도체 × AI</div>
        <h1 className="hero-title">
          문제를 해결하면,
          <br />
          <span className="accent">새로운 문제</span>가 시작된다
        </h1>
        <p className="hero-sub">The Chain of Compute — Semiconductor × AI</p>
        <p className="hero-lead">
          트랜지스터에서 HBM·LLM까지. 각 시대가 안고 있던 <strong>문제</strong>를 어떤{" "}
          <strong>원리</strong>로 해결했고, 그 해결이 어떤{" "}
          <strong>다음 문제</strong>를 낳았는지를 한 줄의 사슬로 이었습니다.
        </p>
        <div className="hero-rule" />
        <Legend />
      </div>
    </header>
  );
}

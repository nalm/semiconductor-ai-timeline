/** 필드별 색상 키 — 회로 트레이스 색상이 각 항목을 가리킨다 */
const ITEMS = [
  { cls: "solid", color: "var(--c-problem)", label: "문제" },
  { cls: "solid", color: "var(--c-principle)", label: "원리" },
  { cls: "solid", color: "var(--c-solution)", label: "해결" },
  { cls: "solid", color: "var(--c-key)", label: "주역" },
  { cls: "dashed", color: "var(--c-next)", label: "다음 문제" },
] as const;

export function Legend() {
  return (
    <div className="legend">
      {ITEMS.map((it) => (
        <span className="legend-item" key={it.label}>
          <span className={`legend-swatch ${it.cls}`} style={{ color: it.color }} />
          {it.label}
        </span>
      ))}
    </div>
  );
}

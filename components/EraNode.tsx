import type { Era } from "@/data/eras";

/** 시대 카드 한 장 — 문제/원리/해결/주역 을 회로도 패널처럼 표시 */
export function EraNode({ era }: { era: Era }) {
  return (
    <article className="era" id={`era-${era.id}`} data-variant={era.variant}>
      <span className="era-node" />
      <div className="era-card">
        <header className="era-head">
          <div className="era-title-block">
            <h2 className="era-title">{era.title}</h2>
            <span className="era-title-en">{era.titleEn}</span>
          </div>
          <span className="era-year">{era.year}</span>
        </header>

        <dl className="era-fields">
          <div className="field field--problem">
            <dt className="field-label">문제 · Problem</dt>
            <dd className="field-value">{era.problem}</dd>
          </div>
          <div className="field field--principle">
            <dt className="field-label">원리 · Principle</dt>
            <dd className="field-value">{era.principle}</dd>
          </div>
          <div className="field field--solution">
            <dt className="field-label">해결 · Solution</dt>
            <dd className="field-value">{era.solution}</dd>
          </div>
          <div className="field field--actors">
            <dt className="field-label">주역 · Key Players</dt>
            <dd className="field-value">
              <ul className="chips" aria-label="부상한 기업·인물">
                {era.companies.map((c) => (
                  <li key={c} className="tag-co">
                    {c}
                  </li>
                ))}
                {era.people.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

"use client";

import { useEffect, useRef } from "react";
import type { Era } from "@/data/eras";
import { EraNode } from "./EraNode";

/**
 * 시대 카드들을 세로 스키매틱 spine 으로 이어 렌더.
 * 각 카드와 커넥터는 뷰포트 진입 시(is-visible) 페이드인.
 */
export function Timeline({ eras }: { eras: Era[] }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const targets = root.querySelectorAll<HTMLElement>(".era, .connector");

    if (!("IntersectionObserver" in window)) {
      targets.forEach((t) => t.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.06 },
    );

    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <div className="timeline" ref={rootRef}>
      {eras.map((era, i) => (
        <div className="era-wrap" key={era.id}>
          <EraNode era={era} />

          {i < eras.length - 1 && (
            <div className="connector" aria-hidden="true">
              <div className="connector-wire" />
              <div className="connector-label">↓ 다음 문제 · Next</div>
              <div className="connector-text">
                <strong>{era.nextProblem}</strong>
              </div>
              <div className="connector-wire" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

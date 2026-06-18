"use client";

import { useEffect, useState } from "react";
import type { Era } from "@/data/eras";

/** sticky 시대 퀵네비 — 연도 필 클릭으로 이동, 스크롤에 따라 활성 강조 */
export function JumpNav({ eras }: { eras: Era[] }) {
  const [active, setActive] = useState(eras[0]?.id ?? "");

  useEffect(() => {
    const sections = eras
      .map((e) => document.getElementById(`era-${e.id}`))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          );
        if (visible[0]) {
          setActive(visible[0].target.id.replace(/^era-/, ""));
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [eras]);

  return (
    <nav className="navbar">
      <div className="shell">
        <div className="navbar-inner">
          <span className="navbar-label">JUMP · 시대</span>
          <div className="pilltrack">
            {eras.map((e) => (
              <a
                key={e.id}
                href={`#era-${e.id}`}
                className={`pill${active === e.id ? " active" : ""}`}
              >
                {e.year}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

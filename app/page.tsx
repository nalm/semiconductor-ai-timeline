import { eras } from "@/data/eras";
import { Header } from "@/components/Header";
import { JumpNav } from "@/components/JumpNav";
import { Timeline } from "@/components/Timeline";

export default function Home() {
  return (
    <>
      <Header />

      <JumpNav eras={eras} />

      <main>
        <div className="shell">
          <Timeline eras={eras} />
        </div>
      </main>

      <footer className="footer">
        <div className="shell">
          <div className="footer-inner">
            <span className="src">
              자료 기반: <code>반도체.md</code> · 반도체·AI 통합 개요
            </span>
            <span>
              <a
                href="https://github.com/nalm/semiconductor-ai-timeline"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
            </span>
            <span>Blueprint infographic · nalm</span>
          </div>
        </div>
      </footer>
    </>
  );
}

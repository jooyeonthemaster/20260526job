import {
  Brain,
  ListChecks,
  RotateCcw,
  Sparkles,
  Target,
} from "lucide-react";

const steps = [
  {
    icon: ListChecks,
    title: "14개 문항 선택",
    desc: "정답이 없는 직관형 문항. 둘 중 더 끌리는 쪽을 고르면 됩니다.",
  },
  {
    icon: Brain,
    title: "AI가 분석",
    desc: "응답과 이력서를 함께 읽어 나의 직무 성향을 도출합니다.",
  },
  {
    icon: Target,
    title: "리포트 확인",
    desc: "추천 직무 · 강점/약점 · 개선 포인트를 한눈에 정리해 줍니다.",
  },
  {
    icon: RotateCcw,
    title: "재검사 가능",
    desc: "‘이건 내가 아닌데’ 싶으면 처음부터 다시 검사할 수 있습니다.",
  },
  {
    icon: Sparkles,
    title: "키워드로 활용",
    desc: "결과의 강점 키워드를 뒤 단계(키워드 선택·자소서)에 그대로 씁니다.",
  },
] as const;

export function JobFitIntroSlide() {
  return (
    <div className="jfg">
      <section className="jfg__hero">
        <span className="jfg__eyebrow">AI JOB TYPE TEST · 사용 안내</span>
        <h3 className="jfg__headline">
          자소서를 쓰기 전, <em>먼저 ‘나’를 파악</em>합니다
        </h3>
        <p className="jfg__lead">
          정답을 맞히는 시험이 아니라, 나의 직무 성향을 비추는 <strong>거울</strong>
          입니다. 14개 문항에 답하면 AI가 <strong>방금 입력한 이력서(정량)</strong>와
          함께 분석해 성향·강점·약점·추천 직무를 리포트로 정리하고, 그 결과가
          바로 다음 단계인 강점 키워드 선택으로 이어집니다.
        </p>
      </section>

      <section className="jfg__flow" aria-label="진행 방법">
        <header className="jfg__flow-head">
          <span className="jfg__flow-num">HOW</span>
          <h4 className="jfg__flow-title">이렇게 진행합니다</h4>
        </header>
        <ol className="jfg__steps">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <li className="jfg__step" key={s.title}>
                <span className="jfg__step-num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="jfg__step-icon" aria-hidden>
                  <Icon size={18} strokeWidth={2} />
                </span>
                <strong className="jfg__step-title">{s.title}</strong>
                <p className="jfg__step-desc">{s.desc}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <footer className="jfg__foot">
        <span className="jfg__foot-tag">TIP</span>
        <p>
          정답·오답이 없으니 너무 고민하지 말고 직관적으로 고르세요.{" "}
          <strong>다음 슬라이드에서 바로 테스트가 시작됩니다.</strong>
        </p>
      </footer>
    </div>
  );
}

import type { StudentProfile, ToneMode } from "@/lib/types";
import { talentArchetypes } from "@/lib/lecture-data";
import { toneLabels } from "../content";

const MIN_PICK = 5;
const MAX_PICK = 10;

function parseSelected(text: string): string[] {
  return text
    .split(/[,，\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function KeywordSlide({
  profile,
  strengthsText,
  strengths,
  jobFitKeywords,
  setStrengthsText,
  updateProfile,
}: {
  profile: StudentProfile;
  strengthsText: string;
  // 직무 유형 테스트가 추천한 강점 키워드(테스트 미진행 시 빈 배열).
  jobFitKeywords: string[];
  strengths: string[];
  setStrengthsText: (v: string) => void;
  updateProfile: <K extends keyof StudentProfile>(
    key: K,
    value: StudentProfile[K],
  ) => void;
}) {
  const selected = parseSelected(strengthsText);
  const selectedSet = new Set(selected);
  const count = selected.length;

  const toggle = (keyword: string) => {
    if (selectedSet.has(keyword)) {
      setStrengthsText(selected.filter((k) => k !== keyword).join(", "));
    } else {
      if (count >= MAX_PICK) return; // soft cap
      setStrengthsText([...selected, keyword].join(", "));
    }
  };

  const countTone =
    count === 0
      ? "is-empty"
      : count < MIN_PICK
        ? "is-low"
        : count <= MAX_PICK
          ? "is-ok"
          : "is-over";

  return (
    <div className="kform">
      <header className="kform__guide">
        <div className="kform__guide-head">
          <span className="kform__guide-num">키워드</span>
          <h4 className="kform__guide-title">
            먼저 ‘나의 강점 키워드’를 {MIN_PICK}~{MAX_PICK}개 고릅니다
          </h4>
          <span className={`kform__pickcount ${countTone}`}>
            {count}
            <em> / {MAX_PICK}</em>
          </span>
        </div>
        <p className="kform__guide-sub">
          인성·태도·직무 키워드 중 <strong>실제로 나에게 해당하는</strong> 강점을
          먼저 선택하세요. 이 키워드가 STAR 스토리와 결합돼 자소서로 이어집니다.
          {jobFitKeywords.length > 0 && (
            <span className="kform__guide-auto">
              ✓ 직무 유형 테스트 결과에서 자동 선택됨 — 원하는 대로 빼거나 더하세요.
            </span>
          )}
          <span className="kform__guide-warn">
            ※ 거짓 키워드는 면접에서 들통납니다. 진짜 강점만 고르세요.
          </span>
        </p>
      </header>

      {/* LEFT — keyword bank picker */}
      <section className="kform__compose">
        <div className="kpick">
          {talentArchetypes.map((group) => (
            <div className="kpick__group" key={group.name}>
              <div className="kpick__group-head">
                <span
                  className="kpick__group-dot"
                  style={{ background: group.accent }}
                  aria-hidden
                />
                <strong className="kpick__group-name">{group.name}</strong>
                <span className="kpick__group-sub">{group.sub}</span>
              </div>
              <div className="kpick__chips">
                {group.keywords.map((kw) => {
                  const on = selectedSet.has(kw);
                  const disabled = !on && count >= MAX_PICK;
                  return (
                    <button
                      key={kw}
                      type="button"
                      className={`kpick__chip${on ? " is-on" : ""}`}
                      onClick={() => toggle(kw)}
                      disabled={disabled}
                      style={on ? { borderColor: group.accent } : undefined}
                    >
                      {kw}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="kform__bottom">
          <div className="kform__field kform__field--inline">
            <label className="kform__field-label" htmlFor="kw-custom">
              직접 추가 (쉼표 구분)
            </label>
            <input
              id="kw-custom"
              className="kform__custom"
              value={strengthsText}
              onChange={(e) => setStrengthsText(e.target.value)}
              placeholder="예) 책임의식, 팀워크, 성실, 자기계발, 실천"
              spellCheck={false}
            />
          </div>
          <div className="kform__field kform__field--inline">
            <label className="kform__field-label" htmlFor="kw-tone">
              문장 톤
            </label>
            <select
              id="kw-tone"
              className="kform__select"
              value={profile.tone}
              onChange={(e) =>
                updateProfile("tone", e.target.value as ToneMode)
              }
            >
              {Object.entries(toneLabels).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* RIGHT — selected summary */}
      <section className="kform__insights">
        <article className="kchips">
          <header className="kchips__head">
            <span className="kchips__num">A</span>
            <h4 className="kchips__title">선택한 강점 키워드</h4>
            <span className="kchips__count">
              {strengths.length}
              <em>개</em>
            </span>
          </header>
          <div className="kchips__flow">
            {strengths.length === 0 ? (
              <span className="kchips__empty">
                왼쪽에서 키워드를 누르면 여기에 모입니다. ({MIN_PICK}~{MAX_PICK}개
                권장)
              </span>
            ) : (
              strengths.map((kw) => (
                <button
                  className="kchip kchip--removable"
                  key={kw}
                  type="button"
                  onClick={() => toggle(kw)}
                  title="클릭하면 제외"
                >
                  {kw} ✕
                </button>
              ))
            )}
          </div>
        </article>

        <article className="kchips kchips--reco">
          <header className="kchips__head">
            <span className="kchips__num">B</span>
            <h4 className="kchips__title">AI가 분석한 나의 강점 성향 키워드</h4>
            <span className="kchips__count">
              {jobFitKeywords.length}
              <em>개</em> · 테스트 결과
            </span>
          </header>
          <p className="kchips__desc">
            앞의 <strong>직무 유형 테스트(14문항)</strong>를 AI가 분석해 뽑은
            성향 강점입니다. 칩을 누르면 위 <strong>A 선택한 강점 키워드</strong>에
            더해지고, 다시 누르면 빠집니다. 와닿지 않으면 무시하고 왼쪽에서 직접
            골라도 됩니다.
          </p>
          <div className="kchips__flow">
            {jobFitKeywords.length === 0 ? (
              <span className="kchips__empty">
                앞의 ‘직무 유형 테스트’를 진행하면, 분석된 추천 키워드가 여기에
                표시되고 A의 강점 키워드로 자동 선택됩니다.
              </span>
            ) : (
              jobFitKeywords.map((kw) => {
                const on = selectedSet.has(kw);
                return (
                  <button
                    key={kw}
                    type="button"
                    className={`kchip kchip--reco${on ? " is-on" : ""}`}
                    onClick={() => toggle(kw)}
                    title={on ? "클릭하면 제외" : "클릭하면 추가"}
                  >
                    {kw}
                    {on ? " ✓" : " +"}
                  </button>
                );
              })
            )}
          </div>
        </article>

        <aside className="kform__note">
          <span className="kform__note-tag">WHY KEYWORDS</span>
          <p>
            키워드는 장식이 아니라 경험을 묶는 압축어입니다. 강점 키워드 → STAR
            경험 → 자소서 항목으로 이어지도록 설계합니다. B의 추천 키워드는 앞서
            진행한 직무 유형 테스트의 분석 결과이며, 클릭으로 더하거나 뺄 수 있습니다.
          </p>
        </aside>
      </section>
    </div>
  );
}

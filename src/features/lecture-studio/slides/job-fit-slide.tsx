"use client";

import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  Download,
  Loader2,
  RotateCcw,
  Sparkles,
  Target,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  jobFitQuestions,
  summarizeJobFit,
  type JobFitAnswer,
  type JobFitReport,
} from "@/lib/job-fit";
import type { StudioPayload } from "@/lib/types";

type Phase = "question" | "report";

// 리포트에서 '강점'으로 분류된 성향·역량 키워드만 뽑아 키워드 슬라이드 추천 풀로 넘긴다.
// keywordCloud의 strong 톤만 사용하고, 라틴 문자가 든 키워드(Spring Boot·AWS·JPA 등
// 날 기술/제품명)는 안전망으로 제외한다 — '강점 키워드'는 인성·태도·성향 단어여야 한다.
function extractRecommendedKeywords(report: JobFitReport): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of report.visualSummary.keywordCloud) {
    if (item.tone !== "strong") continue;
    const k = (item.text || "").trim();
    if (!k || k.endsWith("보강") || seen.has(k)) continue;
    if (/[A-Za-z]/.test(k)) continue; // 기술·제품명 컷
    seen.add(k);
    out.push(k);
  }
  return out;
}

export function JobFitSlide({
  payload,
  onRecommendKeywords,
}: {
  payload: StudioPayload;
  // 리포트 완료 시 추천 강점 키워드를 상위로 올려 키워드 슬라이드에서 자동 선택/추천에 쓴다.
  onRecommendKeywords?: (keywords: string[]) => void;
}) {
  const [phase, setPhase] = useState<Phase>("question");
  const [activeIndex, setActiveIndex] = useState(0);
  const [answers, setAnswers] = useState<JobFitAnswer[]>([]);
  const [report, setReport] = useState<JobFitReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");

  const total = jobFitQuestions.length;
  // activeIndex가 어떤 경로로든(빠른 연타 등) 범위를 벗어나도 렌더가 깨지지 않게 방어.
  const safeIndex = Math.min(Math.max(activeIndex, 0), total - 1);
  const question = jobFitQuestions[safeIndex];
  const summary = useMemo(
    () => summarizeJobFit(answers, payload),
    [answers, payload],
  );
  const answeredCount = answers.length;
  const progress = Math.round((answeredCount / total) * 100);
  const selectedChoiceId = answers.find(
    (answer) => answer.questionId === question.id,
  )?.choiceId;

  const choose = (choiceId: "a" | "b") => {
    if (!question) return;
    setError("");
    const qId = question.id;
    const exists = answers.some((answer) => answer.questionId === qId);
    const nextAnswers = exists
      ? answers.map((answer) =>
          answer.questionId === qId ? { ...answer, choiceId } : answer,
        )
      : [...answers, { questionId: qId, choiceId }];
    setAnswers(nextAnswers);

    // 다음 스텝은 '첫 미응답 문항' 기준. 14개를 모두 응답했을 때만 리포트로 넘어간다.
    // (점프·연타로 일부 문항이 비어도 리포트에 진입해 빈 화면이 되는 것을 막는다.)
    window.setTimeout(() => {
      const answeredIds = new Set(nextAnswers.map((a) => a.questionId));
      const firstUnanswered = jobFitQuestions.findIndex(
        (q) => !answeredIds.has(q.id),
      );
      if (firstUnanswered === -1) setPhase("report");
      else setActiveIndex(firstUnanswered);
    }, 160);
  };

  // 리포트가 막다른 빈 상태일 때 첫 미응답 문항으로 되돌려 보낸다.
  const resumeUnanswered = () => {
    const answeredIds = new Set(answers.map((a) => a.questionId));
    const firstUnanswered = jobFitQuestions.findIndex(
      (q) => !answeredIds.has(q.id),
    );
    setActiveIndex(firstUnanswered === -1 ? 0 : firstUnanswered);
    setPhase("question");
  };

  const generateReport = useCallback(async () => {
    if (answers.length < total) return;
    setReport(null);
    setLoading(true);
    setError("");

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 78000);

    try {
      const response = await fetch("/api/job-fit-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ payload, answers, summary }),
        signal: controller.signal,
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.detail || data?.error || "직무 분석 실패");
      }
      const reportData = data as JobFitReport;
      setReport(reportData);
      onRecommendKeywords?.(extractRecommendedKeywords(reportData));
    } catch (e) {
      setError(
        (e as { name?: string })?.name === "AbortError"
          ? "AI 분석 응답 시간이 초과되었습니다. 질문 응답과 이력서 데이터는 유지되어 있으니 다시 분석을 실행해주세요."
          : e instanceof Error
            ? e.message
            : "AI 분석 호출에 실패했습니다.",
      );
    } finally {
      window.clearTimeout(timeout);
      setLoading(false);
    }
  }, [answers, onRecommendKeywords, payload, summary, total]);

  useEffect(() => {
    if (phase !== "report") return;
    if (answers.length !== total) return;
    if (report || loading || error) return;
    void generateReport();
  }, [answers.length, error, generateReport, loading, phase, report, total]);

  const previous = () => {
    setPhase("question");
    setActiveIndex((index) => Math.max(0, index - 1));
  };

  const next = () => {
    if (!selectedChoiceId) return;
    if (activeIndex >= total - 1) {
      // 마지막 문항에서도 전부 응답했을 때만 리포트로. 빈 문항이 있으면 거기로.
      const answeredIds = new Set(answers.map((a) => a.questionId));
      const firstUnanswered = jobFitQuestions.findIndex(
        (q) => !answeredIds.has(q.id),
      );
      if (firstUnanswered === -1) setPhase("report");
      else setActiveIndex(firstUnanswered);
      return;
    }
    setActiveIndex((index) => Math.min(total - 1, index + 1));
  };

  const reset = () => {
    setPhase("question");
    setActiveIndex(0);
    setAnswers([]);
    setReport(null);
    setLoading(false);
    setError("");
  };

  const downloadReport = async () => {
    if (!report) return;
    setDownloading(true);
    setError("");

    try {
      const response = await fetch("/api/job-fit-docx", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ payload, answers, summary, report }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data?.detail || data?.error || "DOCX 생성 실패");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${payload.profile.name || "지원자"}_직무유형_진단리포트.docx`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="job-fit">
      <section className="job-fit__main">
        {phase === "question" ? (
          <>
            <header className="job-fit__stage-head">
              <div>
                <span className="job-fit__eyebrow">AI JOB TYPE TEST</span>
                <h3>{question.prompt}</h3>
                <p>{question.insight}</p>
              </div>
              <div className="job-fit__question-meta">
                <span>{String(safeIndex + 1).padStart(2, "0")}</span>
                <em>/ {String(total).padStart(2, "0")}</em>
              </div>
            </header>

            <div className="job-fit__axis-row">
              <span>{question.axis}</span>
              <div className="job-fit__progress" aria-hidden>
                <i style={{ width: `${((safeIndex + 1) / total) * 100}%` }} />
              </div>
              <strong>{progress}% 응답</strong>
            </div>

            <div className="job-fit__choices">
              {question.choices.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  className={`job-fit__choice${
                    selectedChoiceId === choice.id ? " is-selected" : ""
                  }`}
                  onClick={() => choose(choice.id)}
                >
                  <span className="job-fit__choice-image">
                    <Image
                      src={choice.image}
                      alt=""
                      width={820}
                      height={512}
                      sizes="(max-width: 1100px) 80vw, 32vw"
                      unoptimized
                    />
                  </span>
                  <span className="job-fit__choice-copy">
                    <span className="job-fit__choice-mark">
                      {choice.id.toUpperCase()}
                    </span>
                    <span className="job-fit__choice-eyebrow">
                      {choice.eyebrow}
                    </span>
                    <strong>{choice.title}</strong>
                    <span>{choice.body}</span>
                  </span>
                </button>
              ))}
            </div>

            <footer className="job-fit__nav">
              <button
                type="button"
                className="job-fit__icon-btn"
                onClick={previous}
                disabled={activeIndex === 0}
                title="이전 질문"
              >
                <ArrowLeft size={16} />
              </button>
              <div className="job-fit__dots" aria-hidden>
                {jobFitQuestions.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`${index === safeIndex ? "is-active" : ""}${
                      answers.some((answer) => answer.questionId === item.id)
                        ? " is-done"
                        : ""
                    }`}
                    onClick={() => setActiveIndex(index)}
                    tabIndex={-1}
                  />
                ))}
              </div>
              <button
                type="button"
                className="job-fit__icon-btn"
                onClick={next}
                disabled={!selectedChoiceId}
                title="다음 질문"
              >
                <ArrowRight size={16} />
              </button>
            </footer>
          </>
        ) : (
          <ReportView
            loading={loading}
            report={report}
            summary={summary}
            answeredCount={answeredCount}
            total={total}
            onBack={() => setPhase("question")}
            onResume={resumeUnanswered}
            onRetake={reset}
            onDownload={downloadReport}
            onRegenerate={generateReport}
            downloading={downloading}
            error={error}
          />
        )}
      </section>

      {error && (
        <div className="job-fit__toast" role="alert">
          {error}
        </div>
      )}
    </div>
  );
}

function ReportView({
  loading,
  report,
  summary,
  answeredCount,
  total,
  onBack,
  onResume,
  onRetake,
  onDownload,
  onRegenerate,
  downloading,
  error,
}: {
  loading: boolean;
  report: JobFitReport | null;
  summary: ReturnType<typeof summarizeJobFit>;
  answeredCount: number;
  total: number;
  onBack: () => void;
  onResume: () => void;
  onRetake: () => void;
  onDownload: () => void;
  onRegenerate: () => void;
  downloading: boolean;
  error: string;
}) {
  if (!report) {
    return (
      <div className="job-fit__loading">
        {loading ? (
          <>
            <Loader2 size={28} className="job-fit__spin" />
            <h3>AI가 리포트를 분석 중입니다</h3>
            <p>
              입력한 이력서와 14개 응답을 분석해 직무 적합도, 준비도,
              부족한 증거, 액션 플랜 시각화 데이터를 생성하고 있습니다.
            </p>
          </>
        ) : answeredCount < total ? (
          <>
            <BrainCircuit size={30} />
            <h3>아직 응답이 끝나지 않았습니다</h3>
            <p>
              {total - answeredCount}개 문항이 남아 있어요. 14개를 모두 답하면 AI가
              분석을 시작합니다.
            </p>
            <div className="job-fit__loading-actions">
              <button
                type="button"
                className="job-fit__icon-btn job-fit__icon-btn--solid"
                onClick={onResume}
              >
                <ArrowRight size={15} />
                <span>남은 {total - answeredCount}개 문항 풀기</span>
              </button>
            </div>
          </>
        ) : (
          <>
            <BrainCircuit size={30} />
            <h3>AI 분석을 완료하지 못했습니다</h3>
            <p>{error || "잠시 후 다시 분석을 실행해주세요."}</p>
            <div className="job-fit__loading-actions">
              <button type="button" className="job-fit__icon-btn" onClick={onBack}>
                <ArrowLeft size={16} />
                <span>응답 수정</span>
              </button>
              <button
                type="button"
                className="job-fit__icon-btn job-fit__icon-btn--solid"
                onClick={onRegenerate}
              >
                <Sparkles size={15} />
                <span>AI 재분석</span>
              </button>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="job-fit-report">
      <header className="job-fit-report__hero">
        <div>
          <span className="job-fit__eyebrow">ANALYSIS REPORT</span>
          <h3>{report.primaryRole}</h3>
          <p>{report.headline}</p>
        </div>
        <div className="job-fit-report__badge">
          <Target size={20} />
          <span>{report.readiness.overall}</span>
          <em>{report.readiness.label}</em>
        </div>
      </header>
      {loading && (
        <div className="job-fit-report__refining" role="status">
          <Loader2 size={14} className="job-fit__spin" />
          <span>AI 정밀 분석 갱신 중</span>
        </div>
      )}

      <div className="job-fit-report__grid">
        <section className="job-fit-report__panel job-fit-report__panel--wide job-fit-report__panel--visual">
          <header>
            <BrainCircuit size={16} />
            <h4>AI 시각화 요약</h4>
          </header>
          <div className="job-fit-report__visual-grid">
            <RadarChart data={report.visualSummary.radar} />
            <div className="job-fit-report__bars">
              <h5>직무 적합도 매트릭스</h5>
              {report.visualSummary.roleBars.slice(0, 6).map((role, index) => (
                <div key={`${role.role}-${role.family}-${index}`}>
                  <span>
                    <strong>{role.role}</strong>
                    <em>{role.fit}</em>
                  </span>
                  <i>
                    <b style={{ width: `${role.fit}%` }} />
                  </i>
                  <p>{role.reason}</p>
                </div>
              ))}
            </div>
            <KeywordCloud words={report.visualSummary.keywordCloud} />
          </div>
        </section>

        <section className="job-fit-report__panel job-fit-report__panel--wide">
          <header>
            <BrainCircuit size={16} />
            <h4>왜 이 직무인가</h4>
          </header>
          <p className="job-fit-report__reason">{report.primaryReason}</p>
          <div className="job-fit-report__tags">
            {report.aptitudeTags.map((tag, index) => (
              <span key={`${tag}-${index}`}>{tag}</span>
            ))}
          </div>
        </section>

        <section className="job-fit-report__panel job-fit-report__panel--wide">
          <header>
            <Target size={16} />
            <h4>자소서 항목별 준비 가이드 (검사 응답 기반)</h4>
          </header>
          <div className="job-fit-report__section-map">
            {report.visualSummary.sectionComparisons.map((item, index) => (
              <article key={`${item.section}-${index}`}>
                <div>
                  <strong>{item.section}</strong>
                  <span>{item.alignment}</span>
                </div>
                <i>
                  <b style={{ width: `${item.alignment}%` }} />
                </i>
                <dl>
                  <dt>현재 상태</dt>
                  <dd>{item.coverLetterEvidence}</dd>
                  <dt>응답 신호</dt>
                  <dd>{item.answerSignal}</dd>
                  <dt>보강 지점</dt>
                  <dd>{item.gap}</dd>
                  <dt>준비 액션</dt>
                  <dd>{item.action}</dd>
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section className="job-fit-report__panel">
          <header>
            <Sparkles size={16} />
            <h4>보조 후보</h4>
          </header>
          <ul className="job-fit-report__mini-list">
            {report.secondaryRoles.map((role, index) => (
              <li key={`${role.role}-${index}`}>
                <strong>{role.role}</strong>
                <span>{role.reason}</span>
                <em>{role.fit}</em>
              </li>
            ))}
          </ul>
        </section>

        <section className="job-fit-report__panel">
          <header>
            <Target size={16} />
            <h4>준비도</h4>
          </header>
          <div className="job-fit-report__readiness">
            {report.visualSummary.preparationBars.map((item, index) => (
              <div key={`${item.label}-${index}`}>
                <span>{item.label}</span>
                <i>
                  <b style={{ width: `${item.score}%` }} />
                </i>
                <strong>{item.score}</strong>
                <em>{item.evidence}</em>
                <em>{item.next}</em>
              </div>
            ))}
          </div>
        </section>

        <section className="job-fit-report__panel">
          <header>
            <Sparkles size={16} />
            <h4>강점</h4>
          </header>
          <ul className="job-fit-report__bullets">
            {report.strengths.map((item, index) => (
              <li key={`${item}-${index}`}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="job-fit-report__panel">
          <header>
            <BrainCircuit size={16} />
            <h4>부족한 증거</h4>
          </header>
          <ul className="job-fit-report__bullets">
            {report.missingEvidence.map((item, index) => (
              <li key={`${item}-${index}`}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="job-fit-report__panel job-fit-report__panel--wide">
          <header>
            <Target size={16} />
            <h4>현실 액션 플랜</h4>
          </header>
          <div className="job-fit-report__plan">
            {report.actionPlan.map((step, index) => (
              <article key={`${step.period}-${index}`}>
                <span>{step.period}</span>
                <strong>{step.title}</strong>
                <ul>
                  {step.actions.map((action, actionIndex) => (
                    <li key={`${action}-${actionIndex}`}>{action}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="job-fit-report__panel job-fit-report__panel--wide">
          <header>
            <BrainCircuit size={16} />
            <h4>직무군 로드맵</h4>
          </header>
          <div className="job-fit-report__roadmap">
            {report.roleRoadmap.slice(0, 5).map((role, index) => (
              <article key={`${role.role}-${index}`}>
                <strong>{role.role}</strong>
                <span>{role.why}</span>
                <em>{role.firstPortfolio}</em>
              </article>
            ))}
          </div>
        </section>
      </div>

      <footer className="job-fit-report__footer">
        <button type="button" className="job-fit__icon-btn" onClick={onBack}>
          <ArrowLeft size={16} />
          <span>질문으로</span>
        </button>
        <button
          type="button"
          className="job-fit__icon-btn"
          onClick={onRetake}
          disabled={loading}
          title="응답을 모두 지우고 처음부터 다시 검사합니다"
        >
          <RotateCcw size={15} />
          <span>재검사</span>
        </button>
        <button
          type="button"
          className="job-fit__icon-btn"
          onClick={onRegenerate}
          disabled={loading}
        >
          {loading ? (
            <Loader2 size={15} className="job-fit__spin" />
          ) : (
            <Sparkles size={15} />
          )}
          <span>{loading ? "AI 갱신 중" : "AI 재분석"}</span>
        </button>
        <button
          type="button"
          className="job-fit__icon-btn job-fit__icon-btn--solid"
          onClick={onDownload}
          disabled={downloading}
        >
          {downloading ? (
            <Loader2 size={15} className="job-fit__spin" />
          ) : (
            <Download size={15} />
          )}
          <span>DOCX</span>
        </button>
        <span className="job-fit-report__model">
          Top {summary.roleScores[0]?.fit || 0} · {report.model || "local"}
        </span>
      </footer>
    </div>
  );
}

function RadarChart({
  data,
}: {
  data: JobFitReport["visualSummary"]["radar"];
}) {
  const size = 260;
  const center = size / 2;
  const radius = 92;
  const items = data.slice(0, 6);
  const points = items
    .map((item, index) => {
      const angle = (Math.PI * 2 * index) / items.length - Math.PI / 2;
      const r = radius * (item.score / 100);
      return `${center + Math.cos(angle) * r},${center + Math.sin(angle) * r}`;
    })
    .join(" ");
  const rings = [25, 50, 75, 100];

  return (
    <div className="job-fit-radar">
      <h5>성향 방사형 그래프</h5>
      <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label="성향 방사형 그래프">
        {rings.map((ring) => {
          const r = radius * (ring / 100);
          return (
            <circle
              key={ring}
              cx={center}
              cy={center}
              r={r}
              className="job-fit-radar__ring"
            />
          );
        })}
        {items.map((item, index) => {
          const angle = (Math.PI * 2 * index) / items.length - Math.PI / 2;
          const x = center + Math.cos(angle) * radius;
          const y = center + Math.sin(angle) * radius;
          const lx = center + Math.cos(angle) * (radius + 28);
          const ly = center + Math.sin(angle) * (radius + 28);
          return (
            <g key={`${item.label}-${index}`}>
              <line x1={center} y1={center} x2={x} y2={y} />
              <text x={lx} y={ly} textAnchor={lx < center ? "end" : lx > center ? "start" : "middle"}>
                {item.label}
              </text>
            </g>
          );
        })}
        <polygon points={points} />
      </svg>
    </div>
  );
}

function KeywordCloud({
  words,
}: {
  words: JobFitReport["visualSummary"]["keywordCloud"];
}) {
  return (
    <div className="job-fit-keywords">
      <h5>키워드 클라우드</h5>
      <div>
        {words.slice(0, 18).map((word, index) => (
          <span
            key={`${word.text}-${word.tone}-${index}`}
            className={`is-${word.tone}`}
            style={{ fontSize: `${11 + word.weight / 7}px` }}
          >
            {word.text}
          </span>
        ))}
      </div>
    </div>
  );
}

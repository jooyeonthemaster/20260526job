import { useState } from "react";
import {
  sectionGuides,
  sectionLabels,
  sectionOrder,
  sectionTargets,
} from "@/lib/lecture-data";
import type { SectionKey } from "@/lib/types";
import { categoryNotes } from "../content";

type CategoryLesson = {
  focus: string;
  materials: string[];
  structure: string[];
  caseTitle: string;
  caseLines: string[];
  avoid: string[];
};

const categoryLessons: Record<SectionKey, CategoryLesson> = {
  school: {
    focus:
      "성장과정과 성격의 장단점을 하나로. 학창 시절의 한 장면에서 형성된 가치관·성격 장점을 현재 직무 태도로 연결한다.",
    materials: [
      "학창 시절 반복해서 보였던 행동·습관",
      "선택의 이유가 드러나는 구체적 사건",
      "팀·관계 속에서 맡은 역할",
    ],
    structure: [
      "가치관·성격 장점을 한 문장으로 먼저 선언",
      "학창 시절 경험을 STAR로 압축",
      "그때 만들어진 행동 기준을 설명",
      "지원 직무에서 같은 태도가 어떻게 쓰이는지 연결",
    ],
    caseTitle: "책임감 사례",
    caseLines: [
      "저는 맡은 일은 끝까지 완성해야 한다는 기준을 가지고 있습니다.",
      "캡스톤 팀 프로젝트에서 오류가 반복되자 매일 오류 목록을 정리하고 담당자를 나누어 확인했습니다.",
      "이 경험 이후 요구사항을 끝까지 확인하는 태도가 생겼고, 백엔드 개발 업무에서도 안정적인 기능 구현으로 이어질 수 있습니다.",
    ],
    avoid: [
      "출생부터 학교생활까지 시간순으로 길게 나열",
      "부모님 영향만 말하고 본인의 행동이 없는 문장",
      "단점을 길게 써서 장점을 가리는 방식",
    ],
  },
  work: {
    focus:
      "아르바이트·인턴·대외활동 등 사회 경험에서 책임감·협업·태도를 보여준다. 신입이라도 알바 경험이 좋은 소재가 된다.",
    materials: [
      "알바·인턴·대외활동의 구체 업무",
      "책임 완수·갈등 조율·개선을 제안한 장면",
      "정량 성과(시간 단축, 오류 감소, 만족도)",
    ],
    structure: [
      "일 경험에서 드러난 태도를 선언",
      "그 경험을 STAR로 압축",
      "결과와 주변 반응을 짧게 제시",
      "지원 직무에 주는 강점으로 마무리",
    ],
    caseTitle: "물류 알바 개선 사례",
    caseLines: [
      "물품 분류 아르바이트에서 4명이 같은 동선을 써 매일 작업이 지연됐습니다.",
      "구역별로 묶고 이동 순서를 메모로 만들어 동료와 공유했습니다.",
      "작업 시간이 하루 평균 20분 줄었고, 동료들이 메모를 출력해 함께 쓰기 시작했습니다.",
    ],
    avoid: [
      "‘대학 팀 프로젝트’만 반복해서 쓰기",
      "한 일 없이 ‘경험이 있다’로 끝내기",
      "본인 역할·행동이 빠진 문장",
    ],
  },
  competency: {
    focus:
      "보유 직무역량과 ‘직무를 위한 노력’을 하나로. 대학에서 배운 역량과 교육과정에서 익힌 역량을 구분해 ‘지금 할 수 있는 것’을 보여준다.",
    materials: [
      "전공·자격증·어학 등 정량 데이터",
      "직무 교육과정에서 습득한 기술·도구",
      "프로젝트에서 만든 결과물과 본인 역할",
    ],
    structure: [
      "직무 핵심 역량을 한 문장으로 선언",
      "대학·전공에서 쌓은 지식·기술",
      "교육과정에서 익힌 실무 역량(구체 도구·결과물)",
      "지금 수행 가능한 직무로 마무리",
    ],
    caseTitle: "직무 역량 사례 (대학 → 교육과정)",
    caseLines: [
      "대학에서 자료구조·데이터베이스·운영체제를 배우며 백엔드 기초를 다졌습니다.",
      "교육과정에서는 Spring Boot·JPA로 회원·게시판·결제 API를 직접 구현하고 AWS에 배포했습니다.",
      "지금은 요구사항을 받아 안정적인 백엔드 기능을 설계·구현할 수 있습니다.",
    ],
    avoid: [
      "Java, Spring, MySQL처럼 기술명만 나열",
      "대학에서 배운 것과 교육과정에서 배운 것을 섞기",
      "‘열심히 배웠다’로 끝내고 결과물이 없는 문장",
    ],
  },
  motivation: {
    focus:
      "직무 지원동기와 입사 후 포부를 한 흐름으로. 왜 이 직무를 골랐는지 + 입사 후 어떻게 기여·성장할지. 대상 기업이 정해지면 맞춤화한다.",
    materials: [
      "직무를 선택하게 된 계기",
      "준비한 역량과 학습",
      "(선택) 지원 기업·산업에 대한 나의 해석",
    ],
    structure: [
      "직무 선택 계기를 제시",
      "(기업 지정 시) 기업·산업 맥락과 연결",
      "입사 후 맡고 싶은 업무",
      "종료 시점 기여·성장 목표로 마무리",
    ],
    caseTitle: "백엔드 직무 지원동기·포부 사례",
    caseLines: [
      "사용자의 요청이 안정적으로 처리되는 구조를 만드는 일에 흥미를 느껴 백엔드 개발을 선택했습니다.",
      "교육과정에서 결제 API의 예외 처리를 맡으며 안정성의 중요성을 체감했습니다.",
      "입사 후에는 운영 이슈를 매뉴얼화하고 코드 리뷰 피드백을 반영하는 개발자로 성장하겠습니다.",
    ],
    avoid: [
      "귀사의 비전에 공감했다는 빈말",
      "회사 정보만 복사하고 나의 준비가 없는 문장",
      "‘최선을 다하겠습니다’만 반복하는 막연한 포부",
    ],
  },
};

export function MapSlide({
  clearCoach,
}: {
  clearCoach: () => void;
  coachBusy: boolean;
  coachReport: unknown;
  requestCoach: (context: string, studentInput?: string) => Promise<void>;
}) {
  const [activeCategory, setActiveCategory] = useState<SectionKey>("school");
  const activeGuide = sectionGuides[activeCategory];
  const activeLesson = categoryLessons[activeCategory];

  return (
    <div className="fwk">
      {/* Card grid — 4 categories */}
      <div className="fwk__deck" role="tablist" aria-label="카테고리 선택">
        {sectionOrder.map((key, index) => {
          const isActive = activeCategory === key;
          return (
            <button
              className={`fwk-card${isActive ? " is-active" : ""}`}
              key={key}
              onClick={() => {
                setActiveCategory(key);
                clearCoach();
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`fwk-panel-${key}`}
              id={`fwk-tab-${key}`}
            >
              <div className="fwk-card__head">
                <span className="fwk-card__num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="fwk-card__title">{sectionLabels[key]}</h3>
                <span className="fwk-card__target">{sectionTargets[key]}</span>
              </div>
              <div className="fwk-card__body">
                <p>
                  <span className="fwk-card__label">목적</span>
                  {categoryNotes[key].purpose}
                </p>
                <p>
                  <span className="fwk-card__label">근거</span>
                  {categoryNotes[key].evidence}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Detail panel — editorial 4-column */}
      <article
        className="fwk-panel"
        id={`fwk-panel-${activeCategory}`}
        role="tabpanel"
        aria-labelledby={`fwk-tab-${activeCategory}`}
        key={activeCategory}
      >
        <header className="fwk-panel__head">
          <h3 className="fwk-panel__title">
            <span className="fwk-panel__title-num">
              N°{(sectionOrder.indexOf(activeCategory) + 1)
                .toString()
                .padStart(2, "0")}
            </span>
            {sectionLabels[activeCategory]}
          </h3>
          <blockquote className="fwk-panel__focus">
            <span className="fwk-panel__focus-label">CORE</span>
            <em>{activeGuide.intent}</em>
          </blockquote>
        </header>

        <div className="fwk-panel__columns">
          <section className="fwk-col">
            <header className="fwk-col__head">
              <span className="fwk-col__num">01</span>
              <span className="fwk-col__title">무엇을 써야 하나</span>
            </header>
            <ul className="fwk-col__list">
              {activeLesson.materials.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="fwk-col">
            <header className="fwk-col__head">
              <span className="fwk-col__num">02</span>
              <span className="fwk-col__title">문장 구조</span>
            </header>
            <ol className="fwk-col__steps">
              {activeLesson.structure.map((line, i) => (
                <li key={line}>
                  <span className="fwk-col__step-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="fwk-col fwk-col--example">
            <header className="fwk-col__head">
              <span className="fwk-col__num">03</span>
              <span className="fwk-col__title">실제 사례</span>
            </header>
            <strong className="fwk-col__case-title">
              {activeLesson.caseTitle}
            </strong>
            <div className="fwk-col__case">
              {activeLesson.caseLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </section>

          <section className="fwk-col fwk-col--avoid">
            <header className="fwk-col__head">
              <span className="fwk-col__num">04</span>
              <span className="fwk-col__title">피해야 할 방식</span>
            </header>
            <ul className="fwk-col__avoid">
              <li>{categoryNotes[activeCategory].avoid}</li>
              {activeLesson.avoid.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </div>
  );
}

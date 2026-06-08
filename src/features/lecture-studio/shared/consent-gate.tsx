import { useState } from "react";
import { ShieldCheck } from "lucide-react";

/**
 * 개인정보 수집·이용 동의 게이트 (클라이언트 요청 2026.05.27).
 * 개인정보를 입력하기 전(맨 처음)에 노출. 향후 DB 저장·학습 방향을 대비한 사전 동의.
 */
export function ConsentGate({ onAccept }: { onAccept: () => void }) {
  const [checked, setChecked] = useState(false);

  return (
    <div
      className="consent"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consent-title"
    >
      <div className="consent__card">
        <div className="consent__icon" aria-hidden>
          <ShieldCheck size={22} strokeWidth={2} />
        </div>
        <h2 id="consent-title" className="consent__title">
          개인정보 수집·이용 동의
        </h2>
        <p className="consent__lead">
          AI 자기소개서 실습을 시작하기 전, 아래 내용에 동의해 주세요.
        </p>
        <ul className="consent__list">
          <li>
            <strong>수집 항목</strong> — 이름·학력·경력 등 이력서 입력값, 직무
            유형 테스트 응답, 작성한 자기소개서
          </li>
          <li>
            <strong>이용 목적</strong> — 자기소개서·면접 실습 기능 제공, 서비스
            품질 개선 및 학습
          </li>
          <li>
            <strong>보관·파기</strong> — 솔루션 오픈 기간 동안 보관 후 파기
            (현재는 브라우저에만 임시 저장)
          </li>
          <li>
            <strong>권리</strong> — 동의 거부 및 입력 내용 삭제(전체 비우기) 가능
          </li>
        </ul>
        <label className="consent__check">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
          />
          <span>위 개인정보 수집·이용에 동의합니다.</span>
        </label>
        <button
          type="button"
          className="consent__btn"
          disabled={!checked}
          onClick={onAccept}
        >
          동의하고 시작하기
        </button>
        <p className="consent__foot">
          본 동의는 향후 데이터 기반 서비스 고도화를 위한 사전 동의이며, 외부
          제공·마케팅 활용은 하지 않습니다.
        </p>
      </div>
    </div>
  );
}

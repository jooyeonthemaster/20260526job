import { AlertTriangle } from "lucide-react";

/**
 * 클라이언트 강조 사항(2026.05.27): AI가 만든 결과물은 '제출용'이 아니라 '참고용'이며,
 * 학생이 자기 문장으로 다시 써야 한다. 모의면접 등 마지막 단계 직전에 빨간색으로 강조.
 */
export function ReferenceNotice({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`ref-notice${compact ? " ref-notice--compact" : ""}`}
      role="note"
    >
      <AlertTriangle
        className="ref-notice__icon"
        size={compact ? 15 : 17}
        strokeWidth={2.3}
      />
      <p className="ref-notice__text">
        <strong>이 결과물은 ‘제출용’이 아닌 ‘참고용’입니다.</strong> AI 초안을
        그대로 내지 말고, 예시로 삼아{" "}
        <strong>여러분의 생각·느낌·문장으로 다시</strong> 작성하세요. 너무 완벽하면
        평가자가 AI 작성임을 알아챕니다.
      </p>
    </div>
  );
}

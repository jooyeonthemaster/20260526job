"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, MessageCircleQuestion, Send, X } from "lucide-react";

type Turn = { role: "user" | "ai"; content: string };

/**
 * 강의 후 학생이 스스로 실습하다 막힐 때 묻는 가이드 챗봇 (클라이언트 요청 2026.05.27).
 * /api/help-stream 으로 스트리밍 답변.
 * pageContext: 현재 활성 슬라이드 정보를 함께 보내 AI가 "어느 페이지냐" 되묻지 않게 한다.
 */
export function HelpChat({
  pageContext,
  pageTitle,
}: {
  pageContext?: string;
  pageTitle?: string;
}) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [busy, setBusy] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [turns]);

  const send = useCallback(async () => {
    const q = input.trim();
    if (!q || busy) return;
    const history = turns;
    setTurns((p) => [
      ...p,
      { role: "user", content: q },
      { role: "ai", content: "" },
    ]);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/help-stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, history, pageContext }),
      });
      if (!res.ok || !res.body) throw new Error("요청 실패");
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let acc = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        acc += dec.decode(value, { stream: true });
        setTurns((p) => {
          const copy = [...p];
          copy[copy.length - 1] = { role: "ai", content: acc };
          return copy;
        });
      }
    } catch {
      setTurns((p) => {
        const copy = [...p];
        copy[copy.length - 1] = {
          role: "ai",
          content: "답변을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.",
        };
        return copy;
      });
    } finally {
      setBusy(false);
    }
  }, [input, busy, turns, pageContext]);

  return (
    <>
      <button
        type="button"
        className="helpfab"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "도우미 닫기" : "AI 도우미 열기"}
        title="AI 자소서 도우미"
      >
        {open ? (
          <X size={20} strokeWidth={2.2} />
        ) : (
          <MessageCircleQuestion size={23} strokeWidth={2} />
        )}
      </button>

      {open && (
        <div className="helpchat" role="dialog" aria-label="AI 자소서 도우미">
          <header className="helpchat__head">
            <div>
              <strong>AI 자소서 도우미</strong>
              <span>
                {pageTitle ? `현재 화면: ${pageTitle}` : "강의 후 막히면 물어보세요"}
              </span>
            </div>
            <button
              type="button"
              className="helpchat__close"
              onClick={() => setOpen(false)}
              aria-label="닫기"
            >
              <X size={15} strokeWidth={2.2} />
            </button>
          </header>

          <div className="helpchat__body" ref={bodyRef}>
            {turns.length === 0 && (
              <div className="helpchat__hint">
                예) “직무 역량 항목은 뭘 써야 하나요?” · “STAR가 뭐예요?” · “지원
                동기가 안 떠올라요”
              </div>
            )}
            {turns.map((t, i) => (
              <div key={i} className={`helpchat__msg helpchat__msg--${t.role}`}>
                {t.content ||
                  (busy && i === turns.length - 1 ? (
                    <Loader2 size={14} className="helpchat__spin" />
                  ) : (
                    ""
                  ))}
              </div>
            ))}
          </div>

          <div className="helpchat__input">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
              placeholder="질문을 입력하세요…"
              rows={1}
              spellCheck={false}
            />
            <button
              type="button"
              onClick={send}
              disabled={busy || !input.trim()}
              aria-label="전송"
            >
              {busy ? (
                <Loader2 size={16} className="helpchat__spin" />
              ) : (
                <Send size={16} strokeWidth={2.2} />
              )}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

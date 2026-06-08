import { badWritingRules, sectionLabels } from "@/lib/lecture-data";

export const runtime = "nodejs";

type HelpTurn = { role: "user" | "ai"; content: string };
type HelpRequest = {
  question: string;
  history?: HelpTurn[];
  // 학생이 지금 보고 있는 슬라이드(페이지) 컨텍스트 — 어느 화면인지 AI가 알게 한다.
  pageContext?: string;
};

const FALLBACK_MODELS = [
  process.env.GEMINI_MODEL,
  "gemini-3.5-flash",
  "gemini-2.5-flash",
  "gemini-2.0-flash",
  "gemini-1.5-flash",
].filter(Boolean) as string[];

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({ error: "GEMINI_API_KEY 환경변수가 설정되어 있지 않습니다." }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }

  const body = (await request.json()) as HelpRequest;
  const prompt = buildPrompt(body);

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let ok = false;
      let lastErr = "";
      for (const model of FALLBACK_MODELS) {
        try {
          await streamFromGemini({
            model,
            apiKey,
            prompt,
            onChunk: (t) => controller.enqueue(encoder.encode(t)),
          });
          ok = true;
          break;
        } catch (e) {
          lastErr = e instanceof Error ? e.message : String(e);
        }
      }
      if (!ok) {
        controller.enqueue(
          encoder.encode(`답변 생성에 실패했습니다. 잠시 후 다시 시도해 주세요. (${lastErr})`),
        );
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}

async function streamFromGemini({
  model,
  apiKey,
  prompt,
  onChunk,
}: {
  model: string;
  apiKey: string;
  prompt: string;
  onChunk: (t: string) => void;
}) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model,
  )}:streamGenerateContent?alt=sse&key=${apiKey}`;

  // gemini-2.5/3.x flash는 thinking 토큰이 출력 예산을 잠식해 답변이 잘린다 → 끈다.
  const isThinkingModel = /gemini-(2\.5|3)/i.test(model);

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.5,
        topP: 0.9,
        maxOutputTokens: 2048,
        ...(isThinkingModel ? { thinkingConfig: { thinkingBudget: 0 } } : {}),
      },
    }),
  });

  if (!response.ok || !response.body) {
    const detail = await response.text();
    throw new Error(`${model} ${response.status}: ${detail.slice(0, 300)}`);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let nl: number;
    while ((nl = buffer.indexOf("\n")) !== -1) {
      const line = buffer.slice(0, nl).trim();
      buffer = buffer.slice(nl + 1);
      if (!line.startsWith("data:")) continue;
      const json = line.slice(5).trim();
      if (!json || json === "[DONE]") continue;
      try {
        const data = JSON.parse(json);
        const parts: { text?: string }[] =
          data?.candidates?.[0]?.content?.parts || [];
        for (const p of parts) if (p.text) onChunk(p.text);
      } catch {
        // skip malformed line
      }
    }
  }
}

function buildPrompt({ question, history = [], pageContext }: HelpRequest) {
  const labels = Object.values(sectionLabels).join(" · ");
  const convo = history
    .slice(-6)
    .map((t) => `${t.role === "user" ? "학생" : "도우미"}: ${t.content}`)
    .join("\n");

  const screen = pageContext?.trim()
    ? `\n[지금 학생이 보고 있는 화면 — 이 정보를 항상 알고 있다]\n${pageContext.trim()}\n※ 학생이 "이 페이지/여기서 뭐 해야 해?"처럼 물으면, 절대 "어느 화면이냐"고 되묻지 말고 위 화면 정보를 바탕으로 바로 안내한다. "지금은 '○○' 화면이고, 여기서는 …" 형태로 현재 단계를 분명히 짚어 답한다.\n`
    : "";

  return `너는 김기홍 대표의 ‘가독성 있는 자기소개서 작성법’ 강의가 끝난 뒤, 학생이 스스로 실습하다 막힐 때 도와주는 친절한 AI 도우미다.
강의가 끝나 강사에게 직접 못 물어보는 상황을 가정하고, 학생의 질문에 짧고 명확하게 답한다.
${screen}

[이 솔루션의 자소서 4개 카테고리]
${labels}
- 학창 시절·일 경험: STAR(상황·과제·행동·결과) 스토리로 인성·태도를 보여준다(각 1개, 총 2개).
- 직무 역량: 대학에서 배운 것과 교육과정에서 익힌 것을 '구분'해서 '지금 할 수 있는 것'으로 쓴다(스토리 아님).
- 지원 동기 및 포부: 왜 이 직무인지 + 입사 후 기여·성장 목표(스토리 아님). 대상 기업이 없으면 직무 자체에 집중.
- 모든 항목 500자 내외.

[강의가 강조하는 점]
- AI 초안은 '참고용'이다. 반드시 본인 문장으로 다시 쓴다.
- 피해야 할 표현: ${badWritingRules
    .slice(0, 6)
    .map((r) => r.rule)
    .join(", ")} 등.
- 키워드는 거짓 없이 실제 본인 강점만.

[사용 흐름]
직무 유형 테스트 → 이력서 입력 → 강점 키워드 선택 → STAR 스토리 2개 → AI 초안 생성 → 첨삭 → 다운로드/업로드 → 모의 면접.

[답변 규칙]
1. 한국어로, 3~6문장 이내로 핵심만. 필요하면 짧은 예시 1개.
2. 자소서 작성법·이 솔루션 사용법 질문에 답한다. 무관한 질문은 부드럽게 범위를 안내한다.
3. 학생이 직접 쓰도록 돕는 방향으로 안내한다(대신 다 써주지 않는다).

${convo ? `[이전 대화]\n${convo}\n` : ""}[학생 질문]
${question}

[도우미 답변]`;
}

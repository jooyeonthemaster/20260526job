import {
  badWritingRules,
  goodWritingRules,
  sectionLabels,
} from "@/lib/lecture-data";
import type { StudioPayload } from "@/lib/types";

export const runtime = "nodejs";

type StreamRequest = { payload: StudioPayload };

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

  const body = (await request.json()) as StreamRequest;
  const prompt = buildPrompt(body.payload);

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let succeeded = false;
      let lastErr = "";
      // 라이브 토큰 대신 전체를 버퍼링한다 — 분량이 짧으면 보강 패스 후 최종본만 보낸다.
      let full = "";

      for (const model of FALLBACK_MODELS) {
        try {
          full = "";
          await streamFromGemini({
            model,
            apiKey,
            prompt,
            onChunk: (text) => {
              full += text;
            },
          });
          succeeded = true;
          break;
        } catch (error) {
          lastErr = error instanceof Error ? error.message : String(error);
        }
      }

      if (succeeded) {
        // 모델이 분량 지시를 자주 무시하므로, 짧은 항목은 기존 내용을 늘려 보강한다.
        try {
          full = await enforceLength(full, apiKey);
        } catch {
          /* 보강 실패 시 원본 유지 */
        }
        controller.enqueue(encoder.encode(full));
      } else {
        controller.enqueue(
          encoder.encode(`\n\n[ERROR] 초안 생성에 실패했습니다. ${lastErr}`),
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

const SECTION_KEYS = ["school", "work", "competency", "motivation"] as const;
const MIN_BODY_CHARS = 480; // 이 아래면 보강 패스를 돈다(목표 500~580).

// 특정 섹션 BODY의 한국어 음절 수(공백 제외)를 잰다.
function sectionBodyChars(text: string, key: string): number {
  const m = text.match(
    new RegExp(
      `##\\s*SECTION\\s+${key}[\\s\\S]*?BODY:([\\s\\S]*?)(?:\\n\\s*KEYWORDS:|\\n\\s*CHECKLIST:|##\\s*SECTION|##\\s*QUALITY|$)`,
      "i",
    ),
  );
  if (!m) return 0;
  return m[1].replace(/\s/g, "").length;
}

// 모델이 분량 지시를 무시해 짧게 쓰는 경우가 잦다. 짧은 항목이 하나라도 있으면,
// '이미 쓴 초안을 더 길게 풀어쓰는' 보강 패스를 한 번 돌려 분량을 끌어올린다.
// (새로 쓰기보다 기존 텍스트 확장이 LLM에 훨씬 안정적이다.)
async function enforceLength(fullText: string, apiKey: string): Promise<string> {
  let text = fullText;
  // 모델이 한 번에 잘 안 늘리므로 최대 2회까지 보강한다(여전히 짧은 항목이 남을 때만).
  for (let pass = 0; pass < 2; pass++) {
    const lens = SECTION_KEYS.map((k) => sectionBodyChars(text, k));
    if (!lens.some((n) => n > 0 && n < MIN_BODY_CHARS)) break;
    const expanded = await expandDraft(text, apiKey);
    if (!expanded) break;
    text = expanded;
  }
  return text;
}

async function expandDraft(
  fullText: string,
  apiKey: string,
): Promise<string | null> {
  const expandPrompt = `아래는 이미 작성된 자기소개서 초안이다. 일부 항목 BODY가 너무 짧다(자소서로 부적합).
규칙:
1. 새로운 사실·수치·고유명사를 절대 지어내지 말 것. 기존 내용을 더 구체적으로 풀어쓰기만 한다(행동·근거·결과·직무 연결을 문장 단위로 부연).
2. **모든 SECTION의 BODY를 560~640자(한국어 음절, 공백 제외)로** 넉넉히 채운다. 짧게 끝내면 실패다. 이미 충분히 긴 항목은 핵심을 유지한 채 다듬는다.
3. 각 BODY는 최소 10문장. 두괄식·한 문장 한 생각 원칙 유지, 피동형·번역투·접속어 남용 금지.
4. 출력은 입력과 똑같은 형식(## SECTION school/work/competency/motivation 각각 TITLE:/BODY:/KEYWORDS:/CHECKLIST: + 마지막 ## QUALITY)을 그대로 사용한다. 마커·코드블록·다른 설명은 한 글자도 추가하지 않는다.

[현재 초안]
${fullText}`;

  for (const model of FALLBACK_MODELS) {
    try {
      let expanded = "";
      await streamFromGemini({
        model,
        apiKey,
        prompt: expandPrompt,
        onChunk: (t) => {
          expanded += t;
        },
      });
      const hasAllSections = SECTION_KEYS.every((k) =>
        new RegExp(`##\\s*SECTION\\s+${k}`, "i").test(expanded),
      );
      // 보강본이 형식을 갖추고 원본보다 짧아지지 않았을 때만 채택한다.
      if (
        hasAllSections &&
        expanded.replace(/\s/g, "").length >=
          fullText.replace(/\s/g, "").length * 0.9
      ) {
        return expanded;
      }
    } catch {
      /* 다음 모델로 폴백 */
    }
  }
  return null; // 보강 실패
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
  onChunk: (text: string) => void;
}) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model,
  )}:streamGenerateContent?alt=sse&key=${apiKey}`;

  // gemini-2.5/3.x flash는 thinking 토큰이 출력 예산을 잠식해, 긴 자소서 생성이
  // MAX_TOKENS로 잘릴 수 있다 → 끈다(생성 품질은 상세 프롬프트로 충분히 확보).
  const isThinkingModel = /gemini-(2\.5|3)/i.test(model);

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.55,
        topP: 0.92,
        maxOutputTokens: 12288,
        ...(isThinkingModel ? { thinkingConfig: { thinkingBudget: 0 } } : {}),
      },
    }),
  });

  if (!response.ok || !response.body) {
    const detail = await response.text();
    throw new Error(`${model} ${response.status}: ${detail.slice(0, 500)}`);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    let lineBreak: number;
    while ((lineBreak = buffer.indexOf("\n")) !== -1) {
      const rawLine = buffer.slice(0, lineBreak).trim();
      buffer = buffer.slice(lineBreak + 1);
      if (!rawLine.startsWith("data:")) continue;
      const json = rawLine.slice(5).trim();
      if (!json || json === "[DONE]") continue;
      try {
        const data = JSON.parse(json);
        const parts: { text?: string }[] =
          data?.candidates?.[0]?.content?.parts || [];
        for (const part of parts) {
          if (part.text) onChunk(part.text);
        }
      } catch {
        // skip malformed line
      }
    }
  }
}

function buildPrompt(payload: StudioPayload) {
  const track = payload.profile.motivationTrack === "company" ? "company" : "job";
  const motivationGuide =
    track === "company"
      ? `지원 기업이 정해진 ‘기업 맞춤형’ 트랙이다. profile.company / profile.industry / profile.targetCompanyInfo 를 근거로, 이 기업·산업과 직무를 자연스럽게 연결한다. (단, 회사 정보 복붙 금지 — 나의 해석을 넣는다.)`
      : `지원 기업이 정해지지 않은 ‘직무 중심’ 트랙이다(서울시 과정 = 불특정 다수 기업 대상). 특정 회사 이야기는 빼고, 왜 이 ‘직무’를 선택했는지에 집중한다. ‘귀사’ 표현 금지.`;

  return `너는 김기홍 대표의 ‘가독성 있는 자기소개서 작성법’ 강의를 진행하는 전문 강사이자 첨삭자다.
강의에서 가르친 양식·문장 원칙·분량 기준을 엄격하게 따라, 최종 4개 자소서 항목 본문을 한 번에 생성한다.
학생이 입력한 모든 사실 정보(이력서, STAR 경험 2개, 강점 키워드, 기술 스택, 직무 역량 입력)를 빠짐없이 활용한다.

[학생 입력 데이터 — 모두 반영]
${JSON.stringify(payload, null, 2)}

==============================================
[분량 통제 — 가장 중요한 규칙]
==============================================
1. 각 항목 본문(BODY)은 **반드시 500자 이상 600자 이하**(한국어 음절, 공백 제외), 목표는 **540자**다. 300~400자대로 끝나면 무조건 실패다.
2. 글자 수는 LLM이 정확히 못 세므로 **문장 수로도 보장한다 — 각 항목 BODY는 최소 8문장, 권장 9~11문장**(소제목·KEYWORDS·CHECKLIST 제외, 본문 문장만).
3. 특히 STAR가 들어가는 학창 시절·일 경험은 상황·과제·행동·결과를 각각 별도 문장으로 충분히 풀어 **STAR 단락만 5문장 이상**으로 쓴다.
4. 출력 전 문장 수를 세어 8문장 미만이거나 짧으면 아래 순서로 한 문장씩 늘려 다시 쓴다 — 짧으면 즉시 실패:
   (a) 행동(Action)을 한 문장 더 구체적으로 (무엇을·어떻게·왜)
   (b) 결과(Result)의 정량·정성 효과를 한 문장 더 풀어쓴다
   (c) 배운 점·태도를 한 문장 덧붙인다
   (d) 지원 직무와의 연결 고리를 한 문장 더 추가
5. 절대 짧게 마무리하지 않는다. 8문장·500자를 채우기 전에는 끝내지 않는다.

==============================================
[4개 카테고리 구조 — 매우 중요]
==============================================
최종 카테고리는 4개이며, 모두 **목표 540자(500~600자), 본문 최소 8문장**, 한국어 음절·공백 제외다.
- 스토리(STAR)가 들어가는 항목: **school(학창 시절), work(일 경험)** 두 개뿐.
- 스토리가 들어가지 않는 항목: **competency(직무 역량), motivation(지원 동기 및 포부)** — 데이터·다짐 기반.
STAR 경험 배열(payload.stories)은 category 가 school/work 인 것을 각 항목에 매칭해 직무 관점으로 재구성한다(직접 인용 금지).

==============================================
[항목별 양식 — 각 500자 내외, 구조 엄수]
==============================================

A) school (학창 시절 = 성장과정 + 성격의 장단점)
- 한줄 소제목 [8~12자, 대괄호 포함]
- S1. 가치관·성격 장점 두괄식 선언 (2문장, 90~120자)
- S2. 학창 시절 경험 STAR — 상황·과제·행동·결과를 라벨 없이 한 단락으로, 5문장 이상 (320~380자, 본인 행동 중심 + 정량 결과)
- S3. 지원 직무에서 그 태도가 발휘되는 방식 (2문장, 90~120자)
규칙: 단점은 길게 쓰지 않고 장점 중심. 출생부터의 연대기·가족 자랑 금지.

B) work (일 경험)
- 한줄 소제목 [8~12자]
- S1. 일 경험에서 드러난 태도 두괄식 선언 (2문장, 90~120자)
- S2. 아르바이트·인턴·사회생활 경험 STAR — 라벨 없이 한 단락, 5문장 이상 (320~380자, 구체 업무 + 정량 성과)
- S3. 그 경험이 지원 직무에 주는 강점 (2문장, 90~120자)
규칙: 작은 알바라도 책임감·협업·개선을 보여주면 좋다. ‘대학 팀플’만 쓰는 뻔한 전개 금지.

C) competency (직무 역량 = 보유 직무역량 + 직무를 위한 노력) — **스토리 아님, 데이터 기반**
- 한줄 소제목 [직무 핵심 역량 선언]
- S1. 대학·전공에서 쌓은 지식·기술 (profile.competencyUniversity 기반, 140~180자)
- S2. 직무 교육과정에서 습득한 실무 역량 (profile.competencyTraining 기반 — 구체 도구·결과물, 200~250자)
- S3. 자기주도 학습·자격증 등 ‘그 외’ 역량 (profile.competencyEtc 기반 — 입력이 있으면 2문장으로 잇고, 비어 있으면 이 단계는 생략, 90~120자)
- S4. 지금 수행 가능한 직무로 마무리 (2문장, 90~120자)
규칙: **반드시 시간 순서(대학 → 직무 교육과정 → 그 외 자기주도/자격증)로 배치하고, 각 역량이 ‘어디서’ 얻어진 것인지 출처를 분명히 해 셋을 절대 섞지 말 것.** 기술명만 나열하지 말고 ‘무엇을 할 수 있다’로. 자격증·어학(profile.certificates/language)도 근거로 활용.

D) motivation (지원 동기 및 포부 = 직무 지원동기 + 입사 후 포부) — **스토리 아님, 다짐 기반**
- 한줄 소제목 [직무 선택 + 포부 연결 메시지]
- S1. 이 ‘직무’를 선택한 동기 (3문장, 160~200자)
- S2. ${track === "company" ? "지원 기업·산업과 직무의 연결 (2~3문장, 150~190자)" : "준비한 역량으로 이 직무를 잘 할 수 있는 이유 (2~3문장, 150~190자)"}
- S3. 입사 후 기여 방식과 성장 목표 (3문장, 160~200자)
※ 지원 동기 트랙: ${motivationGuide}

==============================================
[문장 품질 — 강의 11가지 감점 표현 절대 금지]
==============================================
${badWritingRules.map((r, i) => `${i + 1}. ${r.rule}${r.example ? ` (예: ${r.example})` : ""}`).join("\n")}

[지향할 합격 문장 6원칙]
${goodWritingRules.map((r, i) => `${i + 1}. ${r}`).join("\n")}

==============================================
[작성 규칙 — 위반 시 자동 탈락]
==============================================
1. **각 항목 500자 이상 600자 이하(목표 540자), 본문 최소 8문장**. 한국어 음절(공백 제외) 기준. 짧으면 행동·결과·직무 연결을 한 문장씩 늘려 반드시 채운다. 300~400자대는 자동 탈락.
2. 양식 구조 S1/S2/S3 라벨은 본문에 노출하지 말고 흐름으로 녹인다.
3. 한줄 소제목은 첫 줄에 대괄호 [ ] 로 감싼다.
4. 사실을 지어내지 않는다. 수치/날짜/회사명이 없으면 "[수치 확인 필요]" 또는 "[사실 확인 필요]"로 표기.
5. 두괄식 — 모든 항목 첫 문장에 핵심 메시지가 드러난다.
6. 피동형/번역투/접속어 남용/지시어 모호/긴 문장 금지.
7. 항목 간 내용 중복 금지 (학창 시절 / 일 경험 / 직무 역량 / 지원 동기·포부).
8. school·work 는 STAR 경험으로, competency·motivation 은 입력 데이터·다짐으로 — 성격이 섞이지 않게.

==============================================
[출력 형식 — 정확히 이 마커만 사용. 다른 텍스트·코드블록·설명 절대 금지]
==============================================

## SECTION school
TITLE: [한줄 소제목 텍스트]
BODY:
{목표 540자(500~600자)·최소 8문장 본문 — 양식 A 구조로 자연스럽게. 빈 줄로 단락 구분 가능}
KEYWORDS: 활용한 강점 키워드 (쉼표 구분, 3~5개)
CHECKLIST:
- 학생이 다시 검토할 점 1
- 학생이 다시 검토할 점 2
- 학생이 다시 검토할 점 3

## SECTION work
TITLE: ...
BODY:
...
KEYWORDS: ...
CHECKLIST:
- ...

## SECTION competency
TITLE: ...
BODY:
...
KEYWORDS: ...
CHECKLIST:
- ...

## SECTION motivation
TITLE: ...
BODY:
...
KEYWORDS: ...
CHECKLIST:
- ...

## QUALITY
HEADLINE: 전체 평가 1문장
SCORE: 0-100 정수
WARNINGS:
- 문장 품질 경고 (피동형/번역투/접속어 남용 등 발견 시)
MISSING:
- 학생에게 추가로 물어볼 질문 (최대 3개)

[항목별 라벨]
${Object.entries(sectionLabels).map(([k, v]) => `- ${k}: ${v}`).join("\n")}

지금부터 위 형식만 사용해서 4개 SECTION(school→work→competency→motivation) + 1개 QUALITY 블록을 순서대로 출력하라. 다른 설명·머리말·꼬리말은 한 글자도 출력하지 마라.
`;
}

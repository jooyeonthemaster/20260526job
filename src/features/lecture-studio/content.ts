import type { SectionKey, ToneMode } from "@/lib/types";

export const toneLabels: Record<ToneMode, string> = {
  professional: "전문적",
  warm: "자연스러움",
  direct: "담백함",
};

export const instructorProofs = [
  {
    title: "서울시 일자리사업 10년",
    detail: "구직자 취업 지원 현장에서 쌓은 자소서·면접 노하우",
  },
  {
    title: "채용 면접관",
    detail: "다수 기관 면접 심사 — 합격하는 서류의 기준을 안다",
  },
  {
    title: "대학 겸임교수",
    detail: "학생 수준에서 바로 쓰는 항목별 작성 구조",
  },
  {
    title: "자소서·면접 코칭",
    detail: "수강생의 경험을 직무 언어로 바꾸는 현장형 첨삭",
  },
] as const;

export const categoryNotes: Record<
  SectionKey,
  { purpose: string; evidence: string; avoid: string }
> = {
  school: {
    purpose: "학창 시절 경험에서 형성된 가치관·성격 장점을 직무 태도로 연결",
    evidence: "반복 행동, 선택의 이유, 팀·관계 속에서 맡은 역할",
    avoid: "출생부터 시간순 나열·단점을 길게 쓰기",
  },
  work: {
    purpose: "알바·인턴·사회 경험으로 책임감·협업·태도를 증명",
    evidence: "구체 업무, 책임·갈등·개선 장면, 정량 성과",
    avoid: "‘대학 팀 프로젝트’만 쓰는 뻔한 경험",
  },
  competency: {
    purpose: "대학·교육과정에서 쌓은 역량을 구분해 수행 가능성 증명",
    evidence: "전공·자격증, 교육과정 습득 기술, 프로젝트 결과물",
    avoid: "기술명만 나열·대학과 교육과정 역량을 섞기",
  },
  motivation: {
    purpose: "직무 선택 동기와 입사 후 포부를 한 흐름으로 묶기",
    evidence: "직무 선택 계기, 준비한 역량, 종료 시점 목표",
    avoid: "‘귀사의 비전에 공감’ 같은 빈말",
  },
};

export const categoryOutputs: Record<SectionKey, string> = {
  school: "가치관·성격 장점 → STAR 근거 → 직무 태도",
  work: "일 경험 태도 선언 → STAR 근거 → 직무 강점",
  competency: "대학 역량 → 교육과정 역량 → 수행 가능 직무",
  motivation: "직무 선택 동기 → (기업 연결) → 입사 후 기여·목표",
};

export const categoryDeepDive: Record<
  SectionKey,
  { prompt: string; input: string[]; example: string; aiContext: string }
> = {
  school: {
    prompt: "학창 시절의 한 장면이 현재 직무 태도로 연결됐는가?",
    input: ["반복 행동", "선택의 이유", "현재 달라진 태도"],
    example: "매일 오류 목록을 정리한 습관 → 끝까지 완성하는 태도",
    aiContext: "학창 시절(성장과정+성격 장점) 항목 구조를 강의 공식에 맞게 점검",
  },
  work: {
    prompt: "일 경험에서 보여준 태도가 직무 강점으로 연결되는가?",
    input: ["알바·인턴 업무", "책임·갈등·개선 장면", "정량 성과"],
    example: "물류 알바 동선 개선 제안 → 작업 시간 하루 20분 단축",
    aiContext: "일 경험 항목의 STAR 구조와 직무 연결 점검",
  },
  competency: {
    prompt: "대학에서 배운 역량과 교육과정에서 익힌 역량이 구분되는가?",
    input: ["전공·자격", "교육과정 습득 기술", "프로젝트 결과물"],
    example: "대학 DB 지식 + 교육과정에서 Spring 결제 API 직접 구현",
    aiContext: "직무 역량 항목을 대학/교육과정 타임라인으로 분리",
  },
  motivation: {
    prompt: "직무 선택 동기와 입사 후 포부가 한 흐름으로 이어지는가?",
    input: ["직무 선택 계기", "준비한 역량", "종료 시점 목표"],
    example: "백엔드 안정성에 흥미 → 운영 이슈 매뉴얼화로 기여 목표",
    aiContext: "지원동기+포부 항목의 묻지마 지원 표현 제거",
  },
};

export const talentSectionMap = [
  "성격 장점",
  "직무역량",
  "성격 장점",
  "지원동기",
  "성장과정",
  "직무역량",
  "포부",
  "지원동기",
  "직무역량",
] as const;

export const talentProofPrompts = [
  "협업 상황에서 내 행동이 바뀐 장면을 고릅니다.",
  "기술을 익혀 실제 기능으로 만든 장면을 붙입니다.",
  "원칙을 지키기 위해 불편함을 감수한 경험이 필요합니다.",
  "실패 후 다시 시도한 근거가 있으면 지원동기가 살아납니다.",
  "선택의 이유와 이후 달라진 태도를 성장과정에 씁니다.",
  "새로운 아이디어가 기능·프로세스 개선으로 이어진 사례를 씁니다.",
  "긴 호흡으로 버틴 기간과 목표를 포부의 KPI로 바꿉니다.",
  "산업·사용자·팀 관점으로 시야가 넓어진 순간을 찾습니다.",
  "빠른 실행이 결과로 이어진 수치나 피드백을 연결합니다.",
] as const;

export const talentDetailCards = [
  { proof: "회의 기록, 역할 분담표, 갈등 조율 장면", risk: "좋은 사람이라는 평가만 남기면 약합니다.", question: "내가 팀의 속도나 분위기를 바꾼 행동은 무엇인가?" },
  { proof: "기술 학습 기록, 구현 기능, 오류 해결 과정", risk: "기술명만 나열하면 실무 가능성이 보이지 않습니다.", question: "어떤 기능을 어떤 기술로 직접 만들었는가?" },
  { proof: "규칙을 지킨 선택, 품질 기준, 책임 있는 보고", risk: "원칙주의가 융통성 없음처럼 보이지 않게 결과를 붙입니다.", question: "불편해도 기준을 지켜 얻은 결과가 있는가?" },
  { proof: "실패 후 재시도, 낯선 과제 도전, 개선 결과", risk: "무모함보다 준비된 시도와 학습을 보여줘야 합니다.", question: "실패 뒤 무엇을 바꾸어 다시 시도했는가?" },
  { proof: "끝까지 맡은 경험, 자율적 개선, 책임 완수", risk: "책임감은 가장 흔한 단어라 구체 행동이 반드시 필요합니다.", question: "누가 시키지 않았는데 내가 책임진 일은 무엇인가?" },
  { proof: "새 아이디어, 기능 개선, 사용자 관점 전환", risk: "튀는 아이디어보다 실제 가치 창출이 중요합니다.", question: "내 아이디어가 결과물에 어떻게 반영되었는가?" },
  { proof: "긴 기간의 몰입, 반복 훈련, 목표 달성", risk: "열심히 했다는 말만 반복하면 포부가 약해집니다.", question: "버틴 기간과 목표를 수치나 결과로 말할 수 있는가?" },
  { proof: "산업 이해, 사용자 관점, 다양한 협업 경험", risk: "어학 능력만 쓰면 직무 연결이 약합니다.", question: "넓어진 관점이 어떤 선택이나 행동으로 이어졌는가?" },
  { proof: "빠른 의사결정, 실행 계획, 피드백 반영", risk: "리더라는 호칭보다 움직인 방식과 결과가 중요합니다.", question: "내 실행이 팀의 다음 행동을 빠르게 만든 순간은 무엇인가?" },
] as const;

export const writingDiagnostics = [
  {
    why: "가정형 피동 표현은 책임 소재를 흐립니다.",
    method: "주어를 앞으로 가져오고, 내가 할 행동을 동사로 끝냅니다.",
  },
  {
    why: "감정 표현이 반복되어 문장이 길고 흐릿합니다.",
    method: "핵심 감정 하나만 남기고 나머지는 삭제합니다.",
  },
  {
    why: "‘그’가 무엇을 가리키는지 불명확합니다.",
    method: "지시어를 실제 명사로 바꿔 평가자가 바로 읽게 합니다.",
  },
  {
    why: "조사가 겹치면 문장 리듬이 어색해집니다.",
    method: "불필요한 조사를 덜어 자연스러운 구어 문장으로 바꿉니다.",
  },
  {
    why: "명사형 표현이 많으면 문장이 딱딱하고 책임 주체가 흐립니다.",
    method: "‘~적인 것’을 실제 행동 동사로 바꾸면 문장이 짧아집니다.",
  },
  {
    why: "같은 뜻의 단어를 반복하면 평가자가 핵심을 놓칩니다.",
    method: "중복 단어 하나를 지우고 남은 자리에 결과를 넣습니다.",
  },
  {
    why: "번역투는 자기소개서 문장을 보고서처럼 멀게 만듭니다.",
    method: "‘행한다, 갖는다, 시키다’를 한국어 동사로 풀어 씁니다.",
  },
  {
    why: "긴 문장은 좋은 경험도 읽기 어렵게 만듭니다.",
    method: "문장을 둘로 나누고 첫 문장에 핵심 행동을 둡니다.",
  },
] as const;

export const keywordMappingRows = [
  {
    keyword: "책임감",
    episode: "팀 프로젝트 마감 지연을 끝까지 정리",
    section: "성장과정 / 직무역량",
  },
  {
    keyword: "소통",
    episode: "요구사항을 기능 단위로 나눠 팀에 공유",
    section: "성격 장점",
  },
  {
    keyword: "Spring",
    episode: "회원·게시판 기능 구현과 예외 처리",
    section: "보유 직무역량",
  },
  {
    keyword: "자기주도",
    episode: "사이드 프로젝트 운영 기록을 GitHub에 정리",
    section: "지원동기 / 포부",
  },
] as const;

export const reviewExamples: Record<
  SectionKey,
  { issue: string; direction: string; improved: string }
> = {
  school: {
    issue: "어릴 때부터 성실했습니다.",
    direction: "성실함이 드러난 학창 시절 행동과 현재 직무 태도를 연결",
    improved: "프로젝트 마감 전 매일 오류 목록을 정리하며 맡은 기능을 끝까지 완성했습니다.",
  },
  work: {
    issue: "아르바이트 경험이 있습니다.",
    direction: "일 경험에서 보여준 책임감·개선 행동을 직무 강점으로 연결",
    improved: "물류 분류 알바에서 동선을 다시 설계해 작업 시간을 하루 20분 줄였습니다.",
  },
  competency: {
    issue: "Java, Spring, MySQL을 사용할 수 있습니다.",
    direction: "대학에서 배운 지식과 교육과정에서 익힌 기술을 구분해 제시",
    improved: "대학에서 자료구조·DB를 배우고, 교육과정에서 Spring으로 결제 API를 직접 구현했습니다.",
  },
  motivation: {
    issue: "귀사의 비전에 깊이 공감하여 지원했습니다.",
    direction: "직무 선택 이유와 입사 후 기여 목표를 한 흐름으로",
    improved: "사용자 요청이 안정적으로 처리되는 구조에 흥미를 느껴 백엔드를 선택했고, 입사 후 운영 안정성을 높이는 개발자로 성장하고자 합니다.",
  },
};

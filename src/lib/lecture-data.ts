import type {
  BeforeAfterExample,
  DiamondStep,
  DraftSections,
  FormRule,
  SectionGuide,
  SectionKey,
  SlideMeta,
  StoryInput,
  StudentProfile,
  TalentArchetype,
} from "@/lib/types";

// 최종 4개 카테고리. 순서: 학창 시절 → 일 경험 → 직무 역량 → 지원 동기 및 포부
export const sectionOrder: SectionKey[] = [
  "school",
  "work",
  "competency",
  "motivation",
];

export const sectionLabels: Record<SectionKey, string> = {
  school: "학창 시절",
  work: "일 경험",
  competency: "직무 역량",
  motivation: "지원 동기 및 포부",
};

// 클라이언트 요청: 분량 전부 500자로 통일(기존 보유 직무역량 1000자 폐지).
export const sectionTargets: Record<SectionKey, string> = {
  school: "500자 내외",
  work: "500자 내외",
  competency: "500자 내외",
  motivation: "500자 내외",
};

export const sectionAccent: Record<SectionKey, string> = {
  school: "#6366f1",
  work: "#0ea5e9",
  competency: "#06b6d4",
  motivation: "#10b981",
};

// STAR 스토리는 학창 시절·일 경험 두 카테고리에만 들어간다.
export const storySectionOrder: SectionKey[] = ["school", "work"];

export const sectionGuides: Record<SectionKey, SectionGuide> = {
  school: {
    intent:
      "성장과정과 성격의 장단점을 하나로 묶는다. 학창 시절의 한 장면에서 형성된 가치관·성격 장점을, 지금의 직무 태도로 두괄식으로 연결한다. (인성·태도 — STAR 스토리)",
    formula: [
      "한줄 소제목 — 핵심 가치·성격 장점 압축",
      "S1. 가치관·성격 장점 두괄식 선언",
      "S2. 학창 시절 경험 (S-T-A-R 구조로 자연스럽게)",
      "S3. 지원 직무에서 그 태도가 발휘되는 방식",
    ],
    evidence: [
      "학창 시절 반복된 행동 패턴과 선택의 이유",
      "팀·관계 속에서 맡은 역할과 문제 해결 장면 1개",
      "현재 지원 직무로 이어지는 태도 키워드",
    ],
    cautions: [
      "출생부터 시작하는 연대기·가족 자랑 금지",
      "단점은 길게 쓰지 않고 장점 중심으로",
      "감성적 추억담 대신 직무로 이어지는 행동의 단서",
    ],
  },
  work: {
    intent:
      "아르바이트·인턴·대외활동 등 사회 경험에서 보여준 책임감·협업·문제해결을 직무 태도로 연결한다. 신입이라도 알바 경험이 사회성과 태도를 증명한다. (인성·태도 — STAR 스토리)",
    formula: [
      "한줄 소제목 — 일 경험에서 드러난 태도",
      "S1. 일 경험에서 보여준 태도 두괄식 선언",
      "S2. 사회생활·알바·인턴 경험 (S-T-A-R 구조)",
      "S3. 그 경험이 지원 직무에 주는 강점으로 마무리",
    ],
    evidence: [
      "아르바이트·인턴·대외활동의 구체 업무",
      "책임 완수·갈등 조율·개선 제안 장면",
      "정량 성과(시간 단축, 오류 감소 등)",
    ],
    cautions: [
      "‘대학 팀 프로젝트’만 쓰는 뻔한 경험은 지양",
      "감상만 적고 본인 행동·역할이 빠지지 않게",
      "작은 알바라도 태도를 보여주면 좋은 소재",
    ],
  },
  competency: {
    intent:
      "보유 직무역량과 ‘직무를 위한 노력’을 하나로 묶는다. 대학에서 배운 역량과 직무 교육과정에서 습득한 역량을 타임라인으로 구분해, 지금 할 수 있는 것을 구체적으로 증명한다. (데이터 기반 — 스토리 아님)",
    formula: [
      "한줄 소제목 — 직무 핵심 역량 선언",
      "S1. 대학·전공에서 쌓은 지식·기술",
      "S2. 직무 교육과정에서 습득한 실무 역량 (구체 도구·결과물)",
      "S3. 지금 수행 가능한 직무로 마무리",
    ],
    evidence: [
      "전공·자격증·어학 등 정량 데이터",
      "교육과정 습득 기술 (예: 에이전트 AI, AI 영상 콘텐츠, AI 마케팅)",
      "프로젝트 결과물과 본인 역할",
    ],
    cautions: [
      "기술명만 나열하지 않는다 — 어디에 어떻게 썼는지",
      "대학에서 배운 것과 교육과정에서 배운 것을 섞지 않는다",
      "막연히 ‘배웠다’로 끝내지 말고 ‘할 수 있다’로",
    ],
  },
  motivation: {
    intent:
      "직무 지원동기와 입사 후 포부를 한 흐름으로 묶는다. 왜 이 ‘직무’를 선택했는지 + 입사 후 어떻게 기여·성장할지를 연결한다. 대상 기업이 정해지지 않았으면 직무 자체에 집중하고, 정해졌으면 기업 정보로 맞춤화한다. (미래 다짐 — 스토리 아님)",
    formula: [
      "한줄 소제목 — 직무 선택 + 포부 연결 메시지",
      "S1. 이 직무를 선택한 동기 (개인 동기)",
      "S2. (기업 지정 시) 기업·산업 맥락과 연결",
      "S3. 입사 후 기여 방식과 성장 목표",
    ],
    evidence: [
      "직무 선택 계기와 준비한 역량",
      "(선택) 지원 기업의 사업 구조·산업 동향에 대한 나의 해석",
      "입사 후 맡고 싶은 일과 종료 시점 목표",
    ],
    cautions: [
      "‘귀사의 비전에 공감하여’ 같은 빈말 금지",
      "기업 IR·회사 정보 복사 금지 — 나의 해석을 넣는다",
      "대상 기업이 미정이면 직무 선택 이유에 집중",
    ],
  },
};

export const badWritingRules: { rule: string; example?: string }[] = [
  { rule: "접속어 남용", example: "그러나, 그리고, 또한이 한 문단에 반복" },
  { rule: "~적, ~것, ~의 남용", example: "효율적인 것의 의미적 가치" },
  { rule: "중복되는 표현", example: "다시 한 번 재확인" },
  { rule: "애매한 지시어", example: "그 어느 때보다 중요하다" },
  { rule: "겹치는 조사", example: "고양이는 눈이 동그랗다" },
  { rule: "군더더기 문장", example: "감사해 하고 있습니다" },
  { rule: "피동형 문장", example: "권한이 주어진다면" },
  { rule: "멋없이 긴 문장", example: "쉼표만 찍힌 두 줄짜리 문장" },
  { rule: "표현이 애매한 문장", example: "필요한 부분을 잘 처리하였다" },
  { rule: "번역투 문장", example: "~를 행한다, ~를 갖는다, ~을 시키다" },
  { rule: "~화, ~성, 수, 것 남용", example: "효율화의 가능성을 갖는 것" },
];

export const goodWritingRules = [
  "한 문장에는 한 가지 생각만 담는다.",
  "쉬운 어휘와 자연스러운 표현을 쓴다. 문법·맞춤법·띄어쓰기를 지킨다.",
  "중요한 내용을 문장 앞에 둔다.",
  "부정문보다 긍정문, 이중부정은 긍정으로 표현한다.",
  "주어와 서술어를 분명하게 맞춘다.",
  "수식어는 피수식어 바로 앞에 둔다.",
];

export const beforeAfter: BeforeAfterExample[] = [
  {
    label: "피동형 → 능동형",
    before: "권한이 주어진다면 저는 업무를 잘 수행할 수 있을 것이라 생각합니다.",
    after: "업무를 맡으면 요구사항을 먼저 확인하고 일정 안에 결과를 완성하겠습니다.",
  },
  {
    label: "군더더기 제거",
    before: "고객님께 깊은 감사의 마음을 가지고 항상 감사해 하고 있습니다.",
    after: "고객에게 감사합니다.",
  },
  {
    label: "애매한 지시어 정리",
    before: "그 어느 때 보다 디지털 역량이 중요하다.",
    after: "지금은 디지털 역량이 어느 때보다 중요하다.",
  },
  {
    label: "겹치는 조사 정돈",
    before: "고양이는 눈이 동그랗다.",
    after: "고양이 눈이 동그랗다.",
  },
  {
    label: "~적·것·의 덜기",
    before: "효율적인 것의 의미적 가치를 높이는 것이 중요하다고 생각합니다.",
    after: "업무 효율을 높이려면 반복 작업을 줄이는 기준부터 정해야 합니다.",
  },
  {
    label: "중복 표현 제거",
    before: "문제를 다시 한 번 재확인하고 개선 방향을 새롭게 다시 정리했습니다.",
    after: "문제를 재확인하고 개선 방향을 새로 정리했습니다.",
  },
  {
    label: "번역투 정리",
    before: "고객 응대 업무를 행하며 신뢰를 갖는 태도를 가지게 되었습니다.",
    after: "고객을 응대하며 신뢰를 지키는 태도를 배웠습니다.",
  },
  {
    label: "긴 문장 나누기",
    before: "프로젝트에서 요구사항을 정리하고 오류를 수정하며 팀원과 계속 소통한 결과 일정 안에 기능을 완성할 수 있었습니다.",
    after: "프로젝트에서 요구사항을 먼저 정리하고 오류를 수정했습니다. 팀원과 진행 상황을 공유해 일정 안에 기능을 완성했습니다.",
  },
];

export const formRules: FormRule[] = [
  {
    icon: "FilePen",
    title: "양식을 바꾸지 마세요",
    detail:
      "중앙에서 동일한 양식으로 서류가 발송됩니다. 임의로 표·여백을 바꾸면 일괄 편집이 어려워집니다.",
    bullets: [
      "표 셀 구조 유지",
      "기본 폰트 / 행간 유지",
      "개인 지원은 학원 양식 사용 권장",
    ],
  },
  {
    icon: "AlignLeft",
    title: "들여쓰기와 정렬",
    detail:
      "들여쓰기는 두 칸이 기본입니다. 같은 수준의 항목은 앞줄을 정확히 맞춥니다.",
    bullets: [
      "1단계 ‘1.’ 2단계 ‘가)’ 3단계 ‘(1)’",
      "공문서처럼 과도하게 들여쓰지 않기",
      "앞줄을 항상 시각적으로 정렬",
    ],
  },
  {
    icon: "Eraser",
    title: "붉은색 안내 글 정리",
    detail:
      "양식 속 붉은색 글씨는 작성 가이드입니다. 본인 내용으로 교체하거나 삭제하세요.",
    bullets: [
      "예시 텍스트를 그대로 두면 즉시 탈락",
      "본문에 안내 문구가 남지 않게 검수",
      "수정 후 색상은 본문 색으로 통일",
    ],
  },
  {
    icon: "Type",
    title: "글자체·글자 크기 통일",
    detail:
      "한 문서에서 글꼴과 크기를 통일합니다. 강조는 굵게만 사용하고 색은 절제합니다.",
    bullets: [
      "본문 한 가지 글꼴",
      "본문/제목 두 단계 글자 크기",
      "강조는 굵게 또는 동일 색 한 톤",
    ],
  },
];

export const resumeDataMap = [
  "지원분야, 교육 과정, 사용 가능 기술",
  "프로젝트명, 개발환경, 본인 역할",
  "경력·아르바이트의 구체 업무와 정량 성과",
  "수상·대외활동·봉사활동의 직무 연결점",
  "정량 성과: 시간 단축, 오류 감소, 개선 비율",
];

export const talentArchetypes: TalentArchetype[] = [
  {
    name: "소통·협력",
    sub: "팀워크",
    keywords: ["팀워크", "동료애", "공동체의식", "배려"],
    accent: "#6366f1",
  },
  {
    name: "전문성",
    sub: "직무 깊이",
    keywords: ["IT 활용", "자기계발", "탁월", "실력", "역량"],
    accent: "#0ea5e9",
  },
  {
    name: "원칙·신뢰",
    sub: "도덕성",
    keywords: ["도덕성", "인간미", "정직", "신뢰", "원칙주의"],
    accent: "#8b5cf6",
  },
  {
    name: "도전정신",
    sub: "변화 시도",
    keywords: ["개척", "모험", "도전", "과감한 시도", "위험 감수"],
    accent: "#ec4899",
  },
  {
    name: "주인의식",
    sub: "오너십",
    keywords: ["책임의식", "주인의식", "자율", "성실", "사명감"],
    accent: "#f97316",
  },
  {
    name: "창의성",
    sub: "가치 창출",
    keywords: ["상상", "창의", "인식 전환", "독창", "가치 창출"],
    accent: "#a855f7",
  },
  {
    name: "열정",
    sub: "에너지",
    keywords: ["승부 근성", "체력", "건강", "자신감"],
    accent: "#ef4444",
  },
  {
    name: "글로벌 역량",
    sub: "열린 사고",
    keywords: ["글로벌 마인드", "열린 사고", "국제 소양", "어학 능력"],
    accent: "#14b8a6",
  },
  {
    name: "실행력",
    sub: "리더십",
    keywords: ["신속한 의사결정", "리더십", "추진력", "실천"],
    accent: "#10b981",
  },
];

export const motivationDiamond: DiamondStep[] = [
  {
    number: "01",
    title: "직무를 선택한 계기",
    detail:
      "어린 시절·전공 선택 시점부터 어떤 흥미가 직무로 이어졌는지 한 문장으로.",
    example:
      "고등학교 때 우연히 코딩 동아리에 참여하면서 IT가 사회 문제를 해결하는 방식에 매료되었다.",
    accent: "#6366f1",
  },
  {
    number: "02",
    title: "학교·훈련에서 느낀 점",
    detail:
      "전공·훈련 과정에서 무엇을 배우며 직무에 대한 관점이 달라졌는지.",
    example:
      "교육 과정에서 다양한 프로젝트를 수행하며 백엔드 설계의 매력을 알게 되었다.",
    accent: "#0ea5e9",
  },
  {
    number: "03",
    title: "졸업·수료 시점의 확신",
    detail:
      "산업 동향을 보면서 왜 지금 이 직무여야 하는지 확신을 갖게 된 이유.",
    example:
      "클라우드·AI 시장 성장을 보며 데이터 기반 백엔드 개발자를 목표로 정했다.",
    accent: "#8b5cf6",
  },
  {
    number: "04",
    title: "학교에서 배운 Skill",
    detail:
      "교육 과정에서 익힌 기술·도구·방법론과 프로젝트 적용 사례.",
    example:
      "Spring·MyBatis로 게시판·회원관리를 구현했고, MVC 패턴을 익혔다.",
    accent: "#ec4899",
  },
  {
    number: "05",
    title: "학교 외 자기주도 노력",
    detail:
      "학습에서 끝나지 않고 스스로 채운 역량 — 사이드 프로젝트·강의·자격증.",
    example:
      "사이드 프로젝트로 토이 API 서버를 만들고 GitHub에 운영 사례를 정리했다.",
    accent: "#f97316",
  },
];

export const ambitionDiamond: DiamondStep[] = [
  {
    number: "01",
    title: "인성·태도로 적응",
    detail:
      "회사 생활에 잘 적응하기 위한 인성·태도. 협업과 의사소통 자세를 사례로.",
    example:
      "밝은 인상과 적극적인 소통으로 조직에 긍정 에너지를 더하는 인턴이 되겠다.",
    accent: "#6366f1",
  },
  {
    number: "02",
    title: "직무역량으로 기여",
    detail:
      "기본 업무 외에 본인이 보유한 역량으로 회사에 도움을 줄 부분.",
    example:
      "편집 역량을 살려 영상 콘텐츠 제작 지원도 함께 수행하겠다.",
    accent: "#0ea5e9",
  },
  {
    number: "03",
    title: "인턴 종료 시점 목표",
    detail:
      "3~6개월 안에 이루고 싶은 KPI형 목표 — 정규직 전환·전문가 성장·실무 학습.",
    example:
      "인턴 기간 동안 인정받는 결과를 만들어 정규직 전환을 목표로 하겠다.",
    accent: "#10b981",
  },
];

export const motivationCautions = [
  "기업이 지원동기를 묻는 이유는 묻지마 지원자를 가려내기 위함입니다.",
  "지원 기업·산업의 동향과 발전 방향을 작성 전에 모읍니다.",
  "조사한 정보 그대로 옮기지 말고 ‘나의 해석’을 담아 작성합니다.",
  "지원기업이 정해져 있지 않다면 ‘해당 직무’를 선택한 이유에 집중합니다.",
  "학교에서 배운 것 + 스스로 노력한 점으로 나누어 서술합니다.",
];

export const ambitionCautions = [
  "정규직원 입사가 아닌 인턴 활동을 가정한 포부로 작성합니다.",
  "포부는 ‘인성·태도’ + ‘직무역량’ 두 축으로 분리합니다.",
  "인턴 종료 후 목표를 분명히: 정규직 전환·전문가 성장·실무 학습.",
  "막연한 열정 대신 측정 가능한 목표를 KPI처럼 제시합니다.",
];

export const defaultProfile: StudentProfile = {
  name: "박지원",
  nameEng: "Jiwon Park",
  birth: "1999.04.12",
  address: "서울특별시 동작구 사당동 12-3",
  phone: "010-2345-6789",
  email: "jiwon.park@example.com",
  targetRole: "웹 백엔드 개발자",
  company: "네이버 클라우드 플랫폼",
  industry: "IT 서비스 · 클라우드 인프라",
  careerType: "신입",
  university: "중앙대학교 컴퓨터공학과 졸업",
  universityPeriod: "2018.03 ~ 2024.02",
  highschool: "서울 대성고등학교 졸업",
  highschoolPeriod: "2015.03 ~ 2018.02",
  certificates:
    "정보처리기사 [한국산업인력공단] 2024.05\n리눅스 마스터 2급 [한국정보통신진흥협회] 2023.09",
  military: "육군 병장 만기 전역 · 2020.06 ~ 2022.01",
  language: "TOEIC 880 [2023.11]",
  education: "중앙정보기술인재개발원 · 백엔드 개발자 전문과정",
  trainingPeriod: "2024.03 ~ 2024.08 (6개월)",
  trainingHours: "1,200 시간",
  training:
    "Java 기반 OOP, JDBC/JPA, Spring MVC·Boot, MyBatis, Oracle/MySQL, 웹표준(HTML/CSS/JS), Git/GitHub, AWS 배포까지 학습. 팀 프로젝트로 회원·게시판·결제 모듈 직접 구현.",
  techOSDB: "Windows 10, Linux(Ubuntu 20.04), Oracle 11g, MySQL 8",
  techTools: "IntelliJ IDEA, VSCode, Git/GitHub, Postman, Notion, Slack",
  techLanguages: "Java, Python, JavaScript, SQL",
  techWeb: "HTML5, CSS3, JavaScript ES6, REST API, JSON",
  techFramework: "Spring Boot, Spring MVC, JPA, MyBatis",
  techApp: "AWS SAA-Associate, 정보처리기사",
  project: "Spring 기반 회원·게시판·결제 통합 팀 프로젝트",
  projectPeriod:
    "중앙정보기술인재개발원 · 2024.06 ~ 2024.08 · 4인 팀 (백엔드 2명)",
  projectDescription:
    "Spring Boot + JPA + MySQL 로 회원가입/로그인/게시판 CRUD/결제 API 를 구현. 본인은 결제 모듈과 예외 처리·로그 표준화 담당.",
  career:
    "OOO 입시학원 수학 강사 · 2022.03 ~ 2023.12\n- 고2·고3 정규반 30명 담임, 진도표·오답노트 시스템 운영\n- 학생 평균 등급 1.8 → 1.2 향상\n물류센터 분류 아르바이트 · 2021.07 ~ 2021.08\n- 동선 최적화 제안으로 작업 시간 20분 단축",
  awards:
    "캡스톤 디자인 우수상 · 중앙대학교 · 2023.12\n2학년 성적우수 장학금 1회 수여 · 한국장학재단 · 2020.09",
  activities:
    "중앙대 알고리즘 동아리 NEXON 부장 · 2022.03 ~ 2023.02 · 주 1회 스터디 운영\n2023 우아한테크코스 프리코스 참여 (4주, 백엔드 트랙)",
  volunteer:
    "서울시 동행봉사 IT 멘토링 · 2023.07 ~ 2023.12 (24시간) · 초중등 학생 코딩 교육",
  recommendation: "중앙대 컴퓨터공학과 김OO 교수 · 캡스톤 디자인 지도교수",
  value: "맡은 일은 끝까지 결과로 증명한다는 책임감",
  desiredTeam:
    "요구사항을 명확히 공유하고 코드 리뷰로 함께 성장하는 백엔드 팀",
  tone: "professional",
  // --- 직무 역량: 대학 / 교육과정 / 기타를 구분 입력(타임라인) ---
  competencyUniversity:
    "컴퓨터공학 전공 — 자료구조·알고리즘·데이터베이스·운영체제 기초, 객체지향 설계, SQL 모델링",
  competencyTraining:
    "백엔드 개발자 전문과정(6개월) — Spring Boot·JPA로 회원/게시판/결제 API 직접 구현, AWS EC2 배포, Git 협업, 예외 처리·로그 표준화 담당",
  competencyEtc:
    "정보처리기사·리눅스마스터 2급, 사이드 프로젝트로 토이 API 서버 30일 운영(GitHub 정리)",
  // --- 일 경험(학창 시절 알바·인턴·사회생활) ---
  workExperience:
    "입시학원 수학 강사(1년 10개월) — 정규반 30명 담임, 진도표·오답노트 시스템 운영 / 물류센터 분류 아르바이트 — 동선 최적화 제안으로 작업 시간 단축",
  // --- 지원 동기 트랙: 기본은 직무 중심(대상 기업 미정) ---
  motivationTrack: "job",
  targetCompanyInfo: "",
};

// 모든 문자열 필드를 비우는 helper. tone·motivationTrack 은 기본값 유지(열거형).
export const emptyProfile: StudentProfile = {
  ...defaultProfile,
  ...(Object.fromEntries(
    Object.entries(defaultProfile)
      .filter(([k]) => k !== "tone" && k !== "motivationTrack")
      .map(([k]) => [k, ""]),
  ) as Partial<StudentProfile>),
  motivationTrack: "job",
};

// STAR 스토리는 두 개만 — 학창 시절(school) 하나, 일 경험(work) 하나.
// (클라이언트: "학창 시절 스토리 하나, 일 경험 스토리 하나, 이 두 가지")
export const defaultStories: StoryInput[] = [
  {
    id: "story-1",
    title: "캡스톤 — 사용자 피드백 12건을 0건으로 줄인 경험",
    category: "school",
    situation:
      "캡스톤에서 학생 30명이 사용하는 출석 체크 웹앱을 4인 팀으로 개발했다.",
    task:
      "출시 첫 주에 ‘QR 인식 실패’ 피드백이 12건 들어왔다. 다음 주까지 0건을 만들어야 했다.",
    action:
      "에러 로그를 직접 모아 5개 케이스로 분류하고, 카메라 권한 처리와 수동 입력 fallback UI 를 추가했다.",
    result: "다음 주 피드백이 0건으로 줄었고, 캡스톤 발표에서 우수상을 받았다.",
    insight: "‘내가 맡은 일은 끝까지 결과로 증명한다’는 기준이 이때 만들어졌다.",
    metric: "피드백 12건 → 0건 · 캡스톤 우수상 수상",
  },
  {
    id: "story-2",
    title: "입시학원 강사로 30명 학생 평균 등급 향상",
    category: "work",
    situation:
      "수학 강사로 고2·고3 정규반 30명을 담임하며 학기 초 평균 등급은 1.8 이었다.",
    task:
      "남은 한 학기 안에 학생별 약점을 진단하고 평균 등급을 1.5 이내로 끌어올려야 했다.",
    action:
      "주간 오답 노트와 진도표를 학생별로 운영하고, 매주 1:1 피드백을 15분씩 진행했다.",
    result:
      "기말 평균 등급이 1.2 로 향상되었고 학원 운영진이 시스템을 정규반 전체에 도입했다.",
    insight: "1대 다수 환경에서도 데이터로 개인을 챙기면 결과가 바뀐다는 책임감을 배웠다.",
    metric: "평균 등급 1.8 → 1.2 · 시스템 정규반 도입",
  },
];

export const emptyStory: StoryInput = {
  id: "story-empty",
  title: "",
  category: "school",
  situation: "",
  task: "",
  action: "",
  result: "",
  insight: "",
  metric: "",
};

export const emptySections: DraftSections = {
  school: { title: "", body: "", keywords: [], checklist: [] },
  work: { title: "", body: "", keywords: [], checklist: [] },
  competency: { title: "", body: "", keywords: [], checklist: [] },
  motivation: { title: "", body: "", keywords: [], checklist: [] },
};

// kicker 는 배열 위치로 자동 부여(슬라이드 추가·재배치 시 수동 번호 매김 불필요).
export const lectureSlides: SlideMeta[] = (
  [
  {
    id: "intro",
    kicker: "00",
    chapter: "Opening",
    title: "가독성 있는 자기소개서 작성법",
    subtitle:
      "한 줄의 경험이 합격을 만드는 문장으로 바뀌는 순간",
  },
  {
    id: "profile",
    kicker: "01",
    chapter: "Instructor",
    title: "강사 프로필",
    subtitle:
      "사단법인 기술벤처스타트업 협회 협회장 · 링크드코리아 김기홍 대표 · 서울시 일자리사업 10년 · 채용 면접관 · 자소서/면접 코칭 전문",
  },
  {
    id: "why",
    kicker: "03",
    chapter: "Why now",
    title: "영혼 없는 자소서, 이제 그만",
    subtitle:
      "묻지마 지원서를 가려내는 시대. 합격은 인성·태도 + 직무역량의 의도된 문장에서 만들어집니다.",
  },
  {
    id: "map",
    kicker: "04",
    chapter: "Framework",
    title: "4개 카테고리 항목 지도",
    subtitle:
      "학창 시절 / 일 경험 / 직무 역량 / 지원 동기 및 포부 — 각 500자 내외, A4 두 장. 스토리(STAR)는 학창 시절·일 경험 두 곳에만 들어갑니다.",
  },
  {
    id: "writing",
    kicker: "05",
    chapter: "Writing",
    title: "나쁜 글의 11가지 / 좋은 문장 6원칙",
    subtitle:
      "접속어 남용·피동형·번역투를 걷어내고 한 문장 한 생각의 원칙을 적용합니다.",
  },
  {
    id: "profile-input",
    kicker: "06",
    chapter: "[실습] 이력서",
    title: "이력서 입력 (정량 데이터)",
    subtitle:
      "지원 직무·학력·자격·교육 과정·직무 역량(대학/교육과정 구분)·일 경험 등 사실 정보를 채웁니다.",
  },
  {
    // 클라이언트 지정 순서: 이력서(정량) → 직무 유형 테스트(정성) → 키워드.
    // 테스트가 방금 입력한 이력서 데이터를 함께 반영하므로 이력서 '뒤'에 둔다.
    id: "job-fit-intro",
    kicker: "07",
    chapter: "Career Fit · 안내",
    title: "직무 유형 테스트 — 시작하기 전에",
    subtitle:
      "무엇을, 왜, 어떻게 하는지 먼저 안내합니다. 방금 입력한 이력서와 14개 문항을 함께 분석해 ‘내가 어떤 사람인가’를 파악하는 단계입니다.",
  },
  {
    id: "job-fit",
    kicker: "08",
    chapter: "Career Fit Test",
    title: "AI 직무 유형 테스트 — 나는 어떤 사람인가",
    subtitle:
      "앞서 입력한 이력서(정량)와 14개 응답(정성)을 함께 분석해 직무 성향·강점·추천 직무를 정리합니다. 마음에 안 들면 재검사할 수 있고, 다음 단계의 강점 키워드 선택에 활용합니다.",
  },
  {
    id: "keyword",
    kicker: "07",
    chapter: "[실습] Keyword",
    title: "강점 키워드 선택 (5~10개)",
    subtitle:
      "직무 유형 테스트·이력서를 바탕으로 나의 강점 키워드를 먼저 고릅니다. 실제 해당하는 키워드만 — 이 키워드가 STAR 스토리와 결합돼 자소서가 됩니다.",
  },
  {
    id: "story",
    kicker: "08",
    chapter: "[실습] STAR",
    title: "스토리(경험) 입력 — STAR ×2",
    subtitle:
      "학창 시절 1개 + 일 경험 1개. 상황·과제·행동·결과 + 배운 점 + 정량 성과로 인성·태도를 보여줍니다.",
  },
  {
    id: "generator",
    kicker: "09",
    chapter: "AI Studio",
    title: "AI가 4개 항목을 한 번에 완성합니다",
    subtitle:
      "강의 원칙 · STAR 구조 · 직무 역량 데이터가 결합된 프롬프트로 초안을 생성합니다. 단, 이 초안은 제출용이 아닌 ‘참고용’입니다.",
  },
  {
    id: "review",
    kicker: "10",
    chapter: "Review",
    title: "섹션 첨삭 & 재작성",
    subtitle:
      "AI 초안을 그대로 두지 않습니다. 항목별 재호출 + 본문 직접 편집 + 검수 포인트. 이 결과물은 참고용 — 본인 문장으로 다시 씁니다.",
  },
  {
    id: "export",
    kicker: "11",
    chapter: "Export",
    title: "HWP · DOCX 산출 / 매칭 사이트 업로드",
    subtitle:
      "한글(.hwpx)·Word(.docx)로 내려받아 본인 양식에 붙여넣거나, 매칭 홈페이지에 이력서·자소서를 바로 올립니다.",
  },
  {
    id: "interview",
    kicker: "12",
    chapter: "Mock Interview",
    title: "AI 면접관과 1:1 심층 면접",
    subtitle:
      "AI가 본인이 작성한 자기소개서를 근거로 심층 질문을 던지고, 답변마다 합격/감점 포인트를 즉시 피드백합니다.",
  },
  ] as SlideMeta[]
).map((s, i) => ({ ...s, kicker: String(i).padStart(2, "0") }));

// 강사 프로필 — 클라이언트 요청(2026.05.27)으로 창업 중심 이력을 취업·자소서
// 코칭 중심으로 교체. 사진 제거, 본문 인용문 제거, 두 직함 모두 볼드 처리.
// (실제 세부 이력은 클라이언트가 정리해 전달 예정 — 구조/포지셔닝을 맞춰 둠.)
export const instructor = {
  name: "김기홍",
  role: "링크드코리아 대표이사",
  // 두 직함 모두 강조(볼드 — 클라이언트 요청). instructor.css 의 titles li 가 전부 굵게.
  titles: [
    "사단법인 기술벤처스타트업 협회 협회장",
    "링크드코리아 대표이사",
  ],
  tagline: "서울시 일자리사업 10년 · 다수 기관 채용 면접관 · 자소서/면접 코칭 전문",
  email: "hiseoulceo@naver.com",
  badges: ["서울시 일자리사업 10년", "채용 면접관 다수", "자소서·면접 코칭"],
  // 3열 그리드 기준 2줄(6개)로 맞춤(클라이언트 실제 이력 전달 시 교체).
  bullets: [
    "現 ㈜링크드코리아 대표이사",
    "現 중앙대학교 겸임교수",
    "서울시 일자리·취업 지원 사업 10년 운영",
    "다수 공공·민간 기관 채용 면접관 위촉",
    "대학·공공기관 자기소개서·면접 코칭 다수",
    "공공·대학 취업 특강 및 컨설팅 다수",
  ],
};

export const heroPoints = [
  "스토리는 있지만 정리가 안 되는 자기소개서를 끝낸다",
  "4개 카테고리(학창 시절·일 경험·직무 역량·지원 동기/포부)를 정렬한다",
  "AI가 참고용 초안을, 학생이 자기 글로 다시 쓴다",
];

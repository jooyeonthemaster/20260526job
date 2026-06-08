// 클라이언트 요청(2026.05.27)으로 5개 항목 → 최종 4개 카테고리로 재편.
//  school     학창 시절          (구 성장과정 + 성격의 장단점)  · STAR 스토리
//  work       일 경험            (신설)                        · STAR 스토리
//  competency 직무 역량          (구 보유 직무역량 + 직무를 위한 노력) · 데이터 기반(스토리 X)
//  motivation 지원 동기 및 포부   (구 직무 지원동기 + 입사 후 포부)  · 미래 다짐(스토리 X)
export type SectionKey = "school" | "work" | "competency" | "motivation";

// STAR 스토리가 들어가는 카테고리(학창 시절·일 경험)만 허용하는 보조 타입.
export type StorySectionKey = Extract<SectionKey, "school" | "work">;

export type ToneMode = "professional" | "warm" | "direct";

export type StoryInput = {
  id: string;
  title: string;
  category: SectionKey;
  situation: string;
  task: string;
  action: string;
  result: string;
  insight: string;
  metric: string;
};

export type StudentProfile = {
  name: string;
  targetRole: string;
  company: string;
  industry: string;
  education: string;
  training: string;
  project: string;
  careerType: string;
  value: string;
  desiredTeam: string;
  tone: ToneMode;
  // Resume fields (optional, default "")
  nameEng: string;
  birth: string;
  address: string;
  phone: string;
  email: string;
  university: string;
  universityPeriod: string;
  highschool: string;
  highschoolPeriod: string;
  certificates: string;
  military: string;
  trainingPeriod: string;
  trainingHours: string;
  techOSDB: string;
  techTools: string;
  techLanguages: string;
  techWeb: string;
  techFramework: string;
  techApp: string;
  projectPeriod: string;
  projectDescription: string;
  career: string;
  awards: string;
  activities: string;
  volunteer: string;
  language: string;
  recommendation: string;
  // --- 클라이언트 요청 추가 필드 (2026.05.27) ---
  // 직무 역량: 대학 / 직무 교육과정 / 기타를 '구분'해서 입력 → 섞이지 않게.
  competencyUniversity: string; // 대학(전공)에서 배운 직무 역량
  competencyTraining: string; // 직무 교육과정(예: 50일 AI 과정)에서 습득한 역량
  competencyEtc: string; // 자기주도 학습·자격증 등 기타 역량
  // 일 경험(학창 시절 알바·인턴·사회생활) — 이력서 경력활동란과 연동
  workExperience: string;
  // 지원 동기 두 트랙: "job"(대상기업 미정·직무 중심, 기본) / "company"(기업 맞춤형)
  motivationTrack: "job" | "company";
  targetCompanyInfo: string; // track="company"일 때 참고할 기업 정보
};

export type DraftSection = {
  title: string;
  body: string;
  rationale?: string;
  keywords?: string[];
  checklist?: string[];
};

export type DraftSections = Record<SectionKey, DraftSection>;

export type StudioPayload = {
  profile: StudentProfile;
  strengths: string[];
  techStack: string[];
  stories: StoryInput[];
  sections: DraftSections;
};

export type GeminiMode = "draft" | "section" | "polish";

export type QualityReport = {
  headline: string;
  score: number;
  styleWarnings: string[];
  missingQuestions: string[];
  strengthMapping: string[];
};

export type SectionGuide = {
  intent: string;
  formula: string[];
  evidence: string[];
  cautions: string[];
};

export type SlideMeta = {
  id: string;
  kicker: string;
  chapter: string;
  title: string;
  subtitle: string;
};

export type TalentArchetype = {
  name: string;
  sub: string;
  keywords: string[];
  accent: string;
};

export type DiamondStep = {
  number: string;
  title: string;
  detail: string;
  example: string;
  accent: string;
};

export type BeforeAfterExample = {
  label: string;
  before: string;
  after: string;
};

export type FormRule = {
  icon: string;
  title: string;
  detail: string;
  bullets: string[];
};

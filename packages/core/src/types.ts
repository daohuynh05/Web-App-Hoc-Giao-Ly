import type { VideoDescriptor } from "@tntt/video";

export type TnttDivision =
  | "chien_con"
  | "au_nhi"
  | "thieu_nhi"
  | "nghia_si"
  | "hiep_si"
  | "chung";

export type ContentStatus = "draft" | "in_review" | "published" | "archived";

export type LessonStepType =
  | "video"
  | "reading"
  | "multiple_choice"
  | "true_false"
  | "fill_blank"
  | "order_events";

export interface DivisionMeta {
  id: TnttDivision;
  label: string;
  ageRange: string;
  scarfColorLabel: string;
  motto: string;
  badgeBgClass: string;
  badgeTextClass: string;
  borderClass: string;
}

export interface StepQuestion {
  prompt: string;
  options?: { id: string; text: string }[];
  correctOptionId?: string;
  correctBoolean?: boolean;
  sentenceWithBlank?: string;
  acceptedAnswers?: string[];
  wordBank?: string[];
  orderedItems?: { id: string; text: string }[];
  explanation: string;
  scriptureRef?: string;
}

export interface LessonStepItem {
  id: string;
  stepType: LessonStepType;
  title: string;
  video?: VideoDescriptor;
  contentParagraphs?: string[];
  highlightQuote?: { text: string; source: string };
  question?: StepQuestion;
}

export interface LessonItem {
  id: string;
  unitId: string | null;
  ownerOrgId: string | null; // null = Kho chung
  slug: string;
  title: string;
  summary: string;
  division: TnttDivision;
  xpReward: number;
  estimatedMinutes: number;
  memorizeText: string;
  memorizeSource: string;
  status: ContentStatus;
  reviewedByName?: string;
  steps: LessonStepItem[];
}

export interface LearningUnitItem {
  id: string;
  pathId: string;
  title: string;
  subtitle: string;
  bibleReference: string;
  lessonSlugs: string[];
}

export interface LearningPathItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  division: TnttDivision;
  accent: "gold" | "sky" | "emerald";
  units: LearningUnitItem[];
}

export interface ParishOrgItem {
  id: string;
  slug: string;
  parishName: string;
  chapterName: string;
  dioceseName: string;
  province: string;
  isVerified: boolean;
  studentCount: number;
  classCount: number;
}

export interface StudentRosterRecord {
  id: string;
  saintName: string;
  fullName: string;
  studentCode: string;
  pinDemo: string;
  xpTotal: number;
  streakDays: number;
  completedLessonSlugs: string[];
  parentConsented: boolean;
  averageScore: number;
}

export interface ClassAssignmentItem {
  id: string;
  classId: string;
  lessonSlug: string;
  title: string;
  dueLabel: string;
  catechistNote: string;
  completedCount: number;
  totalStudents: number;
}

export interface ParishClassItem {
  id: string;
  orgId: string;
  code: string;
  name: string;
  division: TnttDivision;
  academicYear: string;
  scheduleNote: string;
  catechistName: string;
  students: StudentRosterRecord[];
  assignments: ClassAssignmentItem[];
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  iconSymbol: string;
  imagePath: string;
  minXp?: number;
  minLessons?: number;
  minStreak?: number;
}

import {
  boolean,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  type AnyPgColumn,
} from "drizzle-orm/pg-core";

// ============================================================================
// ENUMS
// ============================================================================

export const orgTypeEnum = pgEnum("org_type", [
  "diocese", // Giáo phận
  "deanery", // Giáo hạt
  "parish", // Giáo xứ
  "tntt_chapter", // Xứ đoàn TNTT
]);

export const divisionEnum = pgEnum("tntt_division", [
  "chien_con", // Chiên Con (6-8)
  "au_nhi", // Ấu Nhi (9-11)
  "thieu_nhi", // Thiếu Nhi (12-14)
  "nghia_si", // Nghĩa Sĩ (15-17)
  "hiep_si", // Hiệp Sĩ (18+)
  "chung", // Dành cho mọi lứa tuổi / Tự học chung
]);

export const orgRoleEnum = pgEnum("org_role", [
  "system_admin",
  "org_admin", // Ban điều hành xứ đoàn / Giáo xứ
  "priest_reviewer", // Linh mục Tuyên úy / Ban Giáo lý duyệt nội dung
  "catechist", // Giáo lý viên / Huynh trưởng
  "parent", // Phụ huynh
  "student", // Đoàn sinh / Học viên
]);

export const contentStatusEnum = pgEnum("content_status", [
  "draft",
  "in_review",
  "published",
  "archived",
]);

export const videoProviderEnum = pgEnum("video_provider", [
  "youtube",
  "bunny",
  "cloudflare",
]);

export const stepTypeEnum = pgEnum("lesson_step_type", [
  "video",
  "reading",
  "multiple_choice",
  "true_false",
  "fill_blank",
  "order_events",
]);

// ============================================================================
// QUESTION PAYLOAD TYPES (JSONB)
// ============================================================================

export interface QuestionPayloadJson {
  prompt: string;
  options?: { id: string; text: string }[];
  correctOptionId?: string;
  correctBoolean?: boolean;
  sentenceWithBlank?: string; // Ví dụ: "Chúa Giêsu phán: Chính Thầy là ___ sự sống."
  acceptedAnswers?: string[];
  wordBank?: string[];
  orderedItems?: { id: string; text: string }[]; // Thứ tự đúng là thứ tự trong mảng này
  explanation: string;
  scriptureRef?: string;
}

// ============================================================================
// 1. MULTI-TENANT ORGANIZATIONS & USERS
// ============================================================================

export const organizations = pgTable("organizations", {
  id: uuid("id").defaultRandom().primaryKey(),
  parentId: uuid("parent_id").references((): AnyPgColumn => organizations.id, {
    onDelete: "set null",
  }),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  patronSaint: text("patron_saint"), // Bổn mạng xứ đoàn / giáo xứ
  orgType: orgTypeEnum("org_type").notNull().default("parish"),
  dioceseName: text("diocese_name"),
  province: text("province"),
  isVerified: boolean("is_verified").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  authUserId: uuid("auth_user_id").unique(), // Liên kết Supabase auth.users.id (nếu có email/Google)
  saintName: text("saint_name"), // Tên Thánh (VD: Tôma, Têrêsa)
  fullName: text("full_name").notNull(),
  studentCode: text("student_code").unique(), // Mã đoàn sinh đăng nhập không cần email (VD: AN2-015)
  pinHash: text("pin_hash"), // Băm mã PIN 4-6 số cho thiếu nhi
  preferredDivision: divisionEnum("preferred_division").notNull().default("au_nhi"),
  xpTotal: integer("xp_total").notNull().default(0),
  currentStreak: integer("current_streak").notNull().default(0),
  lastStudyDate: text("last_study_date"), // YYYY-MM-DD
  parentConsentAt: timestamp("parent_consent_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const memberships = pgTable(
  "memberships",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    orgId: uuid("org_id")
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    role: orgRoleEnum("role").notNull().default("student"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [uniqueIndex("memberships_org_user_role_idx").on(t.orgId, t.userId, t.role)]
);

export const guardianLinks = pgTable("guardian_links", {
  id: uuid("id").defaultRandom().primaryKey(),
  parentUserId: uuid("parent_user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  childUserId: uuid("child_user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  relationship: text("relationship").notNull().default("Phụ huynh"),
  consentGrantedAt: timestamp("consent_granted_at", { withTimezone: true }).defaultNow().notNull(),
});

// ============================================================================
// 2. MODULE B: PARISH CLASSES & ENROLLMENTS
// ============================================================================

export const classes = pgTable("classes", {
  id: uuid("id").defaultRandom().primaryKey(),
  orgId: uuid("org_id")
    .notNull()
    .references(() => organizations.id, { onDelete: "cascade" }),
  code: text("code").notNull().unique(), // VD: AN2-GXTB-2026
  name: text("name").notNull(),
  division: divisionEnum("division").notNull(),
  academicYear: text("academic_year").notNull(),
  scheduleNote: text("schedule_note"), // VD: Chúa Nhật 08:30 - Phòng Thánh Giuse
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const classMembers = pgTable(
  "class_members",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    classId: uuid("class_id")
      .notNull()
      .references(() => classes.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    isCatechist: boolean("is_catechist").notNull().default(false),
    joinedAt: timestamp("joined_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [uniqueIndex("class_members_unique_idx").on(t.classId, t.userId)]
);

// ============================================================================
// 3. SHARED CONTENT LIBRARY: VIDEOS, LEARNING PATHS & LESSONS
// ============================================================================

export const videoAssets = pgTable("video_assets", {
  id: uuid("id").defaultRandom().primaryKey(),
  ownerOrgId: uuid("owner_org_id").references(() => organizations.id, {
    onDelete: "set null",
  }), // null = Kho chung toàn hệ thống
  title: text("title").notNull(),
  provider: videoProviderEnum("provider").notNull().default("youtube"),
  providerVideoId: text("provider_video_id").notNull(),
  startSeconds: integer("start_seconds").default(0),
  endSeconds: integer("end_seconds"),
  durationSeconds: integer("duration_seconds"),
  isAiGenerated: boolean("is_ai_generated").notNull().default(false),
  isKidSafe: boolean("is_kid_safe").notNull().default(true),
  sourceChannel: text("source_channel"),
  status: contentStatusEnum("status").notNull().default("draft"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const learningPaths = pgTable("learning_paths", {
  id: uuid("id").defaultRandom().primaryKey(),
  ownerOrgId: uuid("owner_org_id").references(() => organizations.id, {
    onDelete: "set null",
  }),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  division: divisionEnum("division").notNull().default("chung"),
  accentColor: text("accent_color").notNull().default("amber"),
  sortOrder: integer("sort_order").notNull().default(0),
  status: contentStatusEnum("status").notNull().default("published"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const learningUnits = pgTable("learning_units", {
  id: uuid("id").defaultRandom().primaryKey(),
  pathId: uuid("path_id")
    .notNull()
    .references(() => learningPaths.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull(),
  bibleReference: text("bible_reference"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const lessons = pgTable("lessons", {
  id: uuid("id").defaultRandom().primaryKey(),
  unitId: uuid("unit_id").references(() => learningUnits.id, {
    onDelete: "set null",
  }), // Có thể null nếu là bài giảng riêng của lớp giáo xứ
  ownerOrgId: uuid("owner_org_id").references(() => organizations.id, {
    onDelete: "set null",
  }), // null = Kho chung; có giá trị = Bài riêng của giáo xứ
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  division: divisionEnum("division").notNull().default("au_nhi"),
  xpReward: integer("xp_reward").notNull().default(20),
  estimatedMinutes: integer("estimated_minutes").notNull().default(5),
  memorizeText: text("memorize_text"), // Câu Lời Chúa hoặc Kinh cần thuộc
  memorizeSource: text("memorize_source"),
  status: contentStatusEnum("status").notNull().default("draft"),
  reviewedByName: text("reviewed_by_name"), // VD: Lm. Giuse Nguyễn Văn A
  reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const lessonSteps = pgTable("lesson_steps", {
  id: uuid("id").defaultRandom().primaryKey(),
  lessonId: uuid("lesson_id")
    .notNull()
    .references(() => lessons.id, { onDelete: "cascade" }),
  stepType: stepTypeEnum("step_type").notNull(),
  title: text("title").notNull(),
  videoAssetId: uuid("video_asset_id").references(() => videoAssets.id, {
    onDelete: "set null",
  }),
  contentMarkdown: text("content_markdown"),
  questionPayload: jsonb("question_payload").$type<QuestionPayloadJson>(),
  sortOrder: integer("sort_order").notNull().default(0),
});

// ============================================================================
// 4. ASSIGNMENTS, PROGRESS & SPACED REPETITION (1 - 3 - 7 DAYS)
// ============================================================================

export const classAssignments = pgTable("class_assignments", {
  id: uuid("id").defaultRandom().primaryKey(),
  classId: uuid("class_id")
    .notNull()
    .references(() => classes.id, { onDelete: "cascade" }),
  lessonId: uuid("lesson_id")
    .notNull()
    .references(() => lessons.id, { onDelete: "cascade" }),
  assignedByUserId: uuid("assigned_by_user_id").references(() => users.id, {
    onDelete: "set null",
  }),
  titleOverride: text("title_override"),
  catechistNote: text("catechist_note"),
  dueAt: timestamp("due_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const lessonProgress = pgTable(
  "lesson_progress",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    lessonId: uuid("lesson_id")
      .notNull()
      .references(() => lessons.id, { onDelete: "cascade" }),
    completedSteps: integer("completed_steps").notNull().default(0),
    totalSteps: integer("total_steps").notNull().default(1),
    scorePercent: integer("score_percent").notNull().default(0),
    videoWatchedPercent: integer("video_watched_percent").notNull().default(0),
    xpEarned: integer("xp_earned").notNull().default(0),
    isCompleted: boolean("is_completed").notNull().default(false),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [uniqueIndex("lesson_progress_user_lesson_idx").on(t.userId, t.lessonId)]
);

export const spacedRepetitionReviews = pgTable(
  "spaced_repetition_reviews",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    lessonStepId: uuid("lesson_step_id")
      .notNull()
      .references(() => lessonSteps.id, { onDelete: "cascade" }),
    lastCorrect: boolean("last_correct").notNull().default(false),
    intervalDays: integer("interval_days").notNull().default(1), // 1 -> 3 -> 7 -> 14
    nextReviewAt: timestamp("next_review_at", { withTimezone: true }).notNull(),
    attemptCount: integer("attempt_count").notNull().default(1),
  },
  (t) => [uniqueIndex("sr_user_step_idx").on(t.userId, t.lessonStepId)]
);

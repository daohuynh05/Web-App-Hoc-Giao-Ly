"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  SEED_LESSONS,
  SEED_PARISH_CLASSES,
  calculateEarnedXp,
  computeUpdatedStreak,
  generateAvatarFromSeed,
  scheduleSpacedRepetition,
  type ClassAssignmentItem,
  type ContentStatus,
  type LessonItem,
  type TnttAvatarConfig,
  type TnttDivision,
} from "@tntt/core";

const STORAGE_KEY = "tntt_platform_state_v1";

export type ActiveRole = "guest_learner" | "student_pin" | "catechist_admin";

export interface ActiveProfile {
  role: ActiveRole;
  saintName: string;
  fullName: string;
  studentCode?: string;
  classCode?: string;
  parishName?: string;
  preferredDivision: TnttDivision;
}

export interface ReviewQueueEntry {
  key: string; // `${lessonSlug}::${stepId}`
  lessonSlug: string;
  lessonTitle: string;
  stepId: string;
  intervalDays: number;
  nextReviewIso: string;
  wrongCount: number;
}

export type SpiritualFlowerKey = "cau_nguyen" | "ruoc_le" | "hy_sinh" | "tong_do";

interface PersistedStateV1 {
  version: 1;
  profile: ActiveProfile;
  customAvatar?: TnttAvatarConfig | null;
  xpTotal: number;
  streakDays: number;
  lastStudyDate: string | null;
  completedLessonSlugs: string[];
  lessonScores: Record<string, number>;
  reviewQueue: ReviewQueueEntry[];
  customLessons: LessonItem[];
  lessonStatusOverrides: Record<string, { status: ContentStatus; reviewedByName?: string }>;
  extraAssignments: ClassAssignmentItem[];
  spiritualBouquet: Record<SpiritualFlowerKey, boolean>;
}

const DEFAULT_REVIEW_QUEUE: ReviewQueueEntry[] = [
  {
    key: "dau-thanh-gia-dau-chi-nguoi-kito-huu::step-dtg-3",
    lessonSlug: "dau-thanh-gia-dau-chi-nguoi-kito-huu",
    lessonTitle: "Bài 1: Dấu Thánh Giá – Dấu Chỉ Người Kitô Hữu",
    stepId: "step-dtg-3",
    intervalDays: 1,
    nextReviewIso: "2026-01-01T00:00:00.000Z",
    wrongCount: 1,
  },
  {
    key: "kinh-lay-cha-loi-kinh-chua-giesu-day::step-klc-3",
    lessonSlug: "kinh-lay-cha-loi-kinh-chua-giesu-day",
    lessonTitle: "Bài 2: Kinh Lạy Cha – Lời Kinh Chúa Giêsu Dạy",
    stepId: "step-klc-3",
    intervalDays: 1,
    nextReviewIso: "2026-01-01T00:00:00.000Z",
    wrongCount: 1,
  },
];

const INITIAL_STATE: PersistedStateV1 = {
  version: 1,
  profile: {
    role: "student_pin",
    saintName: "Têrêsa",
    fullName: "Nguyễn Ngọc Minh Châu",
    studentCode: "AN2-001",
    classCode: "AN2-GXTB",
    parishName: "Lớp Ấu Nhi 2 · GX Tân Bình",
    preferredDivision: "au_nhi",
  },
  customAvatar: null,
  xpTotal: 95,
  streakDays: 6,
  lastStudyDate: null,
  completedLessonSlugs: ["dau-thanh-gia-dau-chi-nguoi-kito-huu"],
  lessonScores: {
    "dau-thanh-gia-dau-chi-nguoi-kito-huu": 100,
  },
  reviewQueue: DEFAULT_REVIEW_QUEUE,
  customLessons: [],
  lessonStatusOverrides: {},
  extraAssignments: [],
  spiritualBouquet: {
    cau_nguyen: true,
    ruoc_le: true,
    hy_sinh: false,
    tong_do: false,
  },
};

interface LearnerContextValue {
  hydrated: boolean;
  profile: ActiveProfile;
  avatarConfig: TnttAvatarConfig;
  setCustomAvatar: (config: TnttAvatarConfig | null) => void;
  xpTotal: number;
  streakDays: number;
  completedLessonSlugs: string[];
  lessonScores: Record<string, number>;
  reviewQueue: ReviewQueueEntry[];
  dueReviewItems: ReviewQueueEntry[];
  allLessons: LessonItem[];
  extraAssignments: ClassAssignmentItem[];
  spiritualBouquet: Record<SpiritualFlowerKey, boolean>;
  toggleSpiritualFlower: (key: SpiritualFlowerKey) => void;
  loginWithStudentPin: (studentCode: string, pin: string) => { ok: boolean; error?: string };
  switchDemoProfile: (role: ActiveRole) => void;
  completeLesson: (params: {
    lessonSlug: string;
    baseXp: number;
    correctCount: number;
    totalQuestions: number;
  }) => { xpEarned: number; accuracyPercent: number; nextStreak: number };
  recordStepAnswer: (params: {
    lessonSlug: string;
    lessonTitle: string;
    stepId: string;
    wasCorrect: boolean;
  }) => void;
  addOrUpdateCustomLesson: (lesson: LessonItem) => void;
  setLessonApprovalStatus: (
    lessonSlug: string,
    status: ContentStatus,
    reviewedByName?: string
  ) => void;
  assignLessonToClass: (assignment: Omit<ClassAssignmentItem, "id">) => void;
}

const LearnerContext = createContext<LearnerContextValue | null>(null);

export function LearnerProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedStateV1>(INITIAL_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedStateV1>;
        if (parsed.version === 1) {
          setState((prev) => ({
            ...prev,
            ...parsed,
            profile: parsed.profile ?? prev.profile,
            completedLessonSlugs: parsed.completedLessonSlugs ?? prev.completedLessonSlugs,
            lessonScores: parsed.lessonScores ?? prev.lessonScores,
            reviewQueue: parsed.reviewQueue ?? prev.reviewQueue,
            customLessons: parsed.customLessons ?? prev.customLessons,
            lessonStatusOverrides: parsed.lessonStatusOverrides ?? prev.lessonStatusOverrides,
            extraAssignments: parsed.extraAssignments ?? prev.extraAssignments,
            spiritualBouquet: parsed.spiritualBouquet ?? prev.spiritualBouquet,
          }));
        }
      }
    } catch {
      // Bỏ qua nếu trình duyệt chặn localStorage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, hydrated]);

  const allLessons = useMemo(() => {
    const merged = [...SEED_LESSONS];
    for (const custom of state.customLessons) {
      const idx = merged.findIndex((l) => l.slug === custom.slug);
      if (idx >= 0) {
        merged[idx] = custom;
      } else {
        merged.push(custom);
      }
    }
    return merged.map((lesson) => {
      const override = state.lessonStatusOverrides[lesson.slug];
      if (!override) return lesson;
      return {
        ...lesson,
        status: override.status,
        reviewedByName: override.reviewedByName ?? lesson.reviewedByName,
      };
    });
  }, [state.customLessons, state.lessonStatusOverrides]);

  const dueReviewItems = useMemo(() => {
    const nowMs = Date.now();
    return state.reviewQueue.filter((item) => new Date(item.nextReviewIso).getTime() <= nowMs);
  }, [state.reviewQueue]);

  const loginWithStudentPin = useCallback((studentCodeInput: string, pinInput: string) => {
    const normalizedCode = studentCodeInput.trim().toUpperCase();
    const normalizedPin = pinInput.trim();

    for (const cls of SEED_PARISH_CLASSES) {
      const found = cls.students.find(
        (s) => s.studentCode.toUpperCase() === normalizedCode && s.pinDemo === normalizedPin
      );
      if (found) {
        setState((prev) => ({
          ...prev,
          profile: {
            role: "student_pin",
            saintName: found.saintName,
            fullName: found.fullName,
            studentCode: found.studentCode,
            classCode: cls.code,
            parishName: cls.name,
            preferredDivision: cls.division,
          },
          customAvatar: null,
          xpTotal: Math.max(prev.xpTotal, found.xpTotal),
          streakDays: Math.max(prev.streakDays, found.streakDays),
          completedLessonSlugs: Array.from(
            new Set([...prev.completedLessonSlugs, ...found.completedLessonSlugs])
          ),
        }));
        return { ok: true };
      }
    }
    return {
      ok: false,
      error:
        "Mã đoàn sinh hoặc mã PIN chưa đúng. Gợi ý dùng thử: Mã AN2-001 với PIN 1410 (hoặc TN1-001 với PIN 2906).",
    };
  }, []);

  const switchDemoProfile = useCallback((role: ActiveRole) => {
    if (role === "catechist_admin") {
      setState((prev) => ({
        ...prev,
        profile: {
          role: "catechist_admin",
          saintName: "Trưởng Maria",
          fullName: "Nguyễn Ngọc Lan (GLV / Quản trị Xứ đoàn)",
          classCode: "AN2-GXTB",
          parishName: "Giáo xứ Tân Bình · Xứ đoàn Kitô Vua",
          preferredDivision: "au_nhi",
        },
        customAvatar: null,
      }));
      return;
    }
    if (role === "student_pin") {
      loginWithStudentPin("AN2-001", "1410");
      return;
    }
    setState((prev) => ({
      ...prev,
      profile: {
        role: "guest_learner",
        saintName: "Bạn nhỏ",
        fullName: "Học viên Tự học",
        preferredDivision: "au_nhi",
      },
      customAvatar: null,
    }));
  }, [loginWithStudentPin]);

  const completeLesson = useCallback(
    (params: {
      lessonSlug: string;
      baseXp: number;
      correctCount: number;
      totalQuestions: number;
    }) => {
      const todayIso = new Date().toISOString().slice(0, 10);
      const alreadyDone = state.completedLessonSlugs.includes(params.lessonSlug);
      const { xpEarned, accuracyPercent } = calculateEarnedXp({
        baseXp: params.baseXp,
        correctCount: params.correctCount,
        totalQuestions: params.totalQuestions,
        isRepeatCompletion: alreadyDone,
      });
      const { nextStreak, lastStudyDate } = computeUpdatedStreak({
        currentStreak: state.streakDays,
        lastStudyDate: state.lastStudyDate,
        todayIsoDate: todayIso,
      });

      setState((prev) => ({
        ...prev,
        xpTotal: prev.xpTotal + xpEarned,
        streakDays: nextStreak,
        lastStudyDate,
        completedLessonSlugs: prev.completedLessonSlugs.includes(params.lessonSlug)
          ? prev.completedLessonSlugs
          : [...prev.completedLessonSlugs, params.lessonSlug],
        lessonScores: {
          ...prev.lessonScores,
          [params.lessonSlug]: Math.max(
            prev.lessonScores[params.lessonSlug] ?? 0,
            accuracyPercent
          ),
        },
      }));

      return { xpEarned, accuracyPercent, nextStreak };
    },
    [state.completedLessonSlugs, state.lastStudyDate, state.streakDays]
  );

  const recordStepAnswer = useCallback(
    (params: {
      lessonSlug: string;
      lessonTitle: string;
      stepId: string;
      wasCorrect: boolean;
    }) => {
      const key = `${params.lessonSlug}::${params.stepId}`;
      setState((prev) => {
        const existing = prev.reviewQueue.find((r) => r.key === key);
        if (params.wasCorrect && !existing) {
          return prev;
        }
        const { nextIntervalDays, nextReviewIso } = scheduleSpacedRepetition({
          wasCorrect: params.wasCorrect,
          previousIntervalDays: existing ? existing.intervalDays : null,
        });
        const nextEntry: ReviewQueueEntry = {
          key,
          lessonSlug: params.lessonSlug,
          lessonTitle: params.lessonTitle,
          stepId: params.stepId,
          intervalDays: nextIntervalDays,
          nextReviewIso,
          wrongCount: params.wasCorrect
            ? existing?.wrongCount ?? 0
            : (existing?.wrongCount ?? 0) + 1,
        };
        const others = prev.reviewQueue.filter((r) => r.key !== key);
        return {
          ...prev,
          reviewQueue: [...others, nextEntry],
        };
      });
    },
    []
  );

  const addOrUpdateCustomLesson = useCallback((lesson: LessonItem) => {
    setState((prev) => {
      const others = prev.customLessons.filter((l) => l.slug !== lesson.slug);
      return {
        ...prev,
        customLessons: [...others, lesson],
      };
    });
  }, []);

  const setLessonApprovalStatus = useCallback(
    (lessonSlug: string, status: ContentStatus, reviewedByName?: string) => {
      setState((prev) => ({
        ...prev,
        lessonStatusOverrides: {
          ...prev.lessonStatusOverrides,
          [lessonSlug]: { status, reviewedByName },
        },
      }));
    },
    []
  );

  const assignLessonToClass = useCallback(
    (assignment: Omit<ClassAssignmentItem, "id">) => {
      setState((prev) => ({
        ...prev,
        extraAssignments: [
          {
            ...assignment,
            id: `asg-custom-${Date.now()}`,
          },
          ...prev.extraAssignments,
        ],
      }));
    },
    []
  );

  const avatarConfig = useMemo<TnttAvatarConfig>(() => {
    if (state.customAvatar) return state.customAvatar;
    return generateAvatarFromSeed(
      state.profile.studentCode ?? `${state.profile.saintName}-${state.profile.fullName}`,
      {
        division: state.profile.preferredDivision,
        isCatechist: state.profile.role === "catechist_admin",
      }
    );
  }, [state.customAvatar, state.profile]);

  const setCustomAvatar = useCallback((config: TnttAvatarConfig | null) => {
    setState((prev) => ({
      ...prev,
      customAvatar: config,
    }));
  }, []);

  const toggleSpiritualFlower = useCallback((key: SpiritualFlowerKey) => {
    setState((prev) => {
      const nextVal = !prev.spiritualBouquet[key];
      return {
        ...prev,
        xpTotal: nextVal ? prev.xpTotal + 5 : Math.max(0, prev.xpTotal - 5),
        spiritualBouquet: {
          ...prev.spiritualBouquet,
          [key]: nextVal,
        },
      };
    });
  }, []);

  const value = useMemo<LearnerContextValue>(
    () => ({
      hydrated,
      profile: state.profile,
      avatarConfig,
      setCustomAvatar,
      xpTotal: state.xpTotal,
      streakDays: state.streakDays,
      completedLessonSlugs: state.completedLessonSlugs,
      lessonScores: state.lessonScores,
      reviewQueue: state.reviewQueue,
      dueReviewItems,
      allLessons,
      extraAssignments: state.extraAssignments,
      spiritualBouquet: state.spiritualBouquet,
      toggleSpiritualFlower,
      loginWithStudentPin,
      switchDemoProfile,
      completeLesson,
      recordStepAnswer,
      addOrUpdateCustomLesson,
      setLessonApprovalStatus,
      assignLessonToClass,
    }),
    [
      hydrated,
      state.profile,
      avatarConfig,
      setCustomAvatar,
      state.xpTotal,
      state.streakDays,
      state.completedLessonSlugs,
      state.lessonScores,
      state.reviewQueue,
      dueReviewItems,
      allLessons,
      state.extraAssignments,
      state.spiritualBouquet,
      toggleSpiritualFlower,
      loginWithStudentPin,
      switchDemoProfile,
      completeLesson,
      recordStepAnswer,
      addOrUpdateCustomLesson,
      setLessonApprovalStatus,
      assignLessonToClass,
    ]
  );

  return <LearnerContext.Provider value={value}>{children}</LearnerContext.Provider>;
}

export function useLearner() {
  const ctx = useContext(LearnerContext);
  if (!ctx) {
    throw new Error("useLearner must be used inside LearnerProvider");
  }
  return ctx;
}

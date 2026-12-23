import { BADGE_CATALOG } from "./config";
import type { BadgeDefinition } from "./types";

const REVIEW_LADDER_DAYS = [1, 3, 7, 14, 30] as const;

export function calculateEarnedXp(params: {
  baseXp: number;
  correctCount: number;
  totalQuestions: number;
  isRepeatCompletion: boolean;
}): { xpEarned: number; accuracyPercent: number } {
  const { baseXp, correctCount, totalQuestions, isRepeatCompletion } = params;
  const accuracyPercent =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 100;

  if (isRepeatCompletion) {
    // Học ôn lại vẫn thưởng XP khích lệ nhưng thấp hơn lần đầu
    return {
      xpEarned: Math.max(5, Math.round(baseXp * 0.4)),
      accuracyPercent,
    };
  }

  const accuracyBonus = accuracyPercent === 100 ? 5 : accuracyPercent >= 80 ? 2 : 0;
  return {
    xpEarned: baseXp + accuracyBonus,
    accuracyPercent,
  };
}

export function computeUpdatedStreak(params: {
  currentStreak: number;
  lastStudyDate: string | null;
  todayIsoDate: string; // YYYY-MM-DD
}): { nextStreak: number; lastStudyDate: string } {
  const { currentStreak, lastStudyDate, todayIsoDate } = params;

  if (!lastStudyDate) {
    return { nextStreak: 1, lastStudyDate: todayIsoDate };
  }
  if (lastStudyDate === todayIsoDate) {
    return { nextStreak: Math.max(1, currentStreak), lastStudyDate: todayIsoDate };
  }

  const prev = new Date(`${lastStudyDate}T00:00:00Z`);
  const curr = new Date(`${todayIsoDate}T00:00:00Z`);
  const diffDays = Math.round((curr.getTime() - prev.getTime()) / 86_400_000);

  if (diffDays === 1) {
    return { nextStreak: currentStreak + 1, lastStudyDate: todayIsoDate };
  }
  return { nextStreak: 1, lastStudyDate: todayIsoDate };
}

/**
 * Lịch ôn tập ngắt quãng 1 -> 3 -> 7 -> 14 -> 30 ngày cho các câu hỏi thiếu nhi làm sai.
 */
export function scheduleSpacedRepetition(params: {
  wasCorrect: boolean;
  previousIntervalDays: number | null;
  now?: Date;
}): { nextIntervalDays: number; nextReviewIso: string } {
  const now = params.now ?? new Date();
  let nextIntervalDays = 1;

  if (params.wasCorrect && params.previousIntervalDays !== null) {
    const idx = REVIEW_LADDER_DAYS.findIndex((d) => d > params.previousIntervalDays!);
    nextIntervalDays =
      idx >= 0 ? REVIEW_LADDER_DAYS[idx]! : REVIEW_LADDER_DAYS[REVIEW_LADDER_DAYS.length - 1]!;
  } else {
    nextIntervalDays = 1;
  }

  const nextDate = new Date(now.getTime() + nextIntervalDays * 86_400_000);
  return {
    nextIntervalDays,
    nextReviewIso: nextDate.toISOString(),
  };
}

export function resolveUnlockedBadges(stats: {
  xpTotal: number;
  completedLessonsCount: number;
  streakDays: number;
}): BadgeDefinition[] {
  return BADGE_CATALOG.filter((b) => {
    if (b.minXp !== undefined && stats.xpTotal < b.minXp) return false;
    if (b.minLessons !== undefined && stats.completedLessonsCount < b.minLessons) return false;
    if (b.minStreak !== undefined && stats.streakDays < b.minStreak) return false;
    return true;
  });
}

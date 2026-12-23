"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  MonitorPlay,
  Play,
  Repeat,
  Sparkles,
} from "lucide-react";
import {
  BADGE_CATALOG,
  SEED_LEARNING_PATHS,
  TNTT_DIVISIONS,
  resolveUnlockedBadges,
  type TnttDivision,
} from "@tntt/core";
import { DivisionBadge, ModalDialog } from "@tntt/ui";
import { useLearner } from "@/lib/learner-store";

const FILTER_DIVISIONS: ("all" | TnttDivision)[] = [
  "all",
  "chien_con",
  "au_nhi",
  "thieu_nhi",
  "nghia_si",
];

export default function LearningPathPage() {
  const {
    xpTotal,
    streakDays,
    completedLessonSlugs,
    lessonScores,
    dueReviewItems,
    allLessons,
  } = useLearner();

  const [selectedDivision, setSelectedDivision] = useState<"all" | TnttDivision>("all");
  const [badgeModalOpen, setBadgeModalOpen] = useState(false);

  const unlockedBadges = useMemo(
    () =>
      resolveUnlockedBadges({
        xpTotal,
        completedLessonsCount: completedLessonSlugs.length,
        streakDays,
      }),
    [completedLessonSlugs.length, streakDays, xpTotal]
  );

  // Các bài mới được tạo và duyệt từ CMS (chưa gắn vào unit cố định)
  const extraPublishedLessons = useMemo(() => {
    const slugsInPaths = new Set(
      SEED_LEARNING_PATHS.flatMap((p) => p.units.flatMap((u) => u.lessonSlugs))
    );
    return allLessons.filter(
      (l) => l.status === "published" && !slugsInPaths.has(l.slug)
    );
  }, [allLessons]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      {/* Banner thông tin học viên + Ôn tập lặp lại + Huy hiệu */}
      <section className="rounded-3xl border border-amber-200 bg-gradient-to-r from-amber-50 via-white to-sky-50 p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
              Module A · Lộ Trình Tự Học Giáo Lý &amp; Kinh Thánh
            </span>
            <h1 className="mt-1 text-2xl font-extrabold text-stone-900 sm:text-3xl">
              Bản Đồ Hành Trình Thánh Thể
            </h1>
            <p className="mt-1 text-sm text-stone-600">
              Đã hoàn thành <strong>{completedLessonSlugs.length}</strong> bài học · Đạt{" "}
              <strong>{unlockedBadges.length}/{BADGE_CATALOG.length}</strong> huy hiệu đoàn sinh.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/hoc/on-tap"
              className="inline-flex min-h-11 items-center gap-2 rounded-2xl bg-amber-600 px-4 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-amber-700"
            >
              <Repeat className="h-4 w-4" aria-hidden="true" />
              <span>Ôn tập 1-3-7 ngày ({dueReviewItems.length} câu cần ôn)</span>
            </Link>

            <button
              type="button"
              onClick={() => setBadgeModalOpen(true)}
              className="inline-flex min-h-11 items-center gap-2 rounded-2xl border border-amber-300 bg-white px-4 py-2.5 text-sm font-bold text-amber-950 transition hover:bg-amber-50"
            >
              <Award className="h-4 w-4 text-amber-600" aria-hidden="true" />
              <span>Bộ sưu tập Huy hiệu</span>
            </button>
          </div>
        </div>

        {/* Bộ lọc ngành TNTT */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-amber-200/60 pt-4">
          <span className="text-xs font-bold text-stone-600">Lọc theo ngành:</span>
          {FILTER_DIVISIONS.map((div) => {
            const active = selectedDivision === div;
            const label = div === "all" ? "Tất cả ngành" : TNTT_DIVISIONS[div].label;
            return (
              <button
                key={div}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedDivision(div)}
                className={`min-h-10 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  active
                    ? "bg-stone-900 text-white"
                    : "border border-stone-300 bg-white text-stone-700 hover:border-amber-400"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Danh sách Lộ trình -> Chặng (Unit) -> Các nút Bài học kiểu Duolingo */}
      <div className="mt-8 space-y-10">
        {SEED_LEARNING_PATHS.map((path) => {
          const matchingUnits = path.units
            .map((unit) => {
              const lessons = unit.lessonSlugs
                .map((slug) => allLessons.find((l) => l.slug === slug))
                .filter((l): l is NonNullable<typeof l> => Boolean(l))
                .filter(
                  (l) => selectedDivision === "all" || l.division === selectedDivision
                );
              return { unit, lessons };
            })
            .filter((u) => u.lessons.length > 0);

          if (matchingUnits.length === 0) return null;

          return (
            <section key={path.id} className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <DivisionBadge division={path.division} />
                  <h2 className="mt-2 text-xl font-extrabold text-stone-900 sm:text-2xl">
                    {path.title}
                  </h2>
                  <p className="mt-1 max-w-3xl text-sm text-stone-600">{path.description}</p>
                </div>
              </div>

              {matchingUnits.map(({ unit, lessons }) => (
                <div
                  key={unit.id}
                  className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-100 bg-amber-50/70 px-6 py-4">
                    <div>
                      <h3 className="text-lg font-extrabold text-stone-900">{unit.title}</h3>
                      <p className="text-xs text-stone-600">{unit.subtitle}</p>
                    </div>
                    <span className="rounded-full border border-amber-300 bg-white px-3 py-1 text-xs font-bold text-amber-900">
                      📖 {unit.bibleReference}
                    </span>
                  </div>

                  {/* Các trạm bài học */}
                  <ol className="divide-y divide-stone-100 p-4 sm:p-6">
                    {lessons.map((lesson, idx) => {
                      const isDone = completedLessonSlugs.includes(lesson.slug);
                      const prevSlug = idx > 0 ? lessons[idx - 1]?.slug : null;
                      const isRecommendedNext =
                        !isDone && (!prevSlug || completedLessonSlugs.includes(prevSlug));
                      const bestScore = lessonScores[lesson.slug];
                      const hasVideo = lesson.steps.some((s) => s.stepType === "video");

                      return (
                        <li
                          key={lesson.id}
                          className="flex flex-col justify-between gap-4 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                        >
                          <div className="flex items-start gap-4">
                            <div
                              aria-hidden="true"
                              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 text-base font-extrabold ${
                                isDone
                                  ? "border-emerald-500 bg-emerald-100 text-emerald-900"
                                  : isRecommendedNext
                                    ? "border-amber-500 bg-amber-500 text-white shadow-md"
                                    : "border-stone-300 bg-stone-100 text-stone-700"
                              }`}
                            >
                              {isDone ? "✓" : idx + 1}
                            </div>

                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <DivisionBadge division={lesson.division} />
                                {hasVideo ? (
                                  <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-800">
                                    🎬 Có Video
                                  </span>
                                ) : null}
                                {isDone ? (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>
                                      Đã hoàn thành{bestScore !== undefined ? ` (${bestScore}%)` : ""}
                                    </span>
                                  </span>
                                ) : isRecommendedNext ? (
                                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-950">
                                    ★ Bài học tiếp theo
                                  </span>
                                ) : null}
                              </div>

                              <h4 className="mt-1.5 text-base font-extrabold text-stone-900">
                                {lesson.title}
                              </h4>
                              <p className="mt-0.5 text-sm text-stone-600">{lesson.summary}</p>

                              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-stone-500">
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>{lesson.estimatedMinutes} phút</span>
                                </span>
                                <span className="inline-flex items-center gap-1 font-semibold text-amber-800">
                                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>+{lesson.xpReward} XP</span>
                                </span>
                                <span>{lesson.steps.length} bước tương tác</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                            <Link
                              href={`/hoc/bai/${lesson.slug}`}
                              className={`inline-flex min-h-11 items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-extrabold transition ${
                                isDone
                                  ? "border-2 border-emerald-500 bg-emerald-50 text-emerald-900 hover:bg-emerald-100"
                                  : isRecommendedNext
                                    ? "bg-amber-600 text-white shadow-sm hover:bg-amber-700"
                                    : "border-2 border-stone-300 bg-white text-stone-800 hover:border-amber-400"
                              }`}
                            >
                              <Play className="h-4 w-4" aria-hidden="true" />
                              <span>{isDone ? "Học ôn lại" : "Vào bài học"}</span>
                            </Link>

                            <Link
                              href={`/lop/trinh-chieu/${lesson.slug}`}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-stone-500 hover:text-amber-800"
                            >
                              <MonitorPlay className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Chế độ máy chiếu GLV</span>
                            </Link>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              ))}
            </section>
          );
        })}

        {/* Các bài giảng mới xuất bản từ CMS */}
        {extraPublishedLessons.length > 0 ? (
          <section className="rounded-3xl border border-emerald-200 bg-white p-6">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-emerald-700" aria-hidden="true" />
              <h2 className="text-lg font-extrabold text-stone-900">
                Bài Giảng Mới Được Xuất Bản Từ CMS
              </h2>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {extraPublishedLessons.map((lesson) => (
                <div
                  key={lesson.slug}
                  className="flex flex-col justify-between rounded-2xl border border-stone-200 p-4"
                >
                  <div>
                    <DivisionBadge division={lesson.division} />
                    <h3 className="mt-2 text-base font-bold text-stone-900">{lesson.title}</h3>
                    <p className="mt-1 text-xs text-stone-600">{lesson.summary}</p>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <Link
                      href={`/hoc/bai/${lesson.slug}`}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white hover:bg-amber-700"
                    >
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Vào học ngay</span>
                    </Link>
                    <Link
                      href={`/lop/trinh-chieu/${lesson.slug}`}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-stone-200 px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                    >
                      <span>Máy chiếu</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </div>

      {/* Native <dialog> hiển thị Huy hiệu Đoàn sinh */}
      <ModalDialog
        open={badgeModalOpen}
        onClose={() => setBadgeModalOpen(false)}
        title="Bộ Sưu Tập Huy Hiệu Hành Trình Thánh Thể"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {BADGE_CATALOG.map((badge) => {
            const unlocked = unlockedBadges.some((b) => b.id === badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-2xl border p-4 ${
                  unlocked
                    ? "border-amber-300 bg-amber-50/70"
                    : "border-stone-200 bg-stone-50 opacity-70"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl" aria-hidden="true">
                    {badge.iconSymbol}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      unlocked
                        ? "bg-emerald-100 text-emerald-900"
                        : "bg-stone-200 text-stone-700"
                    }`}
                  >
                    {unlocked ? "✓ Đã mở khóa" : "Chưa mở"}
                  </span>
                </div>
                <h2 className="mt-2 text-sm font-extrabold text-stone-900">{badge.title}</h2>
                <p className="mt-1 text-xs text-stone-600">{badge.description}</p>
              </div>
            );
          })}
        </div>
      </ModalDialog>
    </div>
  );
}

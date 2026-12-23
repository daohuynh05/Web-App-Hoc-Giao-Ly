"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  GitBranch,
  Lock,
  MonitorPlay,
  MoreHorizontal,
  Pencil,
  Pin,
  Play,
  RotateCcw,
  Search,
  Star,
  UserCheck,
} from "lucide-react";
import {
  BADGE_CATALOG,
  SEED_LEARNING_PATHS,
  SEED_PARISH_CLASSES,
  SITE_CONFIG,
  TNTT_DIVISIONS,
  resolveUnlockedBadges,
  type TnttDivision,
} from "@tntt/core";
import { ModalDialog } from "@tntt/ui";
import { useLearner } from "@/lib/learner-store";
import { TnttAvatar } from "@/components/tntt-avatar";

const FILTER_TABS: { id: "all" | TnttDivision; label: string }[] = [
  { id: "all", label: "Tất cả ngành" },
  { id: "chien_con", label: "Chiên Con" },
  { id: "au_nhi", label: "Ấu Nhi" },
  { id: "thieu_nhi", label: "Thiếu Nhi" },
  { id: "nghia_si", label: "Nghĩa Sĩ" },
  { id: "hiep_si", label: "Hiệp Sĩ" },
];

export default function LearningPathPage() {
  const {
    profile,
    avatarConfig,
    xpTotal,
    streakDays,
    completedLessonSlugs,
    lessonScores,
    dueReviewItems,
    allLessons,
    loginWithStudentPin,
    switchDemoProfile,
  } = useLearner();

  const [activePathIdx, setActivePathIdx] = useState(0);
  const [selectedDivision, setSelectedDivision] = useState<"all" | TnttDivision>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSecondaryUnits, setExpandedSecondaryUnits] = useState<Record<string, boolean>>({});
  const [pathPickerOpen, setPathPickerOpen] = useState(false);
  const [familySwitcherOpen, setFamilySwitcherOpen] = useState(false);
  const [badgeModalOpen, setBadgeModalOpen] = useState(false);

  const activePath = SEED_LEARNING_PATHS[activePathIdx] ?? SEED_LEARNING_PATHS[0]!;

  const unlockedBadges = useMemo(
    () =>
      resolveUnlockedBadges({
        xpTotal,
        completedLessonsCount: completedLessonSlugs.length,
        streakDays,
      }),
    [completedLessonSlugs.length, streakDays, xpTotal]
  );

  const pathLessonSlugs = useMemo(
    () => activePath.units.flatMap((u) => u.lessonSlugs),
    [activePath]
  );

  const completedInPathCount = useMemo(
    () => pathLessonSlugs.filter((s) => completedLessonSlugs.includes(s)).length,
    [completedLessonSlugs, pathLessonSlugs]
  );

  const progressRatioPercent =
    pathLessonSlugs.length > 0
      ? Math.round((completedInPathCount / pathLessonSlugs.length) * 100)
      : 0;

  // Mục tiêu tuần 120 XP
  const weeklyGoalTarget = 120;
  const weeklyPercent = Math.min(100, Math.round((xpTotal / weeklyGoalTarget) * 100));
  const remainingWeeklyXp = Math.max(0, weeklyGoalTarget - xpTotal);
  const ringCircumference = 201; // 2 * pi * 32
  const ringOffset = ringCircumference - (weeklyPercent / 100) * ringCircumference;

  // Tìm bài đang học tiếp theo để nhắc trong thẻ Chào
  const nextActiveLesson = useMemo(() => {
    for (const slug of pathLessonSlugs) {
      if (!completedLessonSlugs.includes(slug)) {
        return allLessons.find((l) => l.slug === slug) ?? null;
      }
    }
    return allLessons[0] ?? null;
  }, [allLessons, completedLessonSlugs, pathLessonSlugs]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  return (
    <div className="p-5 sm:p-7 grid grid-cols-1 xl:grid-cols-[1.56fr_1fr] gap-7 items-start">
      {/* =====================================================================
          CỘT TRÁI (1.56fr): BẢN ĐỒ LỘ TRÌNH HỌC TẬP THOÁNG SÁNG
      ===================================================================== */}
      <section className="flex flex-col gap-4 min-w-0">
        {/* Header Mở (Không bọc Card, không trùng lặp XP/Streak) */}
        <header className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-ink-primary">
                {SITE_CONFIG.name}
              </h1>
              <p className="text-xs text-ink-secondary">Thiếu Nhi Thánh Thể · Đa Giáo Xứ</p>
            </div>

            {/* Nút Đổi lộ trình + Ô tìm kiếm nhanh */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setPathPickerOpen(true)}
                className="inline-flex h-11 items-center gap-1.5 rounded-full bg-lavender-mist px-4 text-xs font-semibold text-brand-purple transition hover:bg-brand-purple-soft"
              >
                <GitBranch className="h-4 w-4" aria-hidden="true" />
                <span>
                  Đổi lộ trình ({activePathIdx + 1}/{SEED_LEARNING_PATHS.length}) ▾
                </span>
              </button>

              <search>
                <label className="inline-flex h-11 items-center gap-2 rounded-full bg-surface-low px-3.5 ring-1 ring-outline-ghost focus-within:ring-2 focus-within:ring-brand-purple">
                  <Search className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm bài học, kinh nguyện..."
                    aria-label="Tìm bài học, kinh nguyện"
                    className="w-40 sm:w-44 border-0 bg-transparent p-0 text-xs text-ink-primary placeholder:text-ink-secondary focus:outline-none"
                  />
                </label>
              </search>
            </div>
          </div>

          {/* Tiêu đề Lộ trình + Thanh tiến độ + 6 Tab lọc ngành */}
          <div className="border-b border-outline-ghost pb-3.5 pt-1 flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg sm:text-xl font-bold text-ink-primary">
                {activePath.title}
              </h2>
              <div className="inline-flex items-center gap-2">
                <span className="text-xs font-semibold text-ink-primary tabular-nums">
                  Tiến độ: {completedInPathCount}/{pathLessonSlugs.length} bài
                </span>
                <div
                  aria-label={`Tiến độ ${completedInPathCount} trên ${pathLessonSlugs.length} bài`}
                  className="h-2 w-16 overflow-hidden rounded-full bg-lavender-mist"
                >
                  <div
                    style={{ width: `${progressRatioPercent}%` }}
                    className="h-full rounded-full bg-mint-accent transition-all duration-300"
                  />
                </div>
              </div>
            </div>

            <p className="text-xs text-ink-secondary">{activePath.description}</p>

            {/* 6 Tab lọc ngành chiều cao >= 44px */}
            <div
              role="tablist"
              aria-label="Lọc theo ngành Thiếu Nhi Thánh Thể"
              className="tntt-tablist inline-flex w-fit max-w-full items-center gap-1 rounded-full bg-lavender-mist p-1"
            >
              {FILTER_TABS.map((tab) => {
                const selected = selectedDivision === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedDivision(tab.id)}
                    className={`tntt-tab inline-flex h-11 items-center rounded-full px-3.5 text-xs transition ${
                      selected
                        ? "bg-brand-purple text-white font-bold shadow-xs"
                        : "text-ink-secondary font-semibold hover:text-ink-primary"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* DANH SÁCH CHẶNG HỌC (Chặng 1 mở trục trạm, các Chặng sau là Thẻ Chương Thu Gọn có thể bấm mở) */}
        <div className="flex flex-col gap-5 pt-1">
          {activePath.units.map((unit, unitIndex) => {
            const lessons = unit.lessonSlugs
              .map((slug) => allLessons.find((l) => l.slug === slug))
              .filter((l): l is NonNullable<typeof l> => Boolean(l))
              .filter((l) => selectedDivision === "all" || l.division === selectedDivision)
              .filter(
                (l) =>
                  !normalizedQuery ||
                  l.title.toLowerCase().includes(normalizedQuery) ||
                  l.summary.toLowerCase().includes(normalizedQuery) ||
                  l.memorizeText.toLowerCase().includes(normalizedQuery)
              );

            if (lessons.length === 0) {
              return null;
            }

            const isPrimaryExpandedUnit =
              unitIndex === 0 || Boolean(expandedSecondaryUnits[unit.id]) || Boolean(normalizedQuery);

            // THẺ CHƯƠNG THU GỌN (Chặng 2+ khi chưa bấm mở — đúng mẫu Stitch!)
            if (!isPrimaryExpandedUnit) {
              const previewLesson = lessons[0]!;
              return (
                <section
                  key={unit.id}
                  aria-label={unit.title}
                  className="rounded-[22px] bg-eucharist-cream p-4 shadow-ambient flex flex-col gap-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-eucharist-gold-bright px-3 py-1 text-xs font-bold text-ink-primary">
                        Chặng {unitIndex + 1}
                      </span>
                      <h3 className="text-base font-bold text-ink-primary">
                        {unit.title.replace(/^Chặng \d+:\s*/i, "")}
                      </h3>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 font-mono text-xs text-eucharist-amber-text">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{unit.bibleReference}</span>
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-eucharist-amber-text">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      <span>{lessons.length} bài học · Hoàn thành Chặng 1 để mở</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setExpandedSecondaryUnits((prev) => ({ ...prev, [unit.id]: true }))
                    }
                    className="flex w-full items-center justify-between gap-3 rounded-[18px] bg-white p-3.5 text-left transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-3.5">
                      <img
                        src="/assets/logo-emblem.jpg"
                        alt=""
                        width={60}
                        height={60}
                        className="h-15 w-15 shrink-0 rounded-[14px] border border-eucharist-cream object-cover"
                      />
                      <div>
                        <h4 className="text-sm sm:text-[15px] font-bold text-ink-primary">
                          {previewLesson.title}
                        </h4>
                        <p className="mt-0.5 text-xs text-ink-secondary">
                          {previewLesson.memorizeText}
                        </p>
                      </div>
                    </div>

                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-eucharist-cream text-eucharist-amber-text">
                      <ChevronDown className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </button>
                </section>
              );
            }

            // CHẶNG ĐANG MỞ: Thanh tiêu đề + Trục trạm tròn nối dọc
            return (
              <section key={unit.id} aria-label={unit.title} className="flex flex-col gap-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-brand-purple px-3.5 py-1 text-xs font-bold text-white">
                      Chặng {unitIndex + 1}
                    </span>
                    <h3 className="text-base sm:text-[17px] font-bold text-ink-primary">
                      {unit.title.replace(/^Chặng \d+:\s*/i, "")}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender-mist px-3 py-1 font-mono text-xs text-brand-purple">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{unit.bibleReference}</span>
                    </span>

                    {unitIndex > 0 ? (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedSecondaryUnits((prev) => ({ ...prev, [unit.id]: false }))
                        }
                        aria-label="Thu gọn chặng này"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-lavender-mist text-brand-purple hover:bg-brand-purple-soft"
                      >
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      </button>
                    ) : null}
                  </div>
                </div>

                {/* Các trạm bài học nối dọc */}
                <div className="flex flex-col gap-3.5">
                  {lessons.map((lesson, idx) => {
                    const isDone = completedLessonSlugs.includes(lesson.slug);
                    const isLast = idx === lessons.length - 1;
                    const prevSlug = idx > 0 ? lessons[idx - 1]?.slug : null;
                    const isFocalActive =
                      !isDone && (!prevSlug || completedLessonSlugs.includes(prevSlug));
                    const score = lessonScores[lesson.slug] ?? 100;
                    const hasVideo = lesson.steps.some((s) => s.stepType === "video");
                    const divLabel = TNTT_DIVISIONS[lesson.division].label;

                    // 1. TRẠM ĐÃ HOÀN THÀNH (Nền Xanh Mint)
                    if (isDone) {
                      return (
                        <div key={lesson.id} className="flex items-stretch gap-3 sm:gap-4">
                          <div className="flex w-11 sm:w-12 shrink-0 flex-col items-center">
                            <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-mint-surface text-mint-accent shadow-ambient">
                              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-eucharist-gold text-ink-primary">
                                <Star className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                              </span>
                            </div>
                            {!isLast ? (
                              <div className="mt-1.5 w-1 flex-1 rounded-full bg-mint-accent" />
                            ) : null}
                          </div>

                          <article className="flex-1 rounded-[20px] bg-mint-surface px-4 py-3.5 sm:px-5 flex flex-wrap items-center justify-between gap-3">
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                                <span className="rounded-full bg-white px-2.5 py-0.5 font-bold text-brand-purple">
                                  {divLabel}
                                </span>
                                <span className="rounded-full bg-white px-2.5 py-0.5 font-bold text-mint-accent tabular-nums">
                                  {score}%
                                </span>
                                <span className="text-ink-secondary tabular-nums">
                                  {lesson.estimatedMinutes} phút · +{lesson.xpReward} XP
                                  {hasVideo ? " · Có Video" : ""}
                                </span>
                              </div>
                              <h4 className="text-sm sm:text-[15px] font-bold text-ink-primary">
                                {lesson.title}
                              </h4>
                            </div>

                            <Link
                              href={`/hoc/bai/${lesson.slug}`}
                              className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-white px-4 text-xs font-bold text-mint-accent shadow-2xs transition hover:bg-surface-low"
                            >
                              Học ôn lại
                            </Link>
                          </article>
                        </div>
                      );
                    }

                    // 2. TRẠM ĐANG HỌC TRỌNG TÂM (Nền Lavender Mist, Viền Tím, Cầu nối Bài tập Lớp Giáo xứ)
                    if (isFocalActive) {
                      return (
                        <div key={lesson.id} className="flex items-stretch gap-3 sm:gap-4">
                          <div className="flex w-11 sm:w-12 shrink-0 flex-col items-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-purple text-white active-halo">
                              <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                            </div>
                            {!isLast ? (
                              <div className="mt-1.5 w-1 flex-1 rounded-full bg-outline-ghost" />
                            ) : null}
                          </div>

                          <article className="relative flex-1 rounded-[22px] bg-lavender-mist p-4 sm:p-5 ring-1 ring-brand-purple shadow-focal">
                            {/* Nút phụ góc phải vào Chế độ Máy chiếu GLV */}
                            <Link
                              href={`/lop/trinh-chieu/${lesson.slug}`}
                              title="Mở Chế độ Máy chiếu cho Giáo lý viên"
                              aria-label="Mở Chế độ Máy chiếu cho Giáo lý viên"
                              className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-secondary transition hover:bg-white hover:text-brand-purple"
                            >
                              <MoreHorizontal className="h-5 w-5" aria-hidden="true" />
                            </Link>

                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pr-7">
                              <img
                                src="/assets/lesson-bible-dove.jpg"
                                onError={(e) => {
                                  e.currentTarget.src = "/assets/logo-emblem.jpg";
                                }}
                                alt=""
                                width={88}
                                height={88}
                                className="h-20 w-20 sm:h-22 sm:w-22 shrink-0 rounded-[16px] bg-white object-cover shadow-ambient"
                              />

                              <div className="space-y-2">
                                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                                  <span className="rounded-full bg-white px-2.5 py-0.5 font-bold text-brand-purple">
                                    {divLabel}
                                  </span>
                                  <span className="rounded-full bg-eucharist-cream px-2.5 py-0.5 font-bold text-eucharist-amber-text">
                                    Đang học
                                  </span>
                                  <span className="text-ink-secondary tabular-nums">
                                    {lesson.estimatedMinutes} phút · +{lesson.xpReward} XP
                                    {hasVideo ? " · Có Video" : ""}
                                  </span>
                                </div>

                                <h4 className="text-base sm:text-[17px] font-extrabold text-ink-primary">
                                  {lesson.title}
                                </h4>

                                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                                  <Link
                                    href={`/hoc/bai/${lesson.slug}`}
                                    className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-purple px-5 text-xs sm:text-[13px] font-bold text-white shadow-ambient transition hover:-translate-y-0.5 hover:bg-brand-purple-dark"
                                  >
                                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                                    <span>Vào bài học</span>
                                  </Link>

                                  {profile.role === "catechist_admin" ? (
                                    <Link
                                      href={`/lop/trinh-chieu/${lesson.slug}`}
                                      className="inline-flex h-11 items-center gap-1.5 rounded-full bg-white px-3.5 text-xs font-bold text-brand-purple ring-1 ring-outline-ghost hover:bg-brand-purple-soft"
                                    >
                                      <MonitorPlay className="h-3.5 w-3.5" aria-hidden="true" />
                                      <span>Chế độ máy chiếu GLV</span>
                                    </Link>
                                  ) : (
                                    <Link
                                      href="/lop"
                                      className="inline-flex h-11 items-center gap-1.5 rounded-full bg-eucharist-cream px-3.5 text-xs font-bold text-eucharist-amber-text transition hover:bg-eucharist-gold-bright/30"
                                    >
                                      <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                                      <span>
                                        Bài tập {profile.parishName?.split("·")[0]?.trim() || "Lớp Ấu Nhi 2"} · Hạn Chúa Nhật
                                      </span>
                                    </Link>
                                  )}
                                </div>
                              </div>
                            </div>
                          </article>
                        </div>
                      );
                    }

                    // 3. TRẠM SẮP MỞ (Nền xám sáng thanh lịch, vẫn bấm học nhảy cóc được)
                    return (
                      <div key={lesson.id} className="flex items-stretch gap-3 sm:gap-4">
                        <div className="flex w-11 sm:w-12 shrink-0 flex-col items-center">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-lavender-mist text-ink-secondary">
                            <Lock className="h-4 w-4" aria-hidden="true" />
                          </div>
                          {!isLast ? (
                            <div className="mt-1.5 w-1 flex-1 rounded-full bg-outline-ghost" />
                          ) : null}
                        </div>

                        <article className="flex-1 rounded-[20px] bg-surface-low px-4 py-3.5 sm:px-5 flex flex-wrap items-center justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-1.5 text-xs">
                              <span className="rounded-full bg-white px-2.5 py-0.5 font-semibold text-ink-secondary">
                                {divLabel}
                              </span>
                              <span className="text-ink-secondary tabular-nums">
                                {lesson.estimatedMinutes} phút · +{lesson.xpReward} XP
                              </span>
                            </div>
                            <h4 className="text-sm sm:text-[15px] font-semibold text-ink-secondary">
                              {lesson.title}
                            </h4>
                          </div>

                          <Link
                            href={`/hoc/bai/${lesson.slug}`}
                            className="inline-flex h-10 shrink-0 items-center gap-1 rounded-full bg-white px-3.5 text-xs font-semibold text-ink-secondary ring-1 ring-outline-ghost transition hover:text-brand-purple"
                          >
                            <Lock className="h-3 w-3" aria-hidden="true" />
                            <span>Sắp mở</span>
                          </Link>
                        </article>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}

          {/* Trạng thái rỗng khi lọc ngành chưa có bài trong lộ trình đang chọn */}
          {activePath.units.every((u) => {
            const count = u.lessonSlugs
              .map((s) => allLessons.find((l) => l.slug === s))
              .filter((l): l is NonNullable<typeof l> => Boolean(l))
              .filter(
                (l) =>
                  (selectedDivision === "all" || l.division === selectedDivision) &&
                  (!normalizedQuery ||
                    l.title.toLowerCase().includes(normalizedQuery) ||
                    l.summary.toLowerCase().includes(normalizedQuery))
              ).length;
            return count === 0;
          }) ? (
            <div className="rounded-[22px] bg-lavender-mist p-6 text-center">
              <p className="text-sm font-semibold text-ink-secondary">
                Chưa có bài học khớp bộ lọc hiện tại trong lộ trình này. Bạn có thể bấm{" "}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDivision("all");
                    setSearchQuery("");
                  }}
                  className="font-bold text-brand-purple underline"
                >
                  Xem tất cả ngành
                </button>{" "}
                hoặc bấm <strong>Đổi lộ trình</strong> ở góc trên.
              </p>
            </div>
          ) : null}
        </div>
      </section>

      {/* =====================================================================
          CỘT PHẢI (1fr): BENTO GRID NỀN LAVENDER MIST ĐỒNG HÀNH
      ===================================================================== */}
      <aside
        aria-label="Bảng thông tin cá nhân và thành tích"
        className="min-w-0 rounded-[24px] bg-lavender-mist p-4 sm:p-5 flex flex-col gap-3.5"
      >
        {/* HÀNG BENTO TRÊN: 7 cột Hồ sơ Nhà thờ + 5 cột Mục tiêu tuần & Ôn tập 1-3-7 */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch">
          {/* MODULE 1: Thẻ Chào Têrêsa + Banner Nhà thờ buổi sáng + Avatar Notion TNTT */}
          <article className="sm:col-span-7 rounded-[20px] bg-white p-3.5 shadow-ambient flex flex-col justify-between gap-3">
            <div>
              <div className="relative">
                <img
                  src="/assets/parish-morning-banner.jpg"
                  onError={(e) => {
                    e.currentTarget.src = "/assets/hero-tntt.jpg";
                  }}
                  alt="Nhà thờ giáo xứ buổi sáng nắng ấm"
                  className="h-24 w-full rounded-[14px] object-cover"
                />
                <div className="absolute -bottom-7 left-3">
                  <div className="relative h-16 w-16 rounded-full bg-white p-1 shadow-ambient">
                    <TnttAvatar config={avatarConfig} size={56} />
                    <Link
                      href="/avatar"
                      aria-label="Chỉnh sửa trang phục Avatar TNTT"
                      title="Vào Tủ đồ chỉnh khăn ngành & trang phục"
                      className="absolute -right-0.5 -bottom-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-brand-purple text-white ring-2 ring-white transition hover:bg-brand-purple-dark"
                    >
                      <Pencil className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="mt-8 px-1 space-y-1">
                <div className="flex flex-wrap items-baseline gap-1.5">
                  <h3 className="text-base sm:text-[17px] font-extrabold text-ink-primary">
                    Chào {profile.saintName}!
                  </h3>
                  {profile.studentCode ? (
                    <span className="font-mono text-xs text-ink-secondary">
                      ({profile.studentCode})
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-1">
                  <span className="text-xs font-bold text-brand-purple">
                    {profile.parishName ?? "Học viên Tự học"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setFamilySwitcherOpen(true)}
                    className="rounded-full bg-lavender-mist px-2.5 py-1 text-[11px] font-bold text-brand-purple transition hover:bg-brand-purple-soft"
                  >
                    Đổi học viên ▾
                  </button>
                </div>

                <p className="pt-1 text-xs leading-relaxed text-ink-secondary">
                  {nextActiveLesson
                    ? `Hoàn thành ${nextActiveLesson.title.split("–")[0]?.trim()} để nhận +${nextActiveLesson.xpReward} XP và giữ chuỗi ${streakDays + 1} ngày.`
                    : "Tuyệt vời! Em đã hoàn thành toàn bộ bài trong lộ trình này."}
                </p>
              </div>
            </div>

            {/* 2 Ô Thống kê gọn 1 dòng */}
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-[14px] bg-eucharist-cream p-2.5">
                <p className="text-sm font-extrabold text-eucharist-amber-text tabular-nums">
                  {streakDays} ngày
                </p>
                <p className="text-[11px] font-semibold text-ink-secondary">Chuỗi ngày</p>
              </div>
              <div className="rounded-[14px] bg-lavender-mist p-2.5">
                <p className="text-sm font-extrabold text-brand-purple tabular-nums">
                  {xpTotal} XP
                </p>
                <p className="text-[11px] font-semibold text-ink-secondary">Tổng điểm</p>
              </div>
            </div>
          </article>

          {/* CỘT PHẢI NHỎ (5 cols): Vòng tròn Mục tiêu tuần + Thẻ Vàng Ôn tập 1-3-7 */}
          <div className="sm:col-span-5 flex flex-col gap-3.5">
            <article className="flex-1 rounded-[20px] bg-white p-4 shadow-ambient flex flex-col items-center justify-center text-center gap-2">
              <div className="relative flex h-20 w-20 items-center justify-center">
                <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
                  <circle
                    cx="40"
                    cy="40"
                    r="32"
                    fill="none"
                    stroke="#EDE9FE"
                    strokeWidth="8"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r="32"
                    fill="none"
                    stroke="#168053"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                  />
                </svg>
                <span className="absolute text-base font-extrabold text-ink-primary tabular-nums">
                  {weeklyPercent}%
                </span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-ink-primary">Mục tiêu tuần này</h3>
                <p className="mt-0.5 text-xs text-ink-secondary tabular-nums">
                  {xpTotal} / {weeklyGoalTarget} XP ·{" "}
                  {remainingWeeklyXp > 0 ? `Còn ${remainingWeeklyXp} XP nữa` : "Đã đạt mục tiêu!"}
                </p>
              </div>
            </article>

            <Link
              href="/hoc/on-tap"
              className="group rounded-[20px] bg-gradient-to-br from-eucharist-gold-bright to-eucharist-gold p-4 shadow-gold-glow transition hover:-translate-y-0.5 flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-eucharist-amber-text">
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-eucharist-amber-text transition group-hover:translate-x-0.5">
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-ink-primary leading-snug">
                  Ôn tập 1–3–7 ngày
                </h3>
                <p className="mt-0.5 text-xs font-bold text-eucharist-amber-text tabular-nums">
                  {dueReviewItems.length} câu cần ôn
                </p>
              </div>
            </Link>
          </div>
        </div>

        {/* HÀNG BENTO DƯỚI: BỘ SƯU TẬP HUY HIỆU 3D */}
        <article className="rounded-[20px] bg-white p-4 shadow-ambient flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm sm:text-[15px] font-bold text-ink-primary">
              Bộ sưu tập Huy hiệu
            </h3>
            <button
              type="button"
              onClick={() => setBadgeModalOpen(true)}
              className="rounded-full bg-brand-purple-soft px-2.5 py-0.5 text-xs font-bold text-brand-purple tabular-nums hover:bg-brand-purple hover:text-white transition"
            >
              {unlockedBadges.length} / {BADGE_CATALOG.length}
            </button>
          </div>

          <div className="h-1.5 w-full overflow-hidden rounded-full bg-lavender-mist">
            <div
              style={{
                width: `${Math.round((unlockedBadges.length / BADGE_CATALOG.length) * 100)}%`,
              }}
              className="h-full rounded-full bg-mint-accent"
            />
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {BADGE_CATALOG.slice(0, 3).map((badge, i) => {
              const unlocked = unlockedBadges.some((b) => b.id === badge.id);
              const tileBg =
                !unlocked
                  ? "bg-surface-low opacity-75 grayscale"
                  : i === 0
                    ? "bg-mint-surface"
                    : "bg-eucharist-cream";
              return (
                <button
                  key={badge.id}
                  type="button"
                  onClick={() => setBadgeModalOpen(true)}
                  className={`flex flex-col items-center rounded-[16px] p-2.5 text-center transition hover:-translate-y-0.5 ${tileBg}`}
                >
                  <img
                    src={badge.imagePath}
                    alt={badge.title}
                    width={52}
                    height={52}
                    className="h-13 w-13 rounded-xl object-contain"
                  />
                  <span className="mt-1.5 line-clamp-2 text-[11px] font-bold leading-tight text-ink-primary">
                    {badge.title}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setBadgeModalOpen(true)}
            className="flex items-center justify-between rounded-[12px] bg-surface-low px-3 py-2 text-xs transition hover:bg-lavender-mist"
          >
            <span className="text-ink-secondary">
              Xem trọn bộ {BADGE_CATALOG.length} huy hiệu 3D đoàn sinh
            </span>
            <span className="font-bold text-brand-purple">+15 XP →</span>
          </button>
        </article>
      </aside>

      {/* DIALOG 1: ĐỔI LỘ TRÌNH HỌC TẬP */}
      <ModalDialog
        open={pathPickerOpen}
        onClose={() => setPathPickerOpen(false)}
        title="Chọn Lộ Trình Học Giáo Lý & Kinh Thánh"
      >
        <div className="space-y-3">
          {SEED_LEARNING_PATHS.map((p, idx) => {
            const active = idx === activePathIdx;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setActivePathIdx(idx);
                  setSelectedDivision("all");
                  setPathPickerOpen(false);
                }}
                className={`flex w-full items-start justify-between gap-3 rounded-2xl border-2 p-4 text-left transition ${
                  active
                    ? "border-brand-purple bg-lavender-mist"
                    : "border-outline-ghost bg-white hover:border-brand-purple/50"
                }`}
              >
                <div>
                  <span className="rounded-full bg-brand-purple-soft px-2.5 py-0.5 text-[11px] font-bold text-brand-purple">
                    {TNTT_DIVISIONS[p.division].label}
                  </span>
                  <h3 className="mt-1.5 text-sm font-extrabold text-ink-primary">{p.title}</h3>
                  <p className="mt-0.5 text-xs text-ink-secondary">{p.description}</p>
                </div>
                {active ? (
                  <span className="shrink-0 rounded-full bg-brand-purple px-2.5 py-1 text-xs font-bold text-white">
                    Đang chọn
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </ModalDialog>

      {/* DIALOG 2: ĐỔI HỌC VIÊN TRÊN THIẾT BỊ GIA ĐÌNH */}
      <ModalDialog
        open={familySwitcherOpen}
        onClose={() => setFamilySwitcherOpen(false)}
        title="Đổi Học Viên Trên Thiết Bị Gia Đình"
      >
        <div className="space-y-3">
          <p className="text-xs text-ink-secondary">
            Chuyển nhanh tài khoản cho các anh chị em học chung trên một máy của ba mẹ, hoặc chuyển
            sang góc nhìn Huynh trưởng / Giáo lý viên:
          </p>

          {SEED_PARISH_CLASSES.flatMap((c) =>
            c.students.slice(0, 1).map((s) => ({ cls: c, student: s }))
          ).map(({ cls, student }) => {
            const isCurrent = profile.studentCode === student.studentCode;
            return (
              <button
                key={student.id}
                type="button"
                onClick={() => {
                  loginWithStudentPin(student.studentCode, student.pinDemo);
                  setFamilySwitcherOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-3 rounded-2xl border-2 p-3 text-left transition ${
                  isCurrent
                    ? "border-mint-accent bg-mint-surface"
                    : "border-outline-ghost bg-white hover:border-brand-purple"
                }`}
              >
                <div className="flex items-center gap-3">
                  <TnttAvatar seed={student.studentCode} division={cls.division} size={44} />
                  <div>
                    <p className="text-sm font-bold text-ink-primary">
                      {student.saintName} {student.fullName}
                    </p>
                    <p className="text-xs text-ink-secondary">
                      {cls.name} ({student.studentCode})
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-white px-2.5 py-1 text-xs font-bold text-brand-purple">
                  {isCurrent ? "Đang học" : "Chuyển →"}
                </span>
              </button>
            );
          })}

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-outline-ghost pt-3">
            <button
              type="button"
              onClick={() => {
                switchDemoProfile("catechist_admin");
                setFamilySwitcherOpen(false);
              }}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-lavender-mist px-4 text-xs font-bold text-brand-purple hover:bg-brand-purple-soft"
            >
              <UserCheck className="h-4 w-4" aria-hidden="true" />
              <span>Chế độ Huynh trưởng / GLV</span>
            </button>

            <Link
              href="/dang-nhap"
              onClick={() => setFamilySwitcherOpen(false)}
              className="inline-flex h-11 items-center rounded-full bg-brand-purple px-4 text-xs font-bold text-white hover:bg-brand-purple-dark"
            >
              Nhập Thẻ PIN khác →
            </Link>
          </div>
        </div>
      </ModalDialog>

      {/* DIALOG 3: TỦ BỘ SƯU TẬP 6 HUY HIỆU 3D */}
      <ModalDialog
        open={badgeModalOpen}
        onClose={() => setBadgeModalOpen(false)}
        title="Bộ Sưu Tập Huy Hiệu 3D Đoàn Sinh"
        maxWidthClass="max-w-2xl"
      >
        <div className="grid gap-3.5 sm:grid-cols-3">
          {BADGE_CATALOG.map((badge) => {
            const unlocked = unlockedBadges.some((b) => b.id === badge.id);
            return (
              <div
                key={badge.id}
                className={`flex flex-col items-center rounded-2xl p-4 text-center ${
                  unlocked
                    ? "bg-eucharist-cream/70 ring-1 ring-eucharist-gold"
                    : "bg-surface-low opacity-65 grayscale"
                }`}
              >
                <img
                  src={badge.imagePath}
                  alt={badge.title}
                  width={88}
                  height={88}
                  className="h-22 w-22 rounded-2xl object-contain"
                />
                <span
                  className={`mt-2 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    unlocked
                      ? "bg-mint-surface text-mint-accent"
                      : "bg-white text-ink-secondary"
                  }`}
                >
                  {unlocked ? "✓ Đã mở khóa" : "Chưa mở"}
                </span>
                <h3 className="mt-1.5 text-sm font-bold text-ink-primary">{badge.title}</h3>
                <p className="mt-0.5 text-xs text-ink-secondary">{badge.description}</p>
              </div>
            );
          })}
        </div>
      </ModalDialog>
    </div>
  );
}

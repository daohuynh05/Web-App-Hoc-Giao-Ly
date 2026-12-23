"use client";

import React, { use, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  Film,
  ShieldCheck,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import { TNTT_DIVISIONS } from "@tntt/core";
import { ModalDialog } from "@tntt/ui";
import { useLearner } from "@/lib/learner-store";
import { VideoPlayerCard } from "@/components/video-player-card";
import { ReadAloudButton } from "@/components/tts-button";
import { QuestionRenderer } from "@/components/question-renderer";
import { TnttAvatar } from "@/components/tntt-avatar";

export default function LessonPlayerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();
  const { profile, avatarConfig, allLessons, completeLesson, recordStepAnswer } = useLearner();

  const lesson = useMemo(() => allLessons.find((l) => l.slug === slug), [allLessons, slug]);

  const [stepIdx, setStepIdx] = useState(0);
  const [stepAnsweredMap, setStepAnsweredMap] = useState<Record<string, boolean>>({});
  const [exitModalOpen, setExitModalOpen] = useState(false);
  const [finishStats, setFinishStats] = useState<{
    xpEarned: number;
    accuracyPercent: number;
    nextStreak: number;
  } | null>(null);

  if (!lesson) {
    return (
      <div className="p-10 text-center space-y-4">
        <h1 className="text-xl font-extrabold text-ink-primary">Không tìm thấy bài học</h1>
        <Link
          href="/hoc"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-purple px-5 text-xs font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Quay về Bản đồ Lộ trình</span>
        </Link>
      </div>
    );
  }

  const totalSteps = lesson.steps.length;
  const currentStep = lesson.steps[stepIdx];
  const primaryVideoStep = lesson.steps.find((s) => s.stepType === "video" && s.video);
  const primaryReadingStep = lesson.steps.find((s) => s.stepType === "reading");

  const isQuestionStep =
    currentStep &&
    currentStep.stepType !== "video" &&
    currentStep.stepType !== "reading" &&
    Boolean(currentStep.question);

  const canAdvance = !isQuestionStep || (currentStep ? currentStep.id in stepAnsweredMap : false);

  const questionSteps = lesson.steps.filter(
    (s) => s.stepType !== "video" && s.stepType !== "reading"
  );
  const currentQuestionIndex = currentStep
    ? questionSteps.findIndex((q) => q.id === currentStep.id)
    : -1;

  const handleNextStep = () => {
    if (stepIdx + 1 < totalSteps) {
      setStepIdx((i) => i + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const correctCount = questionSteps.filter((s) => stepAnsweredMap[s.id] === true).length;
    const summary = completeLesson({
      lessonSlug: lesson.slug,
      baseXp: lesson.xpReward,
      correctCount,
      totalQuestions: questionSteps.length,
    });
    setFinishStats(summary);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // MÀN HÌNH TỔNG KẾT HOÀN THÀNH BÀI HỌC
  if (finishStats) {
    return (
      <div className="mx-auto max-w-2xl p-6 sm:p-10">
        <div className="rounded-[26px] bg-lavender-mist p-6 sm:p-10 text-center shadow-focal space-y-6">
          <div
            aria-hidden="true"
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-eucharist-cream text-eucharist-amber-text shadow-ambient"
          >
            <Trophy className="h-8 w-8" />
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-primary">
              Chúc mừng {profile.saintName} đã hoàn thành bài học!
            </h1>
            <p className="mt-1 text-sm font-medium text-ink-secondary">{lesson.title}</p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-[18px] bg-white p-4 shadow-2xs">
              <p className="text-xs font-semibold text-ink-secondary">Điểm thưởng</p>
              <p className="mt-1 flex items-center justify-center gap-1 text-lg font-extrabold text-brand-purple">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>+{finishStats.xpEarned} XP</span>
              </p>
            </div>
            <div className="rounded-[18px] bg-mint-surface p-4">
              <p className="text-xs font-semibold text-mint-accent">Độ chính xác</p>
              <p className="mt-1 flex items-center justify-center gap-1 text-lg font-extrabold text-mint-accent">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>{finishStats.accuracyPercent}%</span>
              </p>
            </div>
            <div className="rounded-[18px] bg-eucharist-cream p-4">
              <p className="text-xs font-semibold text-eucharist-amber-text">Chuỗi ngày</p>
              <p className="mt-1 flex items-center justify-center gap-1 text-lg font-extrabold text-eucharist-amber-text">
                <Flame className="h-4 w-4" aria-hidden="true" />
                <span>{finishStats.nextStreak} ngày</span>
              </p>
            </div>
          </div>

          <div className="rounded-[20px] bg-eucharist-cream p-5 text-left">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wide text-eucharist-amber-text">
                📖 Lời Chúa ghi nhớ
              </span>
              <ReadAloudButton text={lesson.memorizeText} label="Nghe đọc mẫu" variant="white" />
            </div>
            <blockquote className="mt-2 text-base font-bold text-ink-primary">
              «{lesson.memorizeText}»
            </blockquote>
            <p className="mt-1 text-xs font-bold text-eucharist-amber-text">
              — {lesson.memorizeSource}
            </p>
          </div>

          <div className="flex justify-center">
            <Link
              href="/hoc"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-brand-purple px-7 text-sm font-bold text-white shadow-ambient hover:bg-brand-purple-dark"
            >
              <span>Tiếp tục Bản đồ Lộ trình</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-5 sm:p-7 space-y-6">
      {/* 1. HEADER BÀI HỌC + THANH TIẾN ĐỘ PHÂN ĐOẠN (Đúng mẫu Màn 2 Stitch!) */}
      <header className="space-y-3 border-b border-outline-ghost pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setExitModalOpen(true)}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-surface-low px-3.5 text-xs font-bold text-ink-primary transition hover:bg-lavender-mist"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Thoát bài</span>
            </button>

            <span className="rounded-full bg-mint-surface px-3 py-1 text-xs font-bold text-mint-accent">
              {TNTT_DIVISIONS[lesson.division].label}
            </span>

            <h1 className="text-base sm:text-xl font-extrabold text-ink-primary">
              {lesson.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <ReadAloudButton
              text={
                currentStep?.question?.prompt ??
                currentStep?.contentParagraphs?.join(" ") ??
                lesson.memorizeText
              }
              label="Đọc to Tiếng Việt"
            />

            <span className="inline-flex h-10 items-center gap-1 rounded-full bg-lavender-mist px-3.5 text-xs font-bold text-brand-purple tabular-nums">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>+{lesson.xpReward} XP</span>
            </span>

            <div className="inline-flex h-10 items-center gap-2 rounded-full bg-surface-low py-1 pr-3 pl-1.5 ring-1 ring-outline-ghost">
              <TnttAvatar config={avatarConfig} size={28} />
              <span className="text-xs font-bold text-ink-primary">{profile.saintName}</span>
            </div>
          </div>
        </div>

        {/* Thanh tiến trình phân đoạn */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="progressbar"
            aria-valuenow={stepIdx + 1}
            aria-valuemin={1}
            aria-valuemax={totalSteps}
            aria-label="Tiến trình các bước trong bài học"
            className="flex flex-1 items-center gap-2"
          >
            {lesson.steps.map((s, idx) => {
              const colorClass =
                idx < stepIdx
                  ? "bg-mint-accent"
                  : idx === stepIdx
                    ? "bg-brand-purple"
                    : "bg-lavender-mist";
              return (
                <div
                  key={s.id}
                  className={`h-2 flex-1 rounded-full transition-colors duration-200 ${colorClass}`}
                />
              );
            })}
          </div>

          <span className="text-xs font-bold text-brand-purple tabular-nums">
            Bước {stepIdx + 1} / {totalSteps} ·{" "}
            {currentStep?.stepType === "video"
              ? "Xem Video bài giảng"
              : currentStep?.stepType === "reading"
                ? "Đọc Giáo lý"
                : "Câu đố Lời Chúa"}
          </span>
        </div>
      </header>

      {/* 2. KHUNG HỌC 2 CỘT: CỘT TRÁI (7 COLS) VIDEO & LỜI CHÚA + CỘT PHẢI (5 COLS) BÀI ĐỌC / QUIZ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* CỘT TRÁI (7 cột): Khung Video / Tranh minh họa + Thẻ Vàng Lời Chúa Ghi Nhớ */}
        <div className="lg:col-span-7 space-y-4">
          {primaryVideoStep?.video ? (
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender-mist px-3 py-1 text-xs font-bold text-brand-purple">
                  <Film className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {primaryVideoStep.video.isAiGenerated
                      ? "Hoạt họa AI đã duyệt"
                      : "Video Giáo lý"}
                  </span>
                </span>

                {lesson.reviewedByName ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-mint-surface px-3 py-1 text-xs font-bold text-mint-accent">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Duyệt: {lesson.reviewedByName}</span>
                  </span>
                ) : null}
              </div>
              <VideoPlayerCard video={primaryVideoStep.video} />
            </div>
          ) : (
            <div className="overflow-hidden rounded-[22px] bg-lavender-mist p-2 shadow-ambient">
              <img
                src="/assets/lesson-jesus-hillside.jpg"
                onError={(e) => {
                  e.currentTarget.src = "/assets/hero-tntt.jpg";
                }}
                alt="Minh họa Chúa Giêsu dạy các môn đệ và thiếu nhi cầu nguyện"
                className="aspect-video w-full rounded-[16px] object-cover"
              />
            </div>
          )}

          {/* Thẻ Vàng Lời Chúa Ghi Nhớ luôn hiển thị để thiếu nhi đối chiếu khi làm Quiz */}
          <article className="rounded-[22px] bg-eucharist-cream p-5 shadow-ambient">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-eucharist-amber-text">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Lời Chúa ghi nhớ</span>
              </span>
              <ReadAloudButton text={lesson.memorizeText} label="Nghe đọc mẫu" variant="white" />
            </div>

            <blockquote className="mt-2.5 text-sm sm:text-base font-bold leading-relaxed text-ink-primary">
              «{lesson.memorizeText}»
            </blockquote>
            <p className="mt-1.5 font-mono text-xs font-bold text-eucharist-amber-text">
              — {lesson.memorizeSource}
            </p>
          </article>
        </div>

        {/* CỘT PHẢI (5 cột): Thẻ Bước Học Tương Tác (Tóm tắt / Đọc / Quiz) */}
        {currentStep ? (
          <div className="lg:col-span-5 rounded-[24px] bg-lavender-mist p-5 sm:p-6 shadow-ambient flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-purple">
                {isQuestionStep
                  ? `Câu hỏi ${currentQuestionIndex + 1} / ${questionSteps.length} · ${
                      currentStep.stepType === "fill_blank"
                        ? "Điền từ Lời Chúa"
                        : currentStep.stepType === "order_events"
                          ? "Sắp xếp thứ tự"
                          : currentStep.stepType === "true_false"
                            ? "Đúng hay Sai"
                            : "Trắc nghiệm Giáo lý"
                    }`
                  : currentStep.stepType === "video"
                    ? "Bước 1 · Ý chính trong Video bài giảng"
                    : "Nội dung Giáo lý trọng tâm"}
              </span>

              {!isQuestionStep ? (
                <>
                  <h2 className="text-lg font-extrabold text-ink-primary">{currentStep.title}</h2>
                  <div className="space-y-2.5">
                    {(
                      currentStep.contentParagraphs ??
                      primaryReadingStep?.contentParagraphs ??
                      [lesson.summary]
                    ).map((p, idx) => (
                      <p
                        key={idx}
                        className="rounded-[16px] bg-white p-3.5 text-sm leading-relaxed text-ink-primary shadow-2xs"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </>
              ) : currentStep.question ? (
                <QuestionRenderer
                  stepId={currentStep.id}
                  stepType={currentStep.stepType}
                  question={currentStep.question}
                  onEvaluated={(wasCorrect) => {
                    setStepAnsweredMap((prev) => ({
                      ...prev,
                      [currentStep.id]: wasCorrect,
                    }));
                    recordStepAnswer({
                      lessonSlug: lesson.slug,
                      lessonTitle: lesson.title,
                      stepId: currentStep.id,
                      wasCorrect,
                    });
                  }}
                />
              ) : null}
            </div>

            {/* Chân thẻ điều hướng Bước trước / Câu tiếp theo */}
            <div className="flex items-center justify-between gap-2.5 border-t border-outline-ghost pt-4">
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                className="inline-flex h-11 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-bold text-ink-primary ring-1 ring-outline-ghost transition hover:bg-surface-low disabled:opacity-40"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Bước trước</span>
              </button>

              <button
                type="button"
                disabled={!canAdvance}
                onClick={handleNextStep}
                className="inline-flex h-11 items-center gap-1.5 rounded-full bg-brand-purple px-5 text-xs sm:text-[13px] font-bold text-white shadow-ambient transition hover:bg-brand-purple-dark disabled:opacity-40"
              >
                <span>
                  {stepIdx + 1 === totalSteps ? "Hoàn thành bài" : "Câu tiếp theo"}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
      </div>

      {/* Hộp thoại xác nhận thoát bài */}
      <ModalDialog
        open={exitModalOpen}
        onClose={() => setExitModalOpen(false)}
        title="Tạm dừng bài học?"
      >
        <p className="text-sm text-ink-secondary">
          Em đang ở bước {stepIdx + 1}/{totalSteps}. Nếu thoát bây giờ, tiến độ bài đang làm dở sẽ
          chưa được cộng điểm XP.
        </p>
        <div className="mt-5 flex justify-end gap-2.5">
          <button
            type="button"
            autoFocus
            onClick={() => setExitModalOpen(false)}
            className="h-11 rounded-full bg-brand-purple px-5 text-xs font-bold text-white hover:bg-brand-purple-dark"
          >
            Ở lại học tiếp
          </button>
          <button
            type="button"
            onClick={() => {
              setExitModalOpen(false);
              router.push("/hoc");
            }}
            className="h-11 rounded-full bg-surface-low px-4 text-xs font-bold text-ink-primary ring-1 ring-outline-ghost hover:bg-lavender-mist"
          >
            Thoát về bản đồ
          </button>
        </div>
      </ModalDialog>
    </div>
  );
}

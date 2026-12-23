"use client";

import React, { use, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookHeart,
  CheckCircle2,
  Flame,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";
import { DivisionBadge, ModalDialog } from "@tntt/ui";
import { useLearner } from "@/lib/learner-store";
import { VideoPlayerCard } from "@/components/video-player-card";
import { ReadAloudButton } from "@/components/tts-button";
import { QuestionRenderer } from "@/components/question-renderer";

export default function LessonPlayerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();
  const { allLessons, completeLesson, recordStepAnswer } = useLearner();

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
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="text-2xl font-extrabold text-stone-900">Không tìm thấy bài học</h1>
        <p className="mt-2 text-sm text-stone-600">
          Bài học này có thể chưa được tạo hoặc đường dẫn không đúng.
        </p>
        <Link
          href="/hoc"
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-2xl bg-amber-600 px-5 py-2.5 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Quay về Bản đồ Lộ trình</span>
        </Link>
      </div>
    );
  }

  const totalSteps = lesson.steps.length;
  const currentStep = lesson.steps[stepIdx];
  const isQuestionStep =
    currentStep &&
    currentStep.stepType !== "video" &&
    currentStep.stepType !== "reading" &&
    Boolean(currentStep.question);

  const canAdvance = !isQuestionStep || (currentStep ? currentStep.id in stepAnsweredMap : false);

  const handleNextStep = () => {
    if (stepIdx + 1 < totalSteps) {
      setStepIdx((i) => i + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Hoàn tất bài học -> tính XP & Streak
    const questionSteps = lesson.steps.filter(
      (s) => s.stepType !== "video" && s.stepType !== "reading"
    );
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

  // Màn hình hoàn thành bài học
  if (finishStats) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="rounded-3xl border-2 border-amber-300 bg-white p-6 text-center shadow-md sm:p-10">
          <div
            aria-hidden="true"
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-amber-100 text-amber-700"
          >
            <Trophy className="h-9 w-9" />
          </div>

          <h1 className="mt-4 text-2xl font-extrabold text-stone-900 sm:text-3xl">
            Chúc mừng em đã hoàn thành bài học!
          </h1>
          <p className="mt-1 text-sm font-medium text-stone-600">{lesson.title}</p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
              <p className="text-xs font-bold text-amber-900">Điểm thưởng</p>
              <p className="mt-1 flex items-center justify-center gap-1 text-xl font-extrabold text-amber-700">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
                <span>+{finishStats.xpEarned} XP</span>
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-xs font-bold text-emerald-900">Độ chính xác</p>
              <p className="mt-1 flex items-center justify-center gap-1 text-xl font-extrabold text-emerald-700">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                <span>{finishStats.accuracyPercent}%</span>
              </p>
            </div>

            <div className="rounded-2xl border border-orange-200 bg-orange-50 p-4">
              <p className="text-xs font-bold text-orange-900">Chuỗi ngày</p>
              <p className="mt-1 flex items-center justify-center gap-1 text-xl font-extrabold text-orange-700">
                <Flame className="h-5 w-5" aria-hidden="true" />
                <span>{finishStats.nextStreak} ngày</span>
              </p>
            </div>
          </div>

          {/* Hộp ghi nhớ Lời Chúa / Kinh nguyện cuối bài */}
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/60 p-5 text-left">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-amber-900">
                <BookHeart className="h-4 w-4" aria-hidden="true" />
                <span>Câu Lời Chúa / Kinh ghi nhớ trong tuần</span>
              </span>
              <ReadAloudButton text={lesson.memorizeText} label="Nghe Lời Chúa" />
            </div>
            <blockquote className="mt-2 text-base font-bold italic text-stone-900">
              «{lesson.memorizeText}»
            </blockquote>
            <p className="mt-1 text-xs font-semibold text-amber-800">— {lesson.memorizeSource}</p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/hoc"
              className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-amber-600 px-6 py-3 text-base font-extrabold text-white shadow-sm transition hover:bg-amber-700"
            >
              <span>Tiếp tục Hành trình</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:py-8">
      {/* Thanh tiến trình bước học */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setExitModalOpen(true)}
          aria-label="Tạm dừng bài học"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-stone-300 bg-white text-sm font-bold text-stone-700 transition hover:bg-stone-100"
        >
          ✕
        </button>

        <div className="flex-1">
          <div className="flex items-center justify-between text-xs font-bold text-stone-600">
            <span className="truncate">{lesson.title}</span>
            <span>
              Bước {stepIdx + 1} / {totalSteps}
            </span>
          </div>
          <progress
            value={stepIdx + 1}
            max={totalSteps}
            aria-label="Tiến độ bài học"
            className="mt-1 h-3 w-full overflow-hidden rounded-full [&::-moz-progress-bar]:bg-amber-500 [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-bar]:bg-stone-200 [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-amber-500"
          />
        </div>
      </div>

      {/* Thẻ thông tin duyệt Giáo lý */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <DivisionBadge division={lesson.division} />
        {lesson.reviewedByName ? (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800">
            <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            <span>Đã duyệt nội dung: {lesson.reviewedByName}</span>
          </span>
        ) : null}
      </div>

      {/* Nội dung bước hiện tại */}
      {currentStep ? (
        <article className="mt-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-8">
          <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
            {currentStep.stepType === "video"
              ? "Bước Xem Video Bài Giảng"
              : currentStep.stepType === "reading"
                ? "Bước Đọc & Ghi Nhớ Giáo Lý"
                : "Bước Câu Hỏi Tương Tác"}
          </span>

          <h1 className="mt-1 text-xl font-extrabold text-stone-900 sm:text-2xl">
            {currentStep.title}
          </h1>

          {/* VIDEO STEP */}
          {currentStep.stepType === "video" && currentStep.video ? (
            <div className="mt-5 space-y-4">
              <VideoPlayerCard video={currentStep.video} />
              {currentStep.contentParagraphs && currentStep.contentParagraphs.length > 0 ? (
                <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase text-amber-900">
                      Tóm tắt ý chính trong video
                    </span>
                    <ReadAloudButton
                      text={currentStep.contentParagraphs.join(" ")}
                      label="Đọc tóm tắt"
                    />
                  </div>
                  <div className="mt-2 space-y-2 text-sm leading-relaxed text-stone-800">
                    {currentStep.contentParagraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* READING STEP */}
          {currentStep.stepType === "reading" ? (
            <div className="mt-5 space-y-4">
              <div className="flex justify-end">
                <ReadAloudButton
                  text={[
                    ...(currentStep.contentParagraphs ?? []),
                    currentStep.highlightQuote?.text ?? "",
                  ].join(" ")}
                  label="Đọc to bài học"
                />
              </div>

              <div className="space-y-3 text-base leading-relaxed text-stone-800">
                {(currentStep.contentParagraphs ?? []).map((para, i) => (
                  <p key={i} className="rounded-2xl bg-stone-50 p-4">
                    {para}
                  </p>
                ))}
              </div>

              {currentStep.highlightQuote ? (
                <blockquote className="rounded-2xl border-l-4 border-amber-500 bg-amber-50 p-5">
                  <p className="text-base font-bold italic text-stone-900">
                    «{currentStep.highlightQuote.text}»
                  </p>
                  <footer className="mt-1 text-xs font-bold text-amber-900">
                    — {currentStep.highlightQuote.source}
                  </footer>
                </blockquote>
              ) : null}
            </div>
          ) : null}

          {/* QUESTION STEP */}
          {isQuestionStep && currentStep.question ? (
            <div className="mt-5">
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
            </div>
          ) : null}

          {/* Điều hướng Trước / Tiếp theo */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-5">
            <button
              type="button"
              disabled={stepIdx === 0}
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
              className="inline-flex min-h-12 items-center gap-2 rounded-2xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-bold text-stone-700 transition hover:bg-stone-50 disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Bước trước</span>
            </button>

            <button
              type="button"
              disabled={!canAdvance}
              onClick={handleNextStep}
              className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-stone-900 px-6 py-2.5 text-base font-extrabold text-white transition hover:bg-stone-800 disabled:opacity-40"
            >
              <span>{stepIdx + 1 === totalSteps ? "Hoàn thành bài học" : "Tiếp theo"}</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </article>
      ) : null}

      {/* Hộp thoại xác nhận rời bài học (Native <dialog> với autofocus vào nút an toàn) */}
      <ModalDialog
        open={exitModalOpen}
        onClose={() => setExitModalOpen(false)}
        title="Tạm dừng bài học?"
      >
        <p className="text-sm text-stone-600">
          Em đang ở bước {stepIdx + 1}/{totalSteps}. Nếu thoát bây giờ, tiến độ của bài đang học dở
          sẽ chưa được tính điểm XP.
        </p>
        <div className="mt-6 flex flex-wrap justify-end gap-2.5">
          <button
            type="button"
            autoFocus
            onClick={() => setExitModalOpen(false)}
            className="min-h-11 rounded-xl bg-amber-600 px-4 py-2 text-sm font-bold text-white hover:bg-amber-700"
          >
            Ở lại học tiếp
          </button>
          <button
            type="button"
            onClick={() => {
              setExitModalOpen(false);
              router.push("/hoc");
            }}
            className="min-h-11 rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-bold text-stone-700 hover:bg-stone-50"
          >
            Thoát về bản đồ
          </button>
        </div>
      </ModalDialog>
    </div>
  );
}

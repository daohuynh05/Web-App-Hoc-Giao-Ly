"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarClock, CheckCircle2, Repeat } from "lucide-react";
import { useLearner } from "@/lib/learner-store";
import { QuestionRenderer } from "@/components/question-renderer";

export default function SpacedRepetitionPage() {
  const { dueReviewItems, reviewQueue, allLessons, recordStepAnswer } = useLearner();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answeredCurrent, setAnsweredCurrent] = useState(false);
  const [completedSessionCount, setCompletedSessionCount] = useState(0);

  // Giữ snapshot danh sách câu hỏi lúc bắt đầu phiên ôn tập để không nhảy chỉ mục khi cập nhật nextReviewIso
  const [sessionSnapshot] = useState(() => dueReviewItems);

  const resolvedCards = useMemo(() => {
    return sessionSnapshot
      .map((entry) => {
        const lesson = allLessons.find((l) => l.slug === entry.lessonSlug);
        const step = lesson?.steps.find((s) => s.id === entry.stepId);
        if (!lesson || !step || !step.question) return null;
        return { entry, lesson, step };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [allLessons, sessionSnapshot]);

  const activeCard = resolvedCards[currentIdx];

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/hoc"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold text-stone-700 hover:bg-stone-100"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Quay về Lộ trình</span>
        </Link>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-950">
          <Repeat className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Chu kỳ ghi nhớ 1 → 3 → 7 → 14 ngày</span>
        </span>
      </div>

      {resolvedCards.length === 0 || currentIdx >= resolvedCards.length ? (
        <div className="mt-6 rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-xs">
          <CheckCircle2
            className="mx-auto h-12 w-12 text-emerald-600"
            aria-hidden="true"
          />
          <h1 className="mt-3 text-2xl font-extrabold text-stone-900">
            {completedSessionCount > 0
              ? `Hoàn tất ôn tập ${completedSessionCount} câu hỏi hôm nay!`
              : "Hôm nay em đã ôn hết các câu đến hạn!"}
          </h1>
          <p className="mt-2 text-sm text-stone-600">
            Những câu trả lời đúng đã được giãn lịch sang mốc tiếp theo (3, 7 hoặc 14 ngày) để khắc
            sâu kiến thức Giáo lý lâu dài.
          </p>

          {reviewQueue.length > 0 ? (
            <div className="mt-6 rounded-2xl border border-stone-200 bg-stone-50 p-4 text-left">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase text-stone-700">
                <CalendarClock className="h-4 w-4 text-amber-700" aria-hidden="true" />
                <span>Lịch ôn tập sắp tới ({reviewQueue.length} câu trong sổ ôn)</span>
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs text-stone-600">
                {reviewQueue.map((item) => (
                  <li key={item.key} className="flex items-center justify-between gap-2">
                    <span className="truncate font-medium text-stone-800">{item.lessonTitle}</span>
                    <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 font-semibold text-amber-900">
                      Chu kỳ {item.intervalDays} ngày
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <Link
            href="/hoc"
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-2xl bg-amber-600 px-6 py-3 text-sm font-extrabold text-white hover:bg-amber-700"
          >
            <span>Quay lại học bài mới</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : activeCard ? (
        <div className="mt-4 rounded-3xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-4">
            <div>
              <span className="text-xs font-bold text-amber-800">
                Câu {currentIdx + 1} / {resolvedCards.length} · Từ {activeCard.lesson.title}
              </span>
              <h1 className="mt-0.5 text-lg font-extrabold text-stone-900">
                {activeCard.step.title}
              </h1>
            </div>
            <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">
              Mốc hiện tại: {activeCard.entry.intervalDays} ngày
            </span>
          </div>

          <div className="mt-5">
            {activeCard.step.question ? (
              <QuestionRenderer
                stepId={`sr-${activeCard.step.id}-${currentIdx}`}
                stepType={activeCard.step.stepType}
                question={activeCard.step.question}
                onEvaluated={(wasCorrect) => {
                  setAnsweredCurrent(true);
                  recordStepAnswer({
                    lessonSlug: activeCard.lesson.slug,
                    lessonTitle: activeCard.lesson.title,
                    stepId: activeCard.step.id,
                    wasCorrect,
                  });
                }}
              />
            ) : null}
          </div>

          {answeredCurrent ? (
            <div className="mt-6 flex justify-end border-t border-stone-100 pt-4">
              <button
                type="button"
                onClick={() => {
                  setCompletedSessionCount((c) => c + 1);
                  setAnsweredCurrent(false);
                  setCurrentIdx((i) => i + 1);
                }}
                className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-stone-900 px-6 py-2.5 text-sm font-extrabold text-white hover:bg-stone-800"
              >
                <span>
                  {currentIdx + 1 === resolvedCards.length
                    ? "Hoàn thành phiên ôn"
                    : "Câu ôn tiếp theo"}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

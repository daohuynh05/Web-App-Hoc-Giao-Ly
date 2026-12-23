"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarClock, Repeat } from "lucide-react";
import { useLearner } from "@/lib/learner-store";
import { QuestionRenderer } from "@/components/question-renderer";

export default function SpacedRepetitionPage() {
  const { dueReviewItems, reviewQueue, allLessons, recordStepAnswer } = useLearner();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answeredCurrent, setAnsweredCurrent] = useState(false);
  const [completedSessionCount, setCompletedSessionCount] = useState(0);

  const [sessionSnapshot] = useState(() =>
    dueReviewItems.length > 0 ? dueReviewItems : reviewQueue.slice(0, 2)
  );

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
    <div className="mx-auto max-w-3xl p-5 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/kinh-nguyen"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-surface-low px-4 text-xs font-bold text-ink-primary hover:bg-lavender-mist"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Quay về Kinh nguyện &amp; Ôn tập</span>
        </Link>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-eucharist-cream px-3.5 py-1.5 text-xs font-bold text-eucharist-amber-text">
          <Repeat className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Chu kỳ ghi nhớ 1 → 3 → 7 → 14 ngày</span>
        </span>
      </div>

      {resolvedCards.length === 0 || currentIdx >= resolvedCards.length ? (
        <div className="rounded-[26px] bg-lavender-mist p-8 text-center shadow-ambient space-y-4">
          <img
            src="/assets/mascot-dove.jpg"
            alt="Linh vật Chim Bồ Câu Lời Chúa"
            width={112}
            height={112}
            className="mx-auto h-28 w-28 rounded-3xl bg-white p-1 object-contain shadow-2xs"
          />
          <h1 className="text-2xl font-extrabold text-ink-primary">
            {completedSessionCount > 0
              ? `Hoàn tất ôn tập ${completedSessionCount} câu hỏi hôm nay!`
              : "Hôm nay em đã ôn hết các câu đến hạn!"}
          </h1>
          <p className="text-sm text-ink-secondary">
            Những câu trả lời đúng đã được nâng lên mốc tiếp theo (3, 7 hoặc 14 ngày) để khắc sâu
            kiến thức Giáo lý bền vững.
          </p>

          {reviewQueue.length > 0 ? (
            <div className="rounded-[18px] bg-white p-4 text-left shadow-2xs">
              <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-brand-purple">
                <CalendarClock className="h-4 w-4" aria-hidden="true" />
                <span>Sổ lịch ôn tập ({reviewQueue.length} câu)</span>
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs text-ink-secondary">
                {reviewQueue.map((item) => (
                  <li key={item.key} className="flex items-center justify-between gap-2">
                    <span className="truncate font-semibold text-ink-primary">
                      {item.lessonTitle}
                    </span>
                    <span className="shrink-0 rounded-full bg-lavender-mist px-2.5 py-0.5 font-bold text-brand-purple">
                      Mốc {item.intervalDays} ngày
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="pt-2">
            <Link
              href="/hoc"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-brand-purple px-6 text-sm font-bold text-white hover:bg-brand-purple-dark"
            >
              <span>Quay về Bản đồ Lộ trình</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : activeCard ? (
        <div className="rounded-[24px] bg-lavender-mist p-6 sm:p-8 shadow-ambient space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-ghost pb-4">
            <div>
              <span className="text-xs font-extrabold text-brand-purple">
                Câu {currentIdx + 1} / {resolvedCards.length} · {activeCard.lesson.title}
              </span>
              <h1 className="mt-0.5 text-lg font-extrabold text-ink-primary">
                {activeCard.step.title}
              </h1>
            </div>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-eucharist-amber-text">
              Mốc hiện tại: {activeCard.entry.intervalDays} ngày
            </span>
          </div>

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

          {answeredCurrent ? (
            <div className="flex justify-end border-t border-outline-ghost pt-4">
              <button
                type="button"
                onClick={() => {
                  setCompletedSessionCount((c) => c + 1);
                  setAnsweredCurrent(false);
                  setCurrentIdx((i) => i + 1);
                }}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-purple px-6 text-xs sm:text-sm font-bold text-white hover:bg-brand-purple-dark"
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

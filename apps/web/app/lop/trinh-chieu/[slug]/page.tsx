"use client";

import React, { use, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Eye, EyeOff, MonitorPlay, X } from "lucide-react";
import { useLearner } from "@/lib/learner-store";
import { VideoPlayerCard } from "@/components/video-player-card";
import { ReadAloudButton } from "@/components/tts-button";

/**
 * Chế độ Máy chiếu tại lớp (Classroom Projector Mode):
 * Chữ rất to, độ tương phản cao, ẩn đáp án mặc định để cả lớp giơ tay phát biểu
 * trước khi Giáo lý viên bấm "Mở Đáp Án & Giải Thích".
 */
export default function ClassroomProjectorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { allLessons } = useLearner();
  const lesson = useMemo(() => allLessons.find((l) => l.slug === slug), [allLessons, slug]);

  const [slideIdx, setSlideIdx] = useState(0);
  const [revealAnswer, setRevealAnswer] = useState(false);

  const totalSlides = lesson ? lesson.steps.length + 1 : 0; // +1 slide Lời Chúa ghi nhớ cuối giờ

  useEffect(() => {
    setRevealAnswer(false);
  }, [slideIdx]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing) return;
      if (e.key === "ArrowRight") {
        setSlideIdx((i) => Math.min(Math.max(0, totalSlides - 1), i + 1));
      } else if (e.key === "ArrowLeft") {
        setSlideIdx((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [totalSlides]);

  if (!lesson) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-stone-950 p-6 text-white">
        <h1 className="text-2xl font-extrabold">Không tìm thấy bài trình chiếu</h1>
        <Link
          href="/lop"
          className="mt-4 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-stone-950"
        >
          Quay về Lớp Giáo xứ
        </Link>
      </div>
    );
  }

  const step = slideIdx < lesson.steps.length ? lesson.steps[slideIdx] : null;
  const isFinalMemorizeSlide = slideIdx === lesson.steps.length;

  return (
    <div className="min-h-dvh bg-stone-950 text-stone-100 flex flex-col justify-between p-4 sm:p-8">
      {/* Thanh điều khiển máy chiếu trên cùng */}
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 border-b border-stone-800 pb-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500/20 px-3 py-1.5 text-xs font-extrabold text-amber-300">
            <MonitorPlay className="h-4 w-4" aria-hidden="true" />
            <span>CHẾ ĐỘ MÁY CHIẾU TẠI LỚP</span>
          </span>
          <span className="text-sm font-bold text-stone-300">{lesson.title}</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full bg-stone-800 px-3.5 py-1 text-xs font-bold text-stone-200">
            Slide {slideIdx + 1} / {totalSlides} (Dùng phím ← →)
          </span>
          <Link
            href="/lop"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-stone-700 bg-stone-900 px-3.5 py-1.5 text-xs font-bold text-stone-200 hover:bg-stone-800"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>Thoát trình chiếu</span>
          </Link>
        </div>
      </div>

      {/* Khung nội dung chính cỡ chữ lớn */}
      <div className="mx-auto my-6 w-full max-w-5xl flex-1 flex flex-col justify-center">
        {step ? (
          <div className="rounded-3xl border border-stone-800 bg-stone-900/90 p-6 shadow-2xl sm:p-10">
            <p className="text-sm font-extrabold uppercase tracking-widest text-amber-400">
              {step.stepType === "video"
                ? "🎬 Cả lớp cùng xem Video"
                : step.stepType === "reading"
                  ? "📖 Nội dung Bài học"
                  : "🙋 Đố vui Giáo lý — Cả lớp giơ tay!"}
            </p>
            <h1 className="mt-2 text-2xl font-extrabold text-white sm:text-4xl">{step.title}</h1>

            {/* VIDEO SLIDE */}
            {step.stepType === "video" && step.video ? (
              <div className="mt-6">
                <VideoPlayerCard video={step.video} />
              </div>
            ) : null}

            {/* READING SLIDE */}
            {step.stepType === "reading" ? (
              <div className="mt-6 space-y-4">
                {(step.contentParagraphs ?? []).map((p, idx) => (
                  <p
                    key={idx}
                    className="rounded-2xl bg-stone-800/80 p-5 text-xl leading-relaxed text-stone-100 sm:text-2xl"
                  >
                    {p}
                  </p>
                ))}
                {step.highlightQuote ? (
                  <blockquote className="rounded-2xl border-l-8 border-amber-400 bg-amber-500/10 p-6">
                    <p className="text-2xl font-extrabold italic text-amber-200 sm:text-3xl">
                      «{step.highlightQuote.text}»
                    </p>
                    <footer className="mt-2 text-base font-bold text-amber-400">
                      — {step.highlightQuote.source}
                    </footer>
                  </blockquote>
                ) : null}
              </div>
            ) : null}

            {/* QUESTION SLIDE FOR CLASSROOM */}
            {step.question ? (
              <div className="mt-6 space-y-6">
                <p className="text-xl font-bold leading-snug text-amber-100 sm:text-3xl">
                  {step.question.prompt}
                </p>

                {step.stepType === "multiple_choice" && step.question.options ? (
                  <div className="grid gap-4">
                    {step.question.options.map((opt, idx) => {
                      const isCorrect = opt.id === step.question?.correctOptionId;
                      return (
                        <div
                          key={opt.id}
                          className={`flex items-center gap-4 rounded-2xl border-2 p-5 text-xl font-bold sm:text-2xl ${
                            revealAnswer && isCorrect
                              ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                              : "border-stone-700 bg-stone-800/80 text-stone-100"
                          }`}
                        >
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-lg font-extrabold text-stone-950">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span>{opt.text}</span>
                        </div>
                      );
                    })}
                  </div>
                ) : null}

                {step.stepType === "true_false" ? (
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { val: true, label: "ĐÚNG" },
                      { val: false, label: "SAI" },
                    ].map((item) => {
                      const isRight = step.question?.correctBoolean === item.val;
                      return (
                        <div
                          key={item.label}
                          className={`rounded-2xl border-2 p-6 text-center text-2xl font-extrabold sm:text-3xl ${
                            revealAnswer && isRight
                              ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                              : "border-stone-700 bg-stone-800"
                          }`}
                        >
                          {item.label}
                        </div>
                      );
                    })}
                  </div>
                ) : null}

                {step.stepType === "fill_blank" ? (
                  <div className="space-y-4">
                    <p className="rounded-2xl border-2 border-amber-400/50 bg-stone-800 p-6 text-2xl font-bold sm:text-3xl">
                      {revealAnswer
                        ? step.question.sentenceWithBlank?.replace(
                            "___",
                            `[${step.question.acceptedAnswers?.[0] ?? ""}]`
                          )
                        : step.question.sentenceWithBlank}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {(step.question.wordBank ?? []).map((w) => (
                        <span
                          key={w}
                          className="rounded-xl border border-stone-600 bg-stone-800 px-5 py-2.5 text-xl font-bold text-amber-300"
                        >
                          {w}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}

                {step.stepType === "order_events" && step.question.orderedItems ? (
                  <div className="space-y-3">
                    <p className="text-sm font-semibold text-stone-400">
                      {revealAnswer
                        ? "Đáp án đúng theo thứ tự 1 → 4:"
                        : "Mời các em sắp xếp các ý sau theo đúng thứ tự:"}
                    </p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {(revealAnswer
                        ? step.question.orderedItems
                        : [...step.question.orderedItems].reverse()
                      ).map((it, idx) => (
                        <div
                          key={it.id}
                          className={`rounded-2xl border-2 p-4 text-xl font-bold ${
                            revealAnswer
                              ? "border-emerald-400 bg-emerald-500/20 text-emerald-100"
                              : "border-stone-700 bg-stone-800"
                          }`}
                        >
                          {revealAnswer ? `${idx + 1}. ` : "• "}
                          {it.text}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                {/* Nút GLV bật/ẩn đáp án */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setRevealAnswer((v) => !v)}
                    className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-amber-500 px-6 py-3 text-base font-extrabold text-stone-950 transition hover:bg-amber-400"
                  >
                    {revealAnswer ? (
                      <>
                        <EyeOff className="h-5 w-5" aria-hidden="true" />
                        <span>Ẩn đáp án</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-5 w-5" aria-hidden="true" />
                        <span>Mở Đáp Án &amp; Lời Giải Thích</span>
                      </>
                    )}
                  </button>
                </div>

                {revealAnswer ? (
                  <div className="rounded-2xl border border-emerald-400/50 bg-emerald-950/60 p-6 text-lg leading-relaxed text-emerald-100 sm:text-xl">
                    <strong>Giải thích Giáo lý:</strong> {step.question.explanation}
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : isFinalMemorizeSlide ? (
          <div className="rounded-3xl border-2 border-amber-400 bg-stone-900 p-8 text-center shadow-2xl sm:p-14">
            <p className="text-sm font-extrabold uppercase tracking-widest text-amber-400">
              Cả Lớp Đồng Thanh Đọc &amp; Ghi Nhớ
            </p>
            <blockquote className="mt-6 text-3xl font-extrabold leading-snug text-white sm:text-5xl">
              «{lesson.memorizeText}»
            </blockquote>
            <p className="mt-4 text-xl font-bold text-amber-300">— {lesson.memorizeSource}</p>
            <div className="mt-6 flex justify-center">
              <ReadAloudButton text={lesson.memorizeText} label="Phát giọng đọc mẫu" />
            </div>
          </div>
        ) : null}
      </div>

      {/* Điều khiển chuyển slide dưới cùng */}
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 border-t border-stone-800 pt-4">
        <button
          type="button"
          disabled={slideIdx === 0}
          onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
          className="inline-flex min-h-12 items-center gap-2 rounded-2xl border border-stone-700 bg-stone-900 px-6 py-3 text-base font-bold text-white hover:bg-stone-800 disabled:opacity-35"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          <span>Slide trước</span>
        </button>

        <button
          type="button"
          disabled={slideIdx + 1 >= totalSlides}
          onClick={() => setSlideIdx((i) => Math.min(totalSlides - 1, i + 1))}
          className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-amber-500 px-7 py-3 text-base font-extrabold text-stone-950 hover:bg-amber-400 disabled:opacity-35"
        >
          <span>Slide tiếp theo</span>
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

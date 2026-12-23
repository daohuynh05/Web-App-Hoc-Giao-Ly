"use client";

import React, { useEffect, useMemo, useState } from "react";
import { CheckCircle2, HelpCircle, RotateCcw, Sparkles } from "lucide-react";
import type { LessonStepType, StepQuestion } from "@tntt/core";
import { ReadAloudButton } from "@/components/tts-button";

function deterministicShuffle<T extends { id: string }>(items: T[], seed: string): T[] {
  const copy = [...items];
  // Sắp xếp ổn định khác thứ tự gốc để tránh hydration mismatch
  copy.sort((a, b) => {
    const ka = `${seed}-${a.id}`;
    const kb = `${seed}-${b.id}`;
    let ha = 0;
    let hb = 0;
    for (let i = 0; i < ka.length; i++) ha = (ha * 31 + ka.charCodeAt(i)) | 0;
    for (let i = 0; i < kb.length; i++) hb = (hb * 31 + kb.charCodeAt(i)) | 0;
    return ha - hb;
  });
  // Đảm bảo không vô tình trùng hoàn toàn thứ tự ban đầu nếu >= 2 phần tử
  if (
    copy.length > 1 &&
    copy.every((item, idx) => item.id === items[idx]?.id)
  ) {
    copy.reverse();
  }
  return copy;
}

export function QuestionRenderer({
  stepId,
  stepType,
  question,
  onEvaluated,
}: {
  stepId: string;
  stepType: LessonStepType;
  question: StepQuestion;
  onEvaluated: (wasCorrect: boolean) => void;
}) {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [selectedBool, setSelectedBool] = useState<boolean | null>(null);
  const [filledWord, setFilledWord] = useState<string>("");
  const [pickedOrderIds, setPickedOrderIds] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [hintError, setHintError] = useState<string | null>(null);

  useEffect(() => {
    setSelectedOptionId(null);
    setSelectedBool(null);
    setFilledWord("");
    setPickedOrderIds([]);
    setSubmitted(false);
    setIsCorrect(false);
    setHintError(null);
  }, [stepId]);

  const shuffledOrderPool = useMemo(() => {
    if (stepType !== "order_events" || !question.orderedItems) return [];
    return deterministicShuffle(question.orderedItems, stepId);
  }, [question.orderedItems, stepId, stepType]);

  const handleCheck = () => {
    if (submitted) return;

    if (stepType === "multiple_choice") {
      if (!selectedOptionId) {
        setHintError("Em hãy chọn một đáp án trước khi bấm kiểm tra nhé!");
        return;
      }
      const ok = selectedOptionId === question.correctOptionId;
      setIsCorrect(ok);
      setSubmitted(true);
      setHintError(null);
      onEvaluated(ok);
      return;
    }

    if (stepType === "true_false") {
      if (selectedBool === null) {
        setHintError("Em hãy chọn Đúng hoặc Sai trước khi bấm kiểm tra nhé!");
        return;
      }
      const ok = selectedBool === question.correctBoolean;
      setIsCorrect(ok);
      setSubmitted(true);
      setHintError(null);
      onEvaluated(ok);
      return;
    }

    if (stepType === "fill_blank") {
      const candidate = filledWord.trim().toLowerCase();
      if (!candidate) {
        setHintError("Em hãy chạm chọn một từ bên dưới để điền vào chỗ trống nhé!");
        return;
      }
      const accepted = (question.acceptedAnswers ?? []).map((a) => a.trim().toLowerCase());
      const ok = accepted.includes(candidate);
      setIsCorrect(ok);
      setSubmitted(true);
      setHintError(null);
      onEvaluated(ok);
      return;
    }

    if (stepType === "order_events") {
      const expected = question.orderedItems ?? [];
      if (pickedOrderIds.length < expected.length) {
        setHintError("Em hãy chọn đủ tất cả các bước theo thứ tự từ đầu đến cuối nhé!");
        return;
      }
      const ok = expected.every((item, idx) => item.id === pickedOrderIds[idx]);
      setIsCorrect(ok);
      setSubmitted(true);
      setHintError(null);
      onEvaluated(ok);
    }
  };

  const handleRetry = () => {
    setSubmitted(false);
    setIsCorrect(false);
    setHintError(null);
    if (stepType === "order_events") {
      setPickedOrderIds([]);
    }
  };

  const sentenceParts = useMemo(() => {
    if (!question.sentenceWithBlank) return null;
    const parts = question.sentenceWithBlank.split("___");
    return {
      before: parts[0] ?? "",
      after: parts[1] ?? "",
    };
  }, [question.sentenceWithBlank]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="text-lg font-bold leading-snug text-stone-900">{question.prompt}</p>
        <ReadAloudButton text={question.prompt} label="Nghe câu hỏi" />
      </div>

      {/* 1. MULTIPLE CHOICE */}
      {stepType === "multiple_choice" && question.options ? (
        <fieldset className="space-y-2.5">
          <legend className="sr-only">{question.prompt}</legend>
          {question.options.map((opt, idx) => {
            const checked = selectedOptionId === opt.id;
            const isRightAnswer = opt.id === question.correctOptionId;
            let cardStyle = "border-stone-300 bg-white hover:border-amber-400";
            if (submitted) {
              if (isRightAnswer) {
                cardStyle = "border-emerald-500 bg-emerald-50 text-emerald-950";
              } else if (checked && !isRightAnswer) {
                cardStyle = "border-amber-500 bg-amber-50 text-amber-950";
              }
            } else if (checked) {
              cardStyle = "border-amber-600 bg-amber-50 ring-2 ring-amber-500/30";
            }

            return (
              <label
                key={opt.id}
                htmlFor={`${stepId}-${opt.id}`}
                className={`flex min-h-14 cursor-pointer items-center gap-3.5 rounded-2xl border-2 px-4 py-3 transition ${cardStyle}`}
              >
                <input
                  id={`${stepId}-${opt.id}`}
                  type="radio"
                  name={`mc-${stepId}`}
                  value={opt.id}
                  checked={checked}
                  disabled={submitted}
                  onChange={() => {
                    setSelectedOptionId(opt.id);
                    if (hintError) setHintError(null);
                  }}
                  className="h-5 w-5 shrink-0 accent-amber-600"
                />
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-xs font-extrabold text-stone-700">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="text-base font-medium leading-snug">{opt.text}</span>
              </label>
            );
          })}
        </fieldset>
      ) : null}

      {/* 2. TRUE / FALSE */}
      {stepType === "true_false" ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { val: true, label: "Đúng" },
            { val: false, label: "Sai" },
          ].map((choice) => {
            const active = selectedBool === choice.val;
            const isRight = submitted && question.correctBoolean === choice.val;
            let style = "border-stone-300 bg-white text-stone-800 hover:border-amber-400";
            if (submitted) {
              if (isRight) {
                style = "border-emerald-500 bg-emerald-50 text-emerald-950";
              } else if (active) {
                style = "border-amber-500 bg-amber-50 text-amber-950";
              }
            } else if (active) {
              style = "border-amber-600 bg-amber-50 text-amber-950 ring-2 ring-amber-500/30";
            }

            return (
              <button
                key={choice.label}
                type="button"
                disabled={submitted}
                aria-pressed={active}
                onClick={() => {
                  setSelectedBool(choice.val);
                  if (hintError) setHintError(null);
                }}
                className={`flex min-h-16 items-center justify-center rounded-2xl border-2 px-6 py-4 text-lg font-extrabold transition ${style}`}
              >
                {choice.label}
              </button>
            );
          })}
        </div>
      ) : null}

      {/* 3. FILL IN THE BLANK */}
      {stepType === "fill_blank" && sentenceParts ? (
        <div className="space-y-4">
          <div className="rounded-2xl border-2 border-amber-200 bg-amber-50/60 p-5 text-lg font-semibold leading-relaxed text-stone-900">
            <span>{sentenceParts.before}</span>
            <button
              type="button"
              disabled={submitted || !filledWord}
              onClick={() => setFilledWord("")}
              className="mx-1.5 inline-flex min-h-10 min-w-28 items-center justify-center rounded-xl border-2 border-dashed border-amber-500 bg-white px-3 py-1 font-extrabold text-amber-900"
            >
              {filledWord || "___"}
            </button>
            <span>{sentenceParts.after}</span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {(question.wordBank ?? []).map((word) => {
              const chosen = filledWord === word;
              return (
                <button
                  key={word}
                  type="button"
                  disabled={submitted}
                  aria-pressed={chosen}
                  onClick={() => {
                    setFilledWord(word);
                    if (hintError) setHintError(null);
                  }}
                  className={`min-h-12 rounded-xl border-2 px-4 py-2 text-base font-bold transition ${
                    chosen
                      ? "border-amber-600 bg-amber-600 text-white"
                      : "border-stone-300 bg-white text-stone-800 hover:border-amber-400"
                  }`}
                >
                  {word}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* 4. ORDER EVENTS */}
      {stepType === "order_events" && question.orderedItems ? (
        <div className="space-y-4">
          <div className="rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/40 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wide text-amber-900">
                Thứ tự em đã chọn ({pickedOrderIds.length}/{question.orderedItems.length})
              </span>
              {!submitted && pickedOrderIds.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setPickedOrderIds([])}
                  className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 hover:underline"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Chọn lại từ đầu</span>
                </button>
              ) : null}
            </div>

            {pickedOrderIds.length === 0 ? (
              <p className="mt-2 text-sm text-stone-500">
                Chạm lần lượt vào các thẻ bên dưới theo đúng thứ tự 1 → 2 → 3...
              </p>
            ) : (
              <ol className="mt-3 space-y-2">
                {pickedOrderIds.map((id, idx) => {
                  const item = question.orderedItems?.find((x) => x.id === id);
                  return (
                    <li
                      key={id}
                      className="flex items-center justify-between rounded-xl border border-amber-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-stone-900"
                    >
                      <span>
                        <strong className="mr-2 text-amber-700">{idx + 1}.</strong>
                        {item?.text}
                      </span>
                      {!submitted ? (
                        <button
                          type="button"
                          onClick={() =>
                            setPickedOrderIds((prev) => prev.filter((x) => x !== id))
                          }
                          className="rounded-lg px-2 py-1 text-xs font-bold text-stone-500 hover:bg-stone-100"
                        >
                          Bỏ
                        </button>
                      ) : null}
                    </li>
                  );
                })}
              </ol>
            )}
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {shuffledOrderPool.map((item) => {
              const alreadyPicked = pickedOrderIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={submitted || alreadyPicked}
                  onClick={() => {
                    setPickedOrderIds((prev) => [...prev, item.id]);
                    if (hintError) setHintError(null);
                  }}
                  className={`min-h-12 rounded-xl border-2 px-4 py-2.5 text-left text-sm font-bold transition ${
                    alreadyPicked
                      ? "border-stone-200 bg-stone-100 text-stone-400"
                      : "border-stone-300 bg-white text-stone-800 hover:border-amber-400"
                  }`}
                >
                  {item.text}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Thông báo nhắc chọn */}
      <div aria-live="polite">
        {hintError ? (
          <p className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-950">
            {hintError}
          </p>
        ) : null}
      </div>

      {/* Nút Kiểm tra */}
      {!submitted ? (
        <button
          type="button"
          onClick={handleCheck}
          className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-amber-600 px-6 py-3 text-base font-extrabold text-white shadow-sm transition hover:bg-amber-700"
        >
          Kiểm tra câu trả lời
        </button>
      ) : null}

      {/* Hộp Giải thích Giáo lý */}
      {submitted ? (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-2xl border-2 p-5 ${
            isCorrect
              ? "border-emerald-300 bg-emerald-50 text-emerald-950"
              : "border-amber-300 bg-amber-50 text-amber-950"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-extrabold">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                  <span>Tuyệt vời! Em trả lời chính xác!</span>
                </>
              ) : (
                <>
                  <HelpCircle className="h-5 w-5 text-amber-700" aria-hidden="true" />
                  <span>Chưa chính xác rồi — mình cùng xem lời giải thích nhé!</span>
                </>
              )}
            </div>

            {question.scriptureRef ? (
              <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-xs font-bold">
                {question.scriptureRef}
              </span>
            ) : null}
          </div>

          <p className="mt-2 text-sm leading-relaxed">{question.explanation}</p>

          {!isCorrect ? (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-amber-200/80 pt-3 text-xs">
              <span className="inline-flex items-center gap-1 font-semibold text-amber-900">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Đã thêm vào lịch Ôn tập ngắt quãng (1 → 3 → 7 ngày) để em nhớ lâu hơn.</span>
              </span>
              <button
                type="button"
                onClick={handleRetry}
                className="rounded-xl border border-amber-400 bg-white px-3 py-1.5 font-bold text-amber-950 hover:bg-amber-100"
              >
                Làm thử lại câu này
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

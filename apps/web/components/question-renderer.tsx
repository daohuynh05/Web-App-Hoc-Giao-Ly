"use client";

import React, { useEffect, useMemo, useState } from "react";
import { CheckCircle2, HelpCircle, RotateCcw, Sparkles } from "lucide-react";
import type { LessonStepType, StepQuestion } from "@tntt/core";
import { ReadAloudButton } from "@/components/tts-button";

function deterministicShuffle<T extends { id: string }>(items: T[], seed: string): T[] {
  const copy = [...items];
  copy.sort((a, b) => {
    const ka = `${seed}-${a.id}`;
    const kb = `${seed}-${b.id}`;
    let ha = 0;
    let hb = 0;
    for (let i = 0; i < ka.length; i++) ha = (ha * 31 + ka.charCodeAt(i)) | 0;
    for (let i = 0; i < kb.length; i++) hb = (hb * 31 + kb.charCodeAt(i)) | 0;
    return ha - hb;
  });
  if (copy.length > 1 && copy.every((item, idx) => item.id === items[idx]?.id)) {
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
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className="text-base sm:text-lg font-extrabold leading-snug text-ink-primary">
          {question.prompt}
        </p>
        <ReadAloudButton text={question.prompt} label="Nghe câu hỏi" />
      </div>

      {/* 1. MULTIPLE CHOICE */}
      {stepType === "multiple_choice" && question.options ? (
        <fieldset className="space-y-2.5">
          <legend className="sr-only">{question.prompt}</legend>
          {question.options.map((opt, idx) => {
            const checked = selectedOptionId === opt.id;
            const isRightAnswer = opt.id === question.correctOptionId;
            let cardStyle =
              "bg-white ring-1 ring-outline-ghost hover:ring-brand-purple text-ink-primary";
            if (submitted) {
              if (isRightAnswer) {
                cardStyle = "bg-mint-surface ring-2 ring-mint-accent text-ink-primary";
              } else if (checked && !isRightAnswer) {
                cardStyle = "bg-eucharist-cream ring-2 ring-eucharist-gold text-ink-primary";
              }
            } else if (checked) {
              cardStyle = "bg-brand-purple text-white ring-2 ring-brand-purple";
            }

            return (
              <label
                key={opt.id}
                htmlFor={`${stepId}-${opt.id}`}
                className={`flex min-h-13 cursor-pointer items-center gap-3 rounded-[18px] px-4 py-3 transition ${cardStyle}`}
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
                  className="sr-only"
                />
                <span
                  className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                    checked && !submitted
                      ? "bg-white text-brand-purple"
                      : "bg-lavender-mist text-brand-purple"
                  }`}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="text-sm font-semibold leading-snug">{opt.text}</span>
              </label>
            );
          })}
        </fieldset>
      ) : null}

      {/* 2. TRUE / FALSE */}
      {stepType === "true_false" ? (
        <div className="grid grid-cols-2 gap-3">
          {[
            { val: true, label: "Đúng" },
            { val: false, label: "Sai" },
          ].map((choice) => {
            const active = selectedBool === choice.val;
            const isRight = submitted && question.correctBoolean === choice.val;
            let style =
              "bg-white ring-1 ring-outline-ghost text-ink-primary hover:ring-brand-purple";
            if (submitted) {
              if (isRight) {
                style = "bg-mint-surface ring-2 ring-mint-accent text-mint-accent";
              } else if (active) {
                style = "bg-eucharist-cream ring-2 ring-eucharist-gold text-eucharist-amber-text";
              }
            } else if (active) {
              style = "bg-brand-purple text-white ring-2 ring-brand-purple";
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
                className={`flex min-h-13 items-center justify-center rounded-full px-5 py-3 text-base font-extrabold transition ${style}`}
              >
                {choice.label}
              </button>
            );
          })}
        </div>
      ) : null}

      {/* 3. FILL IN THE BLANK (Đúng mẫu Màn 2 Stitch!) */}
      {stepType === "fill_blank" && sentenceParts ? (
        <div className="space-y-3.5">
          <div className="rounded-[18px] bg-surface-low p-4 text-sm sm:text-[15px] font-bold leading-relaxed text-ink-primary ring-1 ring-outline-ghost">
            <span>{sentenceParts.before}</span>
            <button
              type="button"
              disabled={submitted || !filledWord}
              onClick={() => setFilledWord("")}
              className={`mx-1.5 inline-flex min-h-8 min-w-24 items-center justify-center rounded-full px-3.5 py-1 text-xs font-extrabold transition ${
                filledWord
                  ? "bg-brand-purple text-white"
                  : "border-2 border-dashed border-brand-purple/50 bg-white text-brand-purple"
              }`}
            >
              {filledWord || "___"}
            </button>
            <span>{sentenceParts.after}</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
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
                  className={`min-h-12 rounded-full px-4 py-2.5 text-sm font-bold transition ${
                    chosen
                      ? "bg-brand-purple text-white shadow-ambient"
                      : "bg-white text-ink-primary ring-1 ring-outline-ghost hover:ring-brand-purple"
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
        <div className="space-y-3.5">
          <div className="rounded-[18px] border-2 border-dashed border-brand-purple/30 bg-surface-low p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wide text-brand-purple">
                Thứ tự đã chọn ({pickedOrderIds.length}/{question.orderedItems.length})
              </span>
              {!submitted && pickedOrderIds.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setPickedOrderIds([])}
                  className="inline-flex items-center gap-1 text-xs font-bold text-brand-purple hover:underline"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Chọn lại</span>
                </button>
              ) : null}
            </div>

            {pickedOrderIds.length === 0 ? (
              <p className="mt-1.5 text-xs text-ink-secondary">
                Chạm lần lượt vào các thẻ bên dưới theo đúng thứ tự 1 → 2 → 3...
              </p>
            ) : (
              <ol className="mt-2.5 space-y-1.5">
                {pickedOrderIds.map((id, idx) => {
                  const item = question.orderedItems?.find((x) => x.id === id);
                  return (
                    <li
                      key={id}
                      className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-xs font-bold text-ink-primary shadow-2xs"
                    >
                      <span>
                        <strong className="mr-1.5 text-brand-purple">{idx + 1}.</strong>
                        {item?.text}
                      </span>
                      {!submitted ? (
                        <button
                          type="button"
                          onClick={() =>
                            setPickedOrderIds((prev) => prev.filter((x) => x !== id))
                          }
                          className="rounded-full px-2 py-0.5 text-[11px] text-ink-secondary hover:bg-lavender-mist"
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

          <div className="grid gap-2 sm:grid-cols-2">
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
                  className={`min-h-11 rounded-2xl px-3.5 py-2 text-left text-xs font-bold transition ${
                    alreadyPicked
                      ? "bg-surface-low text-ink-secondary/40"
                      : "bg-white text-ink-primary ring-1 ring-outline-ghost hover:ring-brand-purple"
                  }`}
                >
                  {item.text}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Nhắc lỗi chưa chọn */}
      <div aria-live="polite">
        {hintError ? (
          <p className="rounded-2xl bg-eucharist-cream px-3.5 py-2.5 text-xs font-bold text-eucharist-amber-text">
            {hintError}
          </p>
        ) : null}
      </div>

      {!submitted ? (
        <button
          type="button"
          onClick={handleCheck}
          className="inline-flex h-12 w-full items-center justify-center rounded-full bg-brand-purple px-6 text-sm font-bold text-white shadow-ambient transition hover:bg-brand-purple-dark"
        >
          Kiểm tra câu trả lời
        </button>
      ) : null}

      {/* Hộp Giải thích Giáo lý (Xanh Mint chuẩn Màn 2 Stitch!) */}
      {submitted ? (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-[18px] p-4 ${
            isCorrect
              ? "bg-mint-surface text-ink-primary ring-1 ring-mint-accent/30"
              : "bg-eucharist-cream text-ink-primary ring-1 ring-eucharist-gold"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-extrabold">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-mint-accent" aria-hidden="true" />
                  <span className="text-mint-accent">Chính xác!</span>
                </>
              ) : (
                <>
                  <HelpCircle className="h-4 w-4 text-eucharist-amber-text" aria-hidden="true" />
                  <span className="text-eucharist-amber-text">
                    Chưa đúng rồi — mình xem giải thích nhé!
                  </span>
                </>
              )}
            </div>
            {question.scriptureRef ? (
              <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-bold text-brand-purple">
                {question.scriptureRef}
              </span>
            ) : null}
          </div>

          <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
            {question.explanation}
          </p>

          {!isCorrect ? (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-eucharist-gold/30 pt-2.5 text-[11px]">
              <span className="inline-flex items-center gap-1 font-bold text-eucharist-amber-text">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Đã thêm vào lịch Ôn tập 1–3–7 ngày.</span>
              </span>
              <button
                type="button"
                onClick={handleRetry}
                className="rounded-full bg-white px-3 py-1 font-bold text-brand-purple shadow-2xs hover:bg-lavender-mist"
              >
                Thử lại câu này
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

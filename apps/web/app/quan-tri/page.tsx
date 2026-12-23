"use client";

import React, { useId, useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Eye,
  FilePlus2,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  SEED_PARISHES,
  TNTT_DIVISIONS,
  type ContentStatus,
  type LessonItem,
  type TnttDivision,
} from "@tntt/core";
import { getVideoAdapter } from "@tntt/video";
import { DivisionBadge } from "@tntt/ui";
import { useLearner } from "@/lib/learner-store";
import { VideoPlayerCard } from "@/components/video-player-card";

const STATUS_BADGE: Record<
  ContentStatus,
  { label: string; bg: string; text: string }
> = {
  draft: { label: "Bản nháp", bg: "bg-stone-200", text: "text-stone-800" },
  in_review: {
    label: "Chờ Cha / Ban Giáo lý duyệt",
    bg: "bg-amber-100",
    text: "text-amber-950",
  },
  published: {
    label: "Đã duyệt & Xuất bản",
    bg: "bg-emerald-100",
    text: "text-emerald-900",
  },
  archived: { label: "Lưu trữ", bg: "bg-stone-100", text: "text-stone-500" },
};

function slugifyVi(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function CmsAdminPage() {
  const { allLessons, addOrUpdateCustomLesson, setLessonApprovalStatus } = useLearner();
  const builderHeadingId = useId();

  const [reviewerName, setReviewerName] = useState("Lm. Giuse Trần Minh Hòa (Tuyên úy)");
  const [statusFilter, setStatusFilter] = useState<"all" | ContentStatus>("all");

  // Form tạo bài giảng mới kết hợp Video YouTube / Hoạt họa AI
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [division, setDivision] = useState<TnttDivision>("au_nhi");
  const [ownerOrgId, setOwnerOrgId] = useState<string>("global");
  const [youtubeInput, setYoutubeInput] = useState("https://www.youtube.com/watch?v=M7lc1UVf-VE");
  const [isAiVideo, setIsAiVideo] = useState(true);
  const [readingContent, setReadingContent] = useState(
    "Chúa Giêsu luôn yêu thương các em thiếu nhi và mời gọi các em đến với Ngài qua lời cầu nguyện hằng ngày."
  );
  const [memorizeText, setMemorizeText] = useState(
    "Hãy cứ để trẻ em đến với Thầy, đừng ngăn cấm chúng, vì Nước Thiên Chúa là của những ai giống như chúng."
  );
  const [memorizeSource, setMemorizeSource] = useState("Mc 10,14");
  const [questionPrompt, setQuestionPrompt] = useState(
    "Chúa Giêsu có thái độ như thế nào khi các em nhỏ đến gần Ngài?"
  );
  const [optionA, setOptionA] = useState("Ngài âu yếm đón nhận, đặt tay chúc lành cho các em");
  const [optionB, setOptionB] = useState("Ngài bảo các em phải chờ lớn lên mới được đến");
  const [optionC, setOptionC] = useState("Ngài không quan tâm đến trẻ nhỏ");
  const [explanation, setExplanation] = useState(
    "Trong Tin Mừng Máccô 10,13-16, Chúa Giêsu ôm các trẻ em vào lòng và đặt tay chúc lành cho chúng."
  );
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  const parsedYoutubeId = useMemo(
    () => getVideoAdapter("youtube").parseVideoId(youtubeInput),
    [youtubeInput]
  );

  const filteredLessons = useMemo(
    () =>
      allLessons.filter((l) => statusFilter === "all" || l.status === statusFilter),
    [allLessons, statusFilter]
  );

  const handleCreateLesson = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const baseSlug = slugifyVi(title) || `bai-hoc-${Date.now()}`;
    const uniqueSlug = allLessons.some((l) => l.slug === baseSlug)
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug;

    const steps: LessonItem["steps"] = [];

    if (parsedYoutubeId) {
      steps.push({
        id: `step-vid-${Date.now()}`,
        stepType: "video",
        title: `Video bài học: ${title.trim()}`,
        video: {
          id: `vid-${Date.now()}`,
          title: title.trim(),
          provider: "youtube",
          providerVideoId: parsedYoutubeId,
          isAiGenerated: isAiVideo,
          isKidSafe: true,
          sourceChannel: isAiVideo ? "Pipeline Hoạt Họa AI Giáo Lý" : "YouTube Nhúng",
        },
        contentParagraphs: [readingContent.trim()],
      });
    } else {
      steps.push({
        id: `step-read-${Date.now()}`,
        stepType: "reading",
        title: "Nội dung Giáo lý cốt lõi",
        contentParagraphs: [readingContent.trim()],
        highlightQuote: {
          text: memorizeText.trim(),
          source: memorizeSource.trim(),
        },
      });
    }

    steps.push({
      id: `step-quiz-${Date.now()}`,
      stepType: "multiple_choice",
      title: "Câu hỏi ôn tập cuối bài",
      question: {
        prompt: questionPrompt.trim(),
        options: [
          { id: "a", text: optionA.trim() },
          { id: "b", text: optionB.trim() },
          { id: "c", text: optionC.trim() },
        ],
        correctOptionId: "a",
        explanation: explanation.trim(),
        scriptureRef: memorizeSource.trim(),
      },
    });

    const newLesson: LessonItem = {
      id: `les-custom-${Date.now()}`,
      unitId: null,
      ownerOrgId: ownerOrgId === "global" ? null : ownerOrgId,
      slug: uniqueSlug,
      title: title.trim(),
      summary: summary.trim(),
      division,
      xpReward: 25,
      estimatedMinutes: 5,
      memorizeText: memorizeText.trim(),
      memorizeSource: memorizeSource.trim(),
      status: "in_review",
      steps,
    };

    addOrUpdateCustomLesson(newLesson);
    setTitle("");
    setSummary("");
    setFormFeedback(
      `Đã tạo bài «${newLesson.title}» và chuyển sang trạng thái Chờ duyệt! Bạn có thể bấm «Phê duyệt & Xuất bản» ở danh sách bên dưới để đưa bài lên Lộ trình học ngay.`
    );
  };

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8">
      {/* Banner CMS & Quy trình kiểm duyệt */}
      <section className="rounded-3xl border border-emerald-200 bg-gradient-to-r from-emerald-50 via-white to-amber-50 p-6 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
              CMS Quản Trị Học Liệu &amp; Kiểm Duyệt Giáo Lý
            </span>
            <h1 className="mt-1 text-2xl font-extrabold text-stone-900 sm:text-3xl">
              Soạn Bài Học, Gắn Video AI &amp; Phê Duyệt Xuất Bản
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-stone-600">
              Mọi video do AI dựng hoặc nhúng từ YouTube đều đi qua quy trình{" "}
              <strong>Bản nháp → Chờ duyệt → Xuất bản</strong> nhằm bảo đảm tính chính xác Tín lý và
              Thánh tượng Công giáo.
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="reviewer-name-input" className="text-xs font-bold text-stone-700">
              Người ký duyệt xuất bản:
            </label>
            <input
              id="reviewer-name-input"
              name="reviewerName"
              type="text"
              value={reviewerName}
              onChange={(e) => setReviewerName(e.target.value)}
              className="min-h-11 rounded-xl border border-emerald-300 bg-white px-3.5 py-2 text-xs font-bold text-stone-900"
            />
          </div>
        </div>
      </section>

      {/* Danh sách Học liệu & Nút Duyệt */}
      <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-stone-900">
            Kho Bài Học Toàn Hệ Thống &amp; Giáo Xứ ({filteredLessons.length})
          </h2>

          <div className="flex flex-wrap gap-2">
            {(["all", "in_review", "published", "draft"] as const).map((st) => (
              <button
                key={st}
                type="button"
                aria-pressed={statusFilter === st}
                onClick={() => setStatusFilter(st)}
                className={`min-h-10 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  statusFilter === st
                    ? "bg-stone-900 text-white"
                    : "border border-stone-300 bg-white text-stone-700 hover:border-amber-400"
                }`}
              >
                {st === "all" ? "Tất cả trạng thái" : STATUS_BADGE[st].label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 divide-y divide-stone-100">
          {filteredLessons.map((lesson) => {
            const badge = STATUS_BADGE[lesson.status];
            const parishOwner = lesson.ownerOrgId
              ? SEED_PARISHES.find((p) => p.id === lesson.ownerOrgId)
              : null;

            return (
              <div
                key={lesson.slug}
                className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${badge.bg} ${badge.text}`}
                    >
                      {badge.label}
                    </span>
                    <DivisionBadge division={lesson.division} />
                    <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-semibold text-stone-700">
                      {parishOwner ? `Riêng: ${parishOwner.parishName}` : "Kho chung Toàn quốc"}
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold text-stone-900">{lesson.title}</h3>
                  <p className="text-xs text-stone-600">{lesson.summary}</p>
                  {lesson.reviewedByName ? (
                    <p className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Người duyệt: {lesson.reviewedByName}</span>
                    </p>
                  ) : null}
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <Link
                    href={`/hoc/bai/${lesson.slug}`}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs font-bold text-stone-800 hover:bg-stone-50"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Xem thử</span>
                  </Link>

                  {lesson.status === "draft" ? (
                    <button
                      type="button"
                      onClick={() => setLessonApprovalStatus(lesson.slug, "in_review")}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-amber-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-amber-700"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Gửi duyệt</span>
                    </button>
                  ) : null}

                  {lesson.status === "in_review" ? (
                    <button
                      type="button"
                      onClick={() =>
                        setLessonApprovalStatus(lesson.slug, "published", reviewerName)
                      }
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-emerald-700"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Phê duyệt &amp; Xuất bản</span>
                    </button>
                  ) : null}

                  {lesson.status === "published" ? (
                    <button
                      type="button"
                      onClick={() => setLessonApprovalStatus(lesson.slug, "draft")}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-stone-200 px-3 py-1.5 text-xs font-semibold text-stone-500 hover:bg-stone-100"
                    >
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Chuyển về nháp</span>
                    </button>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Form Soạn Bài Học Mới */}
      <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex items-center gap-2">
          <FilePlus2 className="h-6 w-6 text-amber-600" aria-hidden="true" />
          <h2 id={builderHeadingId} className="text-xl font-extrabold text-stone-900">
            Soạn Bài Học Mới (Kết hợp Video YouTube / Hoạt họa AI + Quiz)
          </h2>
        </div>

        <form
          aria-labelledby={builderHeadingId}
          method="post"
          onSubmit={handleCreateLesson}
          className="mt-6 space-y-5"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="cms-title" className="text-sm font-bold text-stone-800">
                Tiêu đề bài học <span aria-hidden="true">*</span>
              </label>
              <input
                id="cms-title"
                name="title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="min-h-12 rounded-xl border border-stone-400 px-3.5 py-2.5 text-stone-900"
              />
              <span className="text-xs text-stone-500">
                Ví dụ: Bài 7: Chúa Giêsu Yêu Thương Trẻ Thơ (Mc 10,13-16)
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="cms-division" className="text-sm font-bold text-stone-800">
                  Ngành TNTT (6 lựa chọn)
                </label>
                <select
                  id="cms-division"
                  name="division"
                  value={division}
                  onChange={(e) => setDivision(e.target.value as TnttDivision)}
                  className="min-h-12 rounded-xl border border-stone-400 bg-white px-3 py-2.5 text-stone-900"
                >
                  {(Object.keys(TNTT_DIVISIONS) as TnttDivision[]).map((divKey) => (
                    <option key={divKey} value={divKey}>
                      {TNTT_DIVISIONS[divKey].label} ({TNTT_DIVISIONS[divKey].ageRange})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="cms-owner" className="text-sm font-bold text-stone-800">
                  Phạm vi sở hữu
                </label>
                <select
                  id="cms-owner"
                  name="ownerOrgId"
                  value={ownerOrgId}
                  onChange={(e) => setOwnerOrgId(e.target.value)}
                  className="min-h-12 rounded-xl border border-stone-400 bg-white px-3 py-2.5 text-stone-900"
                >
                  <option value="global">Kho chung Toàn hệ thống</option>
                  {SEED_PARISHES.map((p) => (
                    <option key={p.id} value={p.id}>
                      Riêng: {p.parishName}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="cms-summary" className="text-sm font-bold text-stone-800">
              Mô tả ngắn bài học <span aria-hidden="true">*</span>
            </label>
            <input
              id="cms-summary"
              name="summary"
              type="text"
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="min-h-12 rounded-xl border border-stone-400 px-3.5 py-2.5 text-stone-900"
            />
          </div>

          {/* Gắn Video qua VideoProvider */}
          <div className="rounded-2xl border border-stone-200 bg-stone-50 p-5 space-y-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="cms-youtube-url" className="text-sm font-bold text-stone-800">
                Đường dẫn YouTube (hoặc Video ID 11 ký tự)
              </label>
              <input
                id="cms-youtube-url"
                name="youtubeUrl"
                type="text"
                value={youtubeInput}
                onChange={(e) => setYoutubeInput(e.target.value)}
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                className="min-h-12 rounded-xl border border-stone-400 bg-white px-3.5 py-2.5 text-stone-900"
              />
              <span className="text-xs text-stone-500">
                Qua tầng trừu tượng <code>@tntt/video</code>, sau này có thể đổi sang Bunny Stream
                hoặc Cloudflare Stream mà không sửa cấu trúc bài học.
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <input
                id="cms-ai-flag"
                name="isAiVideo"
                type="checkbox"
                checked={isAiVideo}
                onChange={(e) => setIsAiVideo(e.target.checked)}
                className="h-5 w-5 accent-amber-600"
              />
              <label htmlFor="cms-ai-flag" className="text-sm font-semibold text-stone-800">
                Đánh dấu video có sử dụng hình ảnh / giọng đọc tổng hợp bằng AI (tuân thủ chính sách
                minh bạch nội dung AI)
              </label>
            </div>

            {parsedYoutubeId ? (
              <div className="max-w-xl">
                <p className="mb-2 inline-flex items-center gap-1 text-xs font-bold text-emerald-800">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Xem trước trình phát an toàn (Video ID: {parsedYoutubeId})</span>
                </p>
                <VideoPlayerCard
                  video={{
                    id: "preview",
                    title: title || "Xem trước video bài giảng",
                    provider: "youtube",
                    providerVideoId: parsedYoutubeId,
                    isAiGenerated: isAiVideo,
                    isKidSafe: true,
                  }}
                />
              </div>
            ) : null}
          </div>

          {/* Nội dung đọc & Câu Lời Chúa ghi nhớ */}
          <div className="grid gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="cms-reading" className="text-sm font-bold text-stone-800">
                Nội dung tóm tắt Giáo lý <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="cms-reading"
                name="readingContent"
                rows={4}
                required
                value={readingContent}
                onChange={(e) => setReadingContent(e.target.value)}
                className="rounded-xl border border-stone-400 px-3.5 py-2.5 text-stone-900"
              />
            </div>

            <div className="space-y-3">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="cms-memorize-text" className="text-sm font-bold text-stone-800">
                  Câu Lời Chúa / Kinh ghi nhớ <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="cms-memorize-text"
                  name="memorizeText"
                  rows={2}
                  required
                  value={memorizeText}
                  onChange={(e) => setMemorizeText(e.target.value)}
                  className="rounded-xl border border-stone-400 px-3.5 py-2 text-stone-900"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="cms-memorize-source" className="text-sm font-bold text-stone-800">
                  Nguồn trích dẫn Kinh Thánh / GLHTCG <span aria-hidden="true">*</span>
                </label>
                <input
                  id="cms-memorize-source"
                  name="memorizeSource"
                  type="text"
                  required
                  value={memorizeSource}
                  onChange={(e) => setMemorizeSource(e.target.value)}
                  className="min-h-11 rounded-xl border border-stone-400 px-3.5 py-2 text-stone-900"
                />
              </div>
            </div>
          </div>

          {/* Câu hỏi trắc nghiệm đính kèm */}
          <fieldset className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5 space-y-4">
            <legend className="px-2 text-sm font-extrabold text-amber-950">
              Câu hỏi trắc nghiệm kiểm tra mức độ hiểu bài
            </legend>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="cms-q-prompt" className="text-sm font-bold text-stone-800">
                Nội dung câu hỏi <span aria-hidden="true">*</span>
              </label>
              <input
                id="cms-q-prompt"
                name="questionPrompt"
                type="text"
                required
                value={questionPrompt}
                onChange={(e) => setQuestionPrompt(e.target.value)}
                className="min-h-11 rounded-xl border border-stone-400 bg-white px-3.5 py-2 text-stone-900"
              />
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div className="flex flex-col gap-1">
                <label htmlFor="cms-opt-a" className="text-xs font-bold text-emerald-900">
                  Đáp án ĐÚNG (A) *
                </label>
                <input
                  id="cms-opt-a"
                  name="optionA"
                  type="text"
                  required
                  value={optionA}
                  onChange={(e) => setOptionA(e.target.value)}
                  className="min-h-11 rounded-xl border border-emerald-400 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="cms-opt-b" className="text-xs font-bold text-stone-700">
                  Phương án nhiễu (B) *
                </label>
                <input
                  id="cms-opt-b"
                  name="optionB"
                  type="text"
                  required
                  value={optionB}
                  onChange={(e) => setOptionB(e.target.value)}
                  className="min-h-11 rounded-xl border border-stone-400 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="cms-opt-c" className="text-xs font-bold text-stone-700">
                  Phương án nhiễu (C) *
                </label>
                <input
                  id="cms-opt-c"
                  name="optionC"
                  type="text"
                  required
                  value={optionC}
                  onChange={(e) => setOptionC(e.target.value)}
                  className="min-h-11 rounded-xl border border-stone-400 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="cms-explanation" className="text-sm font-bold text-stone-800">
                Lời giải thích Giáo lý sau khi trả lời <span aria-hidden="true">*</span>
              </label>
              <input
                id="cms-explanation"
                name="explanation"
                type="text"
                required
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                className="min-h-11 rounded-xl border border-stone-400 bg-white px-3.5 py-2 text-stone-900"
              />
            </div>
          </fieldset>

          <div role="status" aria-live="polite">
            {formFeedback ? (
              <p className="rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-950">
                {formFeedback}
              </p>
            ) : null}
          </div>

          <button
            type="submit"
            className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-amber-600 px-6 py-3 text-base font-extrabold text-white shadow-sm transition hover:bg-amber-700"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Lưu bài học &amp; Gửi chờ phê duyệt</span>
          </button>
        </form>
      </section>
    </div>
  );
}

"use client";

import React, { useId, useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Film,
  MonitorPlay,
  Send,
} from "lucide-react";
import {
  TNTT_DIVISIONS,
  type ContentStatus,
  type LessonItem,
  type TnttDivision,
} from "@tntt/core";
import { getVideoAdapter } from "@tntt/video";
import { useLearner } from "@/lib/learner-store";
import { TnttAvatar } from "@/components/tntt-avatar";

function slugifyVi(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const PROJECTOR_DEMO_OPTIONS = [
  { id: "A", text: "Luôn giữ im lặng trong lớp", correct: false },
  { id: "B", text: "Biết tha thứ cho bạn bè và người xung quanh", correct: true },
  { id: "C", text: "Chỉ đọc kinh một mình", correct: false },
];

export default function CmsAdminPage() {
  const { allLessons, addOrUpdateCustomLesson, setLessonApprovalStatus } = useLearner();
  const builderHeadingId = useId();

  const reviewerName = "Lm. Giuse Trần Minh Hòa · Tuyên úy";
  const [statusFilter, setStatusFilter] = useState<ContentStatus>("in_review");
  const [projectorReveal, setProjectorReveal] = useState(true);

  // Form Soạn bài học mới tinh gọn đúng mẫu Màn 7 Stitch
  const [title, setTitle] = useState("");
  const [division, setDivision] = useState<TnttDivision>("au_nhi");
  const [youtubeInput, setYoutubeInput] = useState("https://www.youtube-nocookie.com/embed/M7lc1UVf-VE");
  const [memorizeInput, setMemorizeInput] = useState("Ga 10,11 – Tôi chính là Mục Tử nhân lành.");
  const [questionPrompt, setQuestionPrompt] = useState(
    "Chúa Giêsu Mục Tử nhân lành làm gì cho đoàn chiên của Người?"
  );
  const [optionRight, setOptionRight] = useState(
    "Người yêu thương, dẫn dắt và hy sinh mạng sống vì đoàn chiên"
  );
  const [optionWrong1, setOptionWrong1] = useState("Người bỏ mặc khi đoàn chiên gặp khó khăn");
  const [optionWrong2, setOptionWrong2] = useState("Người chỉ gọi những con chiên khỏe mạnh");
  const [isAiDisclosed, setIsAiDisclosed] = useState(true);
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  const counts = useMemo(
    () => ({
      in_review: allLessons.filter((l) => l.status === "in_review").length,
      published: allLessons.filter((l) => l.status === "published").length,
      draft: allLessons.filter((l) => l.status === "draft").length,
    }),
    [allLessons]
  );

  const filteredLessons = useMemo(
    () => allLessons.filter((l) => l.status === statusFilter),
    [allLessons, statusFilter]
  );

  const handleCreateLesson = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanTitle = title.trim() || "Bài Giảng Mới: Chúa Giêsu Mục Tử Nhân Lành";
    const baseSlug = slugifyVi(cleanTitle) || `bai-hoc-${Date.now()}`;
    const uniqueSlug = allLessons.some((l) => l.slug === baseSlug)
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug;

    const parsedId = getVideoAdapter("youtube").parseVideoId(youtubeInput);
    const [refPart, quotePart] = memorizeInput.includes("–")
      ? memorizeInput.split("–").map((s) => s.trim())
      : ["Tin Mừng Gioan", memorizeInput.trim()];

    const steps: LessonItem["steps"] = [];
    if (parsedId) {
      steps.push({
        id: `step-vid-${Date.now()}`,
        stepType: "video",
        title: `Video hoạt họa: ${cleanTitle}`,
        video: {
          id: `vid-${Date.now()}`,
          title: cleanTitle,
          provider: "youtube",
          providerVideoId: parsedId,
          isAiGenerated: isAiDisclosed,
          isKidSafe: true,
          sourceChannel: "Pipeline Hoạt Họa AI Giáo Lý",
        },
        contentParagraphs: [quotePart || cleanTitle],
      });
    } else {
      steps.push({
        id: `step-read-${Date.now()}`,
        stepType: "reading",
        title: cleanTitle,
        contentParagraphs: [quotePart || cleanTitle],
      });
    }

    steps.push({
      id: `step-quiz-${Date.now()}`,
      stepType: "multiple_choice",
      title: "Câu hỏi trắc nghiệm cuối bài",
      question: {
        prompt: questionPrompt.trim(),
        options: [
          { id: "a", text: optionRight.trim() },
          { id: "b", text: optionWrong1.trim() },
          { id: "c", text: optionWrong2.trim() },
        ],
        correctOptionId: "a",
        explanation: `${quotePart || cleanTitle} (${refPart})`,
        scriptureRef: refPart,
      },
    });

    const newLesson: LessonItem = {
      id: `les-${Date.now()}`,
      unitId: null,
      ownerOrgId: null,
      slug: uniqueSlug,
      title: cleanTitle,
      summary: quotePart || cleanTitle,
      division,
      xpReward: 25,
      estimatedMinutes: 6,
      memorizeText: quotePart || memorizeInput.trim(),
      memorizeSource: refPart || "Lời Chúa",
      status: "in_review",
      steps,
    };

    addOrUpdateCustomLesson(newLesson);
    setTitle("");
    setStatusFilter("in_review");
    setFormFeedback(
      `Đã đưa bài «${newLesson.title}» vào danh sách Chờ Cha duyệt bên trên! Bấm «Phê duyệt & Xuất bản» để mở học ngay.`
    );
  };

  return (
    <div className="p-5 sm:p-7 space-y-6">
      {/* 1. HEADER CMS & CHIP LINH MỤC TUYÊN ÚY / HUYNH TRƯỞNG BIÊN TẬP */}
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-ink-primary">
            Kho Học Liệu &amp; Kiểm Duyệt Tín Lý
          </h1>
          <p className="text-xs text-ink-secondary">
            Phê duyệt bài giảng Giáo lý, video hoạt họa AI và điều khiển máy chiếu tại lớp
          </p>
        </div>

        <div className="inline-flex items-center gap-3 rounded-full bg-eucharist-cream px-4 py-1.5">
          <TnttAvatar seed="ht-maria-lan" isCatechist size={34} />
          <div className="text-xs">
            <p className="font-extrabold text-ink-primary">{reviewerName}</p>
            <p className="font-semibold text-eucharist-amber-text">Biên tập: Trưởng Maria</p>
          </div>
        </div>
      </header>

      {/* 2. BỐ CỤC 2 CỘT CHUẨN MÀN 7 STITCH: 7 CỘT CMS DUYỆT & SOẠN BÀI + 5 CỘT MÁY CHIẾU PHÒNG GIÁO LÝ */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* CỘT TRÁI (7 cols) */}
        <div className="xl:col-span-7 space-y-5">
          {/* Tab lọc trạng thái duyệt */}
          <div
            role="tablist"
            aria-label="Trạng thái kiểm duyệt học liệu"
            className="tntt-tablist inline-flex max-w-full items-center gap-1 rounded-full bg-lavender-mist p-1"
          >
            {(
              [
                { id: "in_review", label: `Chờ Cha duyệt (${counts.in_review})` },
                { id: "published", label: `Đã xuất bản (${counts.published})` },
                { id: "draft", label: `Bản nháp (${counts.draft})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={statusFilter === tab.id}
                onClick={() => setStatusFilter(tab.id)}
                className={`tntt-tab inline-flex h-10 items-center rounded-full px-4 text-xs transition ${
                  statusFilter === tab.id
                    ? "bg-brand-purple text-white font-bold"
                    : "text-ink-secondary font-semibold hover:text-ink-primary"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Danh sách bài theo trạng thái */}
          <div className="space-y-3">
            {filteredLessons.length === 0 ? (
              <div className="rounded-[22px] bg-surface-low p-6 text-center text-xs text-ink-secondary">
                Không có bài học nào ở mục này.
              </div>
            ) : (
              filteredLessons.map((lesson) => (
                <article
                  key={lesson.slug}
                  className="rounded-[22px] bg-white p-5 ring-1 ring-outline-ghost shadow-ambient space-y-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender-mist px-3 py-1 font-bold text-brand-purple">
                        <Film className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Video hoạt họa AI + YouTube nocookie</span>
                      </span>
                      <span className="rounded-full bg-eucharist-cream px-2.5 py-1 font-mono font-bold text-eucharist-amber-text">
                        {lesson.memorizeSource}
                      </span>
                    </div>

                    <span
                      className={`font-extrabold ${
                        lesson.status === "published"
                          ? "text-mint-accent"
                          : "text-eucharist-amber-text"
                      }`}
                    >
                      {lesson.status === "in_review"
                        ? "Chờ phê duyệt"
                        : lesson.status === "published"
                          ? "Đã xuất bản"
                          : "Bản nháp"}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-base sm:text-lg font-extrabold text-ink-primary">
                      {lesson.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-ink-secondary">{lesson.summary}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <Link
                      href={`/hoc/bai/${lesson.slug}`}
                      className="inline-flex h-10 items-center gap-1.5 rounded-full bg-surface-low px-4 text-xs font-bold text-ink-primary ring-1 ring-outline-ghost hover:bg-lavender-mist"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Xem thử</span>
                    </Link>

                    <div className="flex flex-wrap gap-2">
                      {lesson.status !== "published" ? (
                        <button
                          type="button"
                          onClick={() =>
                            setLessonApprovalStatus(lesson.slug, "published", reviewerName)
                          }
                          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-mint-accent px-5 text-xs font-bold text-white shadow-2xs transition hover:opacity-95"
                        >
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>Phê duyệt &amp; Xuất bản</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setLessonApprovalStatus(lesson.slug, "draft")}
                          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-surface-low px-4 text-xs font-semibold text-ink-secondary hover:bg-lavender-mist"
                        >
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Chuyển về nháp</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>

          {/* FORM SOẠN BÀI HỌC MỚI */}
          <section className="rounded-[24px] bg-surface-low p-5 sm:p-6 space-y-4">
            <h2 id={builderHeadingId} className="text-base font-extrabold text-ink-primary">
              Soạn bài học mới
            </h2>

            <form
              aria-labelledby={builderHeadingId}
              method="post"
              onSubmit={handleCreateLesson}
              className="space-y-4"
            >
              <div className="grid gap-3.5 sm:grid-cols-3">
                <div className="sm:col-span-2 flex flex-col gap-1">
                  <label htmlFor="cms-new-title" className="text-xs font-bold text-ink-secondary">
                    Tiêu đề bài giảng *
                  </label>
                  <input
                    id="cms-new-title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Bài 7: Chúa Giêsu Yêu Thương Trẻ Thơ"
                    className="h-11 rounded-[14px] bg-white px-3.5 text-xs sm:text-sm ring-1 ring-outline-ghost"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="cms-new-div" className="text-xs font-bold text-ink-secondary">
                    Ngành TNTT
                  </label>
                  <select
                    id="cms-new-div"
                    value={division}
                    onChange={(e) => setDivision(e.target.value as TnttDivision)}
                    className="h-11 rounded-[14px] bg-white px-3 text-xs font-bold ring-1 ring-outline-ghost"
                  >
                    {(Object.keys(TNTT_DIVISIONS) as TnttDivision[]).map((k) => (
                      <option key={k} value={k}>
                        {TNTT_DIVISIONS[k].label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <label htmlFor="cms-yt" className="text-xs font-bold text-ink-secondary">
                    Liên kết YouTube (nocookie)
                  </label>
                  <input
                    id="cms-yt"
                    type="text"
                    value={youtubeInput}
                    onChange={(e) => setYoutubeInput(e.target.value)}
                    autoCorrect="off"
                    spellCheck={false}
                    className="h-11 rounded-[14px] bg-white px-3.5 text-xs ring-1 ring-outline-ghost"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="cms-verse" className="text-xs font-bold text-ink-secondary">
                    Câu Lời Chúa trọng tâm *
                  </label>
                  <input
                    id="cms-verse"
                    type="text"
                    required
                    value={memorizeInput}
                    onChange={(e) => setMemorizeInput(e.target.value)}
                    className="h-11 rounded-[14px] bg-white px-3.5 text-xs ring-1 ring-outline-ghost"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="cms-quiz-q" className="text-xs font-bold text-ink-secondary">
                  Câu hỏi trắc nghiệm cuối bài *
                </label>
                <input
                  id="cms-quiz-q"
                  type="text"
                  required
                  value={questionPrompt}
                  onChange={(e) => setQuestionPrompt(e.target.value)}
                  className="h-11 rounded-[14px] bg-white px-3.5 text-xs ring-1 ring-outline-ghost"
                />
              </div>

              <div className="grid gap-2.5 sm:grid-cols-3">
                <input
                  type="text"
                  required
                  aria-label="Đáp án đúng A"
                  value={optionRight}
                  onChange={(e) => setOptionRight(e.target.value)}
                  className="h-10 rounded-[12px] bg-mint-surface px-3 text-xs font-semibold text-mint-accent ring-1 ring-mint-accent/40"
                />
                <input
                  type="text"
                  required
                  aria-label="Đáp án nhiễu B"
                  value={optionWrong1}
                  onChange={(e) => setOptionWrong1(e.target.value)}
                  className="h-10 rounded-[12px] bg-white px-3 text-xs ring-1 ring-outline-ghost"
                />
                <input
                  type="text"
                  required
                  aria-label="Đáp án nhiễu C"
                  value={optionWrong2}
                  onChange={(e) => setOptionWrong2(e.target.value)}
                  className="h-10 rounded-[12px] bg-white px-3 text-xs ring-1 ring-outline-ghost"
                />
              </div>

              <div className="flex items-center gap-2.5">
                <input
                  id="cms-ai-check"
                  type="checkbox"
                  checked={isAiDisclosed}
                  onChange={(e) => setIsAiDisclosed(e.target.checked)}
                  className="h-5 w-5 accent-brand-purple"
                />
                <label htmlFor="cms-ai-check" className="text-xs font-bold text-ink-primary">
                  Ghi nhận minh bạch: «Hoạt họa tổng hợp AI · Đã qua Tuyên úy kiểm duyệt»
                </label>
              </div>

              {formFeedback ? (
                <p className="rounded-2xl bg-mint-surface px-4 py-2.5 text-xs font-bold text-mint-accent">
                  {formFeedback}
                </p>
              ) : null}

              <button
                type="submit"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-purple px-6 text-xs font-bold text-white shadow-ambient hover:bg-brand-purple-dark"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lưu &amp; Gửi chờ Cha duyệt</span>
              </button>
            </form>
          </section>
        </div>

        {/* CỘT PHẢI (5 cols): KHUNG ĐIỀU KHIỂN & XEM TRƯỚC MÁY CHIẾU PHÒNG GIÁO LÝ */}
        <aside className="xl:col-span-5 rounded-[24px] bg-[#181722] p-6 text-white shadow-focal space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold text-eucharist-gold-bright">
              <MonitorPlay className="h-4 w-4" aria-hidden="true" />
              <span>Chế độ Máy chiếu Phòng Giáo Lý</span>
            </span>

            <Link
              href="/lop/trinh-chieu/kinh-lay-cha-loi-kinh-chua-giesu-day"
              className="rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] font-semibold text-white/85 transition hover:bg-white/20"
            >
              /lop/trinh-chieu ↗
            </Link>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-eucharist-gold-bright">🙋 Cả lớp giơ tay:</p>
            <h2 className="text-lg sm:text-xl font-extrabold leading-snug text-white">
              Khi đọc Kinh Lạy Cha và xin Chúa tha lỗi, chúng em cũng hứa điều gì?
            </h2>
          </div>

          <div className="space-y-2.5">
            {PROJECTOR_DEMO_OPTIONS.map((opt) => {
              const highlighted = projectorReveal && opt.correct;
              return (
                <div
                  key={opt.id}
                  className={`flex items-center gap-3.5 rounded-[16px] px-4 py-3.5 text-sm font-bold transition ${
                    highlighted
                      ? "bg-[#113D2D] text-[#86EFAC] ring-2 ring-[#22C55E]"
                      : "bg-white/8 text-white/90"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                      highlighted
                        ? "bg-[#22C55E] text-[#052E16]"
                        : "bg-white/15 text-white"
                    }`}
                  >
                    {opt.id}
                  </span>
                  <span>{opt.text}</span>
                </div>
              );
            })}
          </div>

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={() => setProjectorReveal((v) => !v)}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-eucharist-gold-bright to-eucharist-gold px-5 text-xs sm:text-sm font-extrabold text-ink-primary shadow-gold-glow transition hover:opacity-95"
            >
              {projectorReveal ? (
                <>
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                  <span>Ẩn Đáp Án Để Đố Lớp</span>
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>Mở Đáp Án &amp; Giải Thích Giáo Lý</span>
                </>
              )}
            </button>

            <Link
              href="/lop/trinh-chieu/kinh-lay-cha-loi-kinh-chua-giesu-day"
              className="inline-flex h-10 w-full items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white/90 transition hover:bg-white/18"
            >
              Phóng toàn màn hình Máy chiếu →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

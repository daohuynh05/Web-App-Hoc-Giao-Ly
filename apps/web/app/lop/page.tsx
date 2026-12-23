"use client";

import React, { useId, useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Church,
  Clock,
  Download,
  IdCard,
  MonitorPlay,
  Plus,
  Printer,
} from "lucide-react";
import { SEED_PARISHES, SEED_PARISH_CLASSES, type StudentRosterRecord } from "@tntt/core";
import { ModalDialog } from "@tntt/ui";
import { useLearner } from "@/lib/learner-store";
import { TnttAvatar } from "@/components/tntt-avatar";

export default function ParishClassesPage() {
  const { allLessons, extraAssignments, assignLessonToClass } = useLearner();
  const assignFormTitleId = useId();

  const [selectedParishId, setSelectedParishId] = useState<string>(
    SEED_PARISHES[0]?.id ?? "org-gx-tan-binh"
  );

  const classesInParish = useMemo(
    () => SEED_PARISH_CLASSES.filter((c) => c.orgId === selectedParishId),
    [selectedParishId]
  );

  const [selectedClassId, setSelectedClassId] = useState<string>(
    SEED_PARISH_CLASSES[0]?.id ?? "cls-an2-gxtb"
  );

  const activeClass = useMemo(() => {
    const inCurrent = classesInParish.find((c) => c.id === selectedClassId);
    return inCurrent ?? classesInParish[0] ?? SEED_PARISH_CLASSES[0]!;
  }, [classesInParish, selectedClassId]);

  const [cardStudent, setCardStudent] = useState<StudentRosterRecord | null>(null);
  const previewStudent = cardStudent ?? activeClass.students[0] ?? null;

  const publishedLessons = useMemo(
    () => allLessons.filter((l) => l.status === "published"),
    [allLessons]
  );

  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [chosenLessonSlug, setChosenLessonSlug] = useState<string>(
    publishedLessons[0]?.slug ?? ""
  );
  const [assignmentTitle, setAssignmentTitle] = useState("");
  const [dueLabel, setDueLabel] = useState("Hạn: Chúa Nhật 07:30");
  const [catechistNote, setCatechistNote] = useState(
    "Các em xem hết video hoạt họa và làm câu hỏi ôn tập trước giờ sinh hoạt nhé!"
  );

  const mergedAssignments = useMemo(() => {
    const customForClass = extraAssignments.filter((a) => a.classId === activeClass.id);
    return [...customForClass, ...activeClass.assignments];
  }, [activeClass, extraAssignments]);

  const featuredAssignment = mergedAssignments[0];

  const completedStudentsCount = activeClass.students.filter(
    (s) => s.completedLessonSlugs.length > 0
  ).length;
  const pendingConsentCount = activeClass.students.filter((s) => !s.parentConsented).length;
  const completionPercent =
    activeClass.students.length > 0
      ? Math.round((completedStudentsCount / activeClass.students.length) * 1000) / 10
      : 0;

  const handleCreateAssignment = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!chosenLessonSlug) return;
    const targetLesson = publishedLessons.find((l) => l.slug === chosenLessonSlug);
    assignLessonToClass({
      classId: activeClass.id,
      lessonSlug: chosenLessonSlug,
      title: assignmentTitle.trim() || `Bài tập: ${targetLesson?.title ?? chosenLessonSlug}`,
      dueLabel: dueLabel.trim() || "Hạn: Chúa Nhật tuần này",
      catechistNote: catechistNote.trim(),
      completedCount: completedStudentsCount,
      totalStudents: activeClass.students.length,
    });
    setAssignmentTitle("");
    setAssignModalOpen(false);
  };

  const handleExportCsv = () => {
    const header = [
      "MaDoanSinh",
      "TenThanh",
      "HoVaTen",
      "SoBaiHoanThanh",
      "DiemTrungBinh",
      "TongXP",
      "PhuHuynhDongY",
    ].join(",");
    const rows = activeClass.students.map((s) =>
      [
        s.studentCode,
        `"${s.saintName}"`,
        `"${s.fullName}"`,
        s.completedLessonSlugs.length,
        `${s.averageScore}%`,
        s.xpTotal,
        s.parentConsented ? "DaDongY" : "ChoPhieuPH",
      ].join(",")
    );
    const blob = new Blob([`\uFEFF${[header, ...rows].join("\n")}`], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `so-doan-sinh-${activeClass.code}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const activeParish = SEED_PARISHES.find((p) => p.id === selectedParishId) ?? SEED_PARISHES[0]!;

  return (
    <div className="p-5 sm:p-7 space-y-5">
      {/* 1. HEADER ĐA GIÁO XỨ + NÚT GIAO BÀI & XUẤT CSV (Đúng mẫu Màn 5 Stitch!) */}
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-ink-primary">
            Lớp Giáo xứ &amp; Sổ Đoàn sinh
          </h1>

          <div className="relative inline-flex items-center">
            <Church
              className="pointer-events-none absolute left-3.5 h-4 w-4 text-brand-purple"
              aria-hidden="true"
            />
            <select
              aria-label="Chọn Giáo xứ / Xứ đoàn"
              value={selectedParishId}
              onChange={(e) => {
                const nextOrgId = e.target.value;
                setSelectedParishId(nextOrgId);
                const firstCls = SEED_PARISH_CLASSES.find((c) => c.orgId === nextOrgId);
                if (firstCls) {
                  setSelectedClassId(firstCls.id);
                  setCardStudent(firstCls.students[0] ?? null);
                }
              }}
              className="h-11 rounded-full bg-lavender-mist pr-8 pl-9 text-xs font-bold text-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple"
            >
              {SEED_PARISHES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.parishName} · {p.chapterName}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setAssignModalOpen(true)}
            className="inline-flex h-11 items-center gap-1.5 rounded-full bg-brand-purple px-5 text-xs font-bold text-white shadow-ambient transition hover:bg-brand-purple-dark"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Giao bài từ Lộ trình</span>
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex h-11 items-center gap-1.5 rounded-full bg-surface-low px-4 text-xs font-bold text-ink-primary ring-1 ring-outline-ghost transition hover:bg-lavender-mist"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Xuất CSV</span>
          </button>
        </div>
      </header>

      {/* TAB CHỌN LỚP TRONG GIÁO XỨ */}
      <div
        role="tablist"
        aria-label="Chọn lớp Giáo lý"
        className="tntt-tablist inline-flex max-w-full items-center gap-1 rounded-full bg-lavender-mist p-1"
      >
        {(classesInParish.length > 0 ? classesInParish : SEED_PARISH_CLASSES).map((cls) => {
          const active = cls.id === activeClass.id;
          return (
            <button
              key={cls.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedClassId(cls.id);
                setCardStudent(cls.students[0] ?? null);
              }}
              className={`tntt-tab inline-flex h-10 items-center rounded-full px-4 text-xs transition ${
                active
                  ? "bg-brand-purple text-white font-bold shadow-2xs"
                  : "text-ink-secondary font-semibold hover:text-ink-primary"
              }`}
            >
              {cls.name.split("–")[0]?.trim()} · {cls.code}
            </button>
          );
        })}
      </div>

      {/* 2. HÀNG THỐNG KÊ TRÊN: BÀI TẬP TUẦN (7 COLS) + TỈ LỆ HOÀN THÀNH LỚP (5 COLS) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {featuredAssignment ? (
          <article className="lg:col-span-7 rounded-[22px] bg-eucharist-cream/80 p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1 max-w-md">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-extrabold text-eucharist-amber-text">Bài tập tuần</span>
                <span className="text-ink-secondary">
                  {featuredAssignment.dueLabel} · Đã nộp {featuredAssignment.completedCount}/
                  {featuredAssignment.totalStudents} em
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-ink-primary">
                {featuredAssignment.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/lop/trinh-chieu/${featuredAssignment.lessonSlug}`}
                className="inline-flex h-11 items-center gap-1.5 rounded-full bg-brand-purple px-4 text-xs font-bold text-white shadow-ambient transition hover:bg-brand-purple-dark"
              >
                <MonitorPlay className="h-4 w-4" aria-hidden="true" />
                <span>Mở Máy chiếu tại lớp</span>
              </Link>

              <Link
                href={`/hoc/bai/${featuredAssignment.lessonSlug}`}
                className="inline-flex h-11 items-center rounded-full bg-white px-4 text-xs font-bold text-ink-primary shadow-2xs transition hover:bg-surface-low"
              >
                Xem bài học
              </Link>
            </div>
          </article>
        ) : null}

        <article className="lg:col-span-5 rounded-[22px] bg-mint-surface p-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-mint-accent">
              TỈ LỆ HOÀN THÀNH LỚP
            </p>
            <p className="mt-1 text-xl sm:text-2xl font-extrabold text-ink-primary tabular-nums">
              {completedStudentsCount} / {activeClass.students.length} đoàn sinh ({completionPercent}
              %)
            </p>
            <p className="mt-0.5 text-xs font-semibold text-mint-accent">
              {activeClass.students.length - completedStudentsCount} em chưa nộp bài ·{" "}
              {pendingConsentCount} em chờ phiếu phụ huynh
            </p>
          </div>

          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-mint-accent shadow-2xs">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </span>
        </article>
      </div>

      {/* 3. KHUNG CHÍNH: 8 CỘT SỔ THEO DÕI ĐOÀN SINH + 4 CỘT THẺ PIN IN PHÁT ĐẦU NĂM */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* CỘT TRÁI (8 cols): Sổ Đoàn Sinh kèm Avatar Notion Khăn Ngành */}
        <section className="lg:col-span-8 rounded-[24px] bg-surface-low p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base sm:text-lg font-extrabold text-ink-primary">
              Sổ Theo Dõi Đoàn Sinh · {activeClass.students.length} em
            </h2>
            <span className="text-xs text-ink-secondary">
              Phụ trách: {activeClass.catechistName}
            </span>
          </div>

          <div className="space-y-2.5">
            {activeClass.students.map((stu) => {
              const isSelectedCard = previewStudent?.id === stu.id;
              return (
                <div
                  key={stu.id}
                  className={`flex flex-wrap items-center justify-between gap-3 rounded-[18px] bg-white p-3.5 sm:px-4 transition ${
                    isSelectedCard
                      ? "ring-2 ring-brand-purple shadow-ambient"
                      : "ring-1 ring-outline-ghost/70 hover:ring-brand-purple/50"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <TnttAvatar
                      seed={stu.studentCode}
                      division={activeClass.division}
                      size={46}
                    />
                    <div>
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h3 className="text-sm font-extrabold text-ink-primary">
                          {stu.saintName} {stu.fullName}
                        </h3>
                        <span className="font-mono text-xs text-ink-secondary">
                          {stu.studentCode}
                        </span>
                      </div>

                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-bold text-brand-purple tabular-nums">
                          {stu.completedLessonSlugs.length}/4 bài ·{" "}
                          {stu.averageScore > 0 ? `${stu.averageScore}%` : "Chưa làm"}
                        </span>

                        {stu.parentConsented ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-mint-surface px-2.5 py-0.5 text-[11px] font-bold text-mint-accent">
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            <span>Phụ huynh đồng ý</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-eucharist-cream px-2.5 py-0.5 text-[11px] font-bold text-eucharist-amber-text">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            <span>Chờ phiếu PH</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCardStudent(stu)}
                    className={`inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold transition ${
                      isSelectedCard
                        ? "bg-brand-purple text-white"
                        : "bg-lavender-mist text-brand-purple hover:bg-brand-purple-soft"
                    }`}
                  >
                    <IdCard className="h-4 w-4" aria-hidden="true" />
                    <span>Thẻ PIN</span>
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* CỘT PHẢI (4 cols): KHUNG IN THẺ HỌC GIÁO LÝ ĐOÀN SINH VIỀN NÉT ĐỨT VÀNG */}
        {previewStudent ? (
          <aside className="lg:col-span-4 rounded-[24px] bg-white p-5 ring-1 ring-outline-ghost shadow-ambient space-y-4">
            <div className="rounded-[20px] border-2 border-dashed border-eucharist-gold bg-eucharist-cream/35 p-5 text-center space-y-3.5">
              <span className="inline-block rounded-full bg-eucharist-cream px-3 py-1 text-[11px] font-extrabold text-eucharist-amber-text">
                Thẻ Học Giáo Lý Đoàn Sinh
              </span>

              <div className="mx-auto w-fit rounded-full bg-white p-1.5 shadow-2xs">
                <TnttAvatar
                  seed={previewStudent.studentCode}
                  division={activeClass.division}
                  size={72}
                />
              </div>

              <div>
                <h3 className="text-base font-extrabold text-ink-primary">
                  {previewStudent.saintName} {previewStudent.fullName}
                </h3>
                <p className="text-xs text-ink-secondary">
                  {activeClass.name.split("–")[0]?.trim()} · {activeParish.parishName}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 rounded-[16px] bg-white p-3.5 shadow-2xs">
                <div>
                  <span className="text-[11px] text-ink-secondary">Mã Đoàn Sinh</span>
                  <p className="mt-0.5 font-mono text-base font-extrabold text-brand-purple">
                    {previewStudent.studentCode}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] text-ink-secondary">Mã PIN</span>
                  <p className="mt-0.5 font-mono text-base font-extrabold text-eucharist-amber-text">
                    {previewStudent.pinDemo}
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-purple px-5 text-xs sm:text-sm font-bold text-white shadow-ambient transition hover:bg-brand-purple-dark"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>In thẻ lớp</span>
            </button>
          </aside>
        ) : null}
      </div>

      {/* DIALOG GIAO BÀI TẬP MỚI TỪ KHO LỘ TRÌNH */}
      <ModalDialog
        open={assignModalOpen}
        onClose={() => setAssignModalOpen(false)}
        title="Giao Bài Học Làm Bài Tập Cho Lớp"
      >
        <form aria-labelledby={assignFormTitleId} onSubmit={handleCreateAssignment} className="space-y-4">
          <p id={assignFormTitleId} className="text-xs text-ink-secondary">
            Chọn bài học đã xuất bản trong Lộ trình Tự học hoặc CMS để giao cho{" "}
            <strong>{activeClass.name}</strong>:
          </p>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="assign-lesson" className="text-xs font-bold text-ink-primary">
              Bài học Giáo lý *
            </label>
            <select
              id="assign-lesson"
              required
              value={chosenLessonSlug}
              onChange={(e) => setChosenLessonSlug(e.target.value)}
              className="h-11 rounded-[14px] bg-surface-low px-3.5 text-sm ring-1 ring-outline-ghost"
            >
              {publishedLessons.map((l) => (
                <option key={l.slug} value={l.slug}>
                  {l.title} (+{l.xpReward} XP)
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="assign-title" className="text-xs font-bold text-ink-primary">
              Tiêu đề giao bài (tùy chọn)
            </label>
            <input
              id="assign-title"
              type="text"
              value={assignmentTitle}
              onChange={(e) => setAssignmentTitle(e.target.value)}
              placeholder="Ví dụ: Ôn bài tuần 5 cùng ba mẹ"
              className="h-11 rounded-[14px] bg-surface-low px-3.5 text-sm ring-1 ring-outline-ghost"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="assign-due" className="text-xs font-bold text-ink-primary">
              Hạn hoàn thành *
            </label>
            <input
              id="assign-due"
              type="text"
              required
              value={dueLabel}
              onChange={(e) => setDueLabel(e.target.value)}
              className="h-11 rounded-[14px] bg-surface-low px-3.5 text-sm ring-1 ring-outline-ghost"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="assign-note" className="text-xs font-bold text-ink-primary">
              Lời dặn Giáo lý viên
            </label>
            <textarea
              id="assign-note"
              rows={2}
              value={catechistNote}
              onChange={(e) => setCatechistNote(e.target.value)}
              className="rounded-[14px] bg-surface-low p-3 text-sm ring-1 ring-outline-ghost"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setAssignModalOpen(false)}
              className="h-11 rounded-full bg-surface-low px-4 text-xs font-bold text-ink-primary"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="h-11 rounded-full bg-brand-purple px-5 text-xs font-bold text-white hover:bg-brand-purple-dark"
            >
              Xác nhận giao bài
            </button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
}

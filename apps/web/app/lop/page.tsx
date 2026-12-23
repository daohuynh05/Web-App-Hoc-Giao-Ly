"use client";

import React, { useId, useMemo, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  Church,
  Download,
  IdCard,
  MonitorPlay,
  PlusCircle,
  ShieldAlert,
  Play,
} from "lucide-react";
import { SEED_PARISHES, SEED_PARISH_CLASSES, type StudentRosterRecord } from "@tntt/core";
import { DivisionBadge, ModalDialog } from "@tntt/ui";
import { useLearner } from "@/lib/learner-store";

export default function ParishClassesPage() {
  const { allLessons, extraAssignments, assignLessonToClass } = useLearner();
  const tableCaptionId = useId();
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
    return inCurrent ?? classesInParish[0] ?? SEED_PARISH_CLASSES[0];
  }, [classesInParish, selectedClassId]);

  const publishedLessons = useMemo(
    () => allLessons.filter((l) => l.status === "published"),
    [allLessons]
  );

  // Modal Thẻ PIN đoàn sinh
  const [selectedStudentCard, setSelectedStudentCard] = useState<StudentRosterRecord | null>(null);

  // Modal Giao bài tập mới từ kho Learning Path / CMS
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [chosenLessonSlug, setChosenLessonSlug] = useState<string>(
    publishedLessons[0]?.slug ?? ""
  );
  const [assignmentTitle, setAssignmentTitle] = useState("");
  const [dueLabel, setDueLabel] = useState("Hạn: Thứ Bảy tuần tới (20:00)");
  const [catechistNote, setCatechistNote] = useState(
    "Các em xem hết video và hoàn thành câu hỏi ôn tập trước giờ lên lớp Chúa Nhật nhé!"
  );

  const mergedAssignments = useMemo(() => {
    if (!activeClass) return [];
    const customForClass = extraAssignments.filter((a) => a.classId === activeClass.id);
    return [...customForClass, ...activeClass.assignments];
  }, [activeClass, extraAssignments]);

  const handleCreateAssignment = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!activeClass || !chosenLessonSlug) return;
    const targetLesson = publishedLessons.find((l) => l.slug === chosenLessonSlug);
    assignLessonToClass({
      classId: activeClass.id,
      lessonSlug: chosenLessonSlug,
      title: assignmentTitle.trim() || `Bài tập: ${targetLesson?.title ?? chosenLessonSlug}`,
      dueLabel: dueLabel.trim() || "Trong tuần này",
      catechistNote: catechistNote.trim(),
      completedCount: 0,
      totalStudents: activeClass.students.length,
    });
    setAssignmentTitle("");
    setAssignModalOpen(false);
  };

  const handleExportCsv = () => {
    if (!activeClass) return;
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
        s.parentConsented ? "DaDongY" : "ChoXacNhan",
      ].join(",")
    );
    const csvContent = `\uFEFF${[header, ...rows].join("\n")}`;
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `bang-tien-do-${activeClass.code}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* Header chọn Giáo xứ (Multi-tenant switcher) */}
      <section className="rounded-3xl border border-sky-200 bg-gradient-to-r from-sky-50 via-white to-amber-50 p-6 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-sky-900">
              Module B · Quản Lý Lớp Giáo Xứ &amp; Xứ Đoàn TNTT
            </span>
            <h1 className="mt-1 text-2xl font-extrabold text-stone-900 sm:text-3xl">
              Không Gian Giáo Lý Viên &amp; Lớp Học
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-stone-600">
              Dữ liệu từng Giáo xứ được cô lập bằng Postgres Row-Level Security (RLS). Giáo lý viên
              có thể lấy trực tiếp bài trong Lộ trình Tự học để giao cho lớp hoặc mở máy chiếu.
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="parish-switcher" className="text-xs font-bold text-stone-700">
              Đang xem Giáo xứ / Xứ đoàn:
            </label>
            <select
              id="parish-switcher"
              name="parishId"
              value={selectedParishId}
              onChange={(e) => {
                const nextOrgId = e.target.value;
                setSelectedParishId(nextOrgId);
                const firstCls = SEED_PARISH_CLASSES.find((c) => c.orgId === nextOrgId);
                if (firstCls) setSelectedClassId(firstCls.id);
              }}
              className="min-h-12 rounded-2xl border border-sky-300 bg-white px-4 py-2 text-sm font-bold text-stone-900"
            >
              {SEED_PARISHES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.parishName} – {p.chapterName} ({p.province})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Các lớp trong giáo xứ đã chọn */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-sky-200/60 pt-4">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-stone-600">
            <Church className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
            <span>Chọn lớp Giáo lý:</span>
          </span>

          {classesInParish.length === 0 ? (
            <span className="text-xs text-stone-500">
              Giáo xứ này đang khởi tạo danh sách lớp năm học mới.
            </span>
          ) : (
            classesInParish.map((cls) => {
              const active = activeClass?.id === cls.id;
              return (
                <button
                  key={cls.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedClassId(cls.id)}
                  className={`min-h-10 rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                    active
                      ? "bg-sky-800 text-white shadow-xs"
                      : "border border-stone-300 bg-white text-stone-700 hover:border-sky-400"
                  }`}
                >
                  {cls.name} ({cls.code})
                </button>
              );
            })
          )}
        </div>
      </section>

      {activeClass ? (
        <div className="mt-8 space-y-8">
          {/* Thông tin Lớp & Hành động GLV */}
          <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <DivisionBadge division={activeClass.division} />
                  <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-bold text-stone-700">
                    Mã lớp: {activeClass.code} · Niên khóa {activeClass.academicYear}
                  </span>
                </div>
                <h2 className="mt-2 text-xl font-extrabold text-stone-900">{activeClass.name}</h2>
                <p className="mt-1 text-sm text-stone-600">
                  Phụ trách: <strong>{activeClass.catechistName}</strong>
                </p>
                <p className="mt-0.5 text-xs text-stone-500">🕒 {activeClass.scheduleNote}</p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setAssignModalOpen(true)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-2xl bg-amber-600 px-4 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-amber-700"
                >
                  <PlusCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Giao bài tập từ Kho chung</span>
                </button>

                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex min-h-11 items-center gap-2 rounded-2xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-bold text-stone-800 transition hover:bg-stone-50"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Xuất bảng điểm CSV</span>
                </button>
              </div>
            </div>

            {/* Danh sách Bài giảng & Bài tập đã giao */}
            <div className="mt-6 border-t border-stone-100 pt-6">
              <h3 className="text-base font-extrabold text-stone-900">
                Bài Giảng &amp; Bài Tập Đang Giao ({mergedAssignments.length})
              </h3>
              <div className="mt-3 grid gap-4 md:grid-cols-2">
                {mergedAssignments.map((asg) => (
                  <div
                    key={asg.id}
                    className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-stone-50/70 p-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-1 font-bold text-amber-900">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{asg.dueLabel}</span>
                        </span>
                        <span className="rounded-full bg-white px-2.5 py-0.5 font-bold text-stone-700">
                          Đã nộp: {asg.completedCount}/{asg.totalStudents} đoàn sinh
                        </span>
                      </div>

                      <h4 className="mt-2 text-base font-extrabold text-stone-900">{asg.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-stone-600">
                        Lời dặn GLV: {asg.catechistNote}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <Link
                        href={`/lop/trinh-chieu/${asg.lessonSlug}`}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-sky-700 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-sky-800"
                      >
                        <MonitorPlay className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Mở Trình chiếu tại lớp</span>
                      </Link>

                      <Link
                        href={`/hoc/bai/${asg.lessonSlug}`}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-bold text-stone-800 transition hover:border-amber-400"
                      >
                        <Play className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                        <span>Xem như Đoàn sinh</span>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Bảng Tiến Độ Đoàn Sinh (Tuân thủ Modern Web Guidance: responsive-table + @container) */}
          <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs">
            <div
              tabIndex={0}
              role="region"
              aria-labelledby={tableCaptionId}
              className="responsive-table-region"
            >
              <table className="responsive-table text-left text-sm">
                <caption
                  id={tableCaptionId}
                  className="mb-4 text-left text-lg font-extrabold text-stone-900"
                >
                  Sổ Theo Dõi Đoàn Sinh &amp; Thẻ Đăng Nhập PIN ({activeClass.students.length} em)
                </caption>
                <thead>
                  <tr className="border-b border-stone-200 bg-stone-100 text-xs font-extrabold uppercase tracking-wide text-stone-700">
                    <th scope="col" className="px-4 py-3">
                      Tên Thánh &amp; Họ Tên
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Mã Đoàn Sinh
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Bài đã học
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Điểm Quiz TB
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Tích lũy
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Đồng ý Phụ huynh
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Thẻ đăng nhập
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {activeClass.students.map((stu) => (
                    <tr key={stu.id} className="hover:bg-amber-50/30">
                      <th scope="row" className="px-4 py-3.5 font-bold text-stone-900">
                        <span className="text-amber-800">{stu.saintName}</span> {stu.fullName}
                      </th>
                      <td data-label="Mã Đoàn Sinh" className="px-4 py-3.5 font-mono font-semibold">
                        {stu.studentCode}
                      </td>
                      <td data-label="Bài đã học" className="px-4 py-3.5">
                        {stu.completedLessonSlugs.length} bài
                      </td>
                      <td data-label="Điểm Quiz TB" className="px-4 py-3.5 font-bold">
                        {stu.averageScore > 0 ? `${stu.averageScore}%` : "Chưa làm"}
                      </td>
                      <td data-label="Tích lũy" className="px-4 py-3.5 text-stone-700">
                        {stu.xpTotal} XP · {stu.streakDays} ngày
                      </td>
                      <td data-label="Đồng ý Phụ huynh" className="px-4 py-3.5">
                        {stu.parentConsented ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Đã xác nhận</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-950">
                            <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Chờ phiếu PH</span>
                          </span>
                        )}
                      </td>
                      <td data-label="Thẻ đăng nhập" className="px-4 py-3.5">
                        <button
                          type="button"
                          onClick={() => setSelectedStudentCard(stu)}
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs font-bold text-stone-800 hover:border-amber-400 hover:bg-amber-50"
                        >
                          <IdCard className="h-4 w-4 text-amber-700" aria-hidden="true" />
                          <span>Thẻ PIN</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      ) : null}

      {/* Modal In Thẻ Đoàn Sinh (Native <dialog>) */}
      <ModalDialog
        open={Boolean(selectedStudentCard)}
        onClose={() => setSelectedStudentCard(null)}
        title="Thẻ Học Giáo Lý Đoàn Sinh (In phát đầu năm)"
      >
        {selectedStudentCard && activeClass ? (
          <div className="space-y-4">
            <div className="rounded-2xl border-2 border-dashed border-amber-400 bg-amber-50/60 p-5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-amber-900">
                Thiếu Nhi Thánh Thể · {activeClass.name}
              </p>
              <h2 className="mt-1 text-xl font-extrabold text-stone-900">
                {selectedStudentCard.saintName} {selectedStudentCard.fullName}
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-white p-3.5">
                <div>
                  <span className="text-xs text-stone-500">Mã Đoàn Sinh</span>
                  <p className="font-mono text-lg font-extrabold text-stone-900">
                    {selectedStudentCard.studentCode}
                  </p>
                </div>
                <div>
                  <span className="text-xs text-stone-500">Mã PIN (4 số)</span>
                  <p className="font-mono text-lg font-extrabold text-amber-700">
                    {selectedStudentCard.pinDemo}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs text-stone-600">
                Hướng dẫn cho Phụ huynh: Mở trang <strong>/dang-nhap</strong>, nhập Mã Đoàn Sinh và
                4 số PIN trên để bé ôn bài Giáo lý cùng gia đình.
              </p>
            </div>
          </div>
        ) : null}
      </ModalDialog>

      {/* Modal Giao Bài Tập Từ Kho Chung (Native <dialog>) */}
      <ModalDialog
        open={assignModalOpen}
        onClose={() => setAssignModalOpen(false)}
        title="Giao Bài Học Làm Bài Tập Cho Lớp"
      >
        <form aria-labelledby={assignFormTitleId} onSubmit={handleCreateAssignment} className="space-y-4">
          <p id={assignFormTitleId} className="text-xs text-stone-600">
            Chọn bất kỳ bài học nào đã xuất bản trong Lộ trình Tự học hoặc CMS để giao cho{" "}
            <strong>{activeClass?.name}</strong>.
          </p>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="assign-lesson-select" className="text-sm font-bold text-stone-800">
              Chọn bài học Giáo lý <span aria-hidden="true">*</span>
            </label>
            <select
              id="assign-lesson-select"
              name="lessonSlug"
              required
              value={chosenLessonSlug}
              onChange={(e) => setChosenLessonSlug(e.target.value)}
              className="min-h-12 rounded-xl border border-stone-400 bg-white px-3 py-2 text-sm text-stone-900"
            >
              {publishedLessons.map((l) => (
                <option key={l.slug} value={l.slug}>
                  {l.title} (+{l.xpReward} XP)
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="assign-title-input" className="text-sm font-bold text-stone-800">
              Tiêu đề giao bài (tùy chọn)
            </label>
            <input
              id="assign-title-input"
              name="title"
              type="text"
              value={assignmentTitle}
              onChange={(e) => setAssignmentTitle(e.target.value)}
              className="min-h-12 rounded-xl border border-stone-400 px-3.5 py-2 text-stone-900"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="assign-due-input" className="text-sm font-bold text-stone-800">
              Hạn hoàn thành <span aria-hidden="true">*</span>
            </label>
            <input
              id="assign-due-input"
              name="dueLabel"
              type="text"
              required
              value={dueLabel}
              onChange={(e) => setDueLabel(e.target.value)}
              className="min-h-12 rounded-xl border border-stone-400 px-3.5 py-2 text-stone-900"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="assign-note-input" className="text-sm font-bold text-stone-800">
              Lời dặn của Giáo lý viên
            </label>
            <textarea
              id="assign-note-input"
              name="catechistNote"
              rows={3}
              value={catechistNote}
              onChange={(e) => setCatechistNote(e.target.value)}
              className="rounded-xl border border-stone-400 px-3.5 py-2 text-stone-900"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setAssignModalOpen(false)}
              className="min-h-11 rounded-xl border border-stone-300 px-4 py-2 text-sm font-bold text-stone-700"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="min-h-11 rounded-xl bg-amber-600 px-5 py-2 text-sm font-extrabold text-white hover:bg-amber-700"
            >
              Xác nhận giao bài
            </button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
}

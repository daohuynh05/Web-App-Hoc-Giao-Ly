"use client";

import React, { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, KeyRound, Mail, ShieldAlert, UserCheck } from "lucide-react";
import { SEED_PARISH_CLASSES } from "@tntt/core";
import { useLearner } from "@/lib/learner-store";
import { getSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase-browser";

export default function LoginPage() {
  const router = useRouter();
  const { profile, loginWithStudentPin, switchDemoProfile } = useLearner();
  const [activeTab, setActiveTab] = useState<"pin" | "adult">("pin");

  const pinTabId = useId();
  const adultTabId = useId();
  const pinFormTitleId = useId();
  const adultFormTitleId = useId();

  // Form Đoàn sinh (Mã đoàn sinh + PIN 4 số trên 1 ô input duy nhất theo chuẩn Modern Web Guidance)
  const [studentCode, setStudentCode] = useState("AN2-001");
  const [pin, setPin] = useState("1410");
  const [pinError, setPinError] = useState<string | null>(null);

  // Form Email Magic Link (Supabase Auth khi đã cấu hình biến môi trường)
  const [email, setEmail] = useState("");
  const [emailStatus, setEmailStatus] = useState<string | null>(null);
  const [isSendingMagicLink, setIsSendingMagicLink] = useState(false);

  const supabaseReady = isSupabaseConfigured();

  const handlePinSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!/^\d{4}$/.test(pin.trim())) {
      setPinError("Vui lòng nhập đúng 4 chữ số mã PIN do Giáo lý viên cấp.");
      return;
    }
    const res = loginWithStudentPin(studentCode, pin);
    if (!res.ok) {
      setPinError(res.error ?? "Đăng nhập không thành công.");
      return;
    }
    setPinError(null);
    router.push("/hoc");
  };

  const handleEmailMagicLink = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const client = getSupabaseBrowserClient();
    if (!client) {
      setEmailStatus(
        "Chưa điền NEXT_PUBLIC_SUPABASE_URL trong .env.local nên bạn có thể chọn nhanh chế độ Dùng thử Huynh trưởng / Học viên bên dưới!"
      );
      return;
    }
    setIsSendingMagicLink(true);
    const { error } = await client.auth.signInWithOtp({
      email: email.trim(),
      options: {
        emailRedirectTo: `${window.location.origin}/hoc`,
      },
    });
    setIsSendingMagicLink(false);
    if (error) {
      setEmailStatus(`Lỗi gửi link đăng nhập: ${error.message}`);
    } else {
      setEmailStatus("Đã gửi liên kết đăng nhập vào hộp thư email của bạn!");
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-2xl font-extrabold text-stone-900">
              Đăng nhập &amp; Chọn Vai Trò
            </h1>
            <p className="mt-1 text-sm text-stone-600">
              Hỗ trợ thiếu nhi không có email (qua Mã đoàn sinh + PIN) và người tự học / Giáo lý
              viên.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Đang dùng: {profile.saintName}</span>
          </span>
        </div>

        {/* Accessible Tablist tuân thủ Modern Web Guidance */}
        <div
          role="tablist"
          aria-label="Phương thức đăng nhập"
          className="tntt-tablist mt-6 border-b border-stone-200"
        >
          <button
            type="button"
            role="tab"
            id={pinTabId}
            aria-selected={activeTab === "pin"}
            onClick={() => setActiveTab("pin")}
            className="tntt-tab inline-flex items-center gap-2 px-4 py-3 text-sm font-bold text-stone-700"
          >
            <KeyRound className="h-4 w-4" aria-hidden="true" />
            <span>Đoàn sinh Thiếu nhi (Mã + PIN)</span>
          </button>

          <button
            type="button"
            role="tab"
            id={adultTabId}
            aria-selected={activeTab === "adult"}
            onClick={() => setActiveTab("adult")}
            className="tntt-tab inline-flex items-center gap-2 px-4 py-3 text-sm font-bold text-stone-700"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Giáo lý viên / Phụ huynh / Tự học</span>
          </button>
        </div>

        {/* TabPanel 1: Không đặt padding/border trên phần tử có thuộc tính hidden */}
        <div role="tabpanel" aria-labelledby={pinTabId} hidden={activeTab !== "pin"}>
          <div className="pt-6">
            <form
              aria-labelledby={pinFormTitleId}
              method="post"
              onSubmit={handlePinSubmit}
              className="space-y-5"
            >
              <h2 id={pinFormTitleId} className="text-base font-bold text-stone-900">
                Nhập thẻ Đoàn sinh do anh chị Giáo lý viên cấp
              </h2>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="student-code-input" className="text-sm font-bold text-stone-800">
                  Mã đoàn sinh <span aria-hidden="true">*</span>
                </label>
                <input
                  id="student-code-input"
                  name="studentCode"
                  type="text"
                  required
                  value={studentCode}
                  onChange={(e) => {
                    setStudentCode(e.target.value);
                    if (pinError) setPinError(null);
                  }}
                  autoComplete="username"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  aria-describedby="student-code-help"
                  className="min-h-12 rounded-xl border border-stone-400 px-3.5 py-2.5 text-stone-900"
                />
                <span id="student-code-help" className="text-xs text-stone-500">
                  Ví dụ: AN2-001 (Ấu Nhi 2) hoặc TN1-001 (Thiếu Nhi 1).
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="student-pin-input" className="text-sm font-bold text-stone-800">
                  Mã PIN (4 chữ số) <span aria-hidden="true">*</span>
                </label>
                <input
                  id="student-pin-input"
                  name="pin"
                  type="text"
                  inputMode="numeric"
                  pattern="\d{4}"
                  maxLength={4}
                  required
                  value={pin}
                  onChange={(e) => {
                    setPin(e.target.value);
                    if (pinError) setPinError(null);
                  }}
                  autoComplete="one-time-code"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="done"
                  aria-invalid={pinError ? "true" : undefined}
                  aria-describedby="student-pin-help"
                  className="min-h-12 max-w-48 rounded-xl border border-stone-400 px-3.5 py-2.5 font-mono text-lg tracking-widest text-stone-900"
                />
                <span id="student-pin-help" className="text-xs text-stone-500">
                  Nhập 4 chữ số liền nhau trên thẻ lớp của em.
                </span>
              </div>

              <div aria-live="polite">
                {pinError ? (
                  <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
                    {pinError}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-amber-600 px-6 py-3 text-base font-bold text-white shadow-sm transition hover:bg-amber-700 sm:w-auto"
              >
                Vào học ngay
              </button>
            </form>

            {/* Gợi ý tài khoản mẫu để test nhanh */}
            <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-amber-900">
                Thẻ đoàn sinh mẫu có sẵn để bạn bấm thử nhanh
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {SEED_PARISH_CLASSES.flatMap((c) =>
                  c.students.slice(0, 2).map((s) => ({ cls: c, student: s }))
                ).map(({ cls, student }) => (
                  <button
                    key={student.id}
                    type="button"
                    onClick={() => {
                      setStudentCode(student.studentCode);
                      setPin(student.pinDemo);
                      setPinError(null);
                    }}
                    className="flex items-center justify-between rounded-xl border border-amber-200 bg-white px-3.5 py-2.5 text-left text-xs transition hover:border-amber-400"
                  >
                    <span>
                      <strong className="block text-stone-900">
                        {student.saintName} {student.fullName}
                      </strong>
                      <span className="text-stone-500">{cls.name}</span>
                    </span>
                    <span className="rounded-lg bg-amber-100 px-2 py-1 font-mono font-bold text-amber-950">
                      {student.studentCode} · {student.pinDemo}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* TabPanel 2: GLV / Phụ huynh / Tự học */}
        <div role="tabpanel" aria-labelledby={adultTabId} hidden={activeTab !== "adult"}>
          <div className="space-y-6 pt-6">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4">
              <p className="text-sm font-bold text-sky-950">
                Chuyển nhanh vai trò trải nghiệm (Local Demo 0đ)
              </p>
              <p className="mt-1 text-xs text-sky-900">
                Bạn có thể đổi sang vai trò Huynh trưởng / Quản trị Xứ đoàn để thử giao bài tập,
                trình chiếu máy chiếu và duyệt bài trong CMS ngay mà chưa cần nối Supabase.
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    switchDemoProfile("catechist_admin");
                    router.push("/lop");
                  }}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-sky-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-sky-800"
                >
                  <UserCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Dùng vai trò Giáo lý viên / Quản trị Xứ</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    switchDemoProfile("guest_learner");
                    router.push("/hoc");
                  }}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-bold text-stone-800 transition hover:bg-stone-50"
                >
                  <span>Học thử ẩn danh (Như Duolingo)</span>
                </button>
              </div>
            </div>

            <form
              aria-labelledby={adultFormTitleId}
              method="post"
              onSubmit={handleEmailMagicLink}
              className="space-y-4 border-t border-stone-200 pt-5"
            >
              <div className="flex items-center justify-between">
                <h2 id={adultFormTitleId} className="text-base font-bold text-stone-900">
                  Đăng nhập Supabase Auth (Email Magic Link)
                </h2>
                <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-600">
                  {supabaseReady ? "Đã kết nối Supabase" : "Chờ cấu hình .env"}
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="adult-email-input" className="text-sm font-bold text-stone-800">
                  Địa chỉ Email <span aria-hidden="true">*</span>
                </label>
                <input
                  id="adult-email-input"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  className="min-h-12 rounded-xl border border-stone-400 px-3.5 py-2.5 text-stone-900"
                />
              </div>

              <div role="status" aria-live="polite">
                {emailStatus ? (
                  <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-950">
                    {emailStatus}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                disabled={isSendingMagicLink}
                className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-stone-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-stone-800 disabled:opacity-60"
              >
                {isSendingMagicLink ? "Đang gửi liên kết..." : "Nhận liên kết đăng nhập qua Email"}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-8 flex items-start gap-2.5 rounded-2xl border border-stone-200 bg-stone-50 p-4 text-xs text-stone-600">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          <p>
            <strong>Bảo vệ dữ liệu trẻ em:</strong> Tài khoản đoàn sinh chỉ lưu Tên Thánh, Họ tên,
            Lớp và Mã học tập; không thu thập số điện thoại, địa chỉ riêng hay tính năng nhắn tin
            với người lạ. Phụ huynh xác nhận đồng ý thông qua Giáo lý viên phụ trách lớp.
          </p>
        </div>
      </div>
    </div>
  );
}

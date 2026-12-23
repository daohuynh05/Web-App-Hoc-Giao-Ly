"use client";

import React, { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, BookOpen, IdCard, Mail, ShieldCheck, UserCheck } from "lucide-react";
import { SITE_CONFIG } from "@tntt/core";
import { useLearner } from "@/lib/learner-store";
import { getSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase-browser";
import { TnttAvatar } from "@/components/tntt-avatar";

const FAMILY_PROFILES = [
  {
    saintName: "Têrêsa",
    shortName: "Têrêsa Minh Châu",
    subtitle: "Ấu Nhi 2 · GX Tân Bình",
    code: "AN2-001",
    pin: "1410",
    division: "au_nhi" as const,
  },
  {
    saintName: "Phaolô",
    shortName: "Phaolô Minh Khôi",
    subtitle: "Thiếu Nhi 1 · GX Tân Bình",
    code: "TN1-001",
    pin: "2906",
    division: "thieu_nhi" as const,
  },
];

export default function LoginPage() {
  const router = useRouter();
  const { profile, loginWithStudentPin, switchDemoProfile } = useLearner();
  const [activeTab, setActiveTab] = useState<"pin" | "adult">("pin");

  const pinTabId = useId();
  const adultTabId = useId();

  const [studentCode, setStudentCode] = useState("AN2-001");
  const [pin, setPin] = useState("1410");
  const [pinError, setPinError] = useState<string | null>(null);

  const [email, setEmail] = useState("");
  const [emailStatus, setEmailStatus] = useState<string | null>(null);
  const [isSendingMagicLink, setIsSendingMagicLink] = useState(false);

  const supabaseReady = isSupabaseConfigured();

  const handlePinSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!/^\d{4}$/.test(pin.trim())) {
      setPinError("Vui lòng nhập đúng 4 chữ số mã PIN trên thẻ Giáo lý của em.");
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
        "Chưa cấu hình NEXT_PUBLIC_SUPABASE_URL trong .env.local — bạn có thể bấm chọn nhanh vai trò Giáo lý viên hoặc Học thử tự do bên dưới!"
      );
      return;
    }
    setIsSendingMagicLink(true);
    const { error } = await client.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: `${window.location.origin}/hoc` },
    });
    setIsSendingMagicLink(false);
    setEmailStatus(
      error
        ? `Lỗi gửi liên kết: ${error.message}`
        : "Đã gửi liên kết đăng nhập vào hộp thư Email của bạn!"
    );
  };

  return (
    <div className="rounded-[28px] bg-white p-4 sm:p-6 shadow-focal grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* CỘT TRÁI (6 cols): TRANH ĐOÀN SINH + LỜI CHÚA TRONG NGÀY + ĐỔI NHANH GIA ĐÌNH */}
      <section className="lg:col-span-6 rounded-[22px] bg-eucharist-cream/75 p-5 sm:p-6 flex flex-col justify-between gap-5">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img
              src="/assets/logo-emblem.jpg"
              alt=""
              width={44}
              height={44}
              className="h-11 w-11 rounded-full bg-white p-0.5 object-cover shadow-2xs"
            />
            <div>
              <p className="text-base font-extrabold text-ink-primary">{SITE_CONFIG.name}</p>
              <p className="text-xs font-semibold text-eucharist-amber-text">
                Thiếu Nhi Thánh Thể · Học Giáo Lý Vui Mỗi Ngày
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-[20px] bg-white p-1.5 shadow-ambient">
            <img
              src="/assets/hero-tntt.jpg"
              alt="Đoàn sinh Thiếu Nhi Thánh Thể cùng nhau đến nhà thờ Giáo xứ"
              className="aspect-video w-full rounded-[15px] object-cover"
            />
          </div>

          <p className="text-center text-xs font-extrabold text-brand-purple">
            {SITE_CONFIG.motto}
          </p>

          {/* Lời Chúa trong ngày lấp khoảng trống hài hòa */}
          <div className="rounded-[18px] bg-white/85 p-4 space-y-1">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wide text-eucharist-amber-text">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Lời Chúa Hôm Nay · Máccô 10,14</span>
            </span>
            <p className="text-xs leading-relaxed font-semibold text-ink-primary">
              «Hãy cứ để trẻ em đến với Thầy, đừng ngăn cấm chúng, vì Nước Thiên Chúa là của những
              ai giống như chúng.»
            </p>
          </div>
        </div>

        {/* Hộp Đổi nhanh học viên trên thiết bị gia đình */}
        <div className="rounded-[18px] bg-white p-4 shadow-2xs space-y-2.5">
          <p className="text-xs font-extrabold text-ink-primary">
            Đổi nhanh học viên trên thiết bị gia đình
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {FAMILY_PROFILES.map((fp) => {
              const active = profile.studentCode === fp.code;
              return (
                <button
                  key={fp.code}
                  type="button"
                  onClick={() => {
                    loginWithStudentPin(fp.code, fp.pin);
                    router.push("/hoc");
                  }}
                  className={`flex items-center gap-2.5 rounded-[14px] p-2.5 text-left transition ${
                    active
                      ? "bg-mint-surface ring-2 ring-mint-accent"
                      : "bg-surface-low hover:bg-lavender-mist"
                  }`}
                >
                  <TnttAvatar seed={fp.code} division={fp.division} size={40} />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-extrabold text-ink-primary">
                      {fp.shortName}
                    </p>
                    <p className="truncate text-[11px] font-semibold text-mint-accent">
                      {fp.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* CỘT PHẢI (6 cols): FORM ĐĂNG NHẬP THẺ PIN / GLV & PHỤ HUYNH */}
      <section className="lg:col-span-6 flex flex-col justify-center p-2 sm:p-6">
        <div className="mx-auto w-full max-w-md rounded-[24px] bg-white p-5 sm:p-7 ring-1 ring-outline-ghost shadow-ambient space-y-5">
          <div>
            <h1 className="text-2xl font-extrabold text-ink-primary">Chào mừng em trở lại!</h1>
            <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
              Nhập Mã đoàn sinh và Mã PIN 4 chữ số trên thẻ học Giáo lý để tiếp tục hành trình.
            </p>
          </div>

          {/* Pill Tablist */}
          <div
            role="tablist"
            aria-label="Chọn đối tượng đăng nhập"
            className="grid grid-cols-2 gap-1 rounded-full bg-lavender-mist p-1"
          >
            <button
              id={pinTabId}
              type="button"
              role="tab"
              aria-selected={activeTab === "pin"}
              onClick={() => setActiveTab("pin")}
              className={`inline-flex h-11 items-center justify-center gap-1.5 rounded-full px-3 text-xs transition ${
                activeTab === "pin"
                  ? "bg-brand-purple text-white font-bold shadow-2xs"
                  : "text-ink-secondary font-semibold hover:text-ink-primary"
              }`}
            >
              <IdCard className="h-4 w-4" aria-hidden="true" />
              <span>Đoàn sinh (Mã + PIN)</span>
            </button>

            <button
              id={adultTabId}
              type="button"
              role="tab"
              aria-selected={activeTab === "adult"}
              onClick={() => setActiveTab("adult")}
              className={`inline-flex h-11 items-center justify-center gap-1.5 rounded-full px-3 text-xs transition ${
                activeTab === "adult"
                  ? "bg-brand-purple text-white font-bold shadow-2xs"
                  : "text-ink-secondary font-semibold hover:text-ink-primary"
              }`}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Giáo lý viên / Phụ huynh</span>
            </button>
          </div>

          {/* PANEL 1: ĐOÀN SINH MÃ + PIN */}
          <div role="tabpanel" aria-labelledby={pinTabId} hidden={activeTab !== "pin"}>
            <form method="post" onSubmit={handlePinSubmit} className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="pin-student-code" className="text-xs font-bold text-ink-primary">
                  Mã đoàn sinh <span aria-hidden="true">*</span>
                </label>
                <input
                  id="pin-student-code"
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
                  className="h-12 rounded-[14px] bg-surface-low px-4 font-mono text-sm font-bold text-ink-primary ring-1 ring-outline-ghost focus:bg-white focus:ring-2 focus:ring-brand-purple"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="pin-code-input" className="text-xs font-bold text-ink-primary">
                  Mã PIN (4 chữ số) <span aria-hidden="true">*</span>
                </label>
                <input
                  id="pin-code-input"
                  name="pin"
                  type="password"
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
                  enterKeyHint="done"
                  aria-invalid={pinError ? "true" : undefined}
                  className="h-12 rounded-[14px] bg-surface-low px-4 font-mono text-lg tracking-widest text-ink-primary ring-1 ring-outline-ghost focus:bg-white focus:ring-2 focus:ring-brand-purple"
                />
              </div>

              <div aria-live="polite">
                {pinError ? (
                  <p className="rounded-xl bg-eucharist-cream px-3.5 py-2.5 text-xs font-bold text-eucharist-amber-text">
                    {pinError}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-purple px-6 text-sm font-bold text-white shadow-ambient transition hover:bg-brand-purple-dark"
              >
                <span>Vào học ngay</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  switchDemoProfile("guest_learner");
                  router.push("/hoc");
                }}
                className="w-full py-1.5 text-center text-xs font-bold text-brand-purple hover:underline"
              >
                Học thử tự do không cần tài khoản
              </button>
            </form>
          </div>

          {/* PANEL 2: GIÁO LÝ VIÊN / PHỤ HUYNH */}
          <div role="tabpanel" aria-labelledby={adultTabId} hidden={activeTab !== "adult"}>
            <div className="space-y-4">
              <div className="rounded-[16px] bg-lavender-mist p-3.5 space-y-2.5">
                <p className="text-xs font-bold text-ink-primary">
                  Vào nhanh vai trò Huynh trưởng / Quản trị Xứ đoàn (Demo 0đ)
                </p>
                <button
                  type="button"
                  onClick={() => {
                    switchDemoProfile("catechist_admin");
                    router.push("/lop");
                  }}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand-purple px-4 text-xs font-bold text-white hover:bg-brand-purple-dark"
                >
                  <UserCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Đăng nhập Giáo lý viên (Trưởng Maria)</span>
                </button>
              </div>

              <form method="post" onSubmit={handleEmailMagicLink} className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="adult-email" className="font-bold text-ink-primary">
                    Email Supabase Magic Link
                  </label>
                  <span className="text-[11px] text-ink-secondary">
                    {supabaseReady ? "Đã nối Supabase" : "Chờ .env"}
                  </span>
                </div>
                <input
                  id="adult-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="huynhtruong@giaoxu.vn"
                  className="h-11 w-full rounded-[14px] bg-surface-low px-3.5 text-sm ring-1 ring-outline-ghost"
                />
                {emailStatus ? (
                  <p className="rounded-xl bg-eucharist-cream p-3 text-xs font-semibold text-eucharist-amber-text">
                    {emailStatus}
                  </p>
                ) : null}
                <button
                  type="submit"
                  disabled={isSendingMagicLink}
                  className="inline-flex h-11 w-full items-center justify-center rounded-full bg-surface-low text-xs font-bold text-ink-primary ring-1 ring-outline-ghost hover:bg-lavender-mist"
                >
                  {isSendingMagicLink ? "Đang gửi..." : "Gửi liên kết đăng nhập qua Email"}
                </button>
              </form>
            </div>
          </div>

          {/* Nhãn bảo vệ dữ liệu trẻ em */}
          <div className="flex items-center justify-center gap-1.5 rounded-full bg-mint-surface px-4 py-2 text-xs font-bold text-mint-accent">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Thu thập dữ liệu tối thiểu · An toàn cho trẻ em</span>
          </div>
        </div>
      </section>
    </div>
  );
}

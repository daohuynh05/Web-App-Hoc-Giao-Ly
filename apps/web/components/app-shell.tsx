"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Compass,
  HelpCircle,
  ShieldCheck,
  Shirt,
  Users,
} from "lucide-react";
import { SITE_CONFIG } from "@tntt/core";
import { ModalDialog } from "@tntt/ui";
import { useLearner } from "@/lib/learner-store";

const PRIMARY_NAV = [
  { href: "/hoc", label: "Tự học", icon: Compass },
  { href: "/lop", label: "Giáo xứ", icon: Users },
  { href: "/avatar", label: "Tủ đồ", icon: Shirt },
  { href: "/kinh-nguyen", label: "Kinh nguyện", icon: BookOpen },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { dueReviewItems } = useLearner();
  const [helpOpen, setHelpOpen] = useState(false);

  // Chế độ máy chiếu toàn màn hình nền tối: không bọc khung tím
  if (pathname?.startsWith("/lop/trinh-chieu")) {
    return <main className="min-h-dvh">{children}</main>;
  }

  // Màn hình Đăng nhập Thẻ PIN & Gia đình: khung tím bọc trực tiếp card split 2 cột
  if (pathname === "/dang-nhap") {
    return (
      <div className="min-h-dvh bg-brand-purple p-3 sm:p-5 flex items-center justify-center">
        <main className="w-full max-w-[1240px]">{children}</main>
      </div>
    );
  }

  const isAdminActive = pathname === "/quan-tri" || pathname?.startsWith("/quan-tri/");

  return (
    <div className="min-h-dvh bg-brand-purple p-2 sm:p-3 flex flex-col lg:flex-row items-stretch gap-2.5 pb-20 lg:pb-3">
      {/* Thanh điều hướng dọc Tím Royal Purple bên trái (Desktop lg+) */}
      <aside className="hidden lg:flex lg:w-20 shrink-0 flex-col items-center justify-between py-4 text-white sticky top-3 h-[calc(100dvh-1.5rem)]">
        <div className="flex flex-col items-center gap-5">
          {/* Biểu tượng Chén Thánh & Thánh Giá */}
          <Link
            href="/"
            aria-label={SITE_CONFIG.name}
            title={SITE_CONFIG.name}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand-purple shadow-ambient transition-transform duration-150 hover:scale-105 overflow-hidden p-1"
          >
            <img
              src="/assets/logo-emblem.jpg"
              alt=""
              width={44}
              height={44}
              className="h-full w-full rounded-full object-cover"
            />
          </Link>

          <nav aria-label="Điều hướng chính" className="flex flex-col items-center gap-2">
            {PRIMARY_NAV.map((item) => {
              const Icon = item.icon;
              const isCurrent =
                pathname === item.href ||
                pathname?.startsWith(`${item.href}/`) ||
                (item.href === "/kinh-nguyen" && pathname?.startsWith("/hoc/on-tap"));
              const showDueDot =
                item.href === "/kinh-nguyen" && dueReviewItems.length > 0;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`relative flex w-16 min-h-14 flex-col items-center justify-center gap-1 rounded-[18px] px-1.5 py-2 text-center transition-all duration-150 ${
                    isCurrent
                      ? "bg-white text-brand-purple font-bold shadow-ambient"
                      : "text-white/85 hover:bg-white/12 hover:text-white font-semibold"
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  <span className="text-[11px] leading-tight">{item.label}</span>
                  {showDueDot ? (
                    <span
                      title={`${dueReviewItems.length} câu cần ôn tập`}
                      className="absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-eucharist-gold-bright px-1 text-[10px] font-extrabold text-ink-primary"
                    >
                      {dueReviewItems.length}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Cụm công cụ Quản trị GLV / Cha Tuyên úy & Trợ giúp ở đáy thanh Tím */}
        <div className="flex flex-col items-center gap-3">
          <div className="h-px w-8 bg-white/20" aria-hidden="true" />

          <Link
            href="/quan-tri"
            aria-current={isAdminActive ? "page" : undefined}
            className={`flex w-16 min-h-13 flex-col items-center justify-center gap-1 rounded-[18px] px-1.5 py-2 text-center transition-all duration-150 ${
              isAdminActive
                ? "bg-white text-brand-purple font-bold shadow-ambient"
                : "text-white/80 hover:bg-white/12 hover:text-white font-semibold"
            }`}
          >
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            <span className="text-[11px] leading-tight">Quản trị</span>
          </Link>

          <button
            type="button"
            onClick={() => setHelpOpen(true)}
            aria-label="Hướng dẫn & Bảo vệ dữ liệu thiếu nhi"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-purple-dark text-white/90 transition hover:bg-brand-purple-dark/80 hover:text-white"
          >
            <HelpCircle className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </aside>

      {/* Khung bàn làm việc màu Trắng bo tròn 28px theo đúng DESIGN.md */}
      <main className="flex-1 min-w-0 rounded-[24px] sm:rounded-[28px] bg-white text-ink-primary shadow-ambient overflow-x-clip">
        {children}
      </main>

      {/* Thanh điều hướng đáy trên Điện thoại / Tablet dọc (< lg) */}
      <nav
        aria-label="Điều hướng di động"
        className="fixed inset-x-2 bottom-2 z-40 flex lg:hidden items-center justify-around rounded-2xl bg-brand-purple-dark/95 px-2 py-1.5 text-white shadow-focal backdrop-blur"
      >
        {PRIMARY_NAV.map((item) => {
          const Icon = item.icon;
          const isCurrent =
            pathname === item.href ||
            pathname?.startsWith(`${item.href}/`) ||
            (item.href === "/kinh-nguyen" && pathname?.startsWith("/hoc/on-tap"));
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent ? "page" : undefined}
              className={`flex min-h-12 min-w-14 flex-col items-center justify-center gap-0.5 rounded-xl px-2.5 py-1 text-[11px] transition ${
                isCurrent
                  ? "bg-white text-brand-purple font-bold"
                  : "text-white/85 font-medium"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
        <Link
          href="/quan-tri"
          aria-current={isAdminActive ? "page" : undefined}
          className={`flex min-h-12 min-w-14 flex-col items-center justify-center gap-0.5 rounded-xl px-2.5 py-1 text-[11px] transition ${
            isAdminActive
              ? "bg-white text-brand-purple font-bold"
              : "text-white/80 font-medium"
          }`}
        >
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          <span>Quản trị</span>
        </Link>
      </nav>

      {/* Hộp thoại Trợ giúp & Quyền riêng tư trẻ em */}
      <ModalDialog
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        title={`${SITE_CONFIG.name} · Hướng Dẫn Nhanh`}
      >
        <div className="space-y-3 text-sm text-ink-secondary">
          <p className="font-semibold text-ink-primary">{SITE_CONFIG.motto}</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong>Tự học:</strong> Đi theo từng chặng bài học có Video hoạt họa, Lời Chúa đọc to
              Tiếng Việt và câu đố nhận XP.
            </li>
            <li>
              <strong>Giáo xứ:</strong> Xem bài tập tuần do Huynh trưởng giao, in thẻ Mã đoàn sinh +
              PIN 4 số và mở Máy chiếu tại lớp.
            </li>
            <li>
              <strong>Tủ đồ:</strong> Phối khăn quàng 5 ngành TNTT, mũ Ca-lô, phụ kiện kiểu Notion và
              tải ảnh thẻ PNG/SVG.
            </li>
            <li>
              <strong>Kinh nguyện:</strong> Nghe đọc kinh mẫu chậm rãi, dâng Bó Hoa Thiêng mỗi ngày
              và ôn tập ngắt quãng 1–3–7 ngày.
            </li>
          </ul>
          <p className="rounded-xl bg-lavender-mist p-3 text-xs">
            Thiết kế tuân thủ nguyên tắc thu thập dữ liệu tối thiểu cho trẻ em (Nghị định
            13/2023/NĐ-CP &amp; Luật Bảo vệ dữ liệu cá nhân). Nội dung Giáo lý đi qua quy trình Linh
            mục Tuyên úy / Ban Giáo lý duyệt trước khi xuất bản.
          </p>
        </div>
      </ModalDialog>
    </div>
  );
}

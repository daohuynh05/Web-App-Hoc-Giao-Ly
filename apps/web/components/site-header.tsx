"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Church, Cross, Flame, Settings, Sparkles, UserCircle2 } from "lucide-react";
import { SITE_CONFIG } from "@tntt/core";
import { useLearner } from "@/lib/learner-store";

const NAV_ITEMS = [
  { href: "/hoc", label: "Tự học (Lộ trình)", icon: BookOpen },
  { href: "/lop", label: "Lớp Giáo xứ", icon: Church },
  { href: "/quan-tri", label: "Soạn & Duyệt bài", icon: Settings },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const { xpTotal, streakDays, profile, dueReviewItems } = useLearner();

  // Ẩn thanh header đầy đủ khi đang ở chế độ máy chiếu trên lớp để màn hình rộng tối đa
  if (pathname?.startsWith("/lop/trinh-chieu")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-30 border-b border-amber-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 rounded-xl px-1 py-1 text-stone-900 transition hover:opacity-90"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-white shadow-sm"
          >
            <Cross className="h-5 w-5" />
          </span>
          <span className="flex flex-col">
            <span className="text-base font-extrabold tracking-tight text-stone-900">
              {SITE_CONFIG.name}
            </span>
            <span className="text-xs font-medium text-amber-800">
              Thiếu Nhi Thánh Thể · Đa Giáo Xứ
            </span>
          </span>
        </Link>

        <nav aria-label="Điều hướng chính" className="order-3 w-full md:order-2 md:w-auto">
          <ul className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isCurrent =
                pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <li key={item.href} className="shrink-0">
                  <Link
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className="nav-link inline-flex min-h-11 items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold text-stone-700 transition hover:bg-amber-50 hover:text-amber-950"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{item.label}</span>
                    {item.href === "/hoc" && dueReviewItems.length > 0 ? (
                      <span
                        title="Số câu hỏi cần ôn tập hôm nay"
                        className="rounded-full bg-amber-600 px-2 py-0.5 text-xs font-bold text-white"
                      >
                        {dueReviewItems.length}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="order-2 flex items-center gap-2 md:order-3">
          <div
            title="Chuỗi ngày học liên tiếp"
            className="inline-flex items-center gap-1 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-800"
          >
            <Flame className="h-4 w-4 text-orange-600" aria-hidden="true" />
            <span>{streakDays} ngày</span>
          </div>

          <div
            title="Tổng điểm kinh nghiệm Giáo lý"
            className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900"
          >
            <Sparkles className="h-4 w-4 text-amber-600" aria-hidden="true" />
            <span>{xpTotal} XP</span>
          </div>

          <Link
            href="/dang-nhap"
            aria-current={pathname === "/dang-nhap" ? "page" : undefined}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-stone-800 transition hover:border-amber-300 hover:bg-amber-50"
          >
            <UserCircle2 className="h-4 w-4 text-amber-700" aria-hidden="true" />
            <span className="max-w-32 truncate">
              {profile.saintName} {profile.studentCode ? `(${profile.studentCode})` : ""}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}

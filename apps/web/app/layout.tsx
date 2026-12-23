import type { Metadata } from "next";
import { SITE_CONFIG } from "@tntt/core";
import { LearnerProvider } from "@/lib/learner-store";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} – Học Giáo Lý & Video Thiếu Nhi Thánh Thể`,
    template: `%s · ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="min-h-dvh flex flex-col antialiased">
        <LearnerProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-stone-200 bg-white py-8 text-sm text-stone-600">
            <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 md:flex-row md:items-center">
              <div>
                <p className="font-bold text-stone-900">{SITE_CONFIG.name}</p>
                <p className="mt-1 text-xs text-amber-900">{SITE_CONFIG.motto}</p>
              </div>
              <p className="max-w-md text-xs text-stone-500">
                Thiết kế tuân thủ nguyên tắc thu thập dữ liệu tối thiểu cho trẻ em (Nghị định
                13/2023/NĐ-CP &amp; Luật Bảo vệ dữ liệu cá nhân). Nội dung Giáo lý cần được Linh
                mục Tuyên úy / Ban Giáo lý duyệt trước khi xuất bản.
              </p>
            </div>
          </footer>
        </LearnerProvider>
      </body>
    </html>
  );
}

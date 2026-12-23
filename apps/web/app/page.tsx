import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  Church,
  MonitorPlay,
  Repeat,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  SEED_LEARNING_PATHS,
  SEED_PARISHES,
  SITE_CONFIG,
  TNTT_DIVISIONS,
  type TnttDivision,
} from "@tntt/core";
import { DivisionBadge } from "@tntt/ui";

const FEATURED_DIVISIONS: TnttDivision[] = [
  "chien_con",
  "au_nhi",
  "thieu_nhi",
  "nghia_si",
  "hiep_si",
];

export default function HomePage() {
  return (
    <div className="pb-16">
      {/* Hero */}
      <section className="border-b border-amber-200/70 bg-gradient-to-b from-amber-50 via-amber-50/40 to-transparent py-12 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-white px-3.5 py-1.5 text-xs font-bold text-amber-900 shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
            <span>Một nền tảng · Hai module · Sẵn sàng cho Đa Giáo Xứ</span>
          </div>

          <h1 className="mt-5 max-w-3xl text-3xl font-extrabold tracking-tight text-stone-900 sm:text-5xl">
            Học Giáo Lý &amp; Kinh Thánh qua{" "}
            <span className="text-amber-700">Video Hoạt Họa Tương Tác</span> cho Thiếu Nhi Thánh
            Thể
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-700 sm:text-lg">
            Kết hợp lộ trình tự học từng bước kiểu Duolingo ở nhà với không gian quản lý lớp, giao
            bài tập và trình chiếu máy chiếu tại Giáo xứ cho các anh chị Huynh trưởng – Giáo lý
            viên.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/hoc"
              className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-amber-600 px-6 py-3 text-base font-bold text-white shadow-md transition hover:bg-amber-700"
            >
              <span>Bắt đầu Lộ trình Tự học</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>

            <Link
              href="/lop"
              className="inline-flex min-h-12 items-center gap-2 rounded-2xl border-2 border-stone-300 bg-white px-6 py-3 text-base font-bold text-stone-800 transition hover:border-amber-400 hover:bg-amber-50"
            >
              <Church className="h-5 w-5 text-amber-700" aria-hidden="true" />
              <span>Vào Không gian Lớp Giáo xứ</span>
            </Link>

            <Link
              href="/dang-nhap"
              className="inline-flex min-h-12 items-center rounded-2xl px-4 py-3 text-sm font-bold text-amber-900 underline-offset-4 hover:underline"
            >
              Đăng nhập Đoàn sinh bằng Mã PIN
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            {FEATURED_DIVISIONS.map((divId) => (
              <DivisionBadge key={divId} division={divId} showAge />
            ))}
          </div>
        </div>
      </section>

      {/* 2 Modules Overview */}
      <section className="mx-auto mt-12 max-w-6xl px-4">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-3xl border border-amber-200 bg-white p-6 shadow-xs sm:p-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                Module A · /hoc
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-stone-900">
                Lộ trình Tự học kiểu Duolingo
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Học ngay không cần tạo tài khoản phức tạp. Mỗi bài dài 5–7 phút gồm video hoạt họa
                Kinh Thánh, thẻ ghi nhớ Lời Chúa có giọng đọc Tiếng Việt, câu hỏi tương tác đa dạng
                và lịch ôn tập lặp lại ngắt quãng 1–3–7 ngày.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-stone-700">
                <li className="flex items-center gap-2">
                  <BookOpenCheck className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                  <span>{SEED_LEARNING_PATHS.length} lộ trình mẫu đã tích hợp sẵn dữ liệu</span>
                </li>
                <li className="flex items-center gap-2">
                  <Repeat className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                  <span>Không trừ tim gây áp lực cho trẻ nhỏ; tự động nhắc ôn câu làm sai</span>
                </li>
              </ul>
            </div>
            <div className="mt-6">
              <Link
                href="/hoc"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-100 px-4 py-2.5 text-sm font-bold text-amber-950 transition hover:bg-amber-200"
              >
                <span>Khám phá bản đồ lộ trình</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-sky-200 bg-white p-6 shadow-xs sm:p-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-900">
                Module B · /lop &amp; /quan-tri
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-stone-900">
                Lớp Giáo xứ, Giao bài &amp; Trình chiếu tại lớp
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Cô lập dữ liệu đa Giáo xứ bằng Postgres RLS. Giáo lý viên cấp thẻ Mã đoàn sinh +
                PIN 4 số cho các em, giao trực tiếp các bài trong Learning Path làm bài tập về nhà,
                và bật Chế độ Máy chiếu chữ lớn khi dạy tại phòng Giáo lý.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-stone-700">
                <li className="flex items-center gap-2">
                  <MonitorPlay className="h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
                  <span>Chế độ Trình chiếu trên lớp cho GLV lật từng bước &amp; mở đáp án</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
                  <span>Quy trình Linh mục / Ban Giáo lý duyệt bài trước khi xuất bản</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/lop"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-sky-100 px-4 py-2.5 text-sm font-bold text-sky-950 transition hover:bg-sky-200"
              >
                <span>Quản lý Lớp &amp; Đoàn sinh</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/quan-tri"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-stone-200 px-4 py-2.5 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
              >
                <span>CMS Soạn &amp; Duyệt bài</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-parish preview */}
      <section className="mx-auto mt-12 max-w-6xl px-4">
        <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold text-stone-900">
                Kiến trúc Đa Giáo Xứ ({SITE_CONFIG.shortName})
              </h2>
              <p className="mt-1 text-sm text-stone-600">
                Mỗi Xứ đoàn quản lý lớp và bài giảng riêng, đồng thời thừa hưởng kho học liệu chung
                toàn hệ thống.
              </p>
            </div>
            <Link
              href="/lop"
              className="text-sm font-bold text-amber-800 underline-offset-4 hover:underline"
            >
              Xem chi tiết các lớp mẫu →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {SEED_PARISHES.map((parish) => (
              <div
                key={parish.id}
                className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4"
              >
                <p className="text-xs font-semibold text-amber-800">{parish.dioceseName}</p>
                <h3 className="mt-1 text-base font-bold text-stone-900">{parish.parishName}</h3>
                <p className="text-sm font-medium text-stone-700">{parish.chapterName}</p>
                <p className="mt-3 text-xs text-stone-500">
                  {parish.classCount} lớp Giáo lý · {parish.studentCount} đoàn sinh
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-5">
            {FEATURED_DIVISIONS.map((divId) => {
              const d = TNTT_DIVISIONS[divId];
              return (
                <div
                  key={d.id}
                  className={`rounded-2xl border p-3.5 ${d.badgeBgClass} ${d.borderClass}`}
                >
                  <p className={`text-sm font-extrabold ${d.badgeTextClass}`}>{d.label}</p>
                  <p className="text-xs font-medium text-stone-700">
                    {d.scarfColorLabel} ({d.ageRange})
                  </p>
                  <p className="mt-1 text-xs text-stone-600">Châm ngôn: {d.motto}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

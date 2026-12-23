import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  KeyRound,
  MonitorPlay,
  ShieldCheck,
  Shirt,
  Sparkles,
  Users,
} from "lucide-react";
import {
  BADGE_CATALOG,
  SEED_PARISHES,
  SITE_CONFIG,
  TNTT_DIVISIONS,
  type TnttDivision,
} from "@tntt/core";
import { TnttAvatar } from "@/components/tntt-avatar";

const FEATURED_DIVISIONS: TnttDivision[] = [
  "chien_con",
  "au_nhi",
  "thieu_nhi",
  "nghia_si",
  "hiep_si",
];

const SHOWCASE_AVATARS = [
  { seed: "cc-teresa", label: "Chiên Con", division: "chien_con" as const, isCatechist: false },
  { seed: "an-toma", label: "Ấu Nhi", division: "au_nhi" as const, isCatechist: false },
  { seed: "tn-savio", label: "Thiếu Nhi", division: "thieu_nhi" as const, isCatechist: false },
  { seed: "ns-phaolo", label: "Nghĩa Sĩ", division: "nghia_si" as const, isCatechist: false },
  { seed: "hs-phero", label: "Hiệp Sĩ", division: "hiep_si" as const, isCatechist: false },
  { seed: "ht-maria", label: "Huynh Trưởng", division: "au_nhi" as const, isCatechist: true },
];

export default function HomePage() {
  return (
    <div className="p-5 sm:p-8 space-y-8">
      {/* Hero Banner đồng bộ Design System Royal Purple + Lavender Mist + Eucharistic Gold */}
      <section className="rounded-[24px] bg-lavender-mist p-6 sm:p-8 grid gap-7 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-brand-purple shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-eucharist-gold" aria-hidden="true" />
            <span>Nền tảng Giáo lý Thiếu Nhi Thánh Thể · Đa Giáo Xứ</span>
          </span>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-ink-primary leading-tight">
            {SITE_CONFIG.name} — Học Lời Chúa &amp; Giáo Lý Qua{" "}
            <span className="text-brand-purple">Video Hoạt Họa Tương Tác</span>
          </h1>

          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            Kết hợp bản đồ tự học từng chặng kiểu Duolingo ở nhà, sổ tay Kinh nguyện có giọng đọc
            Tiếng Việt, tủ đồ Avatar khăn ngành kiểu Notion và không gian quản lý Lớp Giáo xứ – Máy
            chiếu tại lớp.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/hoc"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-brand-purple px-6 text-sm font-bold text-white shadow-focal transition hover:-translate-y-0.5 hover:bg-brand-purple-dark"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Vào Bản đồ Tự học</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/lop"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-brand-purple ring-1 ring-outline-ghost transition hover:bg-brand-purple-soft"
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>Lớp Giáo xứ</span>
            </Link>

            <Link
              href="/dang-nhap"
              className="inline-flex h-12 items-center gap-1.5 rounded-full bg-eucharist-cream px-5 text-xs font-bold text-eucharist-amber-text transition hover:bg-eucharist-gold-bright/30"
            >
              <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Đăng nhập Thẻ PIN</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-[22px] bg-white p-2 shadow-focal">
            <img
              src="/assets/hero-tntt.jpg"
              alt="Đoàn sinh Thiếu Nhi Thánh Thể các ngành cùng đọc Kinh Thánh đến nhà thờ"
              className="aspect-video w-full rounded-[16px] object-cover"
            />
            <p className="px-2 pt-2.5 pb-1 text-center text-xs font-bold text-brand-purple">
              {SITE_CONFIG.motto}
            </p>
          </div>
        </div>
      </section>

      {/* Lối tắt 4 không gian cốt lõi + CMS */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            href: "/hoc",
            title: "Lộ trình Tự học",
            desc: "Bản đồ chặng học, video hoạt họa, câu đố Lời Chúa và mục tiêu XP hằng tuần.",
            bg: "bg-mint-surface",
            accent: "text-mint-accent",
            icon: Compass,
          },
          {
            href: "/lop",
            title: "Lớp Giáo xứ & Thẻ PIN",
            desc: "Giao bài tập tuần từ lộ trình, theo dõi sổ đoàn sinh và in thẻ PIN đầu năm.",
            bg: "bg-lavender-mist",
            accent: "text-brand-purple",
            icon: Users,
          },
          {
            href: "/avatar",
            title: "Tủ đồ & Avatar TNTT",
            desc: "Phối khăn quàng 5 ngành, mũ Ca-lô kiểu Notion và sưu tầm 6 huy hiệu 3D.",
            bg: "bg-eucharist-cream",
            accent: "text-eucharist-amber-text",
            icon: Shirt,
          },
          {
            href: "/kinh-nguyen",
            title: "Kinh nguyện & Ôn 1-3-7",
            desc: "Nghe đọc kinh mẫu chậm rãi, dâng Bó Hoa Thiêng và ôn tập ngắt quãng bền vững.",
            bg: "bg-surface-low",
            accent: "text-brand-purple",
            icon: BookOpen,
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.href}
              href={card.href}
              className={`rounded-[22px] ${card.bg} p-5 transition hover:-translate-y-0.5 shadow-ambient flex flex-col justify-between gap-3`}
            >
              <div className="space-y-2">
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full bg-white ${card.accent}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-base font-extrabold text-ink-primary">{card.title}</h2>
                <p className="text-xs leading-relaxed text-ink-secondary">{card.desc}</p>
              </div>
              <span className={`text-xs font-bold ${card.accent}`}>Mở ngay →</span>
            </Link>
          );
        })}
      </section>

      {/* Bento Trưng bày Bộ 6 Badge 3D & Avatar Khăn Ngành TNTT */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-[22px] bg-lavender-mist p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-ink-primary">
              Huy Hiệu 3D Khích Lệ Đoàn Sinh
            </h2>
            <Link href="/avatar" className="text-xs font-bold text-brand-purple hover:underline">
              Xem tủ đồ →
            </Link>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
            {BADGE_CATALOG.map((badge) => (
              <div
                key={badge.id}
                className="flex flex-col items-center rounded-[16px] bg-white p-2.5 text-center shadow-2xs"
              >
                <img
                  src={badge.imagePath}
                  alt={badge.title}
                  width={56}
                  height={56}
                  className="h-14 w-14 object-contain"
                />
                <span className="mt-1 line-clamp-2 text-[11px] font-bold leading-tight text-ink-primary">
                  {badge.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-[22px] bg-eucharist-cream p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-ink-primary">
              Avatar Notion × Khăn Ngành
            </h2>
            <Link
              href="/avatar"
              className="text-xs font-bold text-eucharist-amber-text hover:underline"
            >
              Tự phối đồ →
            </Link>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 gap-2.5">
            {SHOWCASE_AVATARS.map((a) => (
              <div
                key={a.seed}
                className="flex flex-col items-center rounded-[16px] bg-white p-2 text-center shadow-2xs"
              >
                <TnttAvatar
                  seed={a.seed}
                  division={a.division}
                  isCatechist={a.isCatechist}
                  size={48}
                />
                <span className="mt-1 text-[11px] font-bold text-ink-primary">{a.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hệ thống Đa Giáo Xứ & 5 Ngành TNTT */}
      <section className="rounded-[22px] bg-surface-low p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-ink-primary">
              Sẵn Sàng Cho Đa Giáo Xứ &amp; Kiểm Duyệt Tín Lý
            </h2>
            <p className="text-xs text-ink-secondary">
              Cô lập dữ liệu từng Xứ đoàn bằng Postgres RLS, hỗ trợ Chế độ Máy chiếu tại phòng Giáo
              lý và quy trình Linh mục Tuyên úy duyệt bài.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/quan-tri"
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-bold text-brand-purple ring-1 ring-outline-ghost hover:bg-brand-purple-soft"
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>CMS Kiểm duyệt</span>
            </Link>
            <Link
              href="/lop/trinh-chieu/kinh-lay-cha-loi-kinh-chua-giesu-day"
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-brand-purple px-4 text-xs font-bold text-white hover:bg-brand-purple-dark"
            >
              <MonitorPlay className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Thử Máy chiếu GLV</span>
            </Link>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {SEED_PARISHES.map((p) => (
            <div key={p.id} className="rounded-[18px] bg-white p-4 shadow-2xs">
              <p className="text-[11px] font-bold text-brand-purple">{p.dioceseName}</p>
              <h3 className="mt-0.5 text-sm font-extrabold text-ink-primary">{p.parishName}</h3>
              <p className="text-xs font-semibold text-ink-secondary">{p.chapterName}</p>
              <p className="mt-2 text-[11px] text-ink-secondary">
                {p.classCount} lớp Giáo lý · {p.studentCount} đoàn sinh
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-2.5 sm:grid-cols-5">
          {FEATURED_DIVISIONS.map((divId) => {
            const d = TNTT_DIVISIONS[divId];
            return (
              <div
                key={d.id}
                className={`rounded-[16px] border p-3 ${d.badgeBgClass} ${d.borderClass}`}
              >
                <p className={`text-xs font-extrabold ${d.badgeTextClass}`}>{d.label}</p>
                <p className="text-[11px] font-semibold text-ink-primary">
                  {d.scarfColorLabel} ({d.ageRange})
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

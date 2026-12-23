import type { BadgeDefinition, DivisionMeta, TnttDivision } from "./types";

export const SITE_CONFIG = {
  name: "Hành Trình Thánh Thể",
  shortName: "TNTT Edu",
  tagline: "Học Giáo lý & Kinh Thánh qua Video tương tác cho Thiếu Nhi Thánh Thể",
  motto: "Cầu Nguyện · Rước Lễ · Hy Sinh · Làm Việc Tông Đồ",
  version: "0.1.0-mvp",
} as const;

export const TNTT_DIVISIONS: Record<TnttDivision, DivisionMeta> = {
  chien_con: {
    id: "chien_con",
    label: "Chiên Con",
    ageRange: "6 – 8 tuổi",
    scarfColorLabel: "Khăn Hồng",
    motto: "Hiền Lành – Ngoan Ngoãn",
    badgeBgClass: "bg-pink-100",
    badgeTextClass: "text-pink-900",
    borderClass: "border-pink-300",
  },
  au_nhi: {
    id: "au_nhi",
    label: "Ấu Nhi",
    ageRange: "9 – 11 tuổi",
    scarfColorLabel: "Khăn Xanh Lá",
    motto: "Ngoan",
    badgeBgClass: "bg-emerald-100",
    badgeTextClass: "text-emerald-900",
    borderClass: "border-emerald-300",
  },
  thieu_nhi: {
    id: "thieu_nhi",
    label: "Thiếu Nhi",
    ageRange: "12 – 14 tuổi",
    scarfColorLabel: "Khăn Xanh Dương",
    motto: "Hy Sinh",
    badgeBgClass: "bg-sky-100",
    badgeTextClass: "text-sky-900",
    borderClass: "border-sky-300",
  },
  nghia_si: {
    id: "nghia_si",
    label: "Nghĩa Sĩ",
    ageRange: "15 – 17 tuổi",
    scarfColorLabel: "Khăn Vàng",
    motto: "Chinh Phục",
    badgeBgClass: "bg-amber-100",
    badgeTextClass: "text-amber-900",
    borderClass: "border-amber-300",
  },
  hiep_si: {
    id: "hiep_si",
    label: "Hiệp Sĩ",
    ageRange: "18+ tuổi",
    scarfColorLabel: "Khăn Nâu",
    motto: "Dấn Thân",
    badgeBgClass: "bg-stone-200",
    badgeTextClass: "text-stone-900",
    borderClass: "border-stone-400",
  },
  chung: {
    id: "chung",
    label: "Tự học chung",
    ageRange: "Mọi lứa tuổi",
    scarfColorLabel: "Kho chung",
    motto: "Học hỏi Lời Chúa mỗi ngày",
    badgeBgClass: "bg-indigo-100",
    badgeTextClass: "text-indigo-900",
    borderClass: "border-indigo-300",
  },
};

export const BADGE_CATALOG: BadgeDefinition[] = [
  {
    id: "ban-nho-thanh-the",
    title: "Bạn Nhỏ Thánh Thể",
    description: "Hoàn thành bài học Giáo lý đầu tiên trên hành trình.",
    iconSymbol: "🍞",
    minLessons: 1,
  },
  {
    id: "kien-tri-cau-nguyen",
    title: "Chuỗi Cầu Nguyện 3 Ngày",
    description: "Duy trì thói quen học Lời Chúa 3 ngày liên tiếp.",
    iconSymbol: "🕯️",
    minStreak: 3,
  },
  {
    id: "nguoi-gieo-loi-chua",
    title: "Người Gieo Lời Chúa",
    description: "Đạt từ 60 XP trở lên qua các bài học và câu hỏi ôn tập.",
    iconSymbol: "🌱",
    minXp: 60,
  },
  {
    id: "nha-thong-thai-kinh-thanh",
    title: "Khám Phá Sáng Thế",
    description: "Hoàn thành từ 4 bài học trở lên trong kho lộ trình.",
    iconSymbol: "📜",
    minLessons: 4,
  },
];

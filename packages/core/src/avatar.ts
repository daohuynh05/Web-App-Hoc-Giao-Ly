import type { TnttDivision } from "./types";

export type AvatarColorMode = "notion_ink" | "warm_color";

export type AvatarScarfId =
  | "chien_con" // Khăn Hồng (Chiên Con)
  | "au_nhi" // Khăn Xanh Lá (Ấu Nhi)
  | "thieu_nhi" // Khăn Xanh Dương (Thiếu Nhi)
  | "nghia_si" // Khăn Vàng (Nghĩa Sĩ)
  | "hiep_si" // Khăn Nâu (Hiệp Sĩ)
  | "huynh_truong" // Khăn Đỏ Viền Vàng (Huynh Trưởng / GLV)
  | "du_truong"; // Khăn Đỏ Tươi / Lễ Sinh

export type AvatarOutfitId =
  | "uniform_shirt" // Áo sơ mi trắng đồng phục TNTT + cầu vai
  | "camp_tshirt" // Áo thun Trại Hè Sa Mạc in Thánh Giá TNTT
  | "youth_hoodie" // Hoodie Xứ đoàn năng động
  | "altar_server"; // Phẩm phục Lễ sinh / Giúp lễ

export type AvatarHatId =
  | "none"
  | "calo_cap" // Mũ Ca-lô TNTT truyền thống
  | "camp_bucket" // Nón tai bèo đi trại Sa Mạc
  | "parish_cap" // Mũ lưỡi trai Xứ đoàn
  | "halo_bow"; // Bờm nơ / vòng hoa Chiên Con

export type AvatarHairId =
  | "short_neat"
  | "side_part"
  | "fluffy_curls"
  | "cute_bangs"
  | "bob_cut"
  | "twin_pigtails"
  | "ponytail"
  | "long_wave";

export type AvatarEyesId =
  | "happy_dots"
  | "smile_arc"
  | "starry"
  | "gentle"
  | "wink";

export type AvatarMouthId =
  | "warm_smile"
  | "big_grin"
  | "singing"
  | "gentle_cat"
  | "peaceful";

export type AvatarGlassesId =
  | "none"
  | "round_notion"
  | "square_frame"
  | "rosy_blush"
  | "bandaid_cheek";

export type AvatarAccessoryId =
  | "none"
  | "rosary" // Tràng Chuỗi Mân Côi
  | "pocket_bible" // Sách Kinh Thánh / Giáo lý
  | "whistle" // Còi Huynh trưởng đeo cổ
  | "ukulele" // Đàn Ukulele sinh hoạt vòng tròn
  | "prayer_candle"; // Nến cầu nguyện

export interface TnttAvatarConfig {
  colorMode: AvatarColorMode;
  bgTone: "cream" | "amber" | "sky" | "emerald" | "pink" | "lavender";
  skinTone: "notion_paper" | "fair_warm" | "honey" | "tan";
  scarf: AvatarScarfId;
  outfit: AvatarOutfitId;
  hat: AvatarHatId;
  hair: AvatarHairId;
  eyes: AvatarEyesId;
  mouth: AvatarMouthId;
  glasses: AvatarGlassesId;
  accessory: AvatarAccessoryId;
}

export const AVATAR_SCARF_META: Record<
  AvatarScarfId,
  { label: string; fill: string; borderRibbon?: string; badgeLabel: string }
> = {
  chien_con: {
    label: "Khăn Hồng (Chiên Con)",
    fill: "#F472B6",
    badgeLabel: "6–8 tuổi",
  },
  au_nhi: {
    label: "Khăn Xanh Lá (Ấu Nhi)",
    fill: "#10B981",
    badgeLabel: "9–11 tuổi",
  },
  thieu_nhi: {
    label: "Khăn Xanh Dương (Thiếu Nhi)",
    fill: "#0284C7",
    badgeLabel: "12–14 tuổi",
  },
  nghia_si: {
    label: "Khăn Vàng (Nghĩa Sĩ)",
    fill: "#F59E0B",
    badgeLabel: "15–17 tuổi",
  },
  hiep_si: {
    label: "Khăn Nâu (Hiệp Sĩ)",
    fill: "#78350F",
    badgeLabel: "18+ tuổi",
  },
  huynh_truong: {
    label: "Khăn Đỏ Viền Vàng (Huynh Trưởng)",
    fill: "#DC2626",
    borderRibbon: "#FACC15",
    badgeLabel: "GLV / HT",
  },
  du_truong: {
    label: "Khăn Đỏ (Dự Trưởng / Lễ Sinh)",
    fill: "#EF4444",
    badgeLabel: "Phục vụ",
  },
};

export const AVATAR_OUTFIT_OPTIONS: { id: AvatarOutfitId; label: string }[] = [
  { id: "uniform_shirt", label: "Áo sơ mi đồng phục TNTT" },
  { id: "camp_tshirt", label: "Áo thun Trại Hè Sa Mạc" },
  { id: "youth_hoodie", label: "Áo Hoodie Xứ đoàn" },
  { id: "altar_server", label: "Áo Lễ sinh Giúp lễ" },
];

export const AVATAR_HAT_OPTIONS: { id: AvatarHatId; label: string }[] = [
  { id: "none", label: "Không đội mũ" },
  { id: "calo_cap", label: "Mũ Ca-lô TNTT" },
  { id: "camp_bucket", label: "Nón tai bèo Sa Mạc" },
  { id: "parish_cap", label: "Mũ lưỡi trai Xứ đoàn" },
  { id: "halo_bow", label: "Nơ xinh Chiên Con" },
];

export const AVATAR_HAIR_OPTIONS: { id: AvatarHairId; label: string }[] = [
  { id: "short_neat", label: "Tóc ngắn gọn gàng" },
  { id: "side_part", label: "Tóc rẽ ngôi thư sinh" },
  { id: "fluffy_curls", label: "Tóc xoăn bồng bềnh" },
  { id: "cute_bangs", label: "Tóc mái ngố tròn" },
  { id: "bob_cut", label: "Tóc ngang vai" },
  { id: "twin_pigtails", label: "Tóc buộc hai bím" },
  { id: "ponytail", label: "Tóc đuôi gà năng động" },
  { id: "long_wave", label: "Tóc dài dịu dàng" },
];

export const AVATAR_EYES_OPTIONS: { id: AvatarEyesId; label: string }[] = [
  { id: "happy_dots", label: "Mắt tròn Notion" },
  { id: "smile_arc", label: "Mắt cười tít" },
  { id: "starry", label: "Mắt lấp lánh" },
  { id: "gentle", label: "Mắt hiền hòa" },
  { id: "wink", label: "Nháy mắt vui" },
];

export const AVATAR_MOUTH_OPTIONS: { id: AvatarMouthId; label: string }[] = [
  { id: "warm_smile", label: "Cười mỉm thân thiện" },
  { id: "big_grin", label: "Cười rạng rỡ" },
  { id: "singing", label: "Hát Thánh ca" },
  { id: "gentle_cat", label: "Cười dễ thương" },
  { id: "peaceful", label: "Bình an" },
];

export const AVATAR_GLASSES_OPTIONS: { id: AvatarGlassesId; label: string }[] = [
  { id: "none", label: "Không đeo" },
  { id: "round_notion", label: "Kính tròn Notion" },
  { id: "square_frame", label: "Kính vuông tri thức" },
  { id: "rosy_blush", label: "Má hồng dễ thương" },
  { id: "bandaid_cheek", label: "Băng cá nhân tinh nghịch" },
];

export const AVATAR_ACCESSORY_OPTIONS: { id: AvatarAccessoryId; label: string }[] = [
  { id: "none", label: "Không cầm phụ kiện" },
  { id: "rosary", label: "Chuỗi Mân Côi" },
  { id: "pocket_bible", label: "Sách Kinh Thánh" },
  { id: "whistle", label: "Còi Huynh trưởng" },
  { id: "ukulele", label: "Đàn Ukulele sinh hoạt" },
  { id: "prayer_candle", label: "Nến Cầu Nguyện" },
];

function hashSeed(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function divisionToScarf(division?: TnttDivision): AvatarScarfId {
  switch (division) {
    case "chien_con":
      return "chien_con";
    case "au_nhi":
      return "au_nhi";
    case "thieu_nhi":
      return "thieu_nhi";
    case "nghia_si":
      return "nghia_si";
    case "hiep_si":
      return "hiep_si";
    default:
      return "au_nhi";
  }
}

/**
 * Tự động sinh một Avatar TNTT kiểu Notion cố định từ mã đoàn sinh / tên (giống DiceBear / Notion Faces),
 * luôn khớp màu khăn quàng với ngành của đoàn sinh hoặc Huynh trưởng.
 */
export function generateAvatarFromSeed(
  seed: string,
  options?: { division?: TnttDivision; isCatechist?: boolean }
): TnttAvatarConfig {
  const h = hashSeed(seed || "tntt-default");
  const pick = <T,>(arr: readonly T[], shift: number): T =>
    arr[(h >>> shift) % arr.length]!;

  const scarf: AvatarScarfId = options?.isCatechist
    ? "huynh_truong"
    : options?.division
      ? divisionToScarf(options.division)
      : pick(
          ["chien_con", "au_nhi", "thieu_nhi", "nghia_si", "hiep_si"] as const,
          1
        );

  return {
    colorMode: "notion_ink",
    bgTone: pick(["cream", "amber", "sky", "emerald", "pink", "lavender"] as const, 2),
    skinTone: "notion_paper",
    scarf,
    outfit: pick(["uniform_shirt", "camp_tshirt", "youth_hoodie"] as const, 4),
    hat: pick(["none", "none", "calo_cap", "camp_bucket", "parish_cap", "halo_bow"] as const, 6),
    hair: pick(AVATAR_HAIR_OPTIONS, 8).id,
    eyes: pick(AVATAR_EYES_OPTIONS, 11).id,
    mouth: pick(AVATAR_MOUTH_OPTIONS, 14).id,
    glasses: pick(["none", "none", "round_notion", "square_frame", "rosy_blush"] as const, 17),
    accessory: options?.isCatechist
      ? "whistle"
      : pick(["none", "rosary", "pocket_bible", "ukulele", "prayer_candle"] as const, 20),
  };
}

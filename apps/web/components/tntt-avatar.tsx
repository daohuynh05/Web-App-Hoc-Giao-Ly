"use client";

import React from "react";
import {
  AVATAR_SCARF_META,
  generateAvatarFromSeed,
  type TnttAvatarConfig,
  type TnttDivision,
} from "@tntt/core";

const BG_MAP: Record<TnttAvatarConfig["bgTone"], string> = {
  cream: "#F8F4EC",
  amber: "#FEF3C7",
  sky: "#E0F2FE",
  emerald: "#D1FAE5",
  pink: "#FCE7F3",
  lavender: "#EDE9FE",
};

const SKIN_MAP: Record<TnttAvatarConfig["skinTone"], string> = {
  notion_paper: "#FFFFFF",
  fair_warm: "#FFE9D6",
  honey: "#F7D3B0",
  tan: "#E6B88A",
};

/**
 * Bộ vẽ Avatar SVG phong cách Notion Faces nhưng mặc đồng phục & merch Thiếu Nhi Thánh Thể:
 * - Nét mực đặc trưng (#1C1917), tối giản tinh tế, sắc nét ở mọi kích thước.
 * - Điểm nhấn màu Khăn Quàng Ngành TNTT, Mũ Ca-lô / Tai bèo Sa Mạc, Chuỗi Mân Côi, Còi Huynh trưởng, Kinh Thánh, Ukulele.
 */
export function TnttAvatar({
  config,
  seed,
  division,
  isCatechist,
  size = 64,
  className = "",
  svgRef,
  label,
}: {
  config?: TnttAvatarConfig;
  seed?: string;
  division?: TnttDivision;
  isCatechist?: boolean;
  size?: number;
  className?: string;
  svgRef?: React.Ref<SVGSVGElement>;
  label?: string;
}) {
  const resolved =
    config ??
    generateAvatarFromSeed(seed ?? "tntt-member", {
      division,
      isCatechist,
    });

  const ink = "#1C1917";
  const isWarm = resolved.colorMode === "warm_color";
  const skinFill = isWarm
    ? resolved.skinTone === "notion_paper"
      ? "#FFE9D6"
      : SKIN_MAP[resolved.skinTone]
    : "#FFFFFF";
  const hairFill = isWarm ? "#292524" : ink;
  const bgFill = BG_MAP[resolved.bgTone];
  const scarfMeta = AVATAR_SCARF_META[resolved.scarf];
  const scarfColor = scarfMeta.fill;
  const scarfTrim = scarfMeta.borderRibbon;

  return (
    <svg
      ref={svgRef}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : "true"}
      className={`shrink-0 select-none overflow-hidden rounded-full ${className}`}
    >
      {/* Nền tròn */}
      <rect width="200" height="200" rx="100" fill={bgFill} />

      {/* LỚP TÓC SAU ĐẦU */}
      {resolved.hair === "long_wave" ? (
        <path
          d="M52 86C44 114 44 152 56 174H144C156 152 156 114 148 86Z"
          fill={hairFill}
          stroke={ink}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
      ) : null}

      {resolved.hair === "bob_cut" ? (
        <path
          d="M52 82C46 108 48 134 60 142H140C152 134 154 108 148 82Z"
          fill={hairFill}
          stroke={ink}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
      ) : null}

      {resolved.hair === "twin_pigtails" ? (
        <g fill={hairFill} stroke={ink} strokeWidth="4.5" strokeLinejoin="round">
          <circle cx="44" cy="106" r="18" />
          <circle cx="156" cy="106" r="18" />
          <circle cx="56" cy="96" r="5" fill={scarfColor} />
          <circle cx="144" cy="96" r="5" fill={scarfColor} />
        </g>
      ) : null}

      {resolved.hair === "ponytail" ? (
        <path
          d="M142 74C164 72 174 96 164 118C156 128 146 120 144 106"
          fill={hairFill}
          stroke={ink}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      ) : null}

      {/* THÂN ÁO & ĐỒNG PHỤC MERCH TNTT */}
      {resolved.outfit === "uniform_shirt" ? (
        <g>
          {/* Áo sơ mi trắng TNTT */}
          <path
            d="M36 202C38 164 62 146 100 146C138 146 162 164 164 202Z"
            fill="#FFFFFF"
            stroke={ink}
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Cầu vai đồng phục TNTT */}
          <path
            d="M50 157L68 150L71 157L53 164Z"
            fill={isWarm ? "#F5F5F4" : "#FFFFFF"}
            stroke={ink}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M150 157L132 150L129 157L147 164Z"
            fill={isWarm ? "#F5F5F4" : "#FFFFFF"}
            stroke={ink}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Đường khuy áo + phù hiệu ngực trái */}
          <line x1="100" y1="162" x2="100" y2="200" stroke={ink} strokeWidth="3.5" />
          <rect
            x="118"
            y="174"
            width="16"
            height="18"
            rx="4"
            fill="#FEF3C7"
            stroke={ink}
            strokeWidth="3"
          />
          <path
            d="M126 178V188M122 183H130"
            stroke="#DC2626"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
      ) : null}

      {resolved.outfit === "camp_tshirt" ? (
        <g>
          <path
            d="M34 202C38 162 62 146 100 146C138 146 162 162 166 202Z"
            fill={isWarm ? "#FEFCE8" : "#FFFFFF"}
            stroke={ink}
            strokeWidth="4.5"
          />
          {/* Họa tiết chữ thập trại hè */}
          <circle cx="126" cy="182" r="10" fill={scarfColor} stroke={ink} strokeWidth="3" />
          <path
            d="M126 177V187M121 182H131"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
      ) : null}

      {resolved.outfit === "youth_hoodie" ? (
        <g>
          <path
            d="M32 202C36 160 60 145 100 145C140 145 164 160 168 202Z"
            fill={isWarm ? "#F5F5F4" : "#FFFFFF"}
            stroke={ink}
            strokeWidth="4.5"
          />
          {/* Nếp mũ hoodie sau cổ */}
          <path
            d="M64 148C64 162 136 162 136 148"
            stroke={ink}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <line x1="88" y1="162" x2="86" y2="188" stroke={ink} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="112" y1="162" x2="114" y2="188" stroke={ink} strokeWidth="3.5" strokeLinecap="round" />
        </g>
      ) : null}

      {resolved.outfit === "altar_server" ? (
        <g>
          {/* Áo chùng đỏ bên dưới + áo alba trắng bên ngoài */}
          <path
            d="M36 202C38 164 62 146 100 146C138 146 162 164 164 202Z"
            fill="#FFFFFF"
            stroke={ink}
            strokeWidth="4.5"
          />
          <path
            d="M78 147L100 162L122 147L116 142H84Z"
            fill="#DC2626"
            stroke={ink}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </g>
      ) : null}

      {/* CỔ */}
      <path
        d="M88 128V150C88 156 112 156 112 150V128Z"
        fill={skinFill}
        stroke={ink}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />

      {/* KHĂN QUÀNG THIẾU NHI THÁNH THỂ (ĐIỂM NHẤN THƯƠNG HIỆU) */}
      <g>
        {/* Vạt khăn quàng qua vai */}
        <path
          d="M68 146L100 172L132 146L120 142L100 156L80 142Z"
          fill={scarfColor}
          stroke={ink}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {scarfTrim ? (
          <path
            d="M73 147L100 168L127 147"
            stroke={scarfTrim}
            strokeWidth="3"
            strokeLinecap="round"
          />
        ) : null}
        {/* Hai đuôi khăn trước ngực */}
        <path
          d="M95 168L85 196L97 198L101 173Z"
          fill={scarfColor}
          stroke={ink}
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <path
          d="M105 168L115 196L103 198L99 173Z"
          fill={scarfColor}
          stroke={ink}
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        {/* Thánh giá nhỏ ở góc đuôi khăn TNTT */}
        <path
          d="M109 185V192M106 188.5H112"
          stroke={scarfTrim ?? "#FFFFFF"}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Khâu đeo khăn (nút thắt) */}
        <rect
          x="93"
          y="163"
          width="14"
          height="11"
          rx="4"
          fill="#FACC15"
          stroke={ink}
          strokeWidth="3.5"
        />
      </g>

      {/* ĐÔI TAI & KHUÔN MẶT */}
      <circle cx="56" cy="96" r="10" fill={skinFill} stroke={ink} strokeWidth="4.5" />
      <circle cx="144" cy="96" r="10" fill={skinFill} stroke={ink} strokeWidth="4.5" />

      <rect
        x="58"
        y="48"
        width="84"
        height="86"
        rx="40"
        fill={skinFill}
        stroke={ink}
        strokeWidth="4.5"
      />

      {/* LÔNG MÀY NHẸ NHÀNG */}
      <path d="M77 80C80 77 86 77 89 80" stroke={ink} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M111 80C114 77 120 77 123 80" stroke={ink} strokeWidth="3.5" strokeLinecap="round" />

      {/* ĐÔI MẮT */}
      {resolved.eyes === "happy_dots" ? (
        <g>
          <ellipse cx="83" cy="92" rx="4.5" ry="5.5" fill={ink} />
          <circle cx="84.5" cy="90" r="1.5" fill="#FFFFFF" />
          <ellipse cx="117" cy="92" rx="4.5" ry="5.5" fill={ink} />
          <circle cx="118.5" cy="90" r="1.5" fill="#FFFFFF" />
        </g>
      ) : null}

      {resolved.eyes === "smile_arc" ? (
        <g stroke={ink} strokeWidth="4" strokeLinecap="round">
          <path d="M77 93C80 87 86 87 89 93" />
          <path d="M111 93C114 87 120 87 123 93" />
        </g>
      ) : null}

      {resolved.eyes === "starry" ? (
        <g>
          <circle cx="83" cy="92" r="6" fill={ink} />
          <path d="M83 88L84.3 91L87 92L84.3 93L83 96L81.7 93L79 92L81.7 91Z" fill="#FACC15" />
          <circle cx="117" cy="92" r="6" fill={ink} />
          <path
            d="M117 88L118.3 91L121 92L118.3 93L117 96L115.7 93L113 92L115.7 91Z"
            fill="#FACC15"
          />
        </g>
      ) : null}

      {resolved.eyes === "gentle" ? (
        <g>
          <circle cx="83" cy="92" r="4.2" fill={ink} />
          <path d="M76 88H89" stroke={ink} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="117" cy="92" r="4.2" fill={ink} />
          <path d="M111 88H124" stroke={ink} strokeWidth="3.2" strokeLinecap="round" />
        </g>
      ) : null}

      {resolved.eyes === "wink" ? (
        <g>
          <ellipse cx="83" cy="92" rx="4.5" ry="5.5" fill={ink} />
          <circle cx="84.5" cy="90" r="1.5" fill="#FFFFFF" />
          <path
            d="M111 89L121 92.5L111 96"
            stroke={ink}
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ) : null}

      {/* MŨI MINIMAL KIỂU NOTION */}
      <path
        d="M100 94L97 103H102"
        stroke={ink}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* MÁ HỒNG / KÍNH / PHỤ KIỆN MẶT */}
      {resolved.glasses === "rosy_blush" || isWarm ? (
        <g opacity="0.55">
          <ellipse cx="73" cy="104" rx="6.5" ry="4" fill="#FB7185" />
          <ellipse cx="127" cy="104" rx="6.5" ry="4" fill="#FB7185" />
        </g>
      ) : null}

      {resolved.glasses === "bandaid_cheek" ? (
        <rect
          x="116"
          y="102"
          width="15"
          height="7"
          rx="3"
          transform="rotate(-14 116 102)"
          fill="#FDE68A"
          stroke={ink}
          strokeWidth="2.8"
        />
      ) : null}

      {resolved.glasses === "round_notion" ? (
        <g stroke={ink} strokeWidth="3.8">
          <circle cx="83" cy="92" r="12" fill="#FFFFFF" fillOpacity="0.2" />
          <circle cx="117" cy="92" r="12" fill="#FFFFFF" fillOpacity="0.2" />
          <path d="M95 92H105" strokeLinecap="round" />
        </g>
      ) : null}

      {resolved.glasses === "square_frame" ? (
        <g stroke={ink} strokeWidth="3.8">
          <rect x="70" y="83" width="25" height="18" rx="4" fill="#FFFFFF" fillOpacity="0.2" />
          <rect x="105" y="83" width="25" height="18" rx="4" fill="#FFFFFF" fillOpacity="0.2" />
          <path d="M95 91H105" strokeLinecap="round" />
        </g>
      ) : null}

      {/* NỤ CƯỜI */}
      {resolved.mouth === "warm_smile" ? (
        <path
          d="M90 113C95 119 105 119 110 113"
          stroke={ink}
          strokeWidth="4"
          strokeLinecap="round"
        />
      ) : null}

      {resolved.mouth === "big_grin" ? (
        <path
          d="M88 111C88 122 112 122 112 111Z"
          fill="#FFFFFF"
          stroke={ink}
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
      ) : null}

      {resolved.mouth === "singing" ? (
        <ellipse cx="100" cy="115" rx="5.5" ry="6.5" fill="#FB7185" stroke={ink} strokeWidth="3.8" />
      ) : null}

      {resolved.mouth === "gentle_cat" ? (
        <path
          d="M91 113C94 117 98 117 100 113C102 117 106 117 109 113"
          stroke={ink}
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}

      {resolved.mouth === "peaceful" ? (
        <path d="M93 114H107" stroke={ink} strokeWidth="3.8" strokeLinecap="round" />
      ) : null}

      {/* LỚP TÓC TRƯỚC TRÁN */}
      {resolved.hair === "short_neat" ? (
        <path
          d="M56 84C56 54 74 40 100 40C126 40 144 54 144 84C136 66 122 60 100 60C78 60 64 66 56 84Z"
          fill={hairFill}
          stroke={ink}
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
      ) : null}

      {resolved.hair === "side_part" ? (
        <path
          d="M56 84C55 52 76 38 102 38C128 38 145 54 144 84C132 68 116 62 90 66C76 68 64 74 56 84Z"
          fill={hairFill}
          stroke={ink}
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
      ) : null}

      {resolved.hair === "fluffy_curls" ? (
        <path
          d="M54 84C48 70 54 52 68 48C74 36 92 34 102 40C114 34 130 38 134 50C148 54 152 70 144 84C134 70 124 64 112 68C104 60 94 60 86 68C74 64 62 70 54 84Z"
          fill={hairFill}
          stroke={ink}
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
      ) : null}

      {(resolved.hair === "cute_bangs" ||
        resolved.hair === "bob_cut" ||
        resolved.hair === "twin_pigtails" ||
        resolved.hair === "ponytail" ||
        resolved.hair === "long_wave") ? (
        <path
          d="M56 82C56 52 74 39 100 39C126 39 144 52 144 82C134 70 124 70 116 74L112 64L104 74H94L88 64L83 74C74 70 64 70 56 82Z"
          fill={hairFill}
          stroke={ink}
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
      ) : null}

      {/* MŨ & PHỤ KIỆN ĐẦU TNTT */}
      {resolved.hat === "calo_cap" ? (
        <g>
          {/* Mũ Ca-lô truyền thống TNTT nghiêng nhẹ năng động */}
          <path
            d="M56 60L98 30L144 56L138 68C114 60 84 62 58 70Z"
            fill="#FFFFFF"
            stroke={ink}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          <path
            d="M58 64C84 56 114 54 140 62"
            stroke={scarfColor}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          {/* Chữ thập nhỏ gắn trên mũ Ca-lô */}
          <path
            d="M120 48V56M116 52H124"
            stroke="#DC2626"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </g>
      ) : null}

      {resolved.hat === "camp_bucket" ? (
        <g>
          {/* Nón tai bèo đi trại Sa Mạc */}
          <path
            d="M64 56C66 36 80 30 100 30C120 30 134 36 136 56Z"
            fill="#F5F5F4"
            stroke={ink}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          <rect x="64" y="49" width="72" height="7" fill={scarfColor} stroke={ink} strokeWidth="3" />
          <path
            d="M44 64C64 53 136 53 156 64C138 72 62 72 44 64Z"
            fill="#E7E5E4"
            stroke={ink}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
        </g>
      ) : null}

      {resolved.hat === "parish_cap" ? (
        <g>
          <path
            d="M58 62C58 38 76 28 100 28C124 28 140 38 142 62Z"
            fill={scarfColor}
            stroke={ink}
            strokeWidth="4.2"
          />
          <path
            d="M56 61C86 55 126 55 158 65C138 69 92 67 56 61Z"
            fill="#FFFFFF"
            stroke={ink}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          <circle cx="100" cy="45" r="7" fill="#FFFFFF" stroke={ink} strokeWidth="3" />
          <path d="M100 41V49M96 45H104" stroke={scarfColor} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      ) : null}

      {resolved.hat === "halo_bow" ? (
        <g>
          <path
            d="M124 44L110 36L112 52Z"
            fill={scarfColor}
            stroke={ink}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M124 44L138 36L136 52Z"
            fill={scarfColor}
            stroke={ink}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="124" cy="44" r="4.5" fill="#FACC15" stroke={ink} strokeWidth="3" />
        </g>
      ) : null}

      {/* VẬT PHẨM / MERCH CẦM KÈM */}
      {resolved.accessory === "rosary" ? (
        <g>
          {/* Tràng chuỗi Mân Côi bên góc phải */}
          <circle
            cx="154"
            cy="168"
            r="14"
            stroke={ink}
            strokeWidth="3.2"
            strokeDasharray="3 5"
            fill="none"
          />
          <path d="M154 182V194M149 188H159" stroke="#D97706" strokeWidth="3.8" strokeLinecap="round" />
        </g>
      ) : null}

      {resolved.accessory === "pocket_bible" ? (
        <g>
          <rect
            x="132"
            y="162"
            width="32"
            height="36"
            rx="5"
            fill="#B45309"
            stroke={ink}
            strokeWidth="3.8"
          />
          <path
            d="M148 171V186M142 177H154"
            stroke="#FACC15"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>
      ) : null}

      {resolved.accessory === "whistle" ? (
        <g>
          {/* Còi bạc Huynh trưởng */}
          <path d="M88 158L100 186L112 158" stroke={ink} strokeWidth="2.8" />
          <rect
            x="92"
            y="182"
            width="16"
            height="11"
            rx="5"
            fill="#E2E8F0"
            stroke={ink}
            strokeWidth="3.5"
          />
          <circle cx="96" cy="187.5" r="2" fill={ink} />
        </g>
      ) : null}

      {resolved.accessory === "ukulele" ? (
        <g transform="rotate(-22 146 176)">
          <ellipse cx="144" cy="182" rx="16" ry="13" fill="#F59E0B" stroke={ink} strokeWidth="3.8" />
          <circle cx="144" cy="182" r="4.5" fill={ink} />
          <rect x="141" y="150" width="6" height="22" fill="#78350F" stroke={ink} strokeWidth="3.2" />
        </g>
      ) : null}

      {resolved.accessory === "prayer_candle" ? (
        <g>
          <rect
            x="144"
            y="172"
            width="14"
            height="26"
            rx="3"
            fill="#FEF3C7"
            stroke={ink}
            strokeWidth="3.5"
          />
          <path
            d="M151 154C156 161 156 168 151 170C146 168 146 161 151 154Z"
            fill="#F59E0B"
            stroke={ink}
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </g>
      ) : null}
    </svg>
  );
}

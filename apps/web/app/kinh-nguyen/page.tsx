"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Flame,
  Heart,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Star,
} from "lucide-react";
import { useLearner, type SpiritualFlowerKey } from "@/lib/learner-store";
import { ReadAloudButton } from "@/components/tts-button";

const DAILY_PRAYERS = [
  {
    id: "kinh-lay-cha",
    eyebrow: "KINH ĐỌC MỖI NGÀY",
    title: "Kinh Sáng & Kinh Lạy Cha",
    durationLabel: "01:15",
    leadSentence:
      "Lạy Cha chúng con ở trên trời, chúng con nguyện danh Cha cả sáng, Nước Cha trị đến, ý Cha thể hiện dưới đất cũng như trên trời.",
    bodySentence:
      "Xin Cha cho chúng con hôm nay lương thực hằng ngày, và tha nợ chúng con như chúng con cũng tha kẻ có nợ chúng con. Xin chớ để chúng con sa chước cám dỗ, nhưng cứu chúng con cho khỏi sự dữ. Amen.",
  },
  {
    id: "kinh-dang-ngay",
    eyebrow: "LINH ĐẠO THIẾU NHI THÁNH THỂ",
    title: "Kinh Dâng Ngày Của Đoàn Sinh TNTT",
    durationLabel: "00:55",
    leadSentence:
      "Lạy Trái Tim Cực Thánh Chúa Giêsu, con nhờ Trái Tim Vô Nhiễm Đức Mẹ Maria mà dâng cho Chúa mọi lời cầu nguyện, việc làm, niềm vui và hy sinh của con trong ngày hôm nay.",
    bodySentence:
      "Xin Chúa giúp con luôn ngoan hiền, chăm học Giáo lý và đem niềm vui của Chúa đến cho cha mẹ, thầy cô và bạn bè xung quanh con. Amen.",
  },
  {
    id: "kinh-kinh-mung",
    eyebrow: "CẦU NGUYỆN CÙNG ĐỨC MẸ",
    title: "Kinh Kính Mừng & Kinh Sáng Danh",
    durationLabel: "01:05",
    leadSentence:
      "Kính mừng Maria đầy ơn phúc, Đức Chúa Trời ở cùng Bà, Bà có phúc lạ hơn mọi người nữ, và Giêsu con lòng Bà gồm phúc lạ.",
    bodySentence:
      "Thánh Maria Đức Mẹ Chúa Trời, cầu cho chúng con là kẻ có tội khi này và trong giờ lâm tử. Amen. Sáng danh Đức Chúa Cha và Đức Chúa Con và Đức Chúa Thánh Thần. Amen.",
  },
] as const;

const BOUQUET_ITEMS: {
  key: SpiritualFlowerKey;
  label: string;
  icon: "pray" | "eucharist" | "heart" | "star";
}[] = [
  { key: "cau_nguyen", label: "Cầu Nguyện", icon: "pray" },
  { key: "ruoc_le", label: "Rước Lễ Thiêng Liêng", icon: "eucharist" },
  { key: "hy_sinh", label: "Hy Sinh", icon: "heart" },
  { key: "tong_do", label: "Làm Việc Tông Đồ", icon: "star" },
];

const WAVE_HEIGHTS = [28, 52, 76, 40, 88, 64, 96, 48, 72, 36, 60, 84, 44, 30, 56, 40, 24, 34];

export default function PrayerAndReviewHubPage() {
  const {
    streakDays,
    dueReviewItems,
    reviewQueue,
    spiritualBouquet,
    toggleSpiritualFlower,
  } = useLearner();

  const [selectedPrayerIdx, setSelectedPrayerIdx] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const activePrayer = DAILY_PRAYERS[selectedPrayerIdx] ?? DAILY_PRAYERS[0];

  const completedFlowersCount = Object.values(spiritualBouquet).filter(Boolean).length;

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleTogglePrayerVoice = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      `${activePrayer.leadSentence} ${activePrayer.bodySentence}`
    );
    utterance.lang = "vi-VN";
    utterance.rate = 0.86; // Đọc chậm rãi rõ chữ cho bé Chiên Con tập đọc theo
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);
    setIsPlayingAudio(true);
    window.speechSynthesis.speak(utterance);
  };

  const displayReviewRows =
    dueReviewItems.length > 0 ? dueReviewItems : reviewQueue.slice(0, 2);

  return (
    <div className="p-5 sm:p-7 space-y-6">
      {/* HEADER */}
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-ink-primary">
            Kinh nguyện &amp; Ôn tập hằng ngày
          </h1>
          <p className="text-xs text-ink-secondary">
            Cùng Chúa Giêsu Thánh Thể dâng ngày mới và ôn luyện Lời Chúa theo chu kỳ 1–3–7 ngày
          </p>
        </div>

        <span className="inline-flex h-10 items-center gap-1.5 rounded-full bg-eucharist-cream px-4 text-xs font-bold text-eucharist-amber-text">
          <Flame className="h-4 w-4" aria-hidden="true" />
          <span>Chuỗi cầu nguyện: {streakDays} ngày</span>
        </span>
      </header>

      {/* BỐ CỤC 2 CỘT CHUẨN MÀN 4 STITCH (7 CỘT TRÁI KINH & BÓ HOA THIÊNG + 5 CỘT PHẢI ÔN TẬP 1-3-7) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* CỘT TRÁI (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* 1. TRÌNH PHÁT KINH ĐỌC MỖI NGÀY */}
          <section className="rounded-[24px] bg-surface-low p-5 sm:p-6 space-y-4">
            {/* Bộ chọn bài kinh */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {DAILY_PRAYERS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={idx === selectedPrayerIdx}
                    onClick={() => {
                      if (typeof window !== "undefined" && "speechSynthesis" in window) {
                        window.speechSynthesis.cancel();
                      }
                      setIsPlayingAudio(false);
                      setSelectedPrayerIdx(idx);
                    }}
                    className={`h-9 rounded-full px-3 text-xs font-bold transition ${
                      idx === selectedPrayerIdx
                        ? "bg-brand-purple text-white"
                        : "bg-white text-ink-secondary hover:text-brand-purple"
                    }`}
                  >
                    {p.title.split("&")[0]?.trim()}
                  </button>
                ))}
              </div>

              <span className="rounded-full bg-lavender-mist px-3 py-1 text-[11px] font-bold text-brand-purple">
                Có giọng đọc mẫu cho Chiên Con
              </span>
            </div>

            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-brand-purple">
                {activePrayer.eyebrow}
              </p>
              <h2 className="mt-0.5 text-lg sm:text-xl font-extrabold text-ink-primary">
                {activePrayer.title}
              </h2>
            </div>

            {/* Thanh điều khiển âm thanh + Sóng nhạc */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <button
                  type="button"
                  onClick={handleTogglePrayerVoice}
                  aria-label={isPlayingAudio ? "Tạm dừng đọc kinh" : "Phát giọng đọc kinh"}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-purple text-white shadow-ambient transition hover:bg-brand-purple-dark"
                >
                  {isPlayingAudio ? (
                    <Pause className="h-5 w-5 fill-current" aria-hidden="true" />
                  ) : (
                    <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                  )}
                </button>

                <div className="flex h-10 items-center gap-1" aria-hidden="true">
                  {WAVE_HEIGHTS.map((pct, i) => {
                    const activeBar = isPlayingAudio || i < 9;
                    return (
                      <span
                        key={i}
                        style={{ height: `${Math.round((pct / 100) * 32)}px` }}
                        className={`w-1 rounded-full transition-all ${
                          activeBar ? "bg-brand-purple" : "bg-brand-purple-soft"
                        } ${isPlayingAudio ? "animate-pulse" : ""}`}
                      />
                    );
                  })}
                </div>
              </div>

              <span className="font-mono text-xs text-ink-secondary tabular-nums">
                {isPlayingAudio ? "Đang đọc..." : `00:00 / ${activePrayer.durationLabel}`}
              </span>
            </div>

            {/* Thẻ chữ Kinh rõ ràng dễ đọc */}
            <div className="rounded-[18px] bg-white p-5 shadow-2xs space-y-2.5">
              <p className="text-sm sm:text-[15px] font-extrabold leading-relaxed text-ink-primary">
                {activePrayer.leadSentence}
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-ink-secondary">
                {activePrayer.bodySentence}
              </p>
            </div>
          </section>

          {/* 2. BÓ HOA THIÊNG HÔM NAY (4 TÔN CHỈ SỐNG CỦA TNTT) */}
          <section className="rounded-[24px] bg-eucharist-cream/75 p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-ink-primary">
                  Bó Hoa Thiêng Hôm Nay
                </h2>
                <p className="text-xs text-ink-secondary">
                  Đánh dấu 4 khẩu hiệu vàng Thiếu Nhi Thánh Thể mỗi ngày (+5 XP / hoa)
                </p>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-eucharist-amber-text tabular-nums">
                {completedFlowersCount} / 4 bông hoa
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {BOUQUET_ITEMS.map((item) => {
                const checked = spiritualBouquet[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    aria-pressed={checked}
                    onClick={() => toggleSpiritualFlower(item.key)}
                    className={`flex min-h-13 items-center justify-between rounded-[16px] px-4 py-3 text-left text-xs sm:text-sm font-bold transition ${
                      checked
                        ? "bg-mint-surface text-mint-accent ring-1 ring-mint-accent"
                        : "bg-white text-ink-primary hover:bg-surface-low"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.icon === "heart" ? (
                        <Heart className="h-4 w-4 text-eucharist-amber-text" aria-hidden="true" />
                      ) : item.icon === "star" ? (
                        <Star className="h-4 w-4 text-brand-purple" aria-hidden="true" />
                      ) : (
                        <Sparkles className="h-4 w-4 text-mint-accent" aria-hidden="true" />
                      )}
                      <span>{item.label}</span>
                    </span>
                    {checked ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-mint-accent" aria-hidden="true" />
                    ) : (
                      <Circle className="h-4 w-4 shrink-0 text-outline-ghost" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* CỘT PHẢI (5 cols): TRẠM ÔN TẬP 1-3-7 NGÀY & CÂU LỜI CHÚA TUẦN NÀY */}
        <aside className="lg:col-span-5 rounded-[24px] bg-lavender-mist p-5 space-y-4">
          <div className="rounded-[20px] bg-white p-5 shadow-ambient space-y-4">
            <div className="flex items-center gap-3.5">
              <img
                src="/assets/mascot-dove.jpg"
                alt="Linh vật Chim Bồ Câu Lời Chúa"
                width={56}
                height={56}
                className="h-14 w-14 rounded-2xl bg-eucharist-cream object-cover"
              />
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-ink-secondary">
                  GHI NHỚ LÂU BỀN
                </p>
                <h2 className="text-base sm:text-lg font-extrabold text-ink-primary">
                  Ôn tập 1–3–7 ngày
                </h2>
              </div>
            </div>

            {/* Thang bậc chu kỳ 1 -> 3 -> 7 -> 14 ngày */}
            <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] font-bold">
              <span className="rounded-full bg-mint-surface px-2.5 py-1 text-mint-accent">
                1 ngày ✓
              </span>
              <span className="text-ink-secondary">→</span>
              <span className="rounded-full bg-brand-purple px-2.5 py-1 text-white">
                3 ngày
              </span>
              <span className="text-ink-secondary">→</span>
              <span className="rounded-full bg-surface-low px-2.5 py-1 text-ink-secondary">
                7 ngày
              </span>
              <span className="text-ink-secondary">→</span>
              <span className="rounded-full bg-surface-low px-2.5 py-1 text-ink-secondary">
                14 ngày
              </span>
            </div>

            {/* Danh sách câu hỏi đến hạn */}
            <div className="space-y-2.5">
              {displayReviewRows.map((row) => (
                <div
                  key={row.key}
                  className="flex items-center justify-between gap-2 rounded-[14px] bg-surface-low p-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-ink-primary">
                      {row.lessonTitle}
                    </p>
                    <p className="text-[11px] text-ink-secondary">
                      Mốc ôn tập ngày {row.intervalDays} · +10 XP
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-eucharist-cream px-2.5 py-0.5 text-[11px] font-bold text-eucharist-amber-text">
                    {dueReviewItems.some((d) => d.key === row.key) ? "Đến hạn" : "Sắp tới"}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/hoc/on-tap"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-eucharist-gold-bright to-eucharist-gold px-5 text-xs sm:text-sm font-extrabold text-ink-primary shadow-gold-glow transition hover:-translate-y-0.5"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>
                Bắt đầu ôn {dueReviewItems.length > 0 ? `${dueReviewItems.length} câu` : "ngay"} (2
                phút)
              </span>
            </Link>
          </div>

          {/* Câu Lời Chúa thuộc lòng tuần này */}
          <div className="rounded-[20px] bg-white p-4 shadow-ambient space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wide text-brand-purple">
                CÂU LỜI CHÚA THUỘC LÒNG TUẦN NÀY
              </span>
              <span className="font-mono text-xs text-ink-secondary">Ga 6,51</span>
            </div>
            <blockquote className="text-xs sm:text-sm font-semibold leading-relaxed text-ink-primary">
              «Tôi là bánh hằng sống từ trời xuống. Ai ăn bánh này, sẽ được sống muôn đời.»
            </blockquote>
            <div className="pt-1">
              <ReadAloudButton
                text="Tôi là bánh hằng sống từ trời xuống. Ai ăn bánh này, sẽ được sống muôn đời. Tin Mừng theo Thánh Gioan chương 6 câu 51."
                label="Nghe đọc Lời Chúa"
              />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

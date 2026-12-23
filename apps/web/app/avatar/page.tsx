"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { Award, Check, CheckCircle2, Dices, Download } from "lucide-react";
import {
  AVATAR_ACCESSORY_OPTIONS,
  AVATAR_EYES_OPTIONS,
  AVATAR_GLASSES_OPTIONS,
  AVATAR_HAIR_OPTIONS,
  AVATAR_HAT_OPTIONS,
  AVATAR_MOUTH_OPTIONS,
  AVATAR_OUTFIT_OPTIONS,
  AVATAR_SCARF_META,
  BADGE_CATALOG,
  generateAvatarFromSeed,
  resolveUnlockedBadges,
  type AvatarScarfId,
  type TnttAvatarConfig,
} from "@tntt/core";
import { useLearner } from "@/lib/learner-store";
import { TnttAvatar } from "@/components/tntt-avatar";

type StudioCategory = "scarf" | "outfit" | "head" | "CatholicItems";

const QUICK_EQUIP_PRESETS: {
  label: string;
  apply: (prev: TnttAvatarConfig) => TnttAvatarConfig;
  isActive: (c: TnttAvatarConfig) => boolean;
}[] = [
  {
    label: "Áo sơ mi đồng phục",
    apply: (c) => ({ ...c, outfit: "uniform_shirt" }),
    isActive: (c) => c.outfit === "uniform_shirt",
  },
  {
    label: "Áo thun Trại Sa Mạc",
    apply: (c) => ({ ...c, outfit: "camp_tshirt" }),
    isActive: (c) => c.outfit === "camp_tshirt",
  },
  {
    label: "Mũ Ca-lô TNTT",
    apply: (c) => ({ ...c, hat: c.hat === "calo_cap" ? "none" : "calo_cap" }),
    isActive: (c) => c.hat === "calo_cap",
  },
  {
    label: "Chuỗi Mân Côi",
    apply: (c) => ({ ...c, accessory: c.accessory === "rosary" ? "none" : "rosary" }),
    isActive: (c) => c.accessory === "rosary",
  },
  {
    label: "Còi Huynh trưởng",
    apply: (c) => ({ ...c, accessory: c.accessory === "whistle" ? "none" : "whistle" }),
    isActive: (c) => c.accessory === "whistle",
  },
];

export default function TnttAvatarStudioPage() {
  const {
    hydrated,
    profile,
    avatarConfig,
    setCustomAvatar,
    xpTotal,
    completedLessonSlugs,
    streakDays,
  } = useLearner();

  const [draft, setDraft] = useState<TnttAvatarConfig>(avatarConfig);
  const [activeTab, setActiveTab] = useState<StudioCategory>("scarf");
  const [savedToast, setSavedToast] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const syncedHydrationRef = useRef(false);
  const baseTabId = useId();

  useEffect(() => {
    if (hydrated && !syncedHydrationRef.current) {
      setDraft(avatarConfig);
      syncedHydrationRef.current = true;
    }
  }, [hydrated, avatarConfig]);

  const unlockedBadges = useMemo(
    () =>
      resolveUnlockedBadges({
        xpTotal,
        completedLessonsCount: completedLessonSlugs.length,
        streakDays,
      }),
    [completedLessonSlugs.length, streakDays, xpTotal]
  );

  const handleRandomize = () => {
    const next = generateAvatarFromSeed(`random-${Date.now()}-${Math.random()}`);
    setDraft({ ...next, colorMode: draft.colorMode });
    setSavedToast(false);
  };

  const handleSave = () => {
    setCustomAvatar(draft);
    setSavedToast(true);
  };

  const handleDownloadPng = () => {
    const el = svgRef.current;
    if (!el) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(el);
    const svgBlob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(img, 0, 0, 512, 512);
        const pngUrl = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = pngUrl;
        a.download = `avatar-tntt-${profile.studentCode ?? "member"}.png`;
        a.click();
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const currentOutfitLabel =
    AVATAR_OUTFIT_OPTIONS.find((o) => o.id === draft.outfit)?.label ?? "Áo đồng phục TNTT";
  const currentHatLabel =
    draft.hat !== "none"
      ? AVATAR_HAT_OPTIONS.find((h) => h.id === draft.hat)?.label
      : null;

  return (
    <div className="p-5 sm:p-7 space-y-6">
      {/* HEADER CHUẨN MÀN 3 STITCH */}
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-ink-primary">
            Tủ đồ &amp; Avatar Thiếu Nhi Thánh Thể
          </h1>
          <p className="text-xs text-ink-secondary">
            Tùy chỉnh khăn quàng ngành, đồng phục và huy hiệu 3D của {profile.saintName}{" "}
            {profile.studentCode ? `(${profile.studentCode})` : ""}
          </p>
        </div>

        <span className="inline-flex h-10 items-center gap-1.5 rounded-full bg-mint-surface px-4 text-xs font-bold text-mint-accent tabular-nums">
          <Award className="h-4 w-4" aria-hidden="true" />
          <span>
            {unlockedBadges.length} / {BADGE_CATALOG.length} Huy hiệu đã mở
          </span>
        </span>
      </header>

      {/* BỐ CỤC 2 CỘT: 5 CỘT TRÁI KHUNG NHÂN VẬT + 7 CỘT PHẢI TỦ MERCH & HUY HIỆU 3D */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* CỘT TRÁI (5 cols): Showcase Nhân vật Notion × TNTT */}
        <section className="lg:col-span-5 rounded-[24px] bg-lavender-mist p-5 space-y-4">
          <div className="rounded-[22px] bg-white p-5 text-center shadow-ambient space-y-4">
            {/* Chuyển chế độ Notion Ink / Màu ấm */}
            <div className="inline-flex rounded-full bg-lavender-mist p-1">
              <button
                type="button"
                aria-pressed={draft.colorMode === "notion_ink"}
                onClick={() => {
                  setDraft((d) => ({ ...d, colorMode: "notion_ink" }));
                  setSavedToast(false);
                }}
                className={`h-9 rounded-full px-4 text-xs font-bold transition ${
                  draft.colorMode === "notion_ink"
                    ? "bg-brand-purple text-white shadow-2xs"
                    : "text-ink-secondary hover:text-ink-primary"
                }`}
              >
                ✒️ Notion Ink
              </button>
              <button
                type="button"
                aria-pressed={draft.colorMode === "warm_color"}
                onClick={() => {
                  setDraft((d) => ({ ...d, colorMode: "warm_color" }));
                  setSavedToast(false);
                }}
                className={`h-9 rounded-full px-4 text-xs font-bold transition ${
                  draft.colorMode === "warm_color"
                    ? "bg-brand-purple text-white shadow-2xs"
                    : "text-ink-secondary hover:text-ink-primary"
                }`}
              >
                🎨 Màu ấm
              </button>
            </div>

            {/* Khung chân dung Avatar lớn */}
            <div className="mx-auto flex w-fit flex-col items-center rounded-[22px] bg-surface-low p-4 ring-1 ring-outline-ghost">
              <TnttAvatar
                svgRef={svgRef}
                config={draft}
                size={212}
                label={`Avatar Thiếu Nhi Thánh Thể của ${profile.saintName}`}
              />
              <span className="-mt-3 rounded-full bg-mint-surface px-3 py-1 text-[11px] font-bold text-mint-accent shadow-2xs">
                {AVATAR_SCARF_META[draft.scarf].label}
              </span>
            </div>

            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-ink-primary">
                {profile.saintName} · {profile.parishName?.split("·")[0]?.trim() || "Đoàn sinh TNTT"}
              </h2>
              <p className="mt-0.5 text-xs text-ink-secondary">
                Đang trang bị: {currentOutfitLabel}
                {currentHatLabel ? ` · ${currentHatLabel}` : ""}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleRandomize}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-surface-low px-3.5 text-xs font-bold text-ink-primary ring-1 ring-outline-ghost transition hover:bg-lavender-mist"
              >
                <Dices className="h-4 w-4 text-brand-purple" aria-hidden="true" />
                <span>Phối ngẫu nhiên</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadPng}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-eucharist-cream px-3.5 text-xs font-bold text-eucharist-amber-text transition hover:bg-eucharist-gold-bright/35"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Tải ảnh thẻ PNG</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleSave}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-purple px-6 text-sm font-bold text-white shadow-ambient transition hover:bg-brand-purple-dark"
            >
              {savedToast ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Đã lưu làm Avatar hồ sơ!</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Lưu làm Avatar hồ sơ</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* CỘT PHẢI (7 cols): TỦ ĐỒ MERCH TNTT + BỘ SƯU TẬP HUY HIỆU 3D */}
        <div className="lg:col-span-7 space-y-5">
          {/* 1. HỘP TÙY CHỈNH KHĂN NGÀNH & MERCH TNTT */}
          <section className="rounded-[24px] bg-surface-low p-5 space-y-4">
            <div
              role="tablist"
              aria-label="Danh mục trang bị Thiếu Nhi Thánh Thể"
              className="tntt-tablist inline-flex max-w-full items-center gap-1 rounded-full bg-lavender-mist p-1"
            >
              {(
                [
                  { id: "scarf", label: "Khăn ngành" },
                  { id: "outfit", label: "Đồng phục & Áo trại" },
                  { id: "head", label: "Mũ Ca-lô & Tóc" },
                  { id: "CatholicItems", label: "Vật phẩm & Gương mặt" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  id={`${baseTabId}-${t.id}`}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`tntt-tab inline-flex h-10 items-center rounded-full px-4 text-xs transition ${
                    activeTab === t.id
                      ? "bg-brand-purple text-white font-bold"
                      : "text-ink-secondary font-semibold hover:text-ink-primary"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* TAB 1: KHĂN NGÀNH + TRANG BỊ NHANH */}
            <div
              role="tabpanel"
              aria-labelledby={`${baseTabId}-scarf`}
              hidden={activeTab !== "scarf"}
            >
              <div className="space-y-4">
                <div className="grid gap-2.5 sm:grid-cols-3">
                  {(
                    [
                      "chien_con",
                      "au_nhi",
                      "thieu_nhi",
                      "nghia_si",
                      "hiep_si",
                      "huynh_truong",
                    ] as AvatarScarfId[]
                  ).map((scarfId) => {
                    const meta = AVATAR_SCARF_META[scarfId];
                    const selected = draft.scarf === scarfId;
                    return (
                      <button
                        key={scarfId}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setDraft((d) => ({ ...d, scarf: scarfId }));
                          setSavedToast(false);
                        }}
                        className={`flex flex-col justify-between rounded-[16px] p-3.5 text-left transition ${
                          selected
                            ? "bg-mint-surface ring-2 ring-mint-accent"
                            : "bg-white ring-1 ring-outline-ghost hover:ring-brand-purple"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            aria-hidden="true"
                            style={{ backgroundColor: meta.fill }}
                            className="h-2.5 w-8 rounded-full"
                          />
                          {selected ? (
                            <CheckCircle2
                              className="h-4 w-4 text-mint-accent"
                              aria-hidden="true"
                            />
                          ) : null}
                        </div>
                        <p className="mt-2.5 text-xs font-bold text-ink-primary">{meta.label}</p>
                      </button>
                    );
                  })}
                </div>

                {/* Dải nút chọn nhanh Trang bị & Vật phẩm TNTT giống hệt Màn 3 Stitch */}
                <div className="space-y-2 pt-1">
                  <p className="text-xs font-bold text-ink-secondary">Trang bị &amp; Vật phẩm TNTT</p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_EQUIP_PRESETS.map((preset) => {
                      const active = preset.isActive(draft);
                      return (
                        <button
                          key={preset.label}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setDraft((prev) => preset.apply(prev));
                            setSavedToast(false);
                          }}
                          className={`h-10 rounded-full px-3.5 text-xs font-bold transition ${
                            active
                              ? "bg-brand-purple-soft text-brand-purple ring-1 ring-brand-purple"
                              : "bg-white text-ink-primary ring-1 ring-outline-ghost hover:bg-lavender-mist"
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* TAB 2: ĐỒNG PHỤC & ÁO TRẠI */}
            <div
              role="tabpanel"
              aria-labelledby={`${baseTabId}-outfit`}
              hidden={activeTab !== "outfit"}
            >
              <div className="grid gap-3 sm:grid-cols-2">
                {AVATAR_OUTFIT_OPTIONS.map((item) => {
                  const selected = draft.outfit === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setDraft((d) => ({ ...d, outfit: item.id }));
                        setSavedToast(false);
                      }}
                      className={`flex items-center gap-3 rounded-[16px] p-3 text-left transition ${
                        selected
                          ? "bg-mint-surface ring-2 ring-mint-accent"
                          : "bg-white ring-1 ring-outline-ghost hover:ring-brand-purple"
                      }`}
                    >
                      <TnttAvatar config={{ ...draft, outfit: item.id }} size={48} />
                      <span className="text-xs font-bold text-ink-primary">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* TAB 3: MŨ CA-LÔ & KIỂU TÓC */}
            <div
              role="tabpanel"
              aria-labelledby={`${baseTabId}-head`}
              hidden={activeTab !== "head"}
            >
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {AVATAR_HAT_OPTIONS.map((item) => {
                    const selected = draft.hat === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setDraft((d) => ({ ...d, hat: item.id }));
                          setSavedToast(false);
                        }}
                        className={`flex items-center gap-2.5 rounded-[16px] p-2.5 text-left transition ${
                          selected
                            ? "bg-mint-surface ring-2 ring-mint-accent"
                            : "bg-white ring-1 ring-outline-ghost hover:ring-brand-purple"
                        }`}
                      >
                        <TnttAvatar config={{ ...draft, hat: item.id }} size={40} />
                        <span className="text-xs font-bold text-ink-primary">{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {AVATAR_HAIR_OPTIONS.map((item) => {
                    const selected = draft.hair === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setDraft((d) => ({ ...d, hair: item.id }));
                          setSavedToast(false);
                        }}
                        className={`flex flex-col items-center gap-1.5 rounded-[16px] p-2.5 transition ${
                          selected
                            ? "bg-mint-surface ring-2 ring-mint-accent"
                            : "bg-white ring-1 ring-outline-ghost hover:ring-brand-purple"
                        }`}
                      >
                        <TnttAvatar config={{ ...draft, hair: item.id }} size={42} />
                        <span className="text-center text-[11px] font-bold text-ink-primary">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* TAB 4: VẬT PHẨM CÔNG GIÁO & BIỂU CẢM */}
            <div
              role="tabpanel"
              aria-labelledby={`${baseTabId}-CatholicItems`}
              hidden={activeTab !== "CatholicItems"}
            >
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {AVATAR_ACCESSORY_OPTIONS.map((item) => {
                    const selected = draft.accessory === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setDraft((d) => ({ ...d, accessory: item.id }));
                          setSavedToast(false);
                        }}
                        className={`flex items-center gap-2.5 rounded-[16px] p-2.5 text-left transition ${
                          selected
                            ? "bg-mint-surface ring-2 ring-mint-accent"
                            : "bg-white ring-1 ring-outline-ghost hover:ring-brand-purple"
                        }`}
                      >
                        <TnttAvatar config={{ ...draft, accessory: item.id }} size={42} />
                        <span className="text-xs font-bold text-ink-primary">{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap gap-2">
                  {AVATAR_EYES_OPTIONS.map((e) => (
                    <button
                      key={e.id}
                      type="button"
                      onClick={() => setDraft((d) => ({ ...d, eyes: e.id }))}
                      className={`h-9 rounded-full px-3 text-xs font-bold ${
                        draft.eyes === e.id
                          ? "bg-brand-purple text-white"
                          : "bg-white text-ink-secondary ring-1 ring-outline-ghost"
                      }`}
                    >
                      {e.label}
                    </button>
                  ))}
                  {AVATAR_MOUTH_OPTIONS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setDraft((d) => ({ ...d, mouth: m.id }))}
                      className={`h-9 rounded-full px-3 text-xs font-bold ${
                        draft.mouth === m.id
                          ? "bg-brand-purple text-white"
                          : "bg-white text-ink-secondary ring-1 ring-outline-ghost"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                  {AVATAR_GLASSES_OPTIONS.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setDraft((d) => ({ ...d, glasses: g.id }))}
                      className={`h-9 rounded-full px-3 text-xs font-bold ${
                        draft.glasses === g.id
                          ? "bg-brand-purple text-white"
                          : "bg-white text-ink-secondary ring-1 ring-outline-ghost"
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 2. BỘ SƯU TẬP HUY HIỆU 3D (6 / 6) */}
          <section className="rounded-[24px] bg-white p-5 ring-1 ring-outline-ghost shadow-ambient space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base sm:text-lg font-extrabold text-ink-primary">
                Bộ sưu tập Huy hiệu 3D ({unlockedBadges.length} / {BADGE_CATALOG.length})
              </h2>
              <span className="rounded-full bg-mint-surface px-3 py-1 text-xs font-bold text-mint-accent tabular-nums">
                {Math.round((unlockedBadges.length / BADGE_CATALOG.length) * 100)}% đã mở
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {BADGE_CATALOG.map((badge, idx) => {
                const unlocked = unlockedBadges.some((b) => b.id === badge.id);
                const pastelBg = !unlocked
                  ? "bg-surface-low opacity-65 grayscale"
                  : idx % 3 === 0
                    ? "bg-mint-surface"
                    : idx % 3 === 1
                      ? "bg-eucharist-cream"
                      : "bg-lavender-mist";
                return (
                  <div
                    key={badge.id}
                    className={`flex flex-col items-center rounded-[18px] p-4 text-center ${pastelBg}`}
                  >
                    <img
                      src={badge.imagePath}
                      alt={badge.title}
                      width={68}
                      height={68}
                      className="h-16 w-16 rounded-2xl object-contain"
                    />
                    <h3 className="mt-2 text-xs font-extrabold text-ink-primary">
                      {badge.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-2 text-[11px] text-ink-secondary">
                      {badge.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import { resolveVideoEmbed, type VideoDescriptor } from "@tntt/video";
import { ShieldCheck, Sparkles, Tv } from "lucide-react";

export function VideoPlayerCard({ video }: { video: VideoDescriptor }) {
  const embed = resolveVideoEmbed(video);

  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-stone-950 shadow-md">
      <div className="relative aspect-video w-full bg-stone-900">
        <iframe
          src={embed.embedUrl}
          title={video.title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="h-full w-full border-0"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 bg-stone-900 px-4 py-3 text-xs text-stone-200">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-2.5 py-1 font-semibold text-amber-300">
            <Tv className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{embed.providerLabel}</span>
          </span>

          {video.isAiGenerated ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/20 px-2.5 py-1 font-medium text-sky-200">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Nội dung tổng hợp bằng AI · Đã qua kiểm duyệt Giáo lý</span>
            </span>
          ) : null}

          {video.isKidSafe ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-1 font-medium text-emerald-200">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Chế độ an toàn thiếu nhi (youtube-nocookie)</span>
            </span>
          ) : null}
        </div>

        {video.sourceChannel ? (
          <span className="text-stone-400">Nguồn: {video.sourceChannel}</span>
        ) : null}
      </div>
    </div>
  );
}

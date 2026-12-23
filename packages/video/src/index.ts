export type VideoProviderType = "youtube" | "bunny" | "cloudflare";

export interface VideoDescriptor {
  id: string;
  title: string;
  provider: VideoProviderType;
  providerVideoId: string;
  startSeconds?: number;
  endSeconds?: number;
  durationSeconds?: number;
  isAiGenerated?: boolean;
  isKidSafe?: boolean;
  sourceChannel?: string;
}

export interface VideoEmbedConfig {
  embedUrl: string;
  posterUrl: string;
  providerLabel: string;
  supportsSegment: boolean;
}

export interface VideoProviderAdapter {
  readonly provider: VideoProviderType;
  parseVideoId(urlOrId: string): string | null;
  resolveEmbed(
    video: VideoDescriptor,
    options?: { bunnyLibraryId?: string; bunnyCdnHost?: string }
  ): VideoEmbedConfig;
}

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

export const youtubeAdapter: VideoProviderAdapter = {
  provider: "youtube",
  parseVideoId(input: string): string | null {
    const trimmed = input.trim();
    if (YOUTUBE_ID_REGEX.test(trimmed)) {
      return trimmed;
    }
    try {
      const url = new URL(trimmed);
      if (url.hostname === "youtu.be") {
        const id = url.pathname.slice(1).split("/")[0] ?? "";
        return YOUTUBE_ID_REGEX.test(id) ? id : null;
      }
      if (url.hostname.includes("youtube.com") || url.hostname.includes("youtube-nocookie.com")) {
        const vParam = url.searchParams.get("v");
        if (vParam && YOUTUBE_ID_REGEX.test(vParam)) {
          return vParam;
        }
        const segments = url.pathname.split("/").filter(Boolean);
        const markerIdx = segments.findIndex((s) => s === "embed" || s === "shorts" || s === "v");
        const candidate = markerIdx >= 0 ? segments[markerIdx + 1] : undefined;
        if (candidate && YOUTUBE_ID_REGEX.test(candidate)) {
          return candidate;
        }
      }
    } catch {
      return null;
    }
    return null;
  },
  resolveEmbed(video: VideoDescriptor): VideoEmbedConfig {
    const params = new URLSearchParams({
      rel: "0",
      modestbranding: "1",
      playsinline: "1",
      iv_load_policy: "3",
    });
    if (video.startSeconds && video.startSeconds > 0) {
      params.set("start", String(Math.floor(video.startSeconds)));
    }
    if (video.endSeconds && video.endSeconds > 0) {
      params.set("end", String(Math.floor(video.endSeconds)));
    }
    // Dùng youtube-nocookie.com để giảm thiểu cookie theo dõi đối với thiếu nhi
    return {
      embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.providerVideoId)}?${params.toString()}`,
      posterUrl: `https://i.ytimg.com/vi/${encodeURIComponent(video.providerVideoId)}/hqdefault.jpg`,
      providerLabel: video.isAiGenerated ? "YouTube · Hoạt họa AI đã duyệt" : "YouTube Giáo lý",
      supportsSegment: true,
    };
  },
};

export const bunnyStreamAdapter: VideoProviderAdapter = {
  provider: "bunny",
  parseVideoId(input: string): string | null {
    const trimmed = input.trim();
    return trimmed.length >= 8 ? trimmed : null;
  },
  resolveEmbed(video, options): VideoEmbedConfig {
    const libId = options?.bunnyLibraryId || "000000";
    const cdnHost = options?.bunnyCdnHost || "vz-example.b-cdn.net";
    const params = new URLSearchParams({
      autoplay: "false",
      preload: "true",
      responsive: "true",
    });
    if (video.startSeconds && video.startSeconds > 0) {
      params.set("t", String(Math.floor(video.startSeconds)));
    }
    return {
      embedUrl: `https://iframe.mediadelivery.net/embed/${encodeURIComponent(libId)}/${encodeURIComponent(video.providerVideoId)}?${params.toString()}`,
      posterUrl: `https://${cdnHost}/${encodeURIComponent(video.providerVideoId)}/thumbnail.jpg`,
      providerLabel: "Bunny Stream (Riêng tư)",
      supportsSegment: true,
    };
  },
};

export const cloudflareStreamAdapter: VideoProviderAdapter = {
  provider: "cloudflare",
  parseVideoId(input: string): string | null {
    const trimmed = input.trim();
    return trimmed.length >= 16 ? trimmed : null;
  },
  resolveEmbed(video): VideoEmbedConfig {
    const params = new URLSearchParams({ preload: "metadata" });
    if (video.startSeconds && video.startSeconds > 0) {
      params.set("startTime", `${Math.floor(video.startSeconds)}s`);
    }
    return {
      embedUrl: `https://iframe.videodelivery.net/${encodeURIComponent(video.providerVideoId)}?${params.toString()}`,
      posterUrl: `https://videodelivery.net/${encodeURIComponent(video.providerVideoId)}/thumbnails/thumbnail.jpg`,
      providerLabel: "Cloudflare Stream",
      supportsSegment: true,
    };
  },
};

const ADAPTERS: Record<VideoProviderType, VideoProviderAdapter> = {
  youtube: youtubeAdapter,
  bunny: bunnyStreamAdapter,
  cloudflare: cloudflareStreamAdapter,
};

export function getVideoAdapter(provider: VideoProviderType): VideoProviderAdapter {
  return ADAPTERS[provider];
}

export function resolveVideoEmbed(
  video: VideoDescriptor,
  options?: { bunnyLibraryId?: string; bunnyCdnHost?: string }
): VideoEmbedConfig {
  return ADAPTERS[video.provider].resolveEmbed(video, options);
}

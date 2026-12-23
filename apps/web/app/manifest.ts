import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@tntt/core";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.name,
    short_name: SITE_CONFIG.shortName,
    description: SITE_CONFIG.tagline,
    start_url: "/hoc",
    display: "standalone",
    background_color: "#faf8f4",
    theme_color: "#d97706",
    lang: "vi",
  };
}

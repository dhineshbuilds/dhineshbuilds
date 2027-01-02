import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DhineshBuilds — Custom Software, Web & Mobile Studio",
    short_name: "DhineshBuilds",
    description:
      "Custom web platforms, Google Play Store Flutter mobile apps, and offline-first POS systems by Dhinesh V.",
    start_url: "/",
    display: "standalone",
    background_color: "#0f172a",
    theme_color: "#10b981",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}

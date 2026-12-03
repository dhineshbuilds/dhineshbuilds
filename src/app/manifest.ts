import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DhineshBuilds — Custom Software, Web, Mobile & AI Studio",
    short_name: "DhineshBuilds",
    description:
      "Custom web platforms, Google Play Store Flutter mobile apps, offline-first POS systems, and commercial AI video ads by Dhinesh V.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#0066ff",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}

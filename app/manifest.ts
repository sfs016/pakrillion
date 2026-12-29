import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pakrillion: The Daily Descent",
    short_name: "Pakrillion",
    description: "The rarer your answer, the further you fly.",
    start_url: "/",
    display: "standalone",
    background_color: "#052e20",
    theme_color: "#052e20",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}

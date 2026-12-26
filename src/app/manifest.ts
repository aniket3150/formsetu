import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FormSetu — Indian Exam Photo, Signature, DPI & PDF Studio",
    short_name: "FormSetu",
    description:
      "100% free on-device photo & signature resizer with real 200/300/600 DPI patching, PDF studio & exam calculators.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF9F6",
    theme_color: "#0F172A",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}

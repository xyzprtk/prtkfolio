import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const runtime = "nodejs";
export const alt = "Pratheek Nistala, Data Scientist and Engineer";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: "DATA SCIENTIST / ENGINEER",
    title:
      "Credit risk models, machine learning pipelines, and the tools around them.",
    subtitle:
      "Case studies, technical writing, and a 15-minute chat if you want one.",
  });
}

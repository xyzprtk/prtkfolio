import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const alt =
  "Pratheek Nistala, machine learning consultant working on recommendation systems";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    title: "Machine learning that has to survive production.",
    subtitle:
      "Recommendation systems at H&M Group, credit risk scorecards at Dun and Bradstreet.",
    meta: [site.role, site.location],
  });
}

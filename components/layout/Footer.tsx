import { SurfaceEdge } from "@/components/layout/SurfaceEdge";
import { site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-bg border-line mt-9 border-t text-center md:mt-12">
      <figure className="px-5 pt-16 md:pt-20">
        <blockquote className="text-h2 text-ink font-serif italic">
          {site.quote.text}
        </blockquote>
        <figcaption className="text-meta text-ink-3 mt-3">
          {site.quote.attribution}
        </figcaption>
      </figure>
      <p className="text-micro text-ink-3 mt-10">
        {site.name}, {year}
      </p>
      <SurfaceEdge />
    </footer>
  );
}

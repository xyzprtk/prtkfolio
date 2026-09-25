import { site } from "@/lib/site";
import { Container } from "./Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-line mt-16 border-t border-dashed py-8">
      <Container className="text-meta text-ink-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-ink-3">
          <span aria-hidden="true">&ldquo;</span>
          {site.quote.text}
          <span aria-hidden="true">&rdquo;</span>{" "}
          <span className="whitespace-nowrap">- {site.quote.attribution}</span>
        </p>
        <p>
          Built by {site.name} / {year}
        </p>
      </Container>
    </footer>
  );
}

import { site } from "@/lib/site";
import { Container } from "./Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-dashed border-line py-8">
      <Container className="flex flex-col gap-2 text-meta text-ink-3 sm:flex-row sm:items-center sm:justify-between">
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

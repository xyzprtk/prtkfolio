/**
 * Renders a JSON-LD script tag.
 *
 * `JSON.stringify` does not escape `<`, so a string containing `</script>`
 * could break out of the tag. Escaping `<` to its unicode form is the
 * recommended mitigation from the Next.js JSON-LD guide.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

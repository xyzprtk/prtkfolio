/**
 * The three gold dots in front of a section heading. Decorative: the heading
 * beside them carries the meaning.
 */
export function SectionDots() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center gap-1"
    >
      {[0, 1, 2].map((dot) => (
        <span key={dot} className="bg-gold block size-[5px] rounded-full" />
      ))}
    </span>
  );
}

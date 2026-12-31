/**
 * Copies text using the async Clipboard API, with a synchronous fallback for
 * contexts where the async API is denied (insecure origins, restricted
 * embeddings, some headless environments).
 *
 * Returns true only when a copy actually happened, so the UI never claims
 * success for a no-op.
 */
export async function writeToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Denied, or missing altogether on an insecure origin, where the types still
    // claim it exists. Fall through to the legacy path.
  }

  if (typeof document === "undefined") return false;

  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.setAttribute("aria-hidden", "true");
  area.style.position = "fixed";
  area.style.top = "-1000px";
  area.style.opacity = "0";
  document.body.appendChild(area);

  try {
    area.select();
    // eslint-disable-next-line @typescript-eslint/no-deprecated -- The only copy that works where the async API is missing.
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    document.body.removeChild(area);
  }
}

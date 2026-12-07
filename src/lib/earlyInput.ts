/**
 * The HTML is prerendered, so on a slow phone people can tick or type before React starts.
 * React keeps what they entered on the page but does not know about it; call this once on
 * mount to copy it into state. Returns only filled text fields and ticked boxes.
 */
export function earlyInput(form: HTMLFormElement | null): Record<string, string | true> {
  const out: Record<string, string | true> = {};
  for (const el of form?.elements ?? []) {
    if (el instanceof HTMLInputElement && (el.type === "checkbox" || el.type === "radio")) {
      if (el.checked) out[el.name] = el.type === "radio" ? el.value : true;
    } else if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement) {
      if (el.name && el.value) out[el.name] = el.value;
    }
  }
  return out;
}

import { emergency, safetyRule } from "../data/safety.ts";

/** Short safety reminder next to fault-related content; same words as on the home page. */
export default function SafetyNote({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <div className="earth-stripe" aria-hidden="true" />
      <p className="mt-3 text-ink">{safetyRule}</p>
      <p className="mt-2 font-bold text-navy">
        {emergency} <a href="tel:112" className="underline underline-offset-2">112</a>.
      </p>
    </div>
  );
}

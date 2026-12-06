import CallCta from "./CallCta.tsx";
import PhoneLink from "./PhoneLink.tsx";
import { hasPhone } from "../data/company.ts";
import { usePastHero } from "../lib/usePastHero.ts";

/** Sticky contact bar on phones and tablets; on the home page it waits until the hero button is gone. */
export default function MobileCallBar() {
  const show = usePastHero();
  return (
    <div className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white transition-[transform,visibility] duration-200 lg:hidden ${show ? "" : "invisible translate-y-full"}`}>
      <div className="grid grid-cols-2 gap-2 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <PhoneLink label={hasPhone ? "Skambinti" : "Telefonas"} className="btn btn-outline min-h-12 px-2 text-navy" />
        <CallCta className="btn btn-primary min-h-12 px-2" />
      </div>
    </div>
  );
}

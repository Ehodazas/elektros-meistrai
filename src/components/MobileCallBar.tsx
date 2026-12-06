import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { ClipboardList } from "lucide-react";
import PhoneLink from "./PhoneLink.tsx";
import { hasPhone } from "../data/company.ts";

/**
 * Sticky contact bar on phones and tablets. On the home page it appears once the hero
 * button has scrolled away, so the first screen has a single call to action.
 */
export default function MobileCallBar() {
  const home = useLocation().pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!home) return;
    const onScroll = () => setScrolled(window.scrollY > 280);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [home]);

  const show = !home || scrolled;
  return (
    <div className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white transition-[transform,visibility] duration-200 lg:hidden ${show ? "" : "invisible translate-y-full"}`}>
      <div className="grid grid-cols-2 gap-2 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <PhoneLink
          label={hasPhone ? "Skambinti" : "Telefonas"}
          className="btn btn-outline min-h-12 px-3 text-navy"
        />
        <Link to="/kontaktai#uzklausa" className="btn btn-primary min-h-12 px-3">
          <ClipboardList className="h-4 w-4" aria-hidden="true" />
          Užklausa
        </Link>
      </div>
    </div>
  );
}

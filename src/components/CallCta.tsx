import { Link } from "react-router";
import { Phone } from "lucide-react";
import { company, hasPhone } from "../data/company.ts";

/**
 * Primary call-to-action „Kviesti elektriką“. With a configured phone number it dials (tel:);
 * in the demo (no number) it opens the inquiry form instead – never a dead or fake call.
 */
export default function CallCta({ className = "btn btn-primary", label = "Kviesti elektriką" }: { className?: string; label?: string }) {
  if (hasPhone) {
    return (
      <a href={`tel:${company.phone}`} className={className}>
        <Phone className="h-4 w-4" aria-hidden="true" />
        {label}
      </a>
    );
  }
  return (
    <Link to="/kontaktai#uzklausa" className={className}>
      <Phone className="h-4 w-4" aria-hidden="true" />
      {label}
    </Link>
  );
}

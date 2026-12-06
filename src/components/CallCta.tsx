import { Link } from "react-router";

/**
 * The site's one primary call to action: always the same words, always the inquiry form.
 * Calling is a separate link that shows the number (PhoneLink).
 */
export default function CallCta({ className = "btn btn-primary", service }: {
  className?: string;
  /** Form value of the service to pre-select, e.g. "Apšvietimo montavimas". */
  service?: string;
}) {
  const query = service ? `?paslauga=${encodeURIComponent(service)}` : "";
  return <Link to={`/kontaktai${query}#uzklausa`} className={className}>Kviesti elektriką</Link>;
}

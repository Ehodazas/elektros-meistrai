import type { ReactNode } from "react";
import { Link } from "react-router";
import { ChevronRight } from "lucide-react";

type Crumb = { to?: string; label: string };

export default function PageHeader({
  title,
  lead,
  crumbs,
  children,
}: {
  title: string;
  lead?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  return (
    <section className="bg-panel">
      <div className="wrap pt-8 pb-10 md:pt-12 md:pb-14">
        <nav aria-label="Naršymo kelias" className="mb-6 text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-1.5">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
                {c.to ? (
                  <Link to={c.to} className="inline-flex min-h-6 items-center hover:text-navy hover:underline">{c.label}</Link>
                ) : (
                  <span aria-current="page" className="text-navy">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="max-w-5xl text-5xl font-extrabold sm:text-7xl lg:text-[5.25rem] lg:leading-[0.94]">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg text-ink">{lead}</p>}
        {children}
      </div>
      <div className="din-rail" aria-hidden="true" />
    </section>
  );
}

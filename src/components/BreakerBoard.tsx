import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router";
import { services } from "../data/services.ts";
import { priceGroups } from "../data/prices.ts";
import { company } from "../data/company.ts";

type Circuit = {
  id: string;
  /** Text on the label strip under the breaker – short enough for a phone. */
  label: string;
  title: string;
  /** One sentence; the full description is on the service page. */
  text: string;
  /** The one example price shown here: a `work` value from data/prices.ts. The rest is on /kainos. */
  price: string;
};

const circuit = (slug: string, label: string, text: string, price: string): Circuit => ({
  id: slug,
  label,
  title: services.find((s) => s.slug === slug)!.title,
  text,
  price,
});

/** The three most common reasons to call; every other service is on /paslaugos. */
const circuits: Circuit[] = [
  circuit("elektros-instaliacija", "Instaliacija", "Nauja instaliacija namui, butui ar patalpoms: nuo plano iki veikiančių lizdų.", "Atskira linija kaitlentei ar orkaitei"),
  circuit("gedimu-diagnostika", "Gedimai", "Randame, kodėl dingsta elektra ar išmuša automatą, ir sutvarkome.", "Atvykimas ir gedimo paieška"),
  circuit("elektros-skydai", "Skydai", "Surenkame naują skydą arba pakeičiame seną, kiekvieną grupę pažymime.", "Buto skydo keitimas (iki 12 grupių)"),
];

const priceRows = priceGroups.flatMap((g) => g.rows);

/**
 * Signature element: a drawn distribution board that works as the service finder. Each
 * breaker is a tab; the field beside (phones: under) it shows the switched-on service.
 * Answers: "Do you do what I need, and roughly what does it cost?"
 */
export default function BreakerBoard() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();

  const onKey = (e: KeyboardEvent) => {
    const n = circuits.length;
    const next = { ArrowRight: (active + 1) % n, ArrowLeft: (active - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="board">
      <div className="board-window">
        <div className="din-rail absolute inset-x-0 top-1/2 hidden -translate-y-1/2 sm:block" aria-hidden="true" />
        <div role="tablist" aria-label="Paslaugos" className="breakers" onKeyDown={onKey}>
          {circuits.map((c, i) => (
            <button
              key={c.id}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`${uid}-t-${c.id}`}
              aria-selected={i === active}
              aria-controls={`${uid}-p-${c.id}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className="breaker"
            >
              <span className="lever-slot" aria-hidden="true"><span className="lever" /></span>
              <span className="breaker-label">{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* All share one grid cell, so the field is always as tall as the longest text and nothing jumps. */}
      <div className="grid">
        {circuits.map((c, i) => {
          const price = priceRows.find((r) => r.work === c.price)!;
          return (
            <div
              key={c.id}
              role="tabpanel"
              id={`${uid}-p-${c.id}`}
              aria-labelledby={`${uid}-t-${c.id}`}
              data-on={i === active}
              className="circuit"
            >
              <div className="max-sm:col-span-2">
                <h2 className="text-2xl leading-none font-bold lg:text-[1.75rem] lg:leading-none">{c.title}</h2>
                <p className="mt-1 leading-snug text-ink sm:mt-1.5 sm:leading-normal">{c.text}</p>
              </div>
              <div className="max-sm:contents">
                <p className="font-display text-3xl leading-none font-bold whitespace-nowrap text-navy">{price.range}</p>
                <p className="text-sm leading-snug text-muted max-sm:col-span-2 max-sm:row-start-3 sm:mt-1.5">
                  Orientacinė kaina{company.demoMode && " (DEMO)"}: {price.work.charAt(0).toLowerCase() + price.work.slice(1)}, be medžiagų
                </p>
              </div>
              <Link to={`/paslaugos/${c.id}`} className="inline-flex min-h-11 items-center self-start font-bold max-sm:col-start-2 max-sm:row-start-2 max-sm:-my-2 text-navy underline decoration-amber decoration-2 underline-offset-4 hover:decoration-navy">
                Plačiau<span className="max-sm:sr-only">&nbsp;apie paslaugą</span>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

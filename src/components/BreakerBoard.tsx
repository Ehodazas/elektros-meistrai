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
  to: string;
  more: string;
};

const circuit = (slug: string, label: string, text: string, price: string): Circuit => ({
  id: slug,
  label,
  title: services.find((s) => s.slug === slug)!.title,
  text,
  price,
  to: `/paslaugos/${slug}`,
  more: "Plačiau apie paslaugą",
});

const circuits: Circuit[] = [
  circuit("elektros-instaliacija", "Instaliacija", "Nauja instaliacija namui, butui ar patalpoms: nuo plano iki veikiančių lizdų.", "Atskira linija kaitlentei ar orkaitei"),
  circuit("gedimu-diagnostika", "Gedimai", "Surandame, kodėl dingsta elektra ar išmuša automatą, ir pašaliname priežastį.", "Atvykimas ir gedimo paieška"),
  circuit("elektros-skydai", "Skydai", "Surenkame naują skydą arba pakeičiame seną, kiekvieną grupę pažymime.", "Buto skydo keitimas (iki 12 grupių)"),
  circuit("apsvietimo-montavimas", "Apšvietimas", "Vidaus ir lauko šviestuvai, LED juostos ir patogus jų valdymas.", "Lubinio ar sieninio šviestuvo montavimas"),
  circuit("instaliacijos-renovacija", "Renovacija", "Pasenusius laidus pakeičiame naujais, jei reikia – etapais, po kelias patalpas.", "Buto instaliacijos keitimas"),
  {
    id: "kiti-darbai",
    label: "Kita",
    title: "Kiti elektros darbai",
    text: "Technikos prijungimas, įkrovimo stotelės, matavimai ir smulkūs darbai.",
    price: "Buitinės technikos pajungimas",
    to: "/paslaugos",
    more: "Visos paslaugos",
  },
];

const priceRows = priceGroups.flatMap((g) => g.rows);

/**
 * Signature element: a drawn distribution board that works as the service finder. Each
 * breaker is a tab; the strip under the rail shows the switched-on service.
 * Answers: "Do you do what I need, and roughly what does it cost?"
 */
export default function BreakerBoard() {
  const [active, setActive] = useState(3);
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

      {/* All six share one grid cell, so the strip is always as tall as the longest and nothing jumps. */}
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
              <h2 className="text-2xl leading-none font-bold lg:text-[1.75rem] lg:leading-[1.05]">{c.title}</h2>
              <p className="lg:order-1">
                <span className="block font-display text-2xl leading-none font-bold whitespace-nowrap text-navy lg:text-[1.75rem]">
                  {price.range}{price.unit === "m²" && " / m²"}
                </span>
                <span className="mt-1 block text-sm leading-snug text-muted">
                  {price.work}, be medžiagų{company.demoMode && " (DEMO)"}
                </span>
              </p>
              <p className="text-ink">{c.text}</p>
              <Link to={c.to} className="inline-flex min-h-11 items-center font-bold whitespace-nowrap text-navy underline lg:order-2 decoration-amber decoration-2 underline-offset-4 hover:decoration-navy lg:justify-end">
                {c.more}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

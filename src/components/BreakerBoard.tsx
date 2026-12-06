import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Link } from "react-router";
import Photo from "./Photo.tsx";
import { extraServices, services } from "../data/services.ts";
import { priceGroups } from "../data/prices.ts";
import { company } from "../data/company.ts";
import type { PhotoKey } from "../data/photos.ts";

type Circuit = {
  id: string;
  /** Text on the label strip under the breaker – short enough for a phone. */
  label: string;
  /** Typical rating for such a circuit, printed on the breaker body (decorative). */
  rating: string;
  title: string;
  text: string;
  photo: PhotoKey;
  photoAlt: string;
  points: string[];
  prices: string;
  formValue: string;
  to: string;
  more: string;
};

const fromService = (slug: string, label: string, rating: string, prices: string, photo?: [PhotoKey, string]): Circuit => {
  const s = services.find((x) => x.slug === slug)!;
  return {
    id: slug,
    label,
    rating,
    title: s.title,
    text: s.summary,
    photo: photo?.[0] ?? s.image,
    photoAlt: photo?.[1] ?? s.imageAlt,
    points: s.includes.slice(0, 4),
    prices,
    formValue: s.formValue,
    to: `/paslaugos/${s.slug}`,
    more: "Apie šią paslaugą",
  };
};

const circuits: Circuit[] = [
  fromService("elektros-instaliacija", "Instaliacija", "B16", "instaliacija"),
  fromService("gedimu-diagnostika", "Gedimai", "30 mA", "gedimai"),
  fromService("elektros-skydai", "Skydai", "C40", "skydai"),
  fromService("apsvietimo-montavimas", "Apšvietimas", "B10", "apsvietimas", ["kitchenEvening", "Vakaro virtuvė: šviečia lubų šviestuvai ir juosta po spintelėmis"]),
  fromService("instaliacijos-renovacija", "Renovacija", "B16", "instaliacija"),
  {
    id: "kiti-darbai",
    label: "Kita",
    rating: "B20",
    title: "Kiti elektros darbai",
    text: "Mažesni ir rečiau užsakomi darbai. Jei savo neradote, parašykite – pasakysime, ar galime padėti.",
    photo: "cablesHands",
    photoAlt: "Rankos karpo ir rūšiuoja spalvotus laidus ant stalo",
    points: extraServices.map((x) => x.title),
    prices: "kita",
    formValue: "Kita",
    to: "/paslaugos",
    more: "Visos paslaugos",
  },
];

/**
 * Signature element: a drawn distribution board that works as the service finder. Each
 * breaker is a tab; switching one on runs a wire down to the panel and lights it up.
 * Answers: "Do you do what I need, and roughly what does it cost?"
 */
export default function BreakerBoard() {
  const [active, setActive] = useState(3);
  // The first lighting-up waits for the headline; later ones answer the click at once.
  const [touched, setTouched] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();

  const select = (i: number, focus = false) => {
    setActive(i);
    setTouched(true);
    if (focus) tabs.current[i]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const n = circuits.length;
    const next = { ArrowRight: (active + 1) % n, ArrowLeft: (active - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next, true);
  };

  const style = { "--hero-delay": touched ? "0s" : "0.35s" } as CSSProperties;

  return (
    <div style={style} className="[--board-pad:0.5rem]">
      <div className="board">
        <div className="din-rail absolute inset-x-0 top-1/2 hidden -translate-y-1/2 sm:block" aria-hidden="true" />
        <div role="tablist" aria-label="Paslaugos" className="relative grid grid-cols-3 gap-1.5 sm:grid-cols-6 sm:gap-2" onKeyDown={onKey}>
          {circuits.map((c, i) => {
            const on = i === active;
            return (
              <button
                key={c.id}
                ref={(el) => { tabs.current[i] = el; }}
                type="button"
                role="tab"
                id={`${uid}-t-${c.id}`}
                aria-selected={on}
                aria-controls={`${uid}-p-${c.id}`}
                tabIndex={on ? 0 : -1}
                onClick={() => select(i)}
                className="breaker"
              >
                <span className="breaker-body" aria-hidden="true">
                  <span className="screw" />
                  <span className="breaker-rating">{c.rating}</span>
                  <span className="lever-slot"><span className="lever" /></span>
                  <span className="screw" />
                </span>
                <span className="breaker-label">{c.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Wire from the switched-on breaker down to the panel */}
      <div className="relative h-8 sm:h-10" aria-hidden="true">
        <span key={active} className="live-wire" style={{ "--x3": ((active % 3) + 0.5) / 3, "--x6": (active + 0.5) / 6 } as CSSProperties} />
      </div>

      {circuits.map((c, i) => {
        const group = priceGroups.find((g) => g.id === c.prices)!;
        return (
          <div
            key={c.id}
            role="tabpanel"
            id={`${uid}-p-${c.id}`}
            aria-labelledby={`${uid}-t-${c.id}`}
            hidden={i !== active}
            className="border-t-4 border-amber bg-white"
          >
            <div className="grid lg:grid-cols-[1.25fr_1fr]">
              <div className="light-up relative aspect-[16/10] overflow-hidden bg-navy lg:aspect-auto lg:min-h-[30rem]">
                <Photo name={c.photo} alt={c.photoAlt} sizes="(min-width: 1024px) 660px, 100vw" priority={i === 3} className="absolute inset-0" />
              </div>
              <div className="flex flex-col p-5 sm:p-8 lg:p-10">
                <h2 className="text-4xl font-extrabold sm:text-5xl">{c.title}</h2>
                <p className="mt-3 text-lg text-muted">{c.text}</p>
                <ul className="mt-5 space-y-1.5">
                  {c.points.map((x) => (
                    <li key={x} className="relative pl-5 before:absolute before:top-[0.62em] before:left-0 before:h-0.5 before:w-3 before:bg-amber-dark">{x}</li>
                  ))}
                </ul>
                <dl className="mt-6 border-t border-line">
                  {group.rows.slice(0, 2).map((r) => (
                    <div key={r.work} className="flex items-baseline justify-between gap-4 border-b border-line py-2.5">
                      <dt className="text-[0.95rem] text-muted">{r.work}</dt>
                      <dd className="font-display text-xl font-bold whitespace-nowrap text-navy">{r.range}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-2 text-sm text-muted">
                  {company.demoMode && "Pavyzdinės kainos (DEMO), be medžiagų. "}
                  <Link to={`/kainos#${group.id}`} className="underline underline-offset-2 hover:text-navy">Visos kainos</Link>
                </p>
                <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:gap-6">
                  <Link to={`/kontaktai?paslauga=${encodeURIComponent(c.formValue)}#uzklausa`} className="btn btn-navy">Gauti pasiūlymą</Link>
                  <Link to={c.to} className="inline-flex min-h-11 items-center font-bold text-navy underline decoration-amber decoration-2 underline-offset-4 hover:decoration-navy">{c.more}</Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

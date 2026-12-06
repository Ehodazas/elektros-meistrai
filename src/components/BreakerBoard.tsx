import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Link } from "react-router";
import Photo from "./Photo.tsx";
import { services } from "../data/services.ts";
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
  photo: PhotoKey;
  photoAlt: string;
  /** The one example price shown here: a `work` value from data/prices.ts. The rest is on /kainos. */
  price: string;
  formValue: string;
  to: string;
};

const fromService = (slug: string, label: string, rating: string, price: string, photo?: [PhotoKey, string]): Circuit => {
  const s = services.find((x) => x.slug === slug)!;
  return {
    id: slug,
    label,
    rating,
    title: s.title,
    photo: photo?.[0] ?? s.image,
    photoAlt: photo?.[1] ?? s.imageAlt,
    price,
    formValue: s.formValue,
    to: `/paslaugos/${s.slug}`,
  };
};

const priceRows = priceGroups.flatMap((g) => g.rows);

const circuits: Circuit[] = [
  fromService("elektros-instaliacija", "Instaliacija", "B16", "Atskira linija kaitlentei ar orkaitei"),
  fromService("gedimu-diagnostika", "Gedimai", "30 mA", "Atvykimas ir gedimo paieška"),
  fromService("elektros-skydai", "Skydai", "C40", "Buto skydo keitimas (iki 12 grupių)"),
  fromService("apsvietimo-montavimas", "Apšvietimas", "B10", "Lubinio ar sieninio šviestuvo montavimas", ["kitchenEvening", "Vakaro virtuvė: šviečia lubų šviestuvai ir juosta po spintelėmis"]),
  fromService("instaliacijos-renovacija", "Renovacija", "B16", "Buto instaliacijos keitimas"),
  {
    id: "kiti-darbai",
    label: "Kita",
    rating: "B20",
    title: "Kiti elektros darbai",
    photo: "cablesHands",
    photoAlt: "Rankos karpo ir rūšiuoja spalvotus laidus ant stalo",
    price: "Buitinės technikos pajungimas",
    formValue: "Kita",
    to: "/paslaugos",
  },
];

const actions = (c: Circuit) => (
  <>
    <Link to={`/kontaktai?paslauga=${encodeURIComponent(c.formValue)}#uzklausa`} className="btn btn-navy max-sm:flex-1">Gauti pasiūlymą</Link>
    <Link to={c.to} className="inline-flex min-h-11 items-center font-bold text-navy underline decoration-amber decoration-2 underline-offset-4 hover:decoration-navy">
      Plačiau<span className="sr-only">: {c.title}</span>
    </Link>
  </>
);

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
      <div className="relative h-3 sm:h-6" aria-hidden="true">
        <span key={active} className="live-wire" style={{ "--x3": ((active % 3) + 0.5) / 3, "--x6": (active + 0.5) / 6 } as CSSProperties} />
      </div>

      {circuits.map((c, i) => {
        const price = priceRows.find((r) => r.work === c.price)!;
        return (
          <div
            key={c.id}
            role="tabpanel"
            id={`${uid}-p-${c.id}`}
            aria-labelledby={`${uid}-t-${c.id}`}
            hidden={i !== active}
            className="border-t-4 border-amber bg-white"
          >
            <div className="circuit grid grid-cols-[1fr_2fr] sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr]">
              <div className="light-up relative min-h-[clamp(8rem,calc(100svh-40rem),13rem)] overflow-hidden bg-navy sm:min-h-64 lg:min-h-0">
                <Photo name={c.photo} alt={c.photoAlt} sizes="(min-width: 1024px) 660px, 50vw" priority={i === 3} className="absolute inset-0" />
              </div>
              <div className="flex flex-col justify-center px-3.5 py-2 sm:px-8 lg:px-10">
                <h2 className="text-2xl leading-none font-extrabold sm:text-4xl lg:[@media(min-height:740px)]:text-5xl">{c.title}</h2>
                <p className="mt-1 font-display text-2xl leading-none font-bold text-navy sm:mt-2 sm:text-3xl lg:[@media(min-height:740px)]:mt-4 lg:[@media(min-height:740px)]:text-4xl">
                  {price.range}{price.unit === "m²" && " / m²"}
                </p>
                <p className="mt-1 text-sm leading-snug text-muted sm:text-base">
                  {price.work}, be medžiagų{company.demoMode && " (DEMO)"}
                </p>
                <div className="mt-3 hidden items-center lg:[@media(min-height:740px)]:mt-6 gap-6 sm:flex">{actions(c)}</div>
              </div>
              <div className="col-span-2 flex items-center gap-5 p-3 sm:hidden">{actions(c)}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

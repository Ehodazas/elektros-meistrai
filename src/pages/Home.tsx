import { Link } from "react-router";
import BreakerBoard from "../components/BreakerBoard.tsx";
import CallCta from "../components/CallCta.tsx";
import EstimateSample from "../components/EstimateSample.tsx";
import Faq from "../components/Faq.tsx";
import IssueAssistant from "../components/IssueAssistant.tsx";
import Photo from "../components/Photo.tsx";
import PhoneLink from "../components/PhoneLink.tsx";
import QuickCallback from "../components/QuickCallback.tsx";
import StatsBand from "../components/StatsBand.tsx";
import Testimonials from "../components/Testimonials.tsx";
import { company, placeholders } from "../data/company.ts";
import { emergency, safetyRule } from "../data/safety.ts";
import { projects } from "../data/projects.ts";

const steps = [
  { title: "Aprašote darbus", text: "Telefonu arba užklausos formoje. Nuotraukos padeda greičiau įvertinti situaciją." },
  { title: "Apžiūrime objektą", text: "Atvykstame suderintu laiku. Smulkiems darbams apžiūros dažnai nereikia." },
  { title: "Gaunate sąmatą", text: "Joje matote kiekvieną darbą ir medžiagas atskirai. Pradedame tik jums sutikus." },
  { title: "Atliekame ir parodome", text: "Patikriname instaliaciją, paaiškiname, kas padaryta, ir perduodame schemą." },
];

const linkCls = "inline-flex min-h-11 items-center font-bold text-navy underline decoration-amber decoration-2 underline-offset-4 hover:decoration-navy";

export default function Home() {
  const byId = (id: string) => projects.find((p) => p.id === id)!;
  const main = byId("lauko-apsvietimas");
  const others = ["moderniu-namu-instaliacija", "skirstomojo-skydo-irengimas", "buto-instaliacijos-renovacija", "biuro-elektros-instaliacija"].map(byId);

  return (
    <>
      {/* HERO – headline, one action, then the board across the full content width */}
      <section className="bg-panel pb-2 sm:pb-10 lg:pb-16">
        <div className="wrap pt-3.5 sm:pt-7 lg:pt-12">
          <h1 className="hero-title rise">
            Elektros darbai <span className="whitespace-nowrap">namams ir verslui</span>
          </h1>
          <div className="rise rise-2 mt-2 flex flex-col gap-3 sm:mt-3 sm:gap-5 sm:flex-row sm:items-end sm:justify-between lg:mt-4">
            <div>
              <p className="text-ink sm:text-lg">Prieš darbus suderiname kainą raštu.</p>
              <dl className="flex sm:mt-1 flex-wrap gap-x-3 text-[0.875rem] font-semibold text-navy min-[380px]:text-[0.95rem] sm:gap-x-6 sm:text-base">
                <div>
                  <dt className="sr-only">Aptarnaujama teritorija</dt>
                  <dd>
                    {company.serviceArea || placeholders.serviceArea}
                    {company.demoMode && <span className="ml-1 text-sm font-normal text-muted">(DEMO)</span>}
                  </dd>
                </div>
                <div>
                  <dt className="sr-only">Darbo laikas</dt>
                  <dd>I–V {company.hours[0].time}</dd>
                </div>
              </dl>
            </div>
            <CallCta className="btn btn-primary shrink-0 lg:min-h-14 lg:px-8" />
          </div>
          <div className="rise rise-3 mt-3 sm:mt-6 lg:mt-9">
            <BreakerBoard />
            <Link to="/paslaugos" className={`sm:mt-3 ${linkCls}`}>Apšvietimas, renovacija ir kiti darbai</Link>
          </div>
        </div>
      </section>

      <StatsBand />

      {/* SAFETY – marked with the green/yellow of the protective earth conductor */}
      <section id="problema" aria-labelledby="urgent-h" className="scroll-mt-20 bg-white">
        <div className="earth-stripe" aria-hidden="true" />
        <div className="wrap grid gap-10 py-12 md:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="flex flex-col">
            <h2 id="urgent-h" className="text-5xl font-extrabold sm:text-6xl">Kibirkščiuoja, kaista ar dingo elektra?</h2>
            <p className="mt-5 text-lg text-ink">
              {safetyRule} Išmušusio automato nelaikykite jėga.
            </p>
            <Link to="/paslaugos/gedimu-diagnostika" className={`mt-4 self-start ${linkCls}`}>Kaip ieškome gedimų</Link>
            {/* Desktop: stands at the foot of the column, level with the assistant's lower edge */}
            <p className="mt-5 flex items-center gap-5 border-t-2 border-navy pt-5 text-lg leading-snug font-bold text-navy lg:mt-auto lg:gap-7 lg:text-xl">
              <a href="tel:112" className="font-display text-7xl leading-[0.8] font-extrabold lg:text-9xl lg:leading-[0.8]" aria-label="Skambinti 112">112</a>
              <span>{emergency} 112.</span>
            </p>
          </div>
          <IssueAssistant />
        </div>
      </section>

      {/* ESTIMATE + STEPS */}
      <section className="defer-render bg-panel py-12 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-20">
          <div data-reveal="left" className="order-2 lg:order-1">
            <EstimateSample />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-5xl font-extrabold sm:text-6xl">Pirma sąmata, tada darbai</h2>
            <ol className="mt-7 space-y-5">
              {steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.5rem_1fr]">
                  <span className="font-display text-3xl leading-none font-extrabold text-navy" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3 className="text-2xl font-bold">{s.title}</h3>
                    <p className="mt-1 text-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link to="/kainos" className={`mt-6 ${linkCls}`}>Visos orientacinės kainos</Link>
          </div>
        </div>
      </section>

      {/* PROJECTS – one large example, the rest as an index */}
      <section className="bg-navy text-white">
        <div className="grid lg:grid-cols-[1.2fr_1fr]">
          <Link to={`/atlikti-darbai?projektas=${main.id}`} className="img-zoom relative block lg:min-h-[42rem]">
            <div className="relative aspect-[4/3] overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto">
              <Photo name={main.images[0].key} alt={main.images[0].alt} sizes="(min-width: 1024px) 55vw, 100vw" className="absolute inset-0" />
            </div>
            {/* Under the photo on phones, so it never covers the lit entrance */}
            <span className="block bg-navy px-4 pt-4 font-display text-2xl font-bold text-white sm:px-6 lg:absolute lg:bottom-0 lg:left-0 lg:py-3 lg:text-3xl">{main.title}</span>
          </Link>
          <div className="px-4 py-12 sm:px-6 lg:max-w-[38rem] lg:py-20 lg:pr-8 lg:pl-16">
            <h2 className="text-5xl font-extrabold text-white sm:text-6xl">Darbų pavyzdžiai</h2>
            {company.demoMode && (
              <p className="mt-4 text-white/75">Demonstracinis turinys: projektai ir nuotraukos iliustruoja darbų tipus, tai nėra realūs įmonės objektai.</p>
            )}
            <ul className="mt-7 border-t border-white/25">
              {others.map((p) => (
                <li key={p.id} className="border-b border-white/25">
                  <Link to={`/atlikti-darbai?projektas=${p.id}`} className="group block py-4">
                    <span className="font-display text-2xl font-bold text-white decoration-amber decoration-2 underline-offset-4 group-hover:underline">{p.title}</span>
                    <span className="mt-0.5 block text-white/75">{p.objective}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/atlikti-darbai" className="btn btn-outline-light mt-8">Visi pavyzdžiai</Link>
          </div>
        </div>
      </section>

      <Testimonials />
      <Faq />

      {/* CONTACT */}
      <section className="defer-render bg-amber py-12 md:py-20">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_28rem] lg:items-center lg:gap-20">
          <div>
            <h2 className="text-5xl font-extrabold sm:text-7xl">Reikia elektriko?</h2>
            <p className="mt-4 max-w-lg text-lg text-navy">Palikite numerį ir perskambinsime, arba iš karto aprašykite darbus užklausoje.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <CallCta className="btn btn-outline text-navy" />
              {/* Phones already have the number in the sticky bar */}
              <PhoneLink className="btn btn-outline text-navy max-lg:hidden" />
            </div>
          </div>
          <QuickCallback />
        </div>
      </section>
    </>
  );
}

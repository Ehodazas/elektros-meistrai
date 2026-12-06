import { Link } from "react-router";
import {
  AlertTriangle, ArrowRight, Building, Building2, CalendarCheck, CarFront, Check, ClipboardList, FileText, Flame, Gauge,
  Clock, House, MapPin, MessageSquare, Plug, PowerOff, Radar, Ruler, Sparkles, Wrench, Zap, ZapOff,
} from "lucide-react";
import Photo from "../components/Photo.tsx";
import WireEdge from "../components/WireEdge.tsx";
import HeroCircuit from "../components/HeroCircuit.tsx";
import ServicesShowcase from "../components/ServicesShowcase.tsx";
import ProcessTimeline from "../components/ProcessTimeline.tsx";
import CtaBand from "../components/CtaBand.tsx";
import QuickCallback from "../components/QuickCallback.tsx";
import StatsBand from "../components/StatsBand.tsx";
import Testimonials from "../components/Testimonials.tsx";
import Faq from "../components/Faq.tsx";
import IssueAssistant from "../components/IssueAssistant.tsx";
import { extraServices } from "../data/services.ts";
import { categoryLabels, projects } from "../data/projects.ts";
import { company, placeholders } from "../data/company.ts";
import CallCta from "../components/CallCta.tsx";
import { stagger } from "../lib/stagger.ts";

const promises = [
  { icon: ClipboardList, title: "Raštiška sąmata", text: "prieš pradedant darbus" },
  { icon: CalendarCheck, title: "Suderintas laikas", text: "atvykstame, kada sutarta" },
  { icon: Sparkles, title: "Tvarkinga darbo vieta", text: "išvežame atliekas" },
  { icon: FileText, title: "Schema ir paaiškinimai", text: "pridavus darbus" },
];

const steps = [
  { icon: MessageSquare, title: "Užklausa", text: "Aprašote darbus telefonu arba užklausos formoje. Nuotraukos padeda greičiau įvertinti situaciją." },
  { icon: Ruler, title: "Apžiūra", text: "Atvykstame suderintu laiku, apžiūrime objektą ir aptariame, ką ir kaip reikia atlikti." },
  { icon: ClipboardList, title: "Sąmata ir planas", text: "Pateikiame raštišką sąmatą su darbų apimtimi, medžiagomis ir preliminariu terminu." },
  { icon: Wrench, title: "Darbai ir pridavimas", text: "Atliekame darbus, patikriname instaliaciją, paaiškiname, kas padaryta, ir perduodame schemą." },
];

const urgentSigns = [
  { icon: ZapOff, title: "Dingo elektra", text: "visame bute ar tik dalyje patalpų" },
  { icon: PowerOff, title: "Nuolat išmuša automatą", text: "ar nuotėkio srovės jungiklį" },
  { icon: Flame, title: "Kaista laidai ar lizdai", text: "jaučiamas degėsių kvapas" },
  { icon: Zap, title: "Kibirkščiuoja lizdas", text: "girdisi traškėjimas ar zvimbimas" },
];

const extraIcons = { plug: Plug, car: CarFront, gauge: Gauge, motion: Radar, building: Building, meter: Gauge } as const;

export default function Home() {
  const featured = [projects[0], projects[2], projects[5]];

  return (
    <>
      {/* HERO – full-bleed photo with callback card */}
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 -z-10">
          <Photo
            name="heroPanel"
            alt="Elektrikas montuoja automatinius jungiklius šiuolaikiniame elektros skyde"
            sizes="100vw"
            priority
            className="kenburns object-[70%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/40 lg:via-navy/80 lg:to-navy/10" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy/80 to-transparent" aria-hidden="true" />
          <HeroCircuit />
        </div>

        <WireEdge fill="#ffffff" />
        <div className="wrap grid items-center gap-10 pt-7 pb-20 md:pt-20 md:pb-28 lg:min-h-[40rem] lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:pt-24 lg:pb-32">
          <div>
            <p className="eyebrow rise !text-amber">Elektriko paslaugos</p>
            <h1 className="rise rise-2 mt-3 text-[2.1rem] leading-[1.08] font-extrabold text-white sm:mt-4 sm:text-5xl xl:text-[3.6rem]">
              Elektros darbai <span className="text-amber">namams ir verslui</span>
            </h1>
            <p className="rise rise-3 mt-4 max-w-xl text-[1.05rem] text-white/80 sm:mt-6 sm:text-lg">
              Instaliacija, gedimų diagnostika, elektros skydai ir apšvietimas. Kainą suderiname raštu prieš pradėdami darbus.
            </p>
            <dl className="rise rise-4 mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] font-medium text-white">
              <div className="flex items-center gap-2">
                <dt className="sr-only">Aptarnaujama teritorija</dt>
                <MapPin className="h-4 w-4 text-amber" aria-hidden="true" />
                <dd>
                  {company.serviceArea || placeholders.serviceArea}
                  {company.demoMode && <span className="ml-1.5 rounded-sm bg-white/10 px-1 py-px text-[0.62rem] tracking-wider text-white/60">DEMO</span>}
                </dd>
              </div>
              <div className="flex items-center gap-2">
                <dt className="sr-only">Darbo laikas</dt>
                <Clock className="h-4 w-4 text-amber" aria-hidden="true" />
                <dd>I–V {company.hours[0].time}</dd>
              </div>
            </dl>
            <div className="rise rise-5 mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <CallCta />
              <Link to="/kainos" className="btn btn-outline-light">
                Paslaugos ir kainos <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <a href="#problema" className="rise rise-6 mt-5 inline-flex min-h-11 items-center gap-2 text-[0.95rem] text-white/80 underline-offset-4 hover:text-white hover:underline">
              <span className="grid h-6 w-6 place-items-center rounded-full border border-amber/60 text-amber" aria-hidden="true">?</span>
              Kilo gedimas? Pasirinkite problemą
            </a>
            <ul className="rise rise-6 mt-7 flex flex-col gap-x-6 gap-y-3 text-[0.95rem] text-white/85 sm:flex-row sm:flex-wrap lg:mt-9">
              {["Raštiška sąmata prieš darbus", "Darbai pagal galiojančius reikalavimus", "Tvarkinga darbo vieta po darbų"].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-amber text-navy" aria-hidden="true">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rise rise-4 lg:justify-self-end lg:w-full lg:max-w-[26rem]">
            <QuickCallback />
          </div>
        </div>
      </section>

      {/* PROMISES / STATS */}
      <StatsBand />
      <section aria-label="Ką užtikriname" className="border-b border-line bg-white">
        <ul className="wrap grid grid-cols-2 gap-x-4 gap-y-6 py-8 lg:grid-cols-4">
          {promises.map((p, i) => (
            <li key={p.title} data-reveal style={stagger(i)} className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-sm bg-blue/10 text-blue" aria-hidden="true">
                <p.icon className="h-5 w-5" />
              </span>
              <div className="leading-tight">
                <p className="font-display font-bold text-navy">{p.title}</p>
                <p className="text-sm text-muted">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* SERVICES */}
      <section className="border-t border-line bg-white py-12 md:py-24">
        <div className="wrap">
          <div className="tech-rule mb-10" data-reveal aria-hidden="true" />
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between" data-reveal>
            <div>
              <p className="eyebrow">01 / Paslaugos</p>
              <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">Pagrindiniai elektros darbai</h2>
            </div>
            <Link to="/paslaugos" className="link-arrow">
              Visos paslaugos <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ServicesShowcase />

          {/* Extra services */}
          <div className="mt-10 md:mt-16">
            <h3 className="text-2xl font-extrabold" data-reveal>Taip pat atliekame</h3>
            <ul className="mt-6 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {extraServices.map((x, i) => {
                const Icon = extraIcons[x.icon];
                return (
                  <li key={x.title} data-reveal style={stagger(i % 3)} className="spotlight group flex items-center gap-4 bg-white p-4 sm:items-start sm:p-6 [--spot:rgba(37,99,235,0.09)]">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-sm bg-navy text-amber transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105" aria-hidden="true">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display font-bold text-navy">{x.title}</p>
                      <p className="mt-1 hidden text-[0.93rem] text-muted sm:block">{x.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* URGENT SIGNS + ISSUE ASSISTANT */}
      <section id="problema" aria-labelledby="urgent-h" className="scroll-mt-24 bg-navy py-12 text-white md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
          <div data-reveal="left">
            <p className="eyebrow !text-amber">02 / Gedimai ir sauga</p>
            <h2 id="urgent-h" className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">Ženklai, kad elektriko reikia kuo greičiau</h2>
            <p className="mt-5 text-lg text-white/75">
              Tokie gedimai gali kelti gaisro ar elektros smūgio pavojų. Nebandykite jų taisyti patys ir nelaikykite
              išmušusio automato jėga.
            </p>
            {/* On phones the assistant right below lists the same problems */}
            <ul className="mt-7 hidden divide-y divide-white/10 border-y border-white/10 md:block">
              {urgentSigns.map((u) => (
                <li key={u.title} className="flex items-center gap-4 py-3.5">
                  <u.icon className="h-5 w-5 shrink-0 text-amber" aria-hidden="true" />
                  <p className="text-white"><span className="font-semibold">{u.title}</span> <span className="text-white/60">– {u.text}</span></p>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex gap-3 rounded-md border border-amber/40 bg-amber/10 p-5">
              <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-amber" aria-hidden="true" />
              <p className="text-white/90">
                <strong className="text-white">Pirmiausia saugumas:</strong> jei tai saugu ir jungiklis lengvai pasiekiamas,
                atjunkite elektrą. Nelieskite laidų ir neardykite lizdų. Dūmai ar ugnis – išeikite ir skambinkite{" "}
                <a href="tel:112" className="font-bold text-amber underline underline-offset-2">112</a>.
              </p>
            </div>
            <Link to="/paslaugos/gedimu-diagnostika" className="link-arrow mt-7 !text-amber">
              Apie gedimų diagnostiką <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div data-reveal="right">
            <IssueAssistant />
          </div>
        </div>
      </section>

      {/* RESIDENTIAL / COMMERCIAL */}
      <section className="defer-render py-12 md:py-24">
        <div className="wrap">
          <div className="max-w-2xl" data-reveal>
            <p className="eyebrow">03 / Objektai</p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">Butams, namams ir verslui</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              {
                icon: House,
                title: "Butai ir namai",
                photo: "villaWinter" as const,
                alt: "Šiuolaikinis gyvenamasis namas žiemą su apšviestais langais",
                text: "Instaliacija naujame name, buto renovacija, skydo keitimas, apšvietimas ir gedimų šalinimas.",
                items: ["Naujos statybos namai", "Butų renovacija", "Virtuvės ir vonios kambariai", "Lauko apšvietimas"],
              },
              {
                icon: Building2,
                title: "Komercinės patalpos",
                photo: "roundLamps" as const,
                alt: "Apvalūs pakabinami šviestuvai šiuolaikinėje komercinėje patalpoje",
                text: "Biurai, prekybos ir paslaugų patalpos, sandėliai. Darbus deriname taip, kad prastovos būtų kuo mažesnės.",
                items: ["Biurų elektros instaliacija", "Apšvietimo modernizavimas", "Skydų įrengimas ir keitimas", "Darbai ne darbo valandomis"],
              },
            ].map((b, i) => (
              <article key={b.title} data-reveal style={stagger(i)} className="img-zoom flex flex-col overflow-hidden rounded-md border border-line bg-white">
                <div className="aspect-[16/9] overflow-hidden">
                  <Photo name={b.photo} alt={b.alt} sizes="(min-width: 768px) 600px, 100vw" />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-9">
                  <div className="flex items-center gap-3">
                    <b.icon className="h-6 w-6 text-blue" aria-hidden="true" />
                    <h3 className="text-2xl font-extrabold">{b.title}</h3>
                  </div>
                  <p className="mt-3 text-muted">{b.text}</p>
                  <ul className="mt-6 hidden gap-2.5 sm:grid sm:grid-cols-2">
                    {b.items.map((it) => (
                      <li key={it} className="flex items-start gap-2 text-[0.95rem]">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-blue" aria-hidden="true" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="defer-render bg-navy py-12 text-white md:py-24">
        <div className="wrap">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between" data-reveal>
            <div>
              <p className="eyebrow !text-amber">04 / Atlikti darbai</p>
              <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">Pavyzdiniai projektai</h2>
              {company.demoMode && (
                <p className="mt-3 max-w-xl text-sm text-white/60">
                  Demonstracinis turinys: projektai ir nuotraukos iliustruoja darbų tipus, tai nėra realūs įmonės objektai.
                </p>
              )}
            </div>
            <Link to="/atlikti-darbai" className="link-arrow !text-amber">
              Visi darbai <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Phones: swipe sideways with native scrolling; from 768 px a three-column grid */}
          <ul className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 md:mx-0 md:mt-10 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
            {featured.map((p, i) => (
              <li key={p.id} data-reveal style={stagger(i)} className="w-[78%] shrink-0 snap-center md:w-auto">
                <Link to={`/atlikti-darbai?projektas=${p.id}`} className="img-zoom group block">
                  <div data-reveal="mask" className="aspect-[4/5] overflow-hidden rounded-md bg-navy-2">
                    <Photo name={p.images[0].key} alt={p.images[0].alt} sizes="(min-width: 768px) 33vw, 100vw" />
                  </div>
                  <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-wider text-amber">{categoryLabels[p.category]} · {p.objectType}</p>
                  <h3 className="mt-1 text-xl font-bold text-white group-hover:underline group-hover:underline-offset-4">{p.title}</h3>
                  <p className="mt-2 border-l-2 border-amber/70 pl-3 text-[0.95rem] text-white/70"><span className="sr-only">Tikslas: </span>{p.objective}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PROCESS */}
      <section className="defer-render py-12 md:py-24">
        <div className="wrap">
          <div className="tech-rule mb-10" data-reveal aria-hidden="true" />
          <div className="max-w-2xl" data-reveal>
            <p className="eyebrow">05 / Darbo eiga</p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">Nuo užklausos iki veikiančios instaliacijos</h2>
          </div>
          <ProcessTimeline steps={steps} />
        </div>
      </section>

      <Testimonials />
      <Faq />

      <CtaBand />
    </>
  );
}

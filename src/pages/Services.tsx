import { Link } from "react-router";
import { ArrowRight, Check } from "lucide-react";
import PageHeader from "../components/PageHeader.tsx";
import Photo from "../components/Photo.tsx";
import PhoneCallout from "../components/PhoneCallout.tsx";
import CallCta from "../components/CallCta.tsx";
import CtaBand from "../components/CtaBand.tsx";
import { extraServices, services } from "../data/services.ts";

const chip = "inline-flex min-h-11 items-center rounded-sm bg-white px-4 font-semibold text-navy shadow-[inset_0_0_0_1px_var(--color-rail)] hover:bg-navy hover:text-white";

export default function Services() {
  return (
    <>
      <PageHeader
        title="Kokius darbus atliekame"
        lead="Nuo vieno lizdo iki visos instaliacijos. Orientacines kainas rasite kainų puslapyje, tikslią sumą nurodome sąmatoje po apžiūros."
        crumbs={[{ to: "/", label: "Pagrindinis" }, { label: "Paslaugos" }]}
      >
        <nav aria-label="Paslaugų sąrašas" className="mt-10">
          <ul className="flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.slug}>
                <a href={`#${s.slug}`} className={chip}>
                  {s.short}
                </a>
              </li>
            ))}
            <li>
              <a href="#kiti-darbai" className={chip}>Kiti darbai</a>
            </li>
          </ul>
        </nav>
      </PageHeader>

      <div className="py-8 md:py-12">
        {services.map((s, i) => (
          <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-h`} className="py-10 md:py-16">
            <div className="wrap grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div data-reveal={i % 2 ? "right" : "left"} className={`img-zoom relative aspect-[4/3] overflow-hidden rounded-md ${i % 2 ? "lg:order-2" : ""}`}>
                <Photo name={s.image} alt={s.imageAlt} sizes="(min-width: 1024px) 600px, 100vw" />
                <span className="absolute top-4 left-4 rounded-sm bg-navy px-2.5 py-1 font-display text-sm font-bold text-amber">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div data-reveal>
                <h2 id={`${s.slug}-h`} className="text-4xl font-extrabold sm:text-5xl">{s.title}</h2>
                <p className="mt-4 text-lg text-muted">{s.summary}</p>

                <div className="mt-7 grid gap-7 sm:grid-cols-2">
                  <div>
                    <h3 className="font-display text-sm font-bold uppercase tracking-wider text-navy">Ką atliekame</h3>
                    <ul className="mt-3 space-y-2">
                      {s.includes.slice(0, 4).map((x) => (
                        <li key={x} className="flex items-start gap-2 text-[0.95rem]">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-blue" aria-hidden="true" /> {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold uppercase tracking-wider text-navy">Kada kreiptis</h3>
                    <ul className="mt-3 space-y-2 text-[0.95rem] text-muted">
                      {s.applications.slice(0, 3).map((x) => (
                        <li key={x} className="border-l-2 border-amber pl-3">{x}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <p className="mt-7 text-[0.95rem]">
                  <strong className="text-navy">Nauda jums: </strong>
                  <span className="text-muted">{s.benefits.map((b) => b.title.toLowerCase()).join(", ")}.</span>
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <CallCta service={s.formValue} />
                  <Link to={`/paslaugos/${s.slug}`} className="btn btn-outline text-navy">
                    Plačiau apie paslaugą <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ))}

        <section id="kiti-darbai" aria-labelledby="kiti-darbai-h" className="wrap py-10 md:py-16">
          <h2 id="kiti-darbai-h" className="text-4xl font-extrabold sm:text-5xl">Kiti elektros darbai</h2>
          <dl className="mt-7 grid gap-x-16 gap-y-6 sm:grid-cols-2">
            {extraServices.map((x) => (
              <div key={x.title}>
                <dt className="font-display text-2xl leading-tight font-bold text-navy">{x.title}</dt>
                <dd className="mt-1 text-muted">{x.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <PhoneCallout />
      <CtaBand photo="socketWindow" photoAlt="Naujai montuojamas elektros lizdas šviesioje patalpoje" />
    </>
  );
}

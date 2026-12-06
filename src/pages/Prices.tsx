import { Link } from "react-router";
import { ArrowRight, Check, Clock, Info, MapPin } from "lucide-react";
import PageHeader from "../components/PageHeader.tsx";
import CtaBand from "../components/CtaBand.tsx";
import { priceFactors, priceGroups } from "../data/prices.ts";
import { company, placeholders } from "../data/company.ts";
import { stagger } from "../lib/stagger.ts";

export default function Prices() {
  return (
    <>
      <PageHeader
        eyebrow="Kainos"
        title="Kiek kainuoja elektros darbai"
        lead="Orientaciniai įkainiai dažniausiems darbams ir tai, kas lemia galutinę kainą. Tikslią sumą nurodome raštiškoje sąmatoje po apžiūros."
        crumbs={[{ to: "/", label: "Pagrindinis" }, { label: "Kainos" }]}
      >
        <nav aria-label="Kainų grupės" className="mt-10">
          <ul className="flex flex-wrap gap-2">
            {priceGroups.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`} className="inline-flex min-h-11 items-center rounded-sm border border-white/20 px-4 text-sm font-semibold text-white/85 hover:border-amber hover:text-white">
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <section className="py-12 md:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
          <div>
            {company.demoMode && (
              <p className="mb-8 flex gap-3 rounded-sm border border-amber/60 bg-amber/10 p-4 text-sm text-ink">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-dark" aria-hidden="true" />
                <span>
                  <strong>DEMO.</strong> Intervalai parinkti pagal viešai skelbiamų Lietuvos elektrikų kainų lygį ir rodo, kaip galėtų
                  atrodyti kainų puslapis. Tai ne šios įmonės kainos.
                </span>
              </p>
            )}

            {priceGroups.map((g) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="scroll-mt-28 [&+&]:mt-12">
                <h2 id={`${g.id}-h`} className="text-2xl font-extrabold">{g.title}</h2>
                <div className="tech-rule mt-3" data-reveal aria-hidden="true" />
                <table className="mt-2 w-full text-left text-[0.95rem]">
                  <caption className="sr-only">{g.title}: darbai, matavimo vienetas ir orientacinė kaina be medžiagų</caption>
                  <thead className="sr-only">
                    <tr><th scope="col">Darbas</th><th scope="col">Vienetas</th><th scope="col">Kaina</th><th scope="col">Užklausa</th></tr>
                  </thead>
                  <tbody>
                    {g.rows.map((r, i) => (
                      <tr key={r.work} data-reveal style={stagger(i)} className="group border-b border-line">
                        <th scope="row" className="py-4 pr-4 font-normal text-ink">{r.work}</th>
                        <td className="hidden w-28 py-4 pr-4 font-mono text-xs whitespace-nowrap text-muted sm:table-cell">{r.unit}</td>
                        <td className="w-28 py-4 pr-2 text-right font-display font-bold whitespace-nowrap text-navy">
                          {r.range}
                          <span className="block font-mono text-[0.68rem] font-normal text-muted sm:hidden">{r.unit}</span>
                        </td>
                        <td className="w-10 py-4 text-right">
                          <Link
                            to={`/kontaktai?paslauga=${encodeURIComponent(r.service)}#uzklausa`}
                            className="inline-grid h-10 w-10 place-items-center rounded-sm text-blue transition-[background-color,transform] duration-200 hover:bg-blue/10 group-hover:translate-x-0.5"
                            aria-label={`Užklausti: ${r.work}`}
                          >
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            ))}
            <p className="mt-6 text-sm text-muted">Kainos nurodytos už darbą, be medžiagų.</p>
          </div>

          <aside aria-labelledby="factors-h" className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="factors-h" className="text-xl font-extrabold">Kas lemia kainą</h2>
            <ul className="mt-5 space-y-5">
              {priceFactors.map((f) => (
                <li key={f.title} className="border-l-2 border-amber pl-4">
                  <p className="font-display font-bold text-navy">{f.title}</p>
                  <p className="mt-1 text-[0.95rem] text-muted">{f.text}</p>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-md bg-navy p-6 text-white">
              <p className="font-display text-lg font-bold text-white">Kaip gauti tikslią kainą</p>
              <ul className="mt-3 space-y-2 text-[0.95rem] text-white/80">
                {["Aprašote darbus ar atsiunčiate nuotraukų", "Smulkius darbus įvertiname iš karto", "Didesniems – apžiūra ir raštiška sąmata", "Kaina nesikeičia be jūsų sutikimo"].map((t) => (
                  <li key={t} className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-amber" aria-hidden="true" />{t}</li>
                ))}
              </ul>
              <dl className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm text-white/75">
                <div className="flex gap-2">
                  <dt className="sr-only">Aptarnaujama teritorija</dt>
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
                  <dd>{company.serviceArea || placeholders.serviceArea}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="sr-only">Darbo laikas</dt>
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
                  <dd>{company.hours[0].days}: {company.hours[0].time}</dd>
                </div>
              </dl>
              <Link to="/kontaktai#uzklausa" className="btn btn-primary mt-6 w-full">Gauti sąmatą</Link>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand title="Nežinote, kuri eilutė jums tinka?" text="Aprašykite situaciją – pasakysime, kokių darbų reikia ir kiek tai gali kainuoti." />
    </>
  );
}

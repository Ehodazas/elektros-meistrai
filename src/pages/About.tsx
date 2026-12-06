import { Link } from "react-router";
import { ArrowRight, Building2, CalendarCheck, Eye, FileText, MessageSquare, Ruler, ShieldCheck, Sparkles } from "lucide-react";
import PageHeader from "../components/PageHeader.tsx";
import Photo from "../components/Photo.tsx";
import CtaBand from "../components/CtaBand.tsx";
import { company } from "../data/company.ts";
import { stagger } from "../lib/stagger.ts";

const principles = [
  {
    icon: Sparkles,
    title: "Pažymėtas skydas ir schema",
    text: "Skyde pažymime kiekvieną grupę ir atiduodame instaliacijos schemą. Jei po kelerių metų prireiks ką nors keisti, bus aišku, kur kas yra.",
  },
  {
    icon: MessageSquare,
    title: "Aiškūs susitarimai",
    text: "Paprastai paaiškiname, ką darysime ir kodėl. Jei dirbdami randame tai, ko nebuvo sąmatoje, pirmiausia pasitariame su jumis.",
  },
  {
    icon: ShieldCheck,
    title: "Saugus darbas",
    text: "Dirbame atjungę elektrą, naudojame apsaugos priemones. Skyde įrengiame apsaugą nuo perkrovos ir nuotėkio srovės.",
  },
  {
    icon: CalendarCheck,
    title: "Suderintas laikas",
    text: "Prieš pradėdami susitariame dėl terminų. Darbus suderiname su tinkavimu, dažymu ir baldų montavimu.",
  },
  {
    icon: Eye,
    title: "Patogios lizdų vietos",
    text: "Kartu su jumis parenkame lizdų aukštį, jungiklių vietą prie durų ir šviestuvus virš darbastalio.",
  },
  {
    icon: Building2,
    title: "Darbai įmonėse",
    text: "Įmonėse stengiamės dirbti tada, kai mažiausiai trukdome. Jei reikia, atvykstame ne darbo valandomis.",
  },
];

const reasons = [
  { icon: ShieldCheck, title: "Elektros sauga", text: "Dėl netinkamai parinktų laidų ar automatų gali kilti gaisras. Elektrikas juos parenka pagal prietaisų galią." },
  { icon: FileText, title: "Teisės aktų reikalavimai", text: "Elektros įrenginių įrengimo tvarką nustato teisės aktai. Tai svarbu ir parduodant būstą ar keičiant patalpų paskirtį." },
  { icon: Ruler, title: "Matavimo prietaisai", text: "Gedimo vieta randama matuojant, todėl nereikia keisti to, kas dar veikia." },
  { icon: CalendarCheck, title: "Sąmata ir terminas", text: "Iš anksto žinote, kiek darbai kainuos ir kiek užtruks, todėl lengviau suplanuoti visą remontą." },
];

export default function About() {
  return (
    <>
      <PageHeader
        title="Kaip mes dirbame"
        lead={`${company.name} įrengia ir taiso elektros instaliaciją butuose, namuose ir įmonėse.`}
        crumbs={[{ to: "/", label: "Pagrindinis" }, { label: "Apie mus" }]}
      />

      {/* Approach */}
      <section className="py-16 md:py-24">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="aspect-[4/3] overflow-hidden rounded-md">
            <Photo name="cablesHands" alt="Elektriko rankos replėmis karpo ir rūšiuoja spalvotus laidus" sizes="(min-width: 1024px) 600px, 100vw" priority />
          </div>
          <div>
            <h2 className="text-4xl font-extrabold sm:text-5xl">Pradedame nuo pokalbio ir apžiūros</h2>
            <div className="prose-lt mt-5 text-lg text-muted">
              <p>
                Paklausiame, kaip naudosite patalpas, kokią techniką turite ir ką planuojate įsigyti vėliau. Apžiūrime skydą,
                laidus ir sienas.
              </p>
              <p>
                Tada pasiūlome, ką daryti, ir pateikiame sąmatą. Jei dalį darbų galima atidėti, tai pasakome iš karto.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="border-y border-line bg-white py-16 md:py-24">
        <div className="wrap">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-extrabold sm:text-5xl">Ko galite tikėtis</h2>
          </div>
          <ul className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => (
              <li key={p.title} data-reveal style={stagger(i % 3)} className="border-t-2 border-navy pt-6">
                <p.icon className="h-6 w-6 text-blue" aria-hidden="true" />
                <h3 className="mt-4 text-2xl font-bold">{p.title}</h3>
                <p className="mt-2 text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Residential & commercial */}
      <section className="py-16 md:py-24">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="lg:order-2 grid grid-cols-2 gap-3">
            <div className="aspect-[3/4] overflow-hidden rounded-md">
              <Photo name="switchInstall" alt="Elektrikas atsuktuvu montuoja jungiklį bute" sizes="(min-width: 1024px) 300px, 50vw" />
            </div>
            <div className="mt-10 aspect-[3/4] overflow-hidden rounded-md">
              <Photo name="officeCeiling" alt="Šviestuvai komercinės patalpos lubose" sizes="(min-width: 1024px) 300px, 50vw" />
            </div>
          </div>
          <div>
            <h2 className="text-4xl font-extrabold sm:text-5xl">Butai, namai ir įmonių patalpos</h2>
            <p className="mt-5 text-lg text-muted">
              Butuose ir namuose dažniausiai dirbame remonto metu: keičiame laidus ir skydus, montuojame šviestuvus. Įmonių
              patalpose derinamės prie darbo laiko ir pastato administratoriaus taisyklių.
            </p>
            <Link to="/paslaugos" className="link-arrow mt-6">
              Peržiūrėti paslaugas <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why a professional */}
      <section className="border-y border-line bg-white py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start" data-reveal="left">
            <h2 className="text-4xl font-extrabold sm:text-5xl">Kodėl elektros darbus verta patikėti elektrikui</h2>
            <p className="mt-5 text-lg text-muted">
              Blogai sujungtas laidas kurį laiką gali veikti, kol pradeda kaisti. Iš išorės tokios klaidos dažniausiai nematyti.
            </p>
            <div className="mt-8 hidden aspect-[4/3] overflow-hidden rounded-md lg:block">
              <Photo name="breakerGloves" alt="Elektrikas su apsauginėmis pirštinėmis tikrina automatinius jungiklius" sizes="480px" />
            </div>
          </div>
          <ul className="divide-y divide-line">
            {reasons.map((r, i) => (
              <li key={r.title} data-reveal style={stagger(i)} className="flex gap-5 py-7 first:pt-0 last:pb-0">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-sm bg-blue/10 text-blue" aria-hidden="true">
                  <r.icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-2xl font-bold">{r.title}</h3>
                  <p className="mt-2 text-muted">{r.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Demo notice / customization */}
      {company.demoMode && (
        <section id="demo" className="pb-4">
          <div className="wrap">
            <div className="rounded-md border border-dashed border-slate-400 bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-bold">Apie šią demonstracinę svetainę</h2>
              <p className="mt-3 text-muted">
                „{company.name}“ yra išgalvota įmonė, sukurta tik kaip svetainės pavyzdys. Svetainėje nenurodoma darbo patirtis,
                darbuotojų skaičius, kvalifikacijos, atestatai, licencijos ar apdovanojimai, nes jų nėra – realiai įmonei juos
                reikėtų nurodyti tik tokius, kokie yra iš tikrųjų. Kontaktai yra pavyzdiniai, o nuotraukos – iš Pexels nuotraukų banko
                ir nevaizduoja šios įmonės darbuotojų ar objektų.
              </p>
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}

/**
 * SEO: kiekvieno puslapio pavadinimas ir aprašymas.
 * Naudojama ir naršyklėje (usePageMeta), ir build metu (scripts/postbuild.ts),
 * kuris kiekvienam maršrutui sugeneruoja atskirą HTML su teisingais meta
 * žymenimis bei sitemap.xml. Todėl šiame faile negali būti importų.
 */

export type PageSeo = {
  path: string;
  title: string;
  description: string;
  /** Įtraukti į sitemap.xml (numatyta – taip). */
  sitemap?: boolean;
  /** Nuotrauka socialiniams tinklams – raktas iš photos.data.ts (npm run photos sukuria og-<raktas>.jpg). */
  ogImage?: string;
  priority?: number;
};

const BRAND = "ELEKTROS MEISTRAI";

export const pages: PageSeo[] = [
  {
    path: "/",
    title: `Elektriko paslaugos namams ir verslui | ${BRAND}`,
    description:
      "Elektros instaliacija, gedimų šalinimas, elektros skydų ir apšvietimo montavimas. Kainą suderiname raštu prieš pradėdami darbus.",
    ogImage: "heroPanel",
    priority: 1,
  },
  {
    path: "/paslaugos",
    title: `Elektros darbai: visos paslaugos | ${BRAND}`,
    description:
      "Elektros instaliacijos įrengimas, gedimų šalinimas, skydų ir apšvietimo montavimas, senų laidų keitimas butuose, namuose ir įmonėse.",
    ogImage: "socketsInstall",
    priority: 0.9,
  },
  {
    path: "/paslaugos/elektros-instaliacija",
    title: `Elektros instaliacijos įrengimas | ${BRAND}`,
    description:
      "Įrengiame elektros instaliaciją namuose ir butuose: tiesiame kabelius, montuojame lizdus, jungiklius ir skydus. Kainą suderiname iš anksto.",
    ogImage: "socketsInstall",
    priority: 0.8,
  },
  {
    path: "/paslaugos/gedimu-diagnostika",
    title: `Elektros gedimų paieška ir šalinimas | ${BRAND}`,
    description:
      "Išmuša automatą, neveikia lizdai ar kaista laidai? Matuodami randame gedimo vietą ir jį pašaliname.",
    ogImage: "multimeterPanel",
    priority: 0.8,
  },
  {
    path: "/paslaugos/elektros-skydai",
    title: `Elektros skydų montavimas ir keitimas | ${BRAND}`,
    description:
      "Surenkame ir montuojame naujus elektros skydus, keičiame senus, įrengiame nuotėkio srovės ir viršįtampių apsaugą.",
    ogImage: "breakerPanel",
    priority: 0.8,
  },
  {
    path: "/paslaugos/apsvietimo-montavimas",
    title: `Apšvietimo montavimas: vidaus, lauko, LED | ${BRAND}`,
    description:
      "Montuojame vidaus ir lauko šviestuvus, LED juostas, judesio jutiklius ir išmaniuosius jungiklius.",
    ogImage: "ledHall",
    priority: 0.8,
  },
  {
    path: "/paslaugos/instaliacijos-renovacija",
    title: `Senos elektros instaliacijos keitimas | ${BRAND}`,
    description:
      "Senus aliumininius laidus butuose ir namuose keičiame variniais, įrengiame įžeminimą ir nuotėkio srovės apsaugą.",
    ogImage: "residentialFuseBox",
    priority: 0.8,
  },
  {
    path: "/kainos",
    title: `Elektriko darbų kainos | ${BRAND}`,
    description:
      "Orientacinės elektros instaliacijos, gedimų šalinimo, elektros skydų ir apšvietimo montavimo kainos bei tai, kas lemia galutinę kainą.",
    ogImage: "breakerPanel",
    priority: 0.8,
  },
  {
    path: "/atlikti-darbai",
    title: `Elektros darbų pavyzdžiai | ${BRAND}`,
    description:
      "Elektros instaliacijos, skydų, apšvietimo ir senų laidų keitimo pavyzdžiai su nuotraukomis ir darbų sąrašu.",
    ogImage: "modernPanel",
    priority: 0.7,
  },
  {
    path: "/apie-mus",
    title: `Apie mus – kaip dirbame | ${BRAND}`,
    description:
      "Kaip dirbame: pokalbis ir apžiūra, sąmata, suderintas darbų laikas ir instaliacijos schema.",
    ogImage: "cablesHands",
    priority: 0.6,
  },
  {
    path: "/kontaktai",
    title: `Kontaktai – užsakyti elektriką | ${BRAND}`,
    description:
      "Aprašykite, kokių elektros darbų reikia, ir susisieksime dėl apžiūros bei kainos. Kontaktai ir darbo laikas.",
    ogImage: "socketsPliers",
    priority: 0.7,
  },
  {
    path: "/privatumo-politika",
    title: `Privatumo politika | ${BRAND}`,
    description: "Kaip tvarkome per svetainę pateiktus asmens duomenis, kokias teises turite ir kokie slapukai naudojami.",
    priority: 0.2,
  },
];

export const notFoundSeo: PageSeo = {
  path: "/404",
  title: `Puslapis nerastas | ${BRAND}`,
  description: "Ieškomas puslapis nerastas.",
  sitemap: false,
};

export function seoFor(path: string): PageSeo {
  const clean = path !== "/" ? path.replace(/\/+$/, "") : path;
  return pages.find((p) => p.path === clean) ?? notFoundSeo;
}

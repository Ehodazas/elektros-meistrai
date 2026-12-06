/**
 * KAINOS – [DEMO] pavyzdiniai intervalai.
 *
 * Skaičiai parinkti pagal viešai skelbiamų Lietuvos elektrikų kainų lygį (2025–2026 m.),
 * kad demonstracija būtų realistiška. Tai NE šios (išgalvotos) įmonės kainos.
 * Realiai įmonei įrašykite savo įkainius arba pašalinkite intervalus.
 * `service` – užklausos formos „Paslaugos tipas“ reikšmė.
 */

export type PriceRow = { work: string; unit: string; range: string; service: string };
export type PriceGroup = { id: string; title: string; rows: PriceRow[] };

export const priceGroups: PriceGroup[] = [
  {
    id: "instaliacija",
    title: "Elektros instaliacija",
    rows: [
      { work: "Naujas lizdas ar jungiklis su laidu iki skirstomosios dėžutės", unit: "vnt.", range: "40–90 €", service: "Elektros instaliacija" },
      { work: "Lizdo ar jungiklio keitimas", unit: "vnt.", range: "15–35 €", service: "Elektros instaliacija" },
      { work: "Buto instaliacijos keitimas", unit: "m²", range: "25–45 €", service: "Elektros instaliacija" },
      { work: "Atskira linija kaitlentei ar orkaitei", unit: "vnt.", range: "60–150 €", service: "Elektros instaliacija" },
    ],
  },
  {
    id: "gedimai",
    title: "Gedimų diagnostika ir šalinimas",
    rows: [
      { work: "Atvykimas ir gedimo paieška", unit: "iškvietimas", range: "40–80 €", service: "Gedimų šalinimas" },
      { work: "Tolesni darbai šalinant gedimą", unit: "val.", range: "30–45 €", service: "Gedimų šalinimas" },
      { work: "Izoliacijos varžos ir įžeminimo matavimai su protokolu", unit: "objektas", range: "80–200 €", service: "Gedimų šalinimas" },
    ],
  },
  {
    id: "skydai",
    title: "Elektros skydai",
    rows: [
      { work: "Buto skydo keitimas (iki 12 grupių)", unit: "vnt.", range: "200–450 €", service: "Elektros skydų montavimas" },
      { work: "Namo skydo surinkimas ir montavimas", unit: "vnt.", range: "nuo 400 €", service: "Elektros skydų montavimas" },
      { work: "Automatinio jungiklio ar nuotėkio srovės relės keitimas", unit: "vnt.", range: "15–40 €", service: "Elektros skydų montavimas" },
    ],
  },
  {
    id: "apsvietimas",
    title: "Apšvietimas",
    rows: [
      { work: "Lubinio ar sieninio šviestuvo montavimas", unit: "vnt.", range: "20–60 €", service: "Apšvietimo montavimas" },
      { work: "Įleidžiamo šviestuvo montavimas", unit: "vnt.", range: "10–20 €", service: "Apšvietimo montavimas" },
      { work: "LED juostos su maitinimo šaltiniu montavimas", unit: "m", range: "8–15 €", service: "Apšvietimo montavimas" },
      { work: "Lauko šviestuvas su judesio jutikliu", unit: "vnt.", range: "35–80 €", service: "Apšvietimo montavimas" },
    ],
  },
  {
    id: "kita",
    title: "Kiti darbai",
    rows: [
      { work: "Elektromobilio įkrovimo stotelės įrengimas", unit: "vnt.", range: "250–600 €", service: "Kita" },
      { work: "Buitinės technikos pajungimas", unit: "vnt.", range: "20–50 €", service: "Kita" },
    ],
  },
];

/** Kas lemia galutinę kainą – rodoma kaip principai. */
export const priceFactors: { title: string; text: string }[] = [
  { title: "Darbų apimtis", text: "Taškų, linijų ar šviestuvų skaičius ir tai, ar keičiama visa instaliacija, ar tik jos dalis." },
  { title: "Sienos ir lubos", text: "Gipskartonis, mūras ar betonas – nuo to priklauso, kiek laiko užtrunka kanalų išpjovimas." },
  { title: "Medžiagos", text: "Kabeliai, automatai ir šviestuvai į darbo kainą neįeina. Juos įrašome į sąmatą atskira eilute." },
  { title: "Vieta ir laikas", text: "Atstumas iki objekto ir tai, ar darbai vyksta darbo valandomis." },
];

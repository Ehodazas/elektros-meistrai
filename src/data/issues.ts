/**
 * Užklausos asistento „Kokia elektros problema?“ turinys.
 *
 * Tai NE gedimų taisymo instrukcija ir ne diagnostika: patarimai apsiriboja saugiais
 * veiksmais (nesinaudoti, atjungti pasiekiamu jungikliu, kviesti 112 esant pavojui)
 * ir padeda tiksliau aprašyti užklausą elektrikui.
 */

import { disconnect } from "./safety.ts";

export type IssueLevel = "danger" | "caution" | "routine";

export type Issue = {
  id: string;
  label: string;
  level: IssueLevel;
  /** Užklausos formos „Paslaugos tipas“ reikšmė. */
  service: string;
  /** Trumpi, saugūs kitų žingsnių patarimai. */
  advice: string[];
  /** Ką verta nurodyti aprašyme (rodoma kaip užuomina). */
  hint: string;
};

export const issues: Issue[] = [
  {
    id: "automatas",
    label: "Nuolat išmuša automatinį jungiklį",
    level: "caution",
    service: "Gedimų šalinimas",
    advice: [
      "Nejunkite automato vis iš naujo ir nelaikykite jo jėga – jis išjungia elektrą, kad laidai neperkaistų.",
      "Jei žinote, kuris prietaisas buvo įjungtas prieš pat išsijungimą, jo nebenaudokite. Kištuką traukite tik tada, kai lizdas nekaista ir nepažeistas.",
      "Ar kalta per didelė apkrova, drėgmė, ar pažeistas laidas, elektrikas nustatys matuodamas.",
    ],
    hint: "Kada išsijungia (įjungus konkretų prietaisą, lyjant, atsitiktinai), kuri patalpų dalis lieka be elektros.",
  },
  {
    id: "dingo",
    label: "Dingo elektra dalyje patalpų",
    level: "caution",
    service: "Gedimų šalinimas",
    advice: [
      "Pasiteiraukite, ar elektra yra kaimynams ir bendrose patalpose. Jei jos nėra visame pastate, praneškite elektros tinklų operatoriui.",
      "Jei elektros nėra tik jūsų patalpose ar jų dalyje, nebandykite ardyti lizdų, jungiklių ar skydo.",
    ],
    hint: "Kurios patalpos ar prietaisai be elektros, ar prieš tai buvo atliekami kokie nors darbai.",
  },
  {
    id: "lizdas",
    label: "Kaista arba kibirkščiuoja elektros lizdas",
    level: "danger",
    service: "Gedimų šalinimas",
    advice: [
      "Nebenaudokite šio lizdo ir jo nelieskite.",
      disconnect,
      "Nebandykite lizdo ardyti ar taisyti patys.",
    ],
    hint: "Kuriame kambaryje lizdas, kas buvo įjungta, ar matėte pajuodavimą ar lydymosi žymes.",
  },
  {
    id: "kvapas",
    label: "Jaučiamas degėsių kvapas",
    level: "danger",
    service: "Gedimų šalinimas",
    advice: [
      "Nebandykite ieškoti šaltinio ardydami lizdus, jungiklius ar šviestuvus.",
      disconnect,
      "Jei kvapas stiprėja arba nesate tikri, ar saugu likti, išeikite ir skambinkite 112.",
    ],
    hint: "Kur kvapas stipriausias ir kada jį pajutote.",
  },
  {
    id: "apsvietimas",
    label: "Neveikia apšvietimas",
    level: "routine",
    service: "Apšvietimo montavimas",
    advice: ["Parašykite, ar nešviečia vienas šviestuvas, ar keliose patalpose iš karto."],
    hint: "Kiek šviestuvų neveikia, kokio tipo (lubiniai, LED juostos, lauko) ir ar pakeitus lemputę niekas nepasikeitė.",
  },
  {
    id: "instaliacija",
    label: "Reikia naujos elektros instaliacijos",
    level: "routine",
    service: "Elektros instaliacija",
    advice: ["Parašykite, ar tai butas, namas, ar įmonės patalpos, ir koks apytikslis plotas. Tada suderinsime apžiūros laiką."],
    hint: "Apytikslis plotas, ar vyksta remontas, ar keičiama visa instaliacija, ar tik dalis.",
  },
  {
    id: "kita",
    label: "Kita problema",
    level: "routine",
    service: "Kita",
    advice: ["Trumpai aprašykite, kas nutiko. Atsakysime, ar galime padėti."],
    hint: "Kas nutiko arba ką reikia atlikti.",
  },
];

export const issueById = (id: string | null | undefined) => issues.find((i) => i.id === id);

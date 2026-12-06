import type { PhotoKey } from "./photos.ts";

export type Service = {
  slug: string;
  /** Pilnas pavadinimas (H1 paslaugos puslapyje). */
  title: string;
  /** Trumpas pavadinimas meniu, kortelėms ir formai. */
  short: string;
  /** Formos „Paslaugos tipas“ reikšmė, kuri parenkama paspaudus „Kviesti elektriką“. */
  formValue: string;
  summary: string;
  intro: string[];
  includes: string[];
  applications: string[];
  benefits: { title: string; text: string }[];
  image: PhotoKey;
  imageAlt: string;
  secondaryImage: PhotoKey;
  secondaryAlt: string;
};

export const services: Service[] = [
  {
    slug: "elektros-instaliacija",
    title: "Elektros instaliacijos įrengimas",
    short: "Elektros instaliacija",
    formValue: "Elektros instaliacija",
    summary:
      "Įrengiame elektros instaliaciją namuose ir butuose: nutiesiame kabelius, sumontuojame lizdus ir jungiklius, prijungiame skydą.",
    intro: [
      "Pirmiausia aptariame, kur stovės baldai ir buitinė technika, kur dirbsite ir kokio apšvietimo norėsite. Pagal tai pažymime lizdų, jungiklių ir kabelių vietas.",
      "Instaliaciją padalijame į atskiras grupes. Įvykus gedimui, be elektros lieka tik dalis patalpų, o ne visas namas.",
    ],
    includes: [
      "Elektros instaliacija namuose ir butuose",
      "Kabelių tiesimas",
      "Esamos instaliacijos papildymas",
      "Lizdų ir jungiklių montavimas",
      "Grupių prijungimas ir žymėjimas skyde",
      "Įrengtos instaliacijos schema",
    ],
    applications: [
      "Naujai statomi individualūs namai",
      "Ką tik įsigyti ar kapitališkai remontuojami butai",
      "Įrengiama palėpė, rūsys ar garažas",
      "Perplanuojama virtuvė ar vonios kambarys",
    ],
    benefits: [
      { title: "Lizdai ten, kur reikia", text: "Vietas suderiname iš anksto, kad vėliau neprireiktų ilgintuvų ar naujų angų sienose." },
      { title: "Pažymėtas skydas", text: "Prie kiekvieno automato užrašome, kurią patalpą ar prietaisą jis išjungia." },
      { title: "Vietos naujiems prietaisams", text: "Jei planuojate elektromobilio įkrovimą ar elektrinį šildymą, tam pasiruošiame iš karto." },
    ],
    image: "socketsInstall",
    imageAlt: "Elektrikas replėmis montuoja elektros lizdus ant pilkos sienos",
    secondaryImage: "wallWires",
    secondaryAlt: "Montavimo dėžutės ir elektros laidai baltoje sienoje prieš lizdų montavimą",
  },
  {
    slug: "gedimu-diagnostika",
    title: "Elektros gedimų šalinimas",
    short: "Gedimų šalinimas",
    formValue: "Gedimų šalinimas",
    summary:
      "Išmuša automatą, neveikia lizdai ar kaista laidai? Matuodami randame gedimo vietą ir jį pašaliname.",
    intro: [
      "Tas pats požymis gali turėti kelias priežastis. Automatą išmuša ir dėl per didelės apkrovos, ir dėl drėgmės skirstomojoje dėžutėje, ir dėl pažeistos laido izoliacijos.",
      "Todėl pirmiausia patikriname grandines matavimo prietaisais. Radę gedimą, paaiškiname, ką reikia keisti ir kiek tai kainuos.",
    ],
    includes: [
      "Gedimo vietos paieška",
      "Grandinių matavimai",
      "Skydo, lizdų ir jungiklių apžiūra",
      "Sugedusių dalių keitimas",
      "Patarimai, ką dar verta sutvarkyti",
    ],
    applications: [
      "Nuolat išsijungia automatas ar nuotėkio srovės relė",
      "Neveikia lizdai, jungikliai ar šviestuvai",
      "Kaista ar kibirkščiuoja lizdas, jaučiamas degėsių kvapas",
      "Elektrą norite patikrinti prieš pirkdami ar išnuomodami būstą",
    ],
    benefits: [
      { title: "Pašalinta priežastis", text: "Išsiaiškiname, dėl ko atsirado gedimas, kad jis nepasikartotų." },
      { title: "Aiškus paaiškinimas", text: "Parodome, ką radome, ir pasakome, ką reikia sutvarkyti dabar, o kas gali palaukti." },
      { title: "Atjungta pavojinga vieta", text: "Jei iš karto sutaisyti nepavyksta, pavojingą vietą atjungiame ir pažymime." },
    ],
    image: "multimeterPanel",
    imageAlt: "Elektrikas multimetru tikrina jungtis atidarytame elektros skyde",
    secondaryImage: "multimeterBox",
    secondaryAlt: "Elektrikas matuoja įtampą skirstomojoje dėžutėje",
  },
  {
    slug: "elektros-skydai",
    title: "Elektros skydų montavimas",
    short: "Elektros skydai",
    formValue: "Elektros skydų montavimas",
    summary:
      "Surenkame ir montuojame naujus elektros skydus, keičiame senus, įrengiame nuotėkio srovės ir viršįtampių apsaugą.",
    intro: [
      "Skyde sumontuoti automatai ir nuotėkio srovės relės išjungia elektrą, kai apkrova per didelė arba kas nors sugenda. Senuose skyduose nuotėkio srovės relės dažnai nėra.",
      "Automatus parenkame pagal laidus ir prietaisų galią, kiekvieną grupę pažymime ir paliekame laisvos vietos, jei vėliau prireiktų daugiau.",
    ],
    includes: [
      "Skirstomųjų skydų montavimas",
      "Senų skydų keitimas",
      "Automatų ir nuotėkio srovės relių montavimas",
      "Esamų skydų papildymas",
      "Viršįtampių apsauga",
      "Grupių žymėjimas ir skydo schema",
    ],
    applications: [
      "Senas skydas su keičiamais saugikliais",
      "Nauja instaliacija arba namo priestatas",
      "Didinama galia, jungiamas šilumos siurblys ar įkrovimo stotelė",
      "Įrengiamas biuras ar kitos įmonės patalpos",
    ],
    benefits: [
      { title: "Tinkami automatai", text: "Kiekvienai grupei automatą parenkame pagal laidų storį ir prietaisų galią." },
      { title: "Aiškus žymėjimas", text: "Prie automatų užrašome, ką jie išjungia, o schemą paliekame skyde arba atiduodame jums." },
      { title: "Laisvos vietos", text: "Skydą parenkame didesnį, kad atsiradus naujam prietaisui nereikėtų jo keisti." },
    ],
    image: "breakerPanel",
    imageAlt: "Elektros skydas su automatiniais jungikliais ir spalvomis pažymėtais laidais",
    secondaryImage: "switchboardHand",
    secondaryAlt: "Elektriko ranka atidarytame elektros skyde su laidais",
  },
  {
    slug: "apsvietimo-montavimas",
    title: "Apšvietimo montavimas",
    short: "Apšvietimas",
    formValue: "Apšvietimo montavimas",
    summary:
      "Montuojame vidaus ir lauko šviestuvus, LED juostas, jutiklius ir jungiklius. Galime pakabinti vieną šviestuvą arba įrengti viso namo ar biuro apšvietimą.",
    intro: [
      "Prieš montuodami aptariame, ką patalpoje veiksite: kur reikia ryškios šviesos darbui, o kur vakare pakaks blankesnės. Pagal tai parenkame šviestuvų ir jungiklių vietas.",
      "Galime įrengti judesio ir prieblandos jutiklius, laikmačius, šviesos ryškumo reguliatorius ir išmaniuosius jungiklius.",
    ],
    includes: [
      "Vidaus apšvietimas",
      "Lauko apšvietimas",
      "LED juostos ir jų maitinimo šaltiniai",
      "Jutikliai, laikmačiai ir ryškumo reguliatoriai",
      "Šviestuvų montavimas ir prijungimas",
    ],
    applications: [
      "Svetainės, virtuvės ir koridoriai",
      "Fasadai, takai, terasos ir kiemai",
      "Biurai, parduotuvės ir sandėliai",
      "Laiptinės ir kitos bendrojo naudojimo patalpos",
    ],
    benefits: [
      { title: "Pakankamai šviesos", text: "Šviestuvus išdėstome taip, kad neakintų ir neliktų tamsių kampų." },
      { title: "Mažesnės sąnaudos", text: "LED šviestuvai naudoja mažiau elektros, o jutikliai šviesą išjungia patys." },
      { title: "Patogus valdymas", text: "Jungiklius įrengiame ten, kur jums patogu, pavyzdžiui, prie lovos arba abiejuose koridoriaus galuose." },
    ],
    image: "kitchenEvening",
    imageAlt: "Vakaro virtuvė: šviečia lubų šviestuvai ir juosta po spintelėmis",
    secondaryImage: "ceilingLamp",
    secondaryAlt: "Montuojamas pakabinamas šviestuvas modernioje patalpoje",
  },
  {
    slug: "instaliacijos-renovacija",
    title: "Senos instaliacijos keitimas",
    short: "Senos instaliacijos keitimas",
    formValue: "Elektros instaliacija",
    summary:
      "Senus aliumininius ar susidėvėjusius laidus keičiame variniais, įrengiame įžeminimą ir nuotėkio srovės apsaugą.",
    intro: [
      "Daugelyje senos statybos butų ir namų tebėra aliumininiai laidai. Jie buvo skirti gerokai mažesnei apkrovai, todėl indukcinė kaitlentė ar keli vienu metu veikiantys galingi prietaisai juos perkrauna.",
      "Apžiūrime instaliaciją ir pasakome, ką reikia keisti iš karto, o ką galima atidėti. Darbų laiką suderiname su kitu remontu.",
    ],
    includes: [
      "Senų laidų keitimas variniais",
      "Atskiros linijos galingiems prietaisams",
      "Nuotėkio srovės apsauga",
      "Įžeminimo įrengimas",
      "Skydo keitimas kartu su laidais",
    ],
    applications: [
      "Senos statybos butai su aliumininiais laidais",
      "Namai, kuriuose laidai nekeisti kelis dešimtmečius",
      "Planuojamas kapitalinis remontas",
      "Keičiama patalpų paskirtis",
    ],
    benefits: [
      { title: "Saugesni namai", text: "Nauji laidai, įžeminimas ir nuotėkio srovės apsauga sumažina gaisro ir elektros smūgio pavojų." },
      { title: "Pakanka galios", text: "Laidus parenkame pagal tai, kokią techniką iš tikrųjų naudosite." },
      { title: "Darbai etapais", text: "Jei visko iš karto pakeisti neišeina, dirbame po vieną ar kelias patalpas." },
    ],
    image: "residentialFuseBox",
    imageAlt: "Elektrikas apžiūri seną elektros skydą gyvenamajame name",
    secondaryImage: "wallWiring",
    secondaryAlt: "Nauji elektros laidai ir montavimo dėžutės remontuojamoje sienoje",
  },
];

export function serviceBySlug(slug: string | undefined): Service | undefined {
  return services.find((s) => s.slug === slug);
}

/**
 * Smulkesnės paslaugos be atskiro puslapio. Matavimus ir protokolus bei kitus
 * darbus, kuriems reikia atestato, rodykite tik jei įmonė jį turi.
 */
export const extraServices: { title: string; text: string }[] = [
  { title: "Buitinės technikos prijungimas", text: "Prijungiame kaitlentes, orkaites, virykles ir vandens šildytuvus. Prireikus nutiesiame atskirą liniją." },
  { title: "Elektromobilių įkrovimo stotelės", text: "Patikriname, ar pakanka galios, nutiesiame liniją nuo skydo ir sumontuojame stotelę." },
  { title: "Matavimai ir patikra", text: "Išmatuojame izoliacijos varžą ir patikriname įžeminimą, pavyzdžiui, prieš parduodant ar išnuomojant būstą." },
  { title: "Šviestuvai su judesio jutikliais", text: "Montuojame laiptinėse, koridoriuose, rūsiuose ir kieme. Šviesa įsijungia tik kam nors praeinant." },
  { title: "Daugiabučių bendrųjų patalpų elektra", text: "Tvarkome laiptinių ir rūsių instaliaciją bei apšvietimą, darbus suderiname su namo administratoriumi." },
  { title: "Automatų ir kontrolinių skaitiklių keitimas", text: "Pakeičiame senus automatus, saugiklius ir kontrolinius skaitiklius." },
];

/** Formos „Paslaugos tipas“ pasirinkimai. */
export const formServiceOptions = [
  "Elektros instaliacija",
  "Gedimų šalinimas",
  "Elektros skydų montavimas",
  "Apšvietimo montavimas",
  "Kita",
] as const;

export const formObjectOptions = ["Butas", "Namas", "Komercinės patalpos", "Kita"] as const;

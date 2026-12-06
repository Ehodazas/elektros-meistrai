import type { PhotoKey } from "./photos.ts";

/**
 * PAVYZDINIAI PROJEKTAI
 *
 * Tai demonstracinis turinys su bankinėmis nuotraukomis – jis NĖRA tikri
 * įmonės atlikti darbai. Realiai įmonei pakeiskite juos savo projektais
 * ir savo nuotraukomis, o company.ts nustatykite demoMode: false.
 */

export type ProjectCategory = "instaliacija" | "skydai" | "apsvietimas" | "renovacija";

export const categoryLabels: Record<ProjectCategory, string> = {
  instaliacija: "Elektros instaliacija",
  skydai: "Elektros skydai",
  apsvietimas: "Apšvietimas",
  renovacija: "Senos instaliacijos keitimas",
};

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  objectType: string;
  summary: string;
  /** Pagrindinis techninis tikslas (be išgalvotų rezultatų). */
  objective: string;
  scope: string[];
  details: string;
  images: { key: PhotoKey; alt: string }[];
};

export const projects: Project[] = [
  {
    id: "moderniu-namu-instaliacija",
    title: "Naujo namo elektros instaliacija",
    category: "instaliacija",
    objectType: "Individualus namas",
    summary: "Visi naujo namo elektros darbai: kabeliai, lizdai, jungikliai ir skydas.",
    objective: "Įrengti viso namo instaliaciją ir palikti vietos elektromobilio įkrovimui.",
    details:
      "Lizdų ir jungiklių vietos suderinamos su užsakovu. Virtuvei, šildymui ir lauko prietaisams įrengiamos atskiros grupės, skyde paliekama vietos elektromobilio įkrovimo stotelei.",
    scope: ["Lizdų ir jungiklių planas", "Kabeliai sienose ir lubose", "Atskiros grupės galingiems prietaisams", "Instaliacijos schema"],
    images: [
      { key: "drillOutlet", alt: "Meistras gręžia angą elektros lizdui buto sienoje" },
      { key: "socketWindow", alt: "Naujai montuojamas elektros lizdas šviesioje patalpoje prie lango" },
    ],
  },
  {
    id: "buto-instaliacijos-renovacija",
    title: "Seno buto laidų keitimas",
    category: "renovacija",
    objectType: "Butas",
    summary: "Aliumininiai laidai pakeičiami variniais buto remonto metu.",
    objective: "Pakeisti senus aliumininius laidus variniais, kol vyksta buto remontas.",
    details:
      "Sena instaliacija išardoma, nutiesiami nauji kabeliai, įrengiamas įžeminimas ir nuotėkio srovės apsauga. Lizdai perkeliami ten, kur jų reikės pagal naują baldų planą.",
    scope: ["Senų laidų išardymas", "Nauji variniai laidai", "Įžeminimas ir apsauga", "Lizdų perkėlimas pagal naują planą"],
    images: [
      { key: "renovationSite", alt: "Elektrikas tiesia laidus remontuojamoje patalpoje" },
      { key: "openSocket", alt: "Atidaryta lizdo dėžutė su laidais remonto metu" },
    ],
  },
  {
    id: "skirstomojo-skydo-irengimas",
    title: "Skirstomojo elektros skydo įrengimas",
    category: "skydai",
    objectType: "Individualus namas",
    summary: "Naujas skydas su aiškiai pažymėtomis grupėmis ir viršįtampių apsauga.",
    objective: "Įrengti naują skydą ir pažymėti, ką išjungia kiekvienas automatas.",
    details:
      "Automatai parenkami pagal laidus ir prietaisų galią, įrengiama nuotėkio srovės ir viršįtampių apsauga. Kiekviena grupė pažymima, skyde paliekama laisvos vietos.",
    scope: ["Automatų parinkimas", "Nuotėkio srovės apsauga", "Viršįtampių apsauga", "Grupių žymėjimas ir schema"],
    images: [
      { key: "modernPanel", alt: "Šiuolaikinis elektros skydas su automatiniais jungikliais" },
      { key: "switchbox", alt: "Atidarytas elektros skydas su sujungtais laidais ant baltos sienos" },
    ],
  },
  {
    id: "virtuves-elektros-instaliacija",
    title: "Virtuvės elektros instaliacija",
    category: "instaliacija",
    objectType: "Butas",
    summary: "Atskiros linijos buitinei technikai ir darbastalio apšvietimas.",
    objective: "Nutiesti atskiras linijas kaitlentei ir orkaitei, apšviesti darbastalį.",
    details:
      "Kaitlentei, orkaitei ir indaplovei nutiesiamos atskiros linijos, virš darbastalio įrengiami lizdai, prijungiami pakabinami šviestuvai ir juosta po spintelėmis.",
    scope: ["Atskiros linijos buitinei technikai", "Lizdai virš darbastalio", "Pakabinami šviestuvai", "Apšvietimas po spintelėmis"],
    images: [
      { key: "kitchenEvening", alt: "Virtuvė su apšviestu darbastaliu ir šviestuvais virš jo" },
      { key: "kitchenPendant", alt: "Stiklinis pakabinamas šviestuvas virtuvėje" },
    ],
  },
  {
    id: "biuro-elektros-instaliacija",
    title: "Biuro elektros instaliacija",
    category: "instaliacija",
    objectType: "Komercinės patalpos",
    summary: "Darbo vietų lizdai ir bendras atviro biuro apšvietimas.",
    objective: "Įrengti darbo vietų lizdus ir apšvietimą atvirame biure.",
    details:
      "Darbo vietoms įrengiami lizdai, serverinei ir virtuvėlei nutiesiamos atskiros linijos, sumontuojamas bendrasis apšvietimas. Darbų laikas suderinamas su nuomininku.",
    scope: ["Darbo vietų lizdai", "Atskiros linijos įrangai", "Bendrasis apšvietimas", "Su nuomininku suderintas darbų laikas"],
    images: [
      { key: "officeLamps", alt: "Šiuolaikinis biuras su darbo stalais ir lubiniais šviestuvais" },
      { key: "officeCeiling", alt: "Minimalistiniai šviestuvai komercinės patalpos lubose" },
    ],
  },
  {
    id: "lauko-apsvietimas",
    title: "Lauko apšvietimo įrengimas",
    category: "apsvietimas",
    objectType: "Individualus namas",
    summary: "Fasado, įėjimo ir kiemo šviestuvai, įsijungiantys sutemus.",
    objective: "Apšviesti fasadą, įėjimą ir takus, kad šviesa įsijungtų sutemus.",
    details:
      "Sumontuojami fasado, įėjimo ir takų šviestuvai, terasoje įrengiami lauko lizdai. Šviesą įjungia prieblandos jutiklis, o išjungia laikmatis.",
    scope: ["Fasado ir įėjimo šviestuvai", "Takų apšvietimas", "Lauko lizdai", "Prieblandos jutiklis ir laikmatis"],
    images: [
      { key: "houseDusk", alt: "Šiuolaikinis namas tarp pušų su apšviestu įėjimu prieblandoje" },
      { key: "housePorch", alt: "Medinio namo terasa su lauko šviestuvu" },
    ],
  },
  {
    id: "led-apsvietimo-projektas",
    title: "LED juostos koridoriuje ir drabužinėje",
    category: "apsvietimas",
    objectType: "Butas",
    summary: "Lubose ir lentynose įrengtos LED juostos.",
    objective: "Įrengti LED juostas lubose ir lentynose, o maitinimo šaltinius palikti lengvai pasiekiamus.",
    details:
      "Koridoriaus lubose įrengiamos įleidžiamos LED juostos, drabužinėje apšviečiamos lentynos. Šviesą įjungia judesio jutikliai, o maitinimo šaltinius galima pakeisti neardant lubų.",
    scope: ["Įleidžiamos LED juostos", "LED juostos lentynose", "Pasiekiami maitinimo šaltiniai", "Judesio jutikliai"],
    images: [
      { key: "closetLed", alt: "Drabužinė su LED apšvietimu lentynose" },
      { key: "ledHallWhite", alt: "Baltas koridorius su LED šviesos linijomis lubose" },
    ],
  },
  {
    id: "elektros-sistemos-modernizavimas",
    title: "Skydo keitimas veikiančioje įmonėje",
    category: "skydai",
    objectType: "Komercinės patalpos",
    summary: "Senas skydas pakeičiamas ne darbo valandomis.",
    objective: "Pakeisti seną skydą taip, kad įmonei nereikėtų stabdyti darbo.",
    details:
      "Apžiūrima esama instaliacija, darbai suskirstomi etapais ir atliekami ne darbo valandomis. Sumontuojamas naujas skydas su automatais, parengiama nauja schema.",
    scope: ["Esamos instaliacijos apžiūra", "Darbai ne darbo valandomis", "Naujas skydas su automatais", "Nauja skydo schema"],
    images: [
      { key: "breakerGloves", alt: "Elektrikas su apsauginėmis pirštinėmis dirba prie automatinių jungiklių" },
      { key: "breakersCloseup", alt: "Automatiniai jungikliai elektros skyde iš arti" },
    ],
  },
];

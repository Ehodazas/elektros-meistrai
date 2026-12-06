import { emergency, safetyRule } from "./safety.ts";

/** DUK – rodomi pagrindiniame puslapyje ir įtraukiami į FAQ struktūrinius duomenis. */
export const faq: { q: string; a: string }[] = [
  {
    q: "Kiek kainuoja elektriko paslaugos?",
    a: "Kaina priklauso nuo darbų kiekio, sienų ir medžiagų. Smulkių darbų kainą galime pasakyti pagal aprašymą ar nuotraukas, o dėl didesnių atvykstame apžiūrėti ir pateikiame sąmatą raštu. Be jūsų sutikimo kaina nesikeičia.",
  },
  {
    q: "Ar galite atvykti tą pačią dieną?",
    a: `Jei grafikas leidžia – taip. Paskambinkite ir pasakysime artimiausią galimą laiką. Kol laukiate: ${safetyRule} ${emergency} 112.`,
  },
  {
    q: "Ar galiu pats nusipirkti medžiagas?",
    a: "Taip. Prieš pirkdami pasitarkite su mumis, kad kabeliai ir automatai tiktų jūsų prietaisų galiai.",
  },
  {
    q: "Kiek užtrunka buto elektros instaliacijos keitimas?",
    a: "Trukmė priklauso nuo buto ploto, sienų ir darbų kiekio. Terminą nurodome sąmatoje po apžiūros ir suderiname su kitais remonto darbais.",
  },
  {
    q: "Ar prijungiate kaitlentes, orkaites ir kitą buitinę techniką?",
    a: "Taip. Patikriname, ar esami laidai ir automatas tinka prietaiso galiai. Jei netinka, nutiesiame atskirą liniją.",
  },
  {
    q: "Ar dirbate su įmonėmis ir daugiabučių administratoriais?",
    a: "Taip. Dirbame biuruose, parduotuvėse, sandėliuose ir daugiabučių laiptinėse. Darbus galime atlikti ne darbo valandomis.",
  },
];

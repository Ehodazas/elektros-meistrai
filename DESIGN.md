# ELEKTROS MEISTRAI – DESIGN.md (V2)

Demo svetainė (ne realiai įmonei). Šaka `v2`, adresas `/elektros-meistrai/v2/`. V1 (šaka `main`) nekeičiama.

## Concept
**Elektros skydas.** Paslaugos yra automatai: lankytojas įjungia, ko jam reikia, ir po skydu esančioje juostoje mato darbus bei kainą.
Viskas remiasi tikrais elektriko daiktais: skydo plastikas, DIN bėgelis, automato svirtelė, geltonai žalias įžeminimo laidas, sąmata.

## Registry differentiation
- Hero: šviesus, be nuotraukos ir gradiento; antraštė, vienas mygtukas ir skydas per visą turinio plotį (ne dvi kolonos, kaip „Santechnikos meistrai“). Registre 7 iš 11 hero – tamsi nuotrauka su tekstu kairėje.
- Struktūra: skydas → sauga → sąmata → darbai → DUK → skambutis. Nėra paslaugų kortelių, žingsnių juostos su ikonomis ir trijų projektų kortelių.
- Šriftas: Sofia Sans Condensed + Sofia Sans (registre nenaudoti; Manrope ir Inter atsisakyta).
- Nėra etikečių virš antraščių, sekcijų numerių ir spalvoto žodžio antraštėje.
- Sąmoningai likę iš ankstesnės V2: navy ir gintarinė spalvos, logotipas, asistentas „Kokia elektros problema?“, turinys.

## Signature element – `@board`
Skydelis (`BreakerBoard.tsx`). Atsako į klausimą „ar darote tai, ko man reikia, ir kiek tai maždaug kainuoja?“.
3 automatai (instaliacija, gedimai, skydai) = skirtukai (tab): pelė, lietimas, rodyklės. Kompiuteryje šalia jų, telefone po jais – įjungtos paslaugos aprašymas, orientacinė kaina ir nuoroda. Laukas pastovaus aukščio. Kitos paslaugos – `/paslaugos`.

## Composition
- Viena ašis: antraštė, mygtukas ir skydas prie tų pačių kraštų. Gintarinė hero – tik mygtukui ir įjungtam automatui.
- Geltonai žalia juosta naudojama **tik** saugos sekcijai (apsauginio laido spalvos).
- „Pirma sąmata, tada darbai“: dokumento pavyzdys šalia keturių tikros sekos žingsnių.
- Darbai: viena didelė nuotrauka ir sąrašas, ne kortelės. Vidinių puslapių antraštės stovi ant DIN bėgelio.

## Tokens
navy `#101D30`, gintarinė `#F5B841` (įjungta / veiksmas), skydo plastikas `#E9EDF1`, bėgelis `#B4BEC9`, popierius `#F8FAFC`, įžeminimas `#2F8A4A` + `#F2D13C`, mėlyna `#2563EB` (tik formų elementai).
Pagrindinio teksto svoris 500 – 400 paprastuose Windows ekranuose iškraipo „i“ taškelį.

## Photography
Daiktai ir rezultatas (šviečianti virtuvė, skydas, rankos prie laidų, namas prieblandoje), ne portretai. Visos nuotraukos – Pexels, [DEMO].

## Motion plan
Automato svirtelė spragteli (0,16 s, šešėlis pereina į kitą kraštą), tekstas pasikeičia (0,18 s). Be švytėjimo, pulsavimo ir elektros efektų.
Kita: asistento žingsnių keitimas, sąmatos įslinkimas, projektų nuotraukų atidengimas. Su `prefers-reduced-motion` – be animacijų, viskas matoma.

## Business functionality
`@board` skydelis · `@assistant` gedimo asistentas → užpildyta forma · `@form` užklausa (validacija, sąžiningas demo režimas) · `@prices` kainos → forma ·
`@cta` pirmame ekrane be slinkimo: skambutis, teritorija, laikas, trys automatai, įjungtos paslaugos pavadinimas ir kaina · `@nav` nuorodos ir meniu · `@motion` · `@layout`.

## Turinio taisyklės
CTA: „Kviesti elektriką“ (`CallCta`) visada atidaro užklausos formą; skambutis – atskira nuoroda su numeriu (`PhoneLink`). Pirmame pagrindinio puslapio ekrane – tik vienas toks mygtukas.
Sauga (`@safety`): tekstai tik iš `data/safety.ts`; atjungti elektrą – tik jei saugu ir jungiklis lengvai pasiekiamas; dūmai ar ugnis – išeiti ir 112.
Neišgalvoti sertifikatų, garantijų, atsiliepimų, 24/7, atvykimo terminų. [DEMO]: teritorija, darbo laikas, kainos, sąmatos pavyzdys, projektai.

## Decisions log
- 2026-12: konkurentai (pelnoruna, mindeselektra, elektrikaskaunas, elektrik.lt, urbanfix) – trūko kainų ir teritorijos; pridėta.
- 2026-12: V2 atrodė panaši į kitus projektus → hero ir pagrindinio puslapio struktūra perkurti aplink skydelį.
- 2026-12: asistentas perdarytas kaip skydo grandinių sąrašas (gulsčia svirtelė, be P-01 kodų); virtuvės nuotrauka – vakaras bute; telefone nuotraukos pavadinimas po ja, kontaktų bloke du mygtukai.
- 2026-12: hero telpa į vieną ekraną – liko antraštė, teritorija, laikas, skydelis, viena kaina ir mygtukas. Darbų sąrašai – paslaugų puslapiuose, visos kainos – nuoroda prie sąmatos. Skambutis – viršutinėje (kompiuteris) arba apatinėje (telefonas) juostoje.
- 2026-12: hero perkrautas → antraštė −27 %, skydas žemesnis ir vientisas, nuotrauka ir laidas pašalinti, vietoj panelės – juosta. Telefone apatinė juosta pagrindiniame puslapyje pasirodo tik nuslinkus nuo hero mygtuko.
- 2026-12: saugos skilties kairėje 112 perkeltas į stulpelio apačią, kad neliktų tuštumos.
- 2026-12: hero skyde liko trys pagrindinės paslaugos, mažiau rėmelių; CTA ir saugos tekstai suvienodinti visoje svetainėje; smulkūs darbai sugrąžinti į paslaugų puslapį.
- 2026-12: telefone visas hero (iki paskutinės nuorodos) telpa į 640 px – tiek lieka su matomomis naršyklės juostomis.
- 2026-12: tekstai perrašyti paprasta, formalia kalba. Vengti: pajungti, renovacija, modernizavimas, vartotojai (= prietaisai), apsaugos aparatai, „X, ne Y“ antraščių ir abstrakčių pažadų. Rašyti, kas konkrečiai daroma.

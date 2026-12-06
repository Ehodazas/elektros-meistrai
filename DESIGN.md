# ELEKTROS MEISTRAI – DESIGN.md (V2)

Demo svetainė (ne realiai įmonei). Šaka `v2`, adresas `/elektros-meistrai/v2/`. V1 (šaka `main`) nekeičiama.

## Concept
**Elektros skydas.** Paslaugos yra automatai: lankytojas įjungia, ko jam reikia, ir ta „grandinė“ užsidega – nuotrauka, darbai, kaina.
Viskas remiasi tikrais elektriko daiktais: skydo plastikas, DIN bėgelis, automato svirtelė, geltonai žalias įžeminimo laidas, sąmata.

## Registry differentiation
- Hero: šviesus, be nuotraukos fone ir gradiento; viena antraštės eilutė per visą skydo plotį. Registre 7 iš 11 hero – tamsi nuotrauka su tekstu kairėje.
- Struktūra: skydas → sauga → sąmata → darbai → DUK → skambutis. Nėra paslaugų kortelių, žingsnių juostos su ikonomis ir trijų projektų kortelių.
- Šriftas: Sofia Sans Condensed + Sofia Sans (registre nenaudoti; Manrope ir Inter atsisakyta).
- Nėra etikečių virš antraščių, sekcijų numerių ir spalvoto žodžio antraštėje.
- Sąmoningai likę iš ankstesnės V2: navy ir gintarinė spalvos, logotipas, asistentas „Kokia elektros problema?“, turinys.

## Signature element – `@board`
Skydelis (`BreakerBoard.tsx`). Atsako į klausimą „ar darote tai, ko man reikia, ir kiek tai maždaug kainuoja?“.
6 automatai = skirtukai (tab): pelė, lietimas, rodyklės. Telefone du bėgeliai po tris. Ant korpusų – tokioms grandinėms įprasti nominalai.

## Composition
- Viena ašis: antraštė, skydas ir panelė vienodo pločio; gintarinis laidas jungia įjungtą automatą su panele.
- Geltonai žalia juosta naudojama **tik** saugos sekcijai (apsauginio laido spalvos).
- „Pirma sąmata, tada darbai“: dokumento pavyzdys šalia keturių tikros sekos žingsnių.
- Darbai: viena didelė nuotrauka ir sąrašas, ne kortelės. Vidinių puslapių antraštės stovi ant DIN bėgelio.

## Tokens
navy `#101D30`, gintarinė `#F5B841` (įjungta / veiksmas), skydo plastikas `#E9EDF1`, bėgelis `#B4BEC9`, popierius `#F8FAFC`, įžeminimas `#2F8A4A` + `#F2D13C`, mėlyna `#2563EB` (tik formų elementai).
Pagrindinio teksto svoris 500 – 400 paprastuose Windows ekranuose iškraipo „i“ taškelį.

## Photography
Daiktai ir rezultatas (šviečianti virtuvė, skydas, rankos prie laidų, namas prieblandoje), ne portretai. Visos nuotraukos – Pexels, [DEMO].

## Motion plan
Viena surežisuota akimirka: svirtelė → laidas nusileidžia (0,22 s) → nuotrauka sumirksi ir užsidega (0,45 s). Užkrovus – iš viso ~1 s, paspaudus – iškart.
Kita: asistento žingsnių keitimas, sąmatos įslinkimas, projektų nuotraukų atidengimas. Su `prefers-reduced-motion` – be animacijų, viskas matoma.

## Business functionality
`@board` skydelis · `@assistant` gedimo asistentas → užpildyta forma · `@form` užklausa (validacija, sąžiningas demo režimas) · `@prices` kainos → forma ·
`@cta` pirmame ekrane be slinkimo: skambutis, teritorija, laikas, visi automatai, įjungtos paslaugos pavadinimas ir kaina · `@nav` nuorodos ir meniu · `@motion` · `@layout`.

## Turinio taisyklės
Neišgalvoti sertifikatų, garantijų, atsiliepimų, 24/7, atvykimo terminų. [DEMO]: teritorija, darbo laikas, kainos, sąmatos pavyzdys, projektai.

## Decisions log
- 2026-12: konkurentai (pelnoruna, mindeselektra, elektrikaskaunas, elektrik.lt, urbanfix) – trūko kainų ir teritorijos; pridėta.
- 2026-12: V2 atrodė panaši į kitus projektus → hero ir pagrindinio puslapio struktūra perkurti aplink skydelį.
- 2026-12: asistentas perdarytas kaip skydo grandinių sąrašas (gulsčia svirtelė, be P-01 kodų); virtuvės nuotrauka – vakaras bute; telefone nuotraukos pavadinimas po ja, kontaktų bloke du mygtukai.
- 2026-12: hero telpa į vieną ekraną – liko antraštė, teritorija, laikas, skydelis, viena kaina ir mygtukas. Darbų sąrašai – paslaugų puslapiuose, visos kainos – nuoroda prie sąmatos. Skambutis – viršutinėje (kompiuteris) arba apatinėje (telefonas) juostoje.

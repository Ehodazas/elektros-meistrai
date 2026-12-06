# ELEKTROS MEISTRAI – DESIGN.md (V2)

Demo svetainė (ne realiai įmonei). Šaka `v2`, gyva adresu `/elektros-meistrai/v2/`. V1 (šaka `main`) nekeičiama.

## Koncepcija
**Techninis tikslumas.** Elektros instaliacijos brėžinio kalba: sunumeruotos sekcijų žymės, mono etiketės,
liniuotės skirtukai, grandinės linijos. Ramus, profesionalus tonas – ne „technologijų startuolis“.

## Identitetas (išlaikomas)
- Spalvos: navy `#101D30`, mėlyna `#2563EB`, gintarinė `#F5B841` (tik CTA ir akcentai), popierius `#F8FAFC`, ink `#1E293B`, linija `#E2E8F0`.
- Šriftai: Manrope (antraštės), Inter (tekstas), sistemos mono (etiketės, kodai). Visi su LT diakritikais.
- Kampai 4–6 px, jokio glassmorphism, jokių gradientinių „blob'ų“.

## Pirmas ekranas (V2 audito sprendimai)
- Turi būti matoma be slinkimo (360×640 ir 1366×768): paslaugos, aptarnaujama teritorija, darbo laikas, pagrindinis CTA.
- Pagrindinis CTA **„Kviesti elektriką“** (su telefonu – `tel:`, be jo – užklausos forma). Antrinis – **„Paslaugos ir kainos“**.
- Antraštė trumpesnė telefone, aprašymas po CTA tik dideliuose ekranuose.

## Struktūra
Pagrindinis: hero → pažadai → 01 paslaugos (vitrina) → 02 gedimai ir sauga + užklausos asistentas → 03 objektai → 04 atlikti darbai → 05 darbo eiga → 06 DUK → CTA.
Vidiniai: paslaugos (+5 detalūs), **kainos (nauja)**, atlikti darbai, apie mus, kontaktai, privatumas.

## Signatūra
1. Užklausos asistentas „Kokia elektros problema?“ (P-01…P-07, 3 žingsniai, saugūs patarimai, 112 įspėjimas, formos užpildymas).
2. Grandinės linijos hero dalyje nusipiešia vieną kartą; po to **vienas** srovės impulsas prabėga laidu (ne ciklas).
3. Darbo eigos „laidas“, kuris pildosi slenkant.

## Motion plan (intensyvumas ~4/10)
| Vieta | Animacija | Trukmė |
|---|---|---|
| Hero | Eilės tvarka: žymė → H1 → tekstas → CTA → faktai; linijos piešiasi, mazgai įsižiebia, vienas impulsas | ~0,9 s iš viso |
| Sekcijų antraštės | Liniuotė nusipiešia iš kairės, tekstas – iš apačios | 0,5–0,9 s |
| Paslaugos (vitrina) | Hover/focus: numeris ir rodyklė, nuotraukos keitimas su mastelio sumažėjimu | 0,3–0,7 s |
| Kortelės (papildomos paslaugos) | Ikona pasisuka, šviesos dėmė seka pelę | 0,3 s |
| Projektai | Įslinkimas skirtingomis kryptimis (ne vienodas fade-up) | 0,5 s |
| Darbo eiga | Linija pildosi pagal slinkimą | – |
| Asistentas | Žingsnių keitimas (10 px slinktis + fade) | 0,25 s |
Visur: `prefers-reduced-motion` – be animacijų, turinys matomas. Jokio scroll hijacking, jokių nuolatinių ciklų.
Atsidengimas paremtas pozicija, ne tik IntersectionObserver, todėl greitai slenkant tuščių sekcijų nelieka.

## Business functionality
- Skambinimo CTA visur (header, mobilioji juosta, hero, paslaugų puslapiai, poraštė); be tikro numerio – nuoroda į kontaktus su DEMO žyme.
- Užklausos forma: validacija LT, demo režimas be apsimestinio „išsiųsta“, paslaugos/problemos perkėlimas iš URL.
- Greita perskambinimo forma (suskleidžiama telefone).
- Užklausos asistentas → užpildyta forma.
- Projektų filtrai + peržiūros langas.
- Kainų puslapis: kainodaros principai + pavyzdiniai intervalai **[DEMO]**, kiekviena eilutė veda į formą su paslauga.

## Turinio taisyklės
Neišgalvoti sertifikatų, garantijų trukmių, atsiliepimų, darbo 24/7, atvykimo terminų. Demo duomenys (teritorija, kainos) pažymėti „DEMO“.

## Konkurentų analizė (2026-12)
- LT (pelnoruna.lt, mindeselektra.lt, elektrikaskaunas.lt, elektrik.lt, urbanfix.lt kainų gidas): klientai ieško **kainų intervalų** ir
  **aptarnaujamų rajonų** – mūsų svetainėje to trūko. Kainos rinkoje skelbiamos „nuo … €“ arba intervalais, medžiagos atskirai.
- Užsienis (alldayelectrician.com, elcofix.uk): skambutis + užklausa pirmame ekrane, atskiras teritorijų puslapis,
  „kaina suderinama prieš darbus“ kaip pažadas. Vengtina: karuselės, jaustukai, perkrauti sertifikatų ženklai.
- Agentūros: Vizible – viena stipri interaktyvi signatūra, labai saikinga tipografija; Evolvia – didelė tipografija,
  žodžių atsiradimas eilės tvarka, demonstracinės skaičiuoklės. Webloom svetainė audito metu neatsidarė.
  Perimta idėja: viena aiški signatūra + nuoseklus hero atsiradimas. Neperimta: Lenis „smooth scroll“ (keičia natūralų slinkimą).

## Sąmoningi persidengimai su registru
Tamsus nuotraukos hero ir numeruotos žymės kartojasi registre – tai V1/V2 identitetas, kurį užsakovas paprašė išlaikyti.
Skirtumas: CTA pora pakeista į „Kviesti elektriką / Paslaugos ir kainos“, signatūra – asistentas ir grandinės impulsas.

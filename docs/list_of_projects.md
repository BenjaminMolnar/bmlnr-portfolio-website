# Portfólio — obsah projektov

Zdroj pravdy pre texty na `bmlnr.com`.
Benjamin Molnár · aktualizované 15. 9. 2026

---

## Ako sa tento dokument používa

| Úroveň | Kde sa zobrazí | Kam v kóde |
|---|---|---|
| **Karta** | sekcia Projects na hlavnej stránke | `projects.<slug>.title` + `.summary` v i18n, zvyšok v `src/data/projects.ts` |
| **Detail** | podstránka `/project/<slug>` | `projects.<slug>.caseStudy.*` + `.gallery.*` v i18n |

Jazykovo nezávislé veci (technológie, roky, odkazy, cesty k obrázkom) idú do
`src/data/projects.ts`. Všetko textové ide do `sk.json` a `en.json`.

### Značky

- ✅ **hotové** — finálny text, môže ísť rovno do kódu
- ⚠️ **návrh** — over a prepíš vlastnými slovami
- ❌ **chýba** — bez doplnenia sa sekcia nedá napísať
- ❓ **otázka** — treba rozhodnúť, viď zoznam na konci

---

# Sekcia About — Introduction ✅

Ide do i18n ako `about.intro`. **Finálne znenie od Benjamina (15. 9. 2026)** —
tri odseky oddelené prázdnym riadkom.

### SK

```
Som študent informatiky z Košíc a momentálne pracujem na svojej diplomovke.
Vysoká škola mi dala dobrý všeobecný základ, no bakalársku aj diplomovú prácu
som zameral na strojové učenie, čo ma baví najviac. Rovnako rád však robím aj na
rozhraniach, backende či online prezentácii projektov. Počas Erasmu v Lisabone
som pracoval s ERP systémom Odoo a analýzou dát v MySQL a Pentaho BI. Mimo
kódenia súťažne hrám tenis a behávam.

Mojím hlavným projektom je Gemer Grand Slam – platforma pre medzinárodný
amatérsky tenisový okruh, ktorý prebieha na Slovensku a v Maďarsku. Vzhľadom na
veľké množstvo dát o hráčoch, turnajoch a výsledkoch si projekt vyžiadal
plnohodnotný backend s vlastnou databázou, ako aj admin zónu, kde organizátori
jednoducho nahadzujú výsledky a spravujú fotogalériu. Aktuálne pracujem na
systéme nasadzovania, ktorý automaticky generuje spravodlivých turnajových
„pavúkov" pre dvojhry aj štvorhry. Celá aplikácia je kontajnerizovaná
a navrhnutá s dôrazom na opätovné použitie, s plánom v budúcnosti ju sprístupniť
ako službu pre ďalších organizátorov turnajov.

Okrem iného som navrhol a naprogramoval aj tento web, na ktorom sa práve
nachádzate, a tiež prezentačnú stránku pre rodinnú elektroinštalačnú firmu
J-Elkor. Tam bolo cieľom jednoducho zviditeľniť ich služby na lokálnom trhu.
```

### EN

```
I'm a computer science student from Košice, currently working on my master's
thesis. University gave me a solid general foundation, but I focused both my
bachelor's and master's theses on machine learning — the area I enjoy most. That
said, I equally enjoy working on frontends, backends, and presenting projects
online. During my Erasmus exchange in Lisbon, I worked with the Odoo ERP system
and did data analysis in MySQL and Pentaho BI. Outside of coding, I play
competitive tennis and run.

My main project is Gemer Grand Slam — a platform for an international amateur
tennis circuit held across Slovakia and Hungary, built on a full custom backend
with an admin panel for organizers to manage results and photo galleries. I'm
currently building an automatic seeding system for fair tournament brackets, and
the whole app is containerized with an eye toward eventually offering it as a
service to other tournament organizers.

Beyond that, I designed and built the website you're currently on, as well as a
presentation site for J-Elkor, a family-run electrical installation company —
the goal there was simply to give their services more visibility in the local
market.
```

---

# Projekt 01 — Gemer Grand Slam

## Karta

```ts
{
  slug: 'gemer-grand-slam',
  year: '2025',
  status: 'in-progress',
  featured: true,
  tech: ['React', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL'],
  links: { github: 'https://github.com/BenjaminMolnar/gemer-grand-slam' },
  cover: '/images/projects/gemer-grand-slam/cover.jpg',
}
```

Na karte maximálne 5 tagov — plný zoznam patrí na detail.

### Title ✅

```
EN / SK: Gemer Grand Slam
```

### Summary ✅

```
EN: Full-stack platform for an international amateur tennis circuit across
Slovakia and Hungary. Public results and standings, self-service player
registration, and a back-office organisers use to run the events. In progress,
working towards an MVP.
```

```
SK: Full-stack platforma pre medzinárodný amatérsky tenisový okruh na Slovensku
a v Maďarsku. Verejné výsledky a rebríčky, samoobslužná registrácia hráčov
a administrácia, cez ktorú organizátori vedú turnaje. Rozpracované, smerujem
k MVP.
```

---

## Detail `/project/gemer-grand-slam`

### Hero — meta ✅

| Pole | EN | SK |
|---|---|---|
| ROLE | Design & full-stack | Dizajn a full-stack |
| TIMELINE | 2025 — present | 2025 — súčasnosť |
| TEAM | Solo project | Samostatný projekt |
| STATUS | In progress | Rozpracované |

**Vo Figme je zatiaľ `Live` — zmeň na `In progress`.** Nepravdivý status je
najhoršia možná drobnosť na portfóliu. `links.live` nechaj prázdne, kým
projekt nebeží, tlačidlo „Visit live site" sa vtedy nevykreslí.

### Hero — lead ✅

```
EN: A tournament platform for an international amateur tennis circuit in the
Gemer region. Players register themselves, spectators follow results and
standings as they happen, and organisers run the whole event from a back-office
instead of a group chat.
```

```
SK: Turnajová platforma pre medzinárodný amatérsky tenisový okruh v regióne
Gemer. Hráči sa registrujú sami, diváci sledujú výsledky a rebríčky priebežne
a organizátori vedú celý turnaj cez administráciu namiesto skupinového chatu.
```

### At a glance ✅

```
Frontend    React 19 · TypeScript · Vite · Tailwind CSS · React Router
            TanStack Query · i18next
Backend     Java 21 · Spring Boot 3.5 · Spring Data JPA · Flyway
            Bean Validation
Database    PostgreSQL 17
Infra       Docker Compose
```

### Blok „The problem" ⚠️

```
EN: An amateur circuit spread across two countries has no easy way to keep
everyone informed. Draws and results live in a group chat, standings are
recalculated by hand, and a player who wants to enter has to find the right
person and ask. Nobody outside the venue knows what is happening until it is
over.
```

```
SK: Amatérsky okruh rozložený medzi dve krajiny nemá ako udržať všetkých
v obraze. Pavúky a výsledky žijú v skupinovom chate, rebríčky sa prepočítavajú
ručne a hráč, ktorý sa chce prihlásiť, musí nájsť správneho človeka a spýtať sa.
Kto nie je priamo na mieste, nevie nič až do konca turnaja.
```

**Over to** — popísal si funkcie, nie pôvodný problém. Čo organizátorov reálne
najviac trápilo predtým, než si to začal riešiť?

### Blok „What I built" ✅

```
EN: A public site where anyone can follow results and standings for the circuit,
a self-service flow where players register for tournaments themselves, and an
admin back-office where organisers manage tournaments, draws and results. The
API is documented with Swagger, and the whole stack — database, backend,
frontend — runs from a single Docker Compose file.
```

```
SK: Verejná stránka, kde ktokoľvek sleduje výsledky a rebríčky okruhu,
samoobslužná registrácia, cez ktorú sa hráči prihlasujú na turnaje sami,
a administrácia, kde organizátori spravujú turnaje, pavúky a výsledky. API je
zdokumentované cez Swagger a celý stack — databáza, backend, frontend — sa
spúšťa jedným Docker Compose súborom.
```

### Blok „How it works" ✅

```
EN: A React front end talks to a Spring Boot REST API. Server state is handled
by TanStack Query rather than hand-rolled fetching, which keeps caching and
refetching out of the components. Data lives in PostgreSQL behind Spring Data
JPA, with the schema versioned in Flyway migrations so the database can be
rebuilt from scratch at any time. Request payloads are checked with Bean
Validation before they reach the service layer. The repository is split into
`backend/` and `frontend/`, with the backend organised by domain rather than by
technical layer.
```

```
SK: React frontend komunikuje so Spring Boot REST API. Serverový stav rieši
TanStack Query namiesto ručného fetchovania, čím sa cachovanie a obnovovanie dát
dostáva von z komponentov. Dáta sú v PostgreSQL cez Spring Data JPA, schéma je
verzovaná Flyway migráciami, takže databázu viem kedykoľvek postaviť odznova.
Vstupy sa kontrolujú cez Bean Validation ešte pred servisnou vrstvou. Repozitár
je rozdelený na `backend/` a `frontend/`, backend je členený podľa domény, nie
podľa technických vrstiev.
```

### Blok „What I learned" ❌

**Musíš napísať ty.** Jediná časť, ktorú nevie napísať nikto, kto na projekte
nerobil — a zároveň tá, ktorú si technický človek prečíta ako prvú.

Vyber si jednu vec a rozpíš na 3–4 vety:

- Prečo TanStack Query namiesto `fetch` v `useEffect`?
- Ako si modeloval turnaj a pavúk v databáze? Prerábal si schému?
- Načo si potreboval Flyway — čo sa pokazilo predtým?
- Prečo backend podľa domény a nie podľa vrstiev?
- Losovací systém — čo je na spravodlivom losovaní ťažké?

Píš konkrétne. „Naučil som sa veľa o Spring Boote" nepovie nič.

### Galéria ⚠️

| Kľúč | EN | SK |
|---|---|---|
| `results` | Public results and standings | Verejné výsledky a rebríček |
| `registration` | Player self-service registration | Samoobslužná registrácia hráča |
| `admin` | Admin back-office | Administrácia pre organizátorov |

---

# Projekt 02 — J-Elkor

## Karta

```ts
{
  slug: 'j-elkor',
  year: '2026',
  status: 'completed',
  featured: true,
  tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
  links: { github: 'https://github.com/BenjaminMolnar/j-elkor-web' },
  cover: '/images/projects/j-elkor/cover.jpg',
}
```

**`links.live` doplň až v deň nasadenia.** Stránka je funkčne hotová, chýbajú
len fotky realizácií — kým nebeží na doméne, odkaz nechaj prázdny.

### Title ✅

```
EN / SK: J-Elkor
```

### Summary ✅ — bez zoznamu služieb

Zoznam šiestich služieb patrí až na detail, na karte by bol zbytočný balast.

```
EN: A presentation site for a family-run electrical installation company. The
goal was to give a local business proper visibility online — so that when
someone in the area needs electrical work done, J-Elkor is the first name that
comes up. Built and ready to deploy.
```

```
SK: Prezentačný web pre rodinnú elektroinštalačnú firmu. Cieľom bolo poriadne
zviditeľniť lokálnu firmu na internete — aby keď niekto v okolí potrebuje
elektrikárske práce, J-Elkor bol prvé meno, na ktoré natrafí. Hotové,
pripravené na nasadenie.
```

---

## Detail `/project/j-elkor`

### Hero — meta ✅

| Pole | EN | SK |
|---|---|---|
| ROLE | Design & development | Dizajn a vývoj |
| TIMELINE | 2026 | 2026 |
| TEAM | Solo, for a client | Samostatne, pre klienta |
| STATUS | Ready to deploy | Pripravené na nasadenie |

Po nasadení zmeň na `Live` / `Beží` a doplň `links.live`.

### Hero — lead ✅

```
EN: A presentation site for a family-run electrical installation company with
thirty years behind it. No e-shop, no login, no CMS — just a clear picture of
what they do and an easy way to reach them.
```

```
SK: Prezentačná stránka pre rodinnú elektroinštalačnú firmu s tridsaťročnou
históriou. Žiadny e-shop, žiadne prihlasovanie, žiadny CMS — len prehľadne
podané, čo robia, a jednoduchá cesta, ako sa k nim dovolať.
```

### At a glance ✅

```
Frontend    React · TypeScript · Vite · React Router · Tailwind CSS
Forms       Web3Forms
Backend     None — fully static
Content     Hardcoded in the repo, no CMS
```

### Blok „The problem" ✅

```
EN: The company has thirty years of work behind it and had no website.
Customers found them by word of mouth, which works within a village and stops
there. They needed something that shows what they do, proves they are qualified,
and puts them in front of anyone in the region searching for an electrician —
without an e-shop, a CMS, or anything that needs maintaining.
```

```
SK: Firma má za sebou tridsať rokov práce a webstránku nemala žiadnu. Zákazníci
sa k nim dostávali cez odporúčania, čo funguje v rámci dediny a ďalej nie.
Potrebovali niečo, čo ukáže, čo robia, doloží ich kvalifikáciu a dostane ich
pred oči každému v okolí, kto hľadá elektrikára — bez e-shopu, bez CMS
a bez čohokoľvek, čo treba spravovať.
```

### Blok „What I built" ✅

```
EN: A single scrolling page covering six services — electrical installations,
lightning protection, security systems, door entry systems, excavation work and
low-voltage connections — each with its own subpage, plus a short company
history and a gallery of finished work. There are three ways to get in touch: a
call button that opens the number as a tel: link with a copy fallback, a direct
email link, and a contact form that posts through Web3Forms straight into the
owner's inbox — no backend, no database, nothing to maintain.
```

```
SK: Jedna scrollujúca stránka so šiestimi službami — elektroinštalácie,
bleskozvody, zabezpečovacie systémy, vrátniky, výkopové práce a NN prípojky —
každá s vlastnou podstránkou, plus krátka história firmy a galéria realizácií.
Ku kontaktu vedú tri cesty: tlačidlo na zavolanie, ktoré otvorí číslo ako tel:
odkaz s možnosťou skopírovania, priamy e-mailový odkaz, a kontaktný formulár,
ktorý cez Web3Forms chodí rovno majiteľovi do schránky — bez backendu, bez
databázy, bez údržby.
```

### Blok „How it works" ✅ — pozor, prepísané

```
EN: Static React application, no backend and no database. Content lives in the
repository as typed constants, so updating a service or a phone number means
editing a file and pushing. The six service subpages do not share a single
template — they use three different layouts, two pages each, because the
services differ enough that one rigid structure would have fought the content.
Navigation on the home page uses scroll-spy: the active section is detected with
IntersectionObserver and marked with a green bar under the matching menu item.
Brand colour and typography are set once in the Tailwind config, so the whole
site can be re-skinned from one place.
```

```
SK: Statická React aplikácia bez backendu a bez databázy. Obsah je v repozitári
ako typované konštanty, takže zmena služby alebo telefónneho čísla znamená
upraviť súbor a pushnúť. Šesť podstránok služieb nezdieľa jednu šablónu —
používajú tri rôzne rozloženia, vždy dve stránky na jedno, pretože sa služby
navzájom líšia natoľko, že jedna pevná štruktúra by obsahu prekážala. Navigácia
na hlavnej stránke používa scroll-spy: aktívna sekcia sa zisťuje cez
IntersectionObserver a označuje zeleným pásikom pod položkou menu. Firemná farba
a typografia sú nastavené raz v Tailwind configu, takže sa dá celý web prefarbiť
z jedného miesta.
```

❓ **Tri rozloženia — ktoré služby zdieľajú ktoré?** Zatiaľ je to napísané
všeobecne. Keď mi pošleš screenshoty, doplníme to konkrétne a bude to znieť
oveľa presvedčivejšie.

### Blok „What I learned" ⚠️

```
EN: The detail I spent longest on was the smallest one. A tel: link dials
instantly on a phone and, on a desktop, often does nothing at all — no error, no
feedback, the click just vanishes. Rather than detecting the device in
JavaScript, the call button opens a modal with both options side by side: the
number as a tel: link, and a copy-to-clipboard button next to it. Each covers
what the other misses, and neither needs to know what device it is running on.
```

```
SK: Najviac času mi zobral najmenší detail. Tel: odkaz na telefóne okamžite
vytočí číslo a na desktope často neurobí vôbec nič — bez chyby, bez spätnej
väzby, klik jednoducho zmizne. Namiesto detekcie zariadenia v JavaScripte
otvára tlačidlo na zavolanie modálne okno s oboma možnosťami vedľa seba: číslo
ako tel: odkaz a vedľa neho tlačidlo na skopírovanie. Každá pokrýva to, čo
druhej chýba, a ani jedna nepotrebuje vedieť, na akom zariadení beží.
```

**Stránku máš dokódenú**, takže toto pokojne nahraď niečím, na čo si reálne
narazil — napríklad prečo si skončil pri troch rozloženiach namiesto jedného.

### Galéria ⚠️

| Kľúč | EN | SK |
|---|---|---|
| `home` | Home page — services grid | Domov — prehľad služieb |
| `service` | Service subpage | Podstránka služby |
| `call` | Call modal with copy fallback | Modál na zavolanie |

### Implementačné poznámky (nie do case study)

- brand farba `#8DC63F`, font Montserrat
- šesť služieb: Elektroinštalácie · Bleskozvody · Zabezpečovacie systémy ·
  Vrátniky · Výkopové práce · NN prípojky
- tri rozloženia podstránok, dve stránky na každé — spresniť podľa screenshotov

---

# Projekt 03 — Predikcia Parkinsonovej choroby z hlasových biomarkerov

> Bakalárska práca, TUKE FEI, Katedra počítačov a informatiky, 2025.
> Školiteľ Ing. Máté Hireš, PhD. **Obhájená a uzavretá.**
> Text práce sa nezverejňuje — na GitHub ide len kód a výsledky.

## Karta

```ts
{
  slug: 'parkinsons-voice-biomarkers',
  year: '2025',
  status: 'completed',
  featured: true,
  tech: ['Python', 'scikit-learn', 'librosa', 'SHAP', 'XGBoost'],
  links: { github: 'https://github.com/BenjaminMolnar/parkinsons-detection-ml' },
  cover: '/images/projects/parkinsons/cover.png',
}
```

**Obálka je hotová vo Figme** — stránka `💻 Website — Desktop`, rám
`Cover — Bakalárka (EN)` na `x: 4920, y: 0`, rozmer 1160 × 600. Obsahuje
nadpis, porovnanie 99 % / 75 % a vlnu ako motív. Export na 2× ako PNG.

```
```

### Title ✅

```
EN: Parkinson's Disease Prediction from Voice Biomarkers
SK: Predikcia Parkinsonovej choroby z hlasových biomarkerov
```

### Summary ✅

```
EN: Bachelor's thesis. Six classification models trained on acoustic features
extracted from voice recordings of 162 speakers across two datasets, in Italian
and Spanish. Accuracy reached 99% on one dataset and dropped to 75% on the
other — which turned out to be the most interesting result of the whole thing.
```

```
SK: Bakalárska práca. Šesť klasifikačných modelov trénovaných na akustických
príznakoch z hlasových nahrávok 162 rečníkov v dvoch datasetoch — talianskom
a španielskom. Presnosť dosiahla 99 % na jednom datasete a spadla na 75 % na
druhom, čo sa nakoniec ukázalo ako najzaujímavejší výsledok celej práce.
```

---

## Detail `/project/parkinsons-voice-biomarkers`

Pri výskumnom projekte fungujú iné bloky než pri webe:
`The question` · `The data` · `Method` · `Results` · `What I learned`

`caseStudy` v i18n preto musí byť **pole blokov**, nie pevná štvorica:

```ts
"caseStudy": { "blocks": [ { "heading": "…", "body": "…" } ] }
```

### Hero — meta ✅

| Pole | EN | SK |
|---|---|---|
| ROLE | Research & implementation | Výskum a implementácia |
| TIMELINE | Oct 2024 — May 2025 | okt 2024 — máj 2025 |
| TEAM | Bachelor's thesis, TUKE | Bakalárska práca, TUKE |
| STATUS | Completed & defended | Obhájená |

### Hero — lead ✅

```
EN: Can a machine learning model tell whether someone has Parkinson's disease
just from the sound of their voice? Up to 70–90% of patients develop
hypokinetic dysarthria, a characteristic speech change — so the signal is there.
The question is whether a model can pick it up reliably.
```

```
SK: Dokáže model strojového učenia rozpoznať Parkinsonovu chorobu len zo zvuku
hlasu? Až 70 – 90 % pacientov si vyvinie hypokinetickú dysartriu, teda
charakteristickú zmenu reči — signál tam teda je. Otázkou je, či ho model vie
spoľahlivo zachytiť.
```

### At a glance ✅

```
Language      Python
ML            scikit-learn · XGBoost
Audio         librosa
Analysis      SHAP · NumPy · pandas
Models        Decision Tree · KNN · Logistic Regression
              Random Forest · SVM · XGBoost
```

### Blok 1 — „The question" ✅

```
EN: Parkinson's disease is diagnosed clinically, and its early stages are hard
to spot. But the disease affects speech: most patients develop hypokinetic
dysarthria, which shows up as reduced volume, monotone pitch and irregular
rhythm. Those are measurable properties of an audio signal. The thesis asked a
narrow version of the question: given short voice recordings and classical
machine learning, how accurately can a model separate patients from healthy
speakers — and does that accuracy survive a change of dataset?
```

```
SK: Parkinsonova choroba sa diagnostikuje klinicky a jej skoré štádiá sa
rozpoznávajú ťažko. Ochorenie však zasahuje reč — u väčšiny pacientov sa prejaví
hypokinetická dysartria, ktorá sa navonok ukáže ako znížená hlasitosť,
monotónnosť a nepravidelný rytmus. To všetko sú merateľné vlastnosti zvukového
signálu. Práca si položila úzku verziu otázky: ako presne vie model klasického
strojového učenia oddeliť pacientov od zdravých rečníkov na základe krátkych
nahrávok — a prežije tá presnosť zmenu datasetu?
```

### Blok 2 — „The data" ✅

```
EN: Two datasets, 162 speakers in total. The Italian one has 50 participants —
22 healthy and 28 diagnosed — recorded in a quiet room under a standardised
protocol: reading a phonetically balanced text, repeating the syllables "pa" and
"ta", sustaining the vowels a, e, i, o, u, and reading words and sentences. The
Spanish one has 112 native Castilian speakers — 58 healthy and 54 with
clinically confirmed Parkinson's — doing sustained vowels, sixteen memorised
phrases, rapid "pa-ta-ka" repetition, and a free monologue describing a picture.

Rather than pooling everything, the recordings were split into three task
categories and each was evaluated separately: articulation of words and
syllables, reading sentences and texts, and vowel phonation. Speaking tasks are
not interchangeable, and mixing them would have hidden which one actually
carries the signal.
```

```
SK: Dva datasety, spolu 162 rečníkov. Taliansky obsahuje 50 účastníkov —
22 zdravých a 28 diagnostikovaných — nahratých v tichej miestnosti podľa
štandardizovaného protokolu: čítanie foneticky vyváženého textu, opakovanie
slabík „pa" a „ta", fonácia samohlások a, e, i, o, u a čítanie slov a viet.
Španielsky obsahuje 112 rodených hovorcov kastílskej španielčiny — 58 zdravých
a 54 s klinicky potvrdenou Parkinsonovou chorobou — s úlohami fonácie samohlások,
šestnástich naučených fráz, rýchleho opakovania „pa-ta-ka" a voľného monológu
nad obrázkom.

Namiesto zlievania všetkého dokopy boli nahrávky rozdelené do troch kategórií
podľa typu rečovej úlohy a každá sa vyhodnocovala zvlášť: artikulácia slov
a slabík, čítanie viet a textov, a fonácia samohlások. Rečové úlohy nie sú
zameniteľné a ich zmiešaním by sa zakrylo, ktorá z nich signál skutočne nesie.
```

### Blok 3 — „Method" ✅

```
EN: From each recording librosa extracted a set of acoustic features: MFCC
coefficients and their deltas, Mel spectrograms, chroma features, spectral
contrast, zero crossing rate, loudness, jitter, shimmer, HNR, fundamental
frequency and RMS energy, together with their means and standard deviations.
Missing values were imputed with the column mean and everything was standardised
with StandardScaler, since the raw features span wildly different ranges.

The train/test split needed care. Splitting recordings at random would put the
same speaker on both sides and inflate the score, so the split was done at
participant level — 80/20 by person, stratified to keep the class balance — and
each speaker's recordings followed them. Six models were compared: Decision
Tree, KNN, Logistic Regression, Random Forest, SVM and XGBoost, each tuned with
GridSearch and validated with 5-fold cross-validation. Every model was run over
ten independent iterations and the reported numbers are averages. Feature
influence was analysed with SHAP summary plots.
```

```
SK: Z každej nahrávky knižnica librosa vyextrahovala sadu akustických príznakov:
MFCC koeficienty a ich delta verzie, Mel spektrogramy, chroma príznaky,
spektrálny kontrast, zero crossing rate, hlasitosť, jitter, shimmer, HNR,
základnú frekvenciu a RMS energiu, spolu s ich priemermi a smerodajnými
odchýlkami. Chýbajúce hodnoty sa doplnili priemerom stĺpca a všetko sa
štandardizovalo cez StandardScaler, keďže surové príznaky majú veľmi rôzne
rozsahy.

Rozdelenie dát si vyžadovalo pozornosť. Náhodné rozdelenie nahrávok by dostalo
toho istého rečníka na obe strany a umelo nafúklo skóre, preto sa delilo na
úrovni účastníkov — 80/20 podľa osoby, stratifikovane kvôli vyváženiu tried — a
nahrávky každého rečníka ho nasledovali. Porovnávalo sa šesť modelov:
rozhodovací strom, KNN, logistická regresia, náhodné lesy, SVM a XGBoost, každý
ladený cez GridSearch a validovaný 5-násobnou krížovou validáciou. Každý model
bežal v desiatich nezávislých iteráciách a uvedené čísla sú priemery. Vplyv
príznakov sa analyzoval cez SHAP summary ploty.
```

### Blok 4 — „Results" ✅

```
EN: On the Italian dataset the models performed excellently. In the articulation
category Random Forest reached 99.1% accuracy with an F1 of 0.992 and perfect
specificity. Vowel phonation gave SVM 97.8%, and reading tasks 95.6%.

On the Spanish dataset every model dropped by roughly twenty to twenty-five
percentage points. The best result in articulation was Random Forest at 74.5%;
reading peaked at 76.1% with SVM, and phonation at 76.0% with XGBoost. Not a
single model kept its performance across both datasets.

SHAP analysis showed the two datasets do not even lean on the same features. On
the Italian data spectral contrast and Mel components dominated, followed by
MFCC coefficients, ZCR and jitter. On the Spanish data the strongest predictor
was the second formant, followed by delta-MFCC components, chroma features and
loudness-related measures such as RMS standard deviation and HNR.
```

```
SK: Na talianskom datasete modely fungovali výborne. V kategórii artikulácie
dosiahli náhodné lesy 99,1 % presnosť s F1 skóre 0,992 a stopercentnou
špecificitou. Pri fonácii samohlások dosiahlo SVM 97,8 % a pri čítaní 95,6 %.

Na španielskom datasete klesol každý model približne o dvadsať až dvadsaťpäť
percentuálnych bodov. Najlepší výsledok pri artikulácii mali náhodné lesy so
74,5 %, pri čítaní SVM so 76,1 % a pri fonácii XGBoost so 76,0 %. Ani jeden
model si nezachoval výkon naprieč oboma datasetmi.

SHAP analýza ukázala, že datasety sa neopierajú ani o tie isté príznaky. Na
talianskych dátach dominoval spektrálny kontrast a Mel komponenty, nasledované
MFCC koeficientmi, ZCR a jitterom. Na španielskych dátach bol najsilnejším
prediktorom druhý formant, po ňom delta-MFCC komponenty, chroma príznaky
a ukazovatele súvisiace s hlasitosťou ako RMS_Std a HNR.
```

### Blok 5 — „What I learned" ⚠️

```
EN: The 99% is not the result. The gap between the two datasets is.

A model that scores 99% on one corpus and 75% on another has not learned what
Parkinson's sounds like — it has learned what that particular recording room,
microphone and language sound like. The SHAP plots make it visible: change the
dataset and the model quietly starts relying on an entirely different set of
features. Nothing in the accuracy number warns you about this. You only see it
when you test somewhere else.

That reframed how I read results. A single high score on a single dataset is
close to meaningless for a medical application, where the model will meet
recordings made in conditions it has never seen. The honest conclusion was
therefore not "machine learning detects Parkinson's" but "it can, under
conditions we do not yet control".
```

```
SK: Výsledkom nie je tých 99 %. Výsledkom je rozdiel medzi datasetmi.

Model, ktorý dosiahne 99 % na jednom korpuse a 75 % na druhom, sa nenaučil, ako
znie Parkinsonova choroba — naučil sa, ako znie konkrétna nahrávacia miestnosť,
mikrofón a jazyk. SHAP grafy to robia viditeľným: pri zmene datasetu sa model
potichu začne opierať o úplne inú sadu príznakov. Samotné číslo presnosti na to
neupozorní nijako. Uvidíš to až vtedy, keď model otestuješ inde.

Zmenilo mi to spôsob, akým čítam výsledky. Jedno vysoké skóre na jednom datasete
je pre medicínsku aplikáciu takmer bezcenné, lebo tam model narazí na nahrávky
z podmienok, aké nikdy nevidel. Poctivý záver preto nebol „strojové učenie
deteguje Parkinsonovu chorobu", ale „vie to, za podmienok, ktoré zatiaľ nemáme
pod kontrolou".
```

**Najsilnejší text z celého portfólia.** Prejdi si ho a uprav do svojho štýlu,
ale pointu zachovaj.

### Odkaz na pokračovanie ✅

Na konci case study jeden riadok vedúci na projekt 04 — žiadny dlhý blok,
diplomovka má vlastnú kartu:

```
EN: This work continues in my master's thesis → [API Module for Parkinson's
Detection]
SK: Táto práca pokračuje v mojej diplomovej práci → [API modul pre detekciu
Parkinsonovej choroby]
```

### Galéria ⚠️

| Kľúč | EN | SK |
|---|---|---|
| `pipeline` | Model development pipeline | Proces vývoja modelu |
| `comparison` | Model accuracy across both datasets | Presnosť modelov naprieč datasetmi |
| `shap` | SHAP feature importance — Random Forest | SHAP dôležitosť príznakov — náhodné lesy |

---

# Projekt 04 — API modul pre detekciu Parkinsonovej choroby

> Diplomová práca, TUKE FEI, KPI. Školiteľ Ing. Máté Hireš, PhD.
> **Rozpracovaná, obhajoba 2027.**
> **Text práce ani priebežné výsledky sa nezverejňujú.** Dôvod: kontrola
> originality CRZP porovnáva odovzdanú prácu aj s internetovými zdrojmi, takže
> vlastný text zverejnený vopred sa môže vrátiť ako zhoda.

## Karta

```ts
{
  slug: 'parkinsons-api-module',
  year: '2026',
  status: 'in-progress',
  featured: true,
  tech: ['Python', 'scikit-learn', 'REST API'],   // ❓ framework — viď otázka 2
  links: { github: 'https://github.com/BenjaminMolnar/parkinsons-detection-api' },
  cover: '/images/projects/parkinsons-api/cover.png',
}
```

**Obálka je hotová vo Figme** — stránka `💻 Website — Desktop`, rám
`Cover — Diplomovka (EN)` na `x: 4920, y: 700`, rozmer 1160 × 600. Tok
`voice recording → API module → { "pd": 0.87 }` plus tri jazykové štítky,
kde je slovenský dataset zvýraznený ako nový.

```
```

### Title ✅

```
EN: API Module for Parkinson's Disease Detection
SK: API modul pre detekciu Parkinsonovej choroby
```

Plný názov práce je dlhší; na kartu daj skrátenú verziu a celý uveď na detaile.

### Summary ✅

```
EN: Master's thesis, in progress. A direct continuation of my bachelor's work:
packaging the classifier as an API module other applications can call, and
extending the data with a third dataset — this time Slovak speakers. No results
to report yet.
```

```
SK: Diplomová práca, rozpracovaná. Priame pokračovanie bakalárskej práce:
zabaliť klasifikátor do API modulu, ktorý vedia volať iné aplikácie, a rozšíriť
dáta o tretí dataset — tentoraz so slovenskými rečníkmi. Výsledky zatiaľ nemám.
```

---

## Detail `/project/parkinsons-api-module`

Krátka stránka. Tri bloky, žiadne výsledky, žiadny záver.

### Hero — meta ✅

| Pole | EN | SK |
|---|---|---|
| ROLE | Research & development | Výskum a vývoj |
| TIMELINE | 2026 — 2027 | 2026 — 2027 |
| TEAM | Master's thesis, TUKE | Diplomová práca, TUKE |
| STATUS | In progress | Rozpracované |

### Hero — lead ✅

```
EN: API Module for Parkinson's Disease Detection from Voice Features Using
Machine Learning — my master's thesis, and a direct continuation of the
bachelor's work below.
```

```
SK: API modul pre detekciu Parkinsonovej choroby z hlasových príznakov pomocou
strojového učenia — moja diplomová práca a priame pokračovanie bakalárskej
práce nižšie.
```

### Blok 1 — „Where it comes from" ✅

```
EN: My bachelor's thesis ended where the practical problem starts: a trained
model sitting in a notebook is not usable by anyone. It also ended on an
uncomfortable finding — accuracy dropped by twenty-five points when the dataset
changed. The master's thesis picks up both threads.
```

```
SK: Bakalárska práca sa skončila tam, kde začína praktický problém: natrénovaný
model v notebooku nevie použiť nikto. Skončila sa aj nepríjemným zistením —
pri zmene datasetu klesla presnosť o dvadsaťpäť bodov. Diplomová práca
nadväzuje na obe tieto línie.
```

### Blok 2 — „What is being built" ✅

```
EN: Two things. First, an API module that wraps the classifier behind a REST
interface, so another application can send a recording and get a prediction
back — turning a research script into something that can actually be integrated.
Second, a third dataset of Slovak speakers, added to the Italian and Spanish
data from the bachelor's work. Three languages instead of two is a direct
response to the generalisation problem the earlier results exposed.
```

```
SK: Dve veci. Po prvé API modul, ktorý zabalí klasifikátor za REST rozhranie,
takže iná aplikácia vie poslať nahrávku a dostať späť predikciu — z výskumného
skriptu sa tým stane niečo, čo sa dá reálne integrovať. Po druhé tretí dataset
so slovenskými rečníkmi, pridaný k talianskym a španielskym dátam z bakalárskej
práce. Tri jazyky namiesto dvoch sú priamou odpoveďou na problém
zovšeobecňovania, ktorý predchádzajúce výsledky odhalili.
```

### Blok 3 — „Current status" ✅

```
EN: In progress. I am not publishing interim results, method details or any part
of the text before the thesis is submitted and defended. Once it is, I will add
the results and open up the code here.
```

```
SK: Rozpracované. Priebežné výsledky, detaily metódy ani žiadnu časť textu
nezverejňujem skôr, než prácu odovzdám a obhájim. Potom sem doplním výsledky
a sprístupním kód.
```

**Toto je celý obsah detailu.** Neuvádzaj architektúru, endpointy, veľkosť
slovenského datasetu ani priebežné metriky — nič z toho, kým nie je obhájené.

### Galéria

Zatiaľ žiadna a to je v poriadku — detail stránka unesie samotnú obálku.
Po obhajobe pribudnú výsledky a prípadne diagram architektúry.

---

# Čo zverejniť v repozitári k bakalárke

| Zverejniť | Nezverejňovať |
|---|---|
| skripty na extrakciu príznakov | text bakalárskej práce |
| trénovacie a vyhodnocovacie skripty | **audio nahrávky z datasetov** |
| notebooky s vyčistenými výstupmi | príznaky, z ktorých ide spätne identifikovať rečníka |
| tabuľky výsledkov ako CSV | čokoľvek z diplomovej práce |
| grafy a SHAP vizualizácie | |
| `README.md` s metódou a výsledkami | |
| `requirements.txt` | |

**K datasetom.** Taliansky aj španielsky korpus sú zdravotné dáta tretích strán
pod vlastnými licenciami. Nahrávky ani odvodené súbory nepatria do verejného
repozitára — do README napíš, o ktoré datasety ide, odkiaľ sa dajú získať a akú
štruktúru priečinkov skripty očakávajú.

Pri slovenskom datasete to platí dvojnásobne — over si u školiteľa, za akých
podmienok ho vôbec smieš spomínať.

---

# Screenshoty

Screenshot je pri projekte to, čím je fotka pri produkte. Bez neho karta pôsobí
mŕtvo a väčšina ľudí nedoscrolluje ďalej.

## Všeobecné pravidlá

- **Rozlíšenie:** foť na 2×. Cover minimálne **2320 × 1200 px**, galéria
  **1136 × 680 px**. Do repa ulož zmenšené na polovicu.
- **Formát:** JPEG kvalita 82 pre fotky, PNG pre grafy a ostrý text
- **Prázdne stavy nefoť** — tabuľka s tromi riadkami vyzerá ako rozrobená vec
- **Bez osobných údajov** — pri Gemer Grand Slam nahraď mená hráčov vymyslenými
- **Bez debug vecí** — žiadne devtools, žiadne systémové notifikácie

## Gemer Grand Slam

| # | Čo | Prečo |
|---|---|---|
| 1 | **Cover** — verejné výsledky alebo rebríček | prvý dojem, ide na kartu aj do hero |
| 2 | Detail turnaja / pavúk | najzaujímavejšia obrazovka projektu |
| 3 | Registrácia hráča — vyplnený formulár | ukazuje samoobslužný tok |
| 4 | Administrácia — zápis výsledku | ukazuje druhú stranu aplikácie |
| 5 | *(voliteľné)* Swagger UI | doloží, že backend je poriadne spravený |

## J-Elkor

| # | Čo | Prečo |
|---|---|---|
| 1 | **Cover** — hero s nadpisom a CTA | |
| 2 | Sekcia „Ponúkame vám" so šiestimi kruhmi | najcharakteristickejšia časť dizajnu |
| 3 | **Tri podstránky — po jednej z každého rozloženia** | toto je pointa: ukáž, že nejde o jednu šablónu |
| 4 | Modál na zavolanie | práve o tomto je „What I learned" |
| 5 | *(voliteľné)* mobil vedľa desktopu | responzivita sa lepšie ukáže než popíše |

Stránka je dokódená, takže **foť reálny build z prehliadača**, nie exporty
z Figmy. Počkaj ale na fotky realizácií — galéria s prázdnymi rámčekmi vyzerá
horšie než žiadny screenshot.

## Parkinson — bakalárka

Projekt nemá UI, vizuál musí vzniknúť z výsledkov. To je dobrá správa — grafy sú
pri ML projekte presvedčivejšie než akákoľvek obrazovka.

### ⚠️ Najprv jedno pravidlo

V práci máš obrázky dvoch typov. **Tie s citáciou v popise** — schéma krížovej
validácie [32], spektrogram [27], štruktúra náhodných lesov [21], SVM
klasifikácia [5] — **nie sú tvoje a na portfólio nepatria.** Tvoje sú SHAP
vizualizácie (obrázky 6.1 – 6.3) a stavový diagram (5.1).

### Čo pripraviť

| # | Čo | Ako |
|---|---|---|
| 1 | **Cover — porovnanie presnosti** | Zoskupený stĺpcový graf: 6 modelov × 2 datasety, kategória artikulácia. Vysoké stĺpce vľavo, nízke vpravo — povie celý príbeh projektu na prvý pohľad. |
| 2 | **SHAP summary plot** | Máš ako obrázok 6.1, ale **prerenderuj ho** v tmavej palete a s väčším písmom. Pôvodný je na bielom pozadí s drobným textom. |
| 3 | **Confusion matrix** | V práci nie je, ale dáta na ňu máš. Random Forest, taliansky dataset, artikulácia. Heatmapa 2×2 s číslami. |
| 4 | **Pipeline diagram** | Máš ako obrázok 5.1. Prekresli vo Figme v štýle portfólia — deväť krokov od načítania nahrávok po analýzu príznakov. |
| 5 | *(voliteľné)* **Tabuľka výsledkov** | Nerob z nej obrázok — vyrenderuj ju v HTML priamo na detail stránke. Bude ostrá všade a dá sa skopírovať. |

### Matplotlib v palete portfólia

```python
import matplotlib.pyplot as plt

BG      = '#1B2740'   # bg/surface
GRID    = '#2E3D5E'   # border
TEXT    = '#EAF0F8'   # text/primary
MUTED   = '#A9B8D0'   # text/secondary
ACCENT  = '#3B82F6'   # taliansky dataset
ACCENT2 = '#7DB3FF'   # španielsky dataset

plt.rcParams.update({
    'figure.facecolor': BG,   'axes.facecolor': BG,
    'savefig.facecolor': BG,
    'text.color': TEXT,       'axes.labelcolor': MUTED,
    'xtick.color': MUTED,     'ytick.color': MUTED,
    'axes.edgecolor': GRID,   'grid.color': GRID,
    'font.size': 13,          'figure.dpi': 200,
})
```

Exportuj `plt.savefig(..., bbox_inches='tight')`.
**Nepoužívaj červenú a zelenú** na rozlíšenie tried — zhruba 8 % mužov ich
nerozlíši. Modrá a oranžová fungujú pre každého.

## Parkinson — diplomovka

Jeden jednoduchý diagram, nič viac (viď sekciu Galéria pri projekte 04).

---

# Repozitáre — rozhodnuté

| Repozitár | Obsah | Stav |
|---|---|---|
| `parkinsons-detection-ml` | bakalárska práca | popis na GitHube treba opraviť z „Diploma thesis" na bakalársku |
| `parkinsons-detection-api` | diplomová práca | vytvoriť, zatiaľ len README |

## ❓ Čo dať do repozitára bakalárky — otvorené

Benjamin zvažoval zverejniť len screenshoty výsledkov, bez kódu. Argumenty
proti tomu:

- **Text práce je už verejný** — obhájené práce sú v CRZP, takže metóda aj
  výsledky sa dajú prečítať už dnes. Kód je jediná časť, ktorá verejná nie je.
- **Kto by to odpísal, sa spáli sám** — prejde tou istou kontrolou originality
  a vráti sa mu zhoda s prácou v CRZP. Registrácia funguje ako ochrana.
- **Bez kódu to nie je portfóliový projekt** — screenshot grafu si viem vyrobiť
  za päť minút bez toho, aby som čokoľvek natrénoval. Kód je jediné, čo dokazuje
  autorstvo, a je to prvá vec, ktorú si technický človek otvorí.
- **Datasety aj tak nezdieľaš**, takže nikto to nespustí end-to-end.

Odporúčaná štruktúra, ak sa Benjamin rozhodne kód zverejniť:

```
parkinsons-detection-ml/
├── README.md              ← metóda, tabuľky výsledkov, grafy
├── requirements.txt
├── src/
│   ├── features.py        ← extrakcia príznakov cez librosa
│   ├── preprocess.py      ← imputácia, škálovanie, delenie po účastníkoch
│   ├── train.py           ← šesť modelov, GridSearch, krížová validácia
│   └── explain.py         ← SHAP
├── results/
│   ├── metrics.csv
│   └── figures/
└── LICENSE                ← MIT
```

Stredná cesta: README s metódou, tabuľkami a grafmi teraz, kód po obhajobe
diplomovky — a napísať to priamo do README.

---

# ❓ Otázky, ktoré ešte potrebujem zodpovedať

1. **API framework pre diplomovku** — FastAPI, Flask, alebo ešte nerozhodnuté?
   Zatiaľ je tam všeobecné „REST API".

2. **J-Elkor — tri rozloženia.** Ktoré dve služby zdieľajú ktoré rozloženie?
   Keď pošleš screenshoty, doplním to konkrétne.

3. **J-Elkor — doména.** Kde sa bude nasadzovať? Kvôli `links.live`.

4. **Kód bakalárky** — zverejniť, alebo len README a grafy? Viď sekciu vyššie.

5. **LinkedIn.** V pripravených textoch je Parkinson uvedený ako *master's
   thesis* — treba opraviť na bakalárku a diplomovku doplniť zvlášť.

6. **Popis repozitára `parkinsons-detection-ml`** na GitHube stále hovorí
   „Diploma thesis" — prepíš na bakalársku prácu.

---

# Zhrnutie — čo ešte treba

| # | Čo | Kto |
|---|---|---|
| 1 | Blok „What I learned" pre Gemer Grand Slam | Benjamin |
| 2 | Overiť blok „The problem" pre Gemer Grand Slam | Benjamin |
| 3 | Prejsť „What I learned" pri Parkinsonovi a J-Elkor | Benjamin |
| 4 | Zodpovedať otázky 1–6 vyššie | Benjamin |
| 5 | Vyrobiť grafy do galérie bakalárky | Benjamin |
| 6 | Nafotiť screenshoty ku GGS a J-Elkor | Benjamin |
| 7 | ~~Obálky pre obe práce~~ — hotové vo Figme 15. 9. 2026 | ✅ |
| 8 | Preklopiť texty do `projects.ts` + `sk.json` / `en.json` | pri M3 |
# Projekt 05 — Kestra (open-source príspevok)

Doplnok k `claude/portfolio-content.md`. Rovnaký formát, rovnaké značky.
Benjamin Molnár · 16. 12. 2026

> Predmet Evolúcia softvérových systémov, TUKE, zima 2026. Príspevok do
> open-source repozitára **Kestra** (`github.com/kestra-io/kestra`) — oprava
> issue, jednotkové testy, profilácia a analýza DevOps nástrojov projektu.
> Názov predmetu sa na stránke **neuvádza**, len v tejto poznámke.

**Značky:** ✅ hotové · ⚠️ prejdi si to · ❌ chýba

---

## Karta

```ts
{
  slug: 'kestra-contribution',
  year: '2026',
  status: 'completed',
  featured: true,
  tech: ['Java', 'TypeScript', 'Vue', 'JUnit 5', 'JMH'],
  links: {
    github: 'https://github.com/BenjaminMolnar/kestra',
    upstream: 'https://github.com/kestra-io/kestra',
    pullRequest: 'https://github.com/kestra-io/kestra/pull/20844',
    issue: 'https://github.com/kestra-io/kestra/issues/20117',
  },
  cover: '/images/projects/kestra/cover.png',
}
```

**Poradie:** tento projekt ide ako **druhý**, hneď za Gemer Grand Slam.

### Rozšírenie dátového modelu ⚠️

Doterajší typ pozná len `live` a `github`. V `src/data/projects.ts` rozšír:

```ts
links: {
  live?: string;
  github?: string;
  upstream?: string;      // pôvodný repozitár, nie môj fork
  pullRequest?: string;
  issue?: string;
};
```

Všetky voliteľné, takže ostatné projekty sa nemenia. Tlačidlá v hero sa
vykresľujú len pre vyplnené polia. Popisky do i18n ako `project.links.upstream`,
`project.links.pullRequest`, `project.links.issue`.

### Obálka ✅

Hotová vo Figme — stránka `💻 Website — Desktop`, rám `Cover — Kestra`
(`122:35`) na `x: 4891, y: 2505`, rozmer 800 × 540. Biele pozadie, fialová
z Kestry. Eyebrow `OPEN SOURCE CONTRIBUTION · 2026`, názov s rozpaľom 4 %,
štyri kľúčové slová ako chipy (`ISSUE #20117` je plná) a Gantt pásiky ako motív
vpravo v strede — presne tá obrazovka, ktorej sa oprava týkala. Export na 2×.

| Použitie | Farba |
|---|---|
| pozadie | `#FFFFFF` |
| eyebrow, plné chipy, motív | `#8405FF` |
| nadpis | `#1B0F33` |
| popisky, text v svetlých chipoch | `#7E739A` |
| svetlé chipy | `#F3EDFF` |

---

### Title ✅

```
EN: Kestra — open-source contribution
SK: Kestra — príspevok do open source
```

### Summary ✅

```
EN: A semester inside a 720,000-line open-source project: fixing a reported bug
across backend and frontend, testing an untested package, and speeding up a hot
method 4.3×.
```

```
SK: Semester vo vnútri open-source projektu so 720 000 riadkami kódu: oprava
nahlásenej chyby v backende aj vo frontende, testy pre netestovaný balík
a zrýchlenie často volanej metódy 4,3-krát.
```

---

## Detail `/project/kestra-contribution`

Rovnako ako pri bakalárke použi **pole blokov**:

```ts
"caseStudy": { "blocks": [ { "heading": "…", "body": "…" } ] }
```

Päť blokov: `The bug` · `Tests` · `Profiling` · `DevOps` · `What I learned`.

### Hero — meta ✅

| Pole | EN | SK |
|---|---|---|
| ROLE | Contributor | Prispievateľ |
| TIMELINE | Oct — Nov 2026 | okt — nov 2026 |
| TEAM | Solo | Samostatne |
| STATUS | Completed | Dokončené |

### Hero — lead ✅

```
EN: Kestra is an open-source platform for orchestrating workflows — 13,768
commits and roughly 720,000 lines of Java, TypeScript and Vue. For one semester
I worked inside it: picked up a reported bug, fixed it, tested it, measured it.
```

```
SK: Kestra je open-source platforma na orchestráciu workflowov — 13 768 commitov
a zhruba 720 000 riadkov Javy, TypeScriptu a Vue. Jeden semester som pracoval
priamo v nej: zobrať nahlásenú chybu, opraviť ju, otestovať a odmerať.
```

### At a glance ✅

```
Project       Kestra — open-source workflow orchestration
Scale         ~720 000 lines · 13 768 commits
Backend       Java 25 · JUnit 5 · Mockito
Frontend      Vue · TypeScript · Vitest
Profiling     JMH · Java Flight Recorder
Coverage      JaCoCo
```

---

### Blok 1 — „The bug" ✅

```
EN: Issue #20117. Kestra's Playground lets you stop a workflow on a breakpoint
and continue task by task — but after a breakpoint, a task reported the waiting
time as its own run time. A task that ran for 90 milliseconds showed up as 25
seconds.

The start of a task was taken from the first entry in its state history, which
after a breakpoint is the moment of stopping, not of continuing. The history
could not simply be cleared — the executor reads it to know a task has already
been released. So the fix skips the leading entries and takes the last CREATED
instead, in the backend and, with the same rule, in the UI that computes
duration independently. Six files, eight new tests, 25.98 s → 0.09 s.
```

```
SK: Issue #20117. Playground v Kestre umožňuje zastaviť workflow na breakpointe
a pokračovať úloha po úlohe — lenže po breakpointe úloha hlásila ako svoj čas
behu aj čas čakania. Úloha, ktorá bežala 90 milisekúnd, sa zobrazila ako
25 sekúnd.

Začiatok úlohy sa bral z prvého záznamu v histórii stavov, ktorým je po
breakpointe moment zastavenia, nie pokračovania. Históriu pritom nešlo len tak
vymazať — executor z nej číta, že úloha už bola pustená ďalej. Oprava preto
preskočí úvodné záznamy a vezme posledný CREATED, a to v backende aj v UI, ktoré
si trvanie počíta nezávisle. Šesť súborov, osem nových testov, 25,98 s → 0,09 s.
```

### Blok 2 — „Tests" ✅

```
EN: Besides the eight tests that came with the fix, I picked a package unrelated
to my issue and covered it properly — the one that decides whether a trigger's
conditions were met inside a time window. It sat at 5% line coverage.

Six tests, sixteen cases, using all three kinds of test double: a stub for an
interface that only needs to return fixed values, a mock for a method whose only
output is a log call, and a fake in-memory store that really saves and loads
instead of hitting a database. Coverage went from 5% to 74%. To check the tests
actually tested something, I broke two assertions on purpose — both failed,
which is the only evidence a green suite means anything.
```

```
SK: Okrem ôsmich testov k samotnej oprave som si vybral balík, ktorý s mojou
issue nesúvisí, a poriadne ho pokryl — ten, ktorý rozhoduje, či boli podmienky
triggera splnené v rámci časového okna. Stál na 5 % pokrytia riadkov.

Šesť testov, šestnásť prípadov a všetky tri druhy test double: stub pre
rozhranie, ktoré má len vrátiť pevné hodnoty, mock pre metódu, ktorej jediným
výstupom je zápis do logu, a fake — in-memory úložisko, ktoré naozaj ukladá
a načítava namiesto databázy. Pokrytie stúplo z 5 % na 74 %. Aby som overil, že
testy naozaj niečo kontrolujú, zámerne som pokazil dva asserty — oba zlyhali,
čo je jediný dôkaz, že zelená sada niečo znamená.
```

### Blok 3 — „Profiling" ✅

```
EN: Time profiling with JMH and Java Flight Recorder, aimed at a method called
every time a task changes state. The profile was blunt: around 80% of the time
went into comparing elements, because the method walked the task list twice and
compared whole objects instead of ids.

The rewrite finds the task in one pass and replaces it in place — 4.3× faster at
10, 100 and 1000 tasks, with the behaviour unchanged. What it did not change is
the complexity: the list is still copied and searched linearly, so the whole
execution stays O(n²). I made the constant smaller, not the curve flatter.
```

```
SK: Časová profilácia cez JMH a Java Flight Recorder, zameraná na metódu, ktorá
sa volá pri každej zmene stavu úlohy. Profil bol jednoznačný: približne 80 %
času padlo na porovnávanie prvkov, pretože metóda prechádzala zoznam úloh dvakrát
a porovnávala celé objekty namiesto id.

Prepis nájde úlohu jedným prechodom a nahradí ju na mieste — 4,3-krát rýchlejšie
pri 10, 100 aj 1000 úlohách, so zachovaným správaním. Čo sa nezmenilo, je
zložitosť: zoznam sa stále kopíruje a prehľadáva lineárne, takže celá execution
ostáva O(n²). Zmenšil som konštantu, nie krivku.
```

### Blok 4 — „DevOps" ✅

```
EN: The last part was reading the repository the way an operations engineer
would: how does a commit become something a user can install? Fifteen tools,
mapped to the phase each one serves — a pull request workflow that runs only the
tests the change affects, publishing to Maven Central, Docker and Helm driven by
a version tag, Dependabot opening update PRs every morning, CodeQL and a
security scan, Spotless and codespell keeping formatting out of review, and
OpenTelemetry tracing the CI runs themselves.

My favourite detail: the check that the enterprise edition still compiles runs
as a Kestra flow triggered by webhook. The project uses its own product as part
of its own CI.
```

```
SK: Posledná časť bola o čítaní repozitára očami človeka z prevádzky: ako sa
z commitu stane niečo, čo si používateľ nainštaluje? Pätnásť nástrojov,
priradených k fázam, ktorým slúžia — workflow nad pull requestom, ktorý spustí
len testy dotknuté zmenou, publikovanie do Maven Central, Dockeru a Helmu
riadené tagom verzie, Dependabot otvárajúci aktualizačné PR každé ráno, CodeQL
a bezpečnostný sken, Spotless a codespell držiace formátovanie mimo review,
a OpenTelemetry, ktoré trasuje samotné behy CI.

Najviac ma potešil jeden detail: kontrola, či sa enterprise verzia stále
kompiluje, beží ako flow priamo v Kestre a spúšťa sa webhookom. Projekt používa
vlastný produkt ako súčasť vlastného CI.
```

### Blok 5 — „What I learned" ⚠️ — prejdi si a uprav do svojho štýlu

```
EN: The hardest part was never the code. It was understanding what the problem
actually was, and then finding it inside 720,000 lines written by people who
never had to explain anything to me. In a project this size nothing stands
alone: the state history I wanted to clean up turned out to be the exact thing
the executor relies on. Deleting it would have fixed the display and broken the
execution. The useful skill was working out what I was allowed to touch.

The other lesson came from how it ended. The pull request was finished, tested
and reviewed, and the maintainers closed it anyway — they decided duration
should keep reporting total runtime. They called it clean work and put the
change of direction on their side. It still is not merged. In open source the
owners decide the direction, and a technically correct patch can be the wrong
patch for where the project is going.
```

```
SK: Najťažší nebol kód. Najťažšie bolo pochopiť, v čom problém vlastne spočíva,
a potom ho nájsť v 720 000 riadkoch, ktoré napísali ľudia bez toho, aby mi
čokoľvek museli vysvetľovať. V projekte tejto veľkosti nič nestojí samo:
história stavov, ktorú som chcel upratať, sa ukázala byť presne tým, o čo sa
executor opiera. Vymazať ju by znamenalo opraviť zobrazenie a rozbiť
vykonávanie. Užitočnou zručnosťou bolo zistiť, čoho sa smiem dotknúť.

Druhú lekciu dal spôsob, akým sa to skončilo. Pull request bol hotový,
otestovaný a zrevidovaný, a maintaineri ho aj tak zatvorili — rozhodli sa, že
trvanie má naďalej ukazovať celkový čas behu. Označili to za čistú prácu
a zmenu smeru pripísali svojej strane. Zlúčené to aj tak nie je. V open source
o smerovaní rozhodujú vlastníci projektu a technicky správna oprava môže byť
nesprávnou opravou vzhľadom na to, kam projekt smeruje.
```

---

### Galéria ⚠️

| Kľúč | EN | SK |
|---|---|---|
| `gantt` | Gantt chart before and after the fix | Gantt graf pred opravou a po nej |
| `coverage` | Coverage before and after | Pokrytie pred a po |
| `profile` | Hot methods before the rewrite | Horúce metódy pred prepisom |
| `pipeline` | Kestra's CI/CD pipeline | CI/CD pipeline projektu Kestra |

### Screenshoty — čo nafotiť ❌

Všetko už máš v školských odovzdávkach, treba to len prerobiť do portfóliovej
kvality: 2× rozlíšenie, žiadne devtools, žiadne systémové notifikácie.

| # | Čo | Odkiaľ | Poznámka |
|---|---|---|---|
| 1 | Gantt pred a po, nad sebou | W4 | `25,98 s` vs `0,09 s` povie príbeh bez slov |
| 2 | Pokrytie pred a po | W7 | **orež len na balík multipleflows** — celý modul core je nečitateľný |
| 3 | Horúce metódy pred prepisom | W8 | zväčši a orež na prvých 8 riadkov |
| 4 | Diagram CI/CD pipeline | neexistuje | **prekresli vo Figme** — screenshot YAML súboru nikto nečíta |

Bod 4 zaváži najviac: je to jediný obrázok z projektu, ktorý vznikne v tvojom
vizuálnom štýle, nie ako výstrižok z cudzej aplikácie.

---

## Čo ešte treba

| # | Čo | Kto |
|---|---|---|
| 1 | Overiť, že fork `BenjaminMolnar/kestra` je public a má všetky tri vetvy | Benjamin |
| 2 | Vyexportovať obálku `Cover — Kestra` na 2× do `public/images/projects/kestra/` | Benjamin |
| 3 | Nafotiť štyri screenshoty vyššie | Benjamin |
| 4 | Prekresliť diagram CI/CD pipeline vo Figme | spoločne |
| 5 | Prejsť blok „What I learned" a upraviť do vlastného štýlu | Benjamin |

Vetvy vo forku: `fix/20117-breakpoint-duration` · `test/multipleflows-unit-tests`
· `perf/execution-with-taskrun`.

---

## Prompt pre Claude Code

```
Pridaj do portfólia piaty projekt — Kestra, príspevok do open source.
Obsah je v projektovom dokumente portfolio-kestra.md, drž sa ho doslovne,
nevymýšľaj ani nedopĺňaj vlastné texty.

1. V src/data/projects.ts rozšír typ Project.links o voliteľné polia
   upstream, pullRequest a issue (string | undefined). Ostatné projekty
   nechaj nezmenené.

2. Pridaj nový záznam do poľa projects presne s hodnotami z dokumentu
   (slug 'kestra-contribution'). Zaraď ho ako druhý v poradí, hneď za
   gemer-grand-slam.

3. Do src/i18n/sk.json a en.json pridaj pod projects.kestra-contribution:
   title, summary, hero lead, meta (role, timeline, team, status),
   atAGlance, caseStudy.blocks[] s piatimi blokmi v poradí
   The bug / Tests / Profiling / DevOps / What I learned, a gallery
   so štyrmi kľúčmi gantt, coverage, profile, pipeline.
   Texty skopíruj z dokumentu — EN do en.json, SK do sk.json.

4. Doplň preklady pre nové tlačidlá odkazov:
   project.links.upstream, project.links.pullRequest, project.links.issue
   (EN: "Upstream repo", "Pull request", "Issue" /
    SK: "Pôvodný repozitár", "Pull request", "Issue").

5. V komponente detailu projektu vykresli tlačidlá odkazov podmienene —
   len pre tie polia v links, ktoré sú vyplnené. Nič sa nesmie pokaziť
   pri projektoch, ktoré nové polia nemajú.

6. Obrázky zatiaľ neexistujú. Cestu cover nechaj podľa dokumentu
   a ošetri chýbajúci obrázok placeholder pozadím, nie rozbitým <img>.

Nemeň dizajnové tokeny, nepridávaj závislosti a drž existujúce konvencie:
CSS Modules, žiadne natvrdo písané farby ani texty, všetko cez var(--token)
a t('kluc').
```
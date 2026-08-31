# Portfolio web — project context

Kontextový dokument pre vývoj. Patrí do koreňa repozitára.
Vlastník: Benjamin Molnár · Vytvorené: 28. 8. 2026

---

## 0. Stav projektu

**Repozitár:** `github.com/BenjaminMolnar/bmlnr-portfolio-website` (private)
**Doména:** `bmlnr.com` — kúpená cez Cloudflare Registrar, platí do 28. 8. 2027,
auto-renew zapnutý. Zatiaľ nikam nesmeruje, napojí sa až v M8.
**Dizajn:** hotový vo Figme (odkaz nižšie), vrátane SK aj EN verzie,
detailu projektu a mobilných obrazoviek.

**Kód zatiaľ neexistuje.** Ďalší krok je **M0 + M1** — scaffold a layout shell
(viď §10 a §12).

### Súvisiace repozitáre

Nie sú súčasťou tohto projektu, ale budú z portfólia linkované:

| Repozitár | Čo to je | Stav |
|---|---|---|
| `gemer-grand-slam` | turnajová platforma pre tenisový okruh (Java, React) | hotový, private |
| `parkinsons-detection-ml` | diplomová práca — detekcia Parkinsonovej choroby z hlasu | rozpracovaný, private |
| `j-elkor-web` | firemná stránka pre J-elkor | nezačatý, private |

Do public sa prepínajú postupne, až keď majú čo ukázať.
**Text diplomovej práce sa nezverejňuje pred obhajobou** — len kód
(dôvod: kontrola originality CRZP porovnáva aj s internetovými zdrojmi).

---

## 1. Čo staviame

Osobná portfólio stránka. Jedna scrollujúca stránka so štyrmi sekciami plus
samostatné podstránky pre detaily projektov. Dvojjazyčná (SK/EN), dark mode,
bez backendu a bez databázy.

**Zdroj pravdy pre dizajn:** Figma súbor
`https://www.figma.com/design/owgrPDlUzxa087Vh5rHjsY/Portfolio---website`

| Figma stránka | Čo obsahuje |
|---|---|
| 🎨 Foundations | farebné vzorky, radiusy, typografický rebríček |
| 🧩 Components | `Navbar / Floating`, `Navbar / Mobile` |
| 💻 Website — Desktop | Home (EN), Home (SK), Project detail (EN) |
| 📱 Phone screens | Phone — Home (390), Phone — Menu open |

**Rozpočet:** max ~10–20 € ročne celkovo. Reálne to vyjde na ~10 € za doménu,
všetko ostatné je zadarmo.

---

## 2. Stack

| Vrstva | Voľba | Prečo |
|---|---|---|
| Build | **Vite** | rýchly dev server, jednoduchý statický build |
| UI | **React 19 + TypeScript** | Benjamin to už vie z Gemer Grand Slam |
| Routing | **react-router-dom** | dve routy: `/` a `/project/:slug` |
| Jazyky | **react-i18next** | JSON súbory, prepínanie bez reloadu |
| Štýly | **CSS Modules + CSS premenné** | žiadna závislosť navyše, tokeny 1:1 z Figmy |
| Formulár | **Web3Forms** | 250 správ/mesiac zadarmo, chodí priamo na mail |
| Hosting | **Cloudflare Pages** | 500 buildov/mesiac, neobmedzená prevádzka, zadarmo |
| Doména | **Cloudflare Registrar** | za nákupnú cenu, ~9,50 € ročne za `.com` |
| Analytika | **Cloudflare Web Analytics** | zadarmo, bez cookies |

**Backend: žiadny.** Prepínanie jazyka aj odosielanie formulára sa dejú
na strane klienta. Java/Spring by stál ~5–7 €/mesiac a nič by nepridal.

---

## 3. Docker — čo s ním áno a čo nie

Krátka odpoveď: **Docker áno, ale nie ako spôsob nasadenia.**

Cloudflare Pages neberie kontajner. Berie priečinok `dist/` so statickými
súbormi a rozdistribuuje ho po CDN. Keby sme išli cez Docker na nasadenie,
potrebovali by sme VPS alebo Fly.io/Railway, čo stojí 5–7 € mesačne —
šesťnásobok rozpočtu, za stránku, ktorá nemá čo počítať na serveri.

Docker sa ale oplatí mať v repozitári z dvoch dôvodov:

1. **Prenositeľnosť.** Ten istý image nasadíš na akýkoľvek VPS alebo do
   Kubernetes, keby si niekedy potreboval.
2. **Je to vidieť.** Multi-stage Dockerfile v portfólio repozitári je
   konkrétny doklad, že vieš s kontajnermi robiť. Stojí to 20 riadkov.

Preto:

- `Dockerfile` — multi-stage: `node:22-alpine` build → `nginx:alpine` serve
- `docker-compose.yml` — lokálny dev s hot reloadom (voliteľné, `npm run dev`
  je rýchlejšie)
- **Nasadenie ide cez Cloudflare Pages**, Docker je alternatívna cesta

```dockerfile
# --- build
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# --- serve
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
```

`nginx.conf` musí mať SPA fallback, inak `/project/gemer-grand-slam` vráti 404:

```nginx
server {
  listen 80;
  root /usr/share/nginx/html;
  location / { try_files $uri $uri/ /index.html; }
}
```

---

## 4. Štruktúra repozitára

```
portfolio/
├─ public/
│  ├─ _redirects              # SPA fallback pre Cloudflare Pages
│  ├─ cv/benjamin-molnar-cv.pdf
│  ├─ images/
│  │  ├─ me.jpg
│  │  └─ projects/gemer-grand-slam/{cover,draw,admin}.jpg
│  └─ favicon.svg
├─ src/
│  ├─ main.tsx
│  ├─ App.tsx                 # router
│  ├─ styles/
│  │  ├─ tokens.css           # dizajnové premenné (viď §5)
│  │  └─ global.css           # reset, base, scroll-behavior
│  ├─ i18n/
│  │  ├─ index.ts
│  │  ├─ sk.json
│  │  └─ en.json
│  ├─ data/
│  │  └─ projects.ts          # jazykovo nezávislé dáta projektov
│  ├─ components/
│  │  ├─ layout/  Navbar.tsx MobileMenu.tsx Footer.tsx Section.tsx Container.tsx
│  │  └─ ui/      Button.tsx Tag.tsx Card.tsx Field.tsx Eyebrow.tsx
│  ├─ sections/
│  │  └─ Hero.tsx About.tsx Projects.tsx Contact.tsx
│  ├─ pages/
│  │  └─ Home.tsx ProjectDetail.tsx NotFound.tsx
│  └─ hooks/
│     └─ useScrollSpy.ts useTypewriter.ts useLockBodyScroll.ts
├─ Dockerfile
├─ docker-compose.yml
├─ nginx.conf
├─ .env.example
├─ vite.config.ts
├─ tsconfig.json
└─ PROJECT_CONTEXT.md
```

---

## 5. Dizajnové tokeny → CSS

Presné hodnoty z Figma kolekcie `Design Tokens`. Toto ide do `src/styles/tokens.css`
a nikde inde v kóde sa nesmie objaviť natvrdo napísaná farba.

```css
:root {
  /* pozadia — od najtmavšieho po najsvetlejší povrch */
  --bg-base:      #10192B;  /* stránka, nepárne sekcie */
  --bg-alt:       #162035;  /* párne sekcie */
  --bg-surface:   #1B2740;  /* karty, navbar */
  --bg-raised:    #24314E;  /* inputy, chipy, miesta na obrázky */

  --border:       #2E3D5E;
  --border-soft:  rgba(255,255,255,0.06);
  --border-nav:   rgba(255,255,255,0.08);

  /* akcent */
  --accent:       #3B82F6;
  --accent-light: #7DB3FF;
  --accent-deep:  #1D4ED8;
  --accent-tint:  rgba(59,130,246,0.18);   /* pozadie tagov */

  /* text */
  --text:         #EAF0F8;
  --text-2:       #A9B8D0;
  --text-muted:   #7C8DAB;
  --text-on-accent: #FFFFFF;

  /* zaoblenie */
  --r-lg:   26px;   /* karty, navbar, veľké kontajnery */
  --r-md:   20px;   /* obrázky, screenshoty */
  --r-sm:   14px;   /* tlačidlá, inputy */
  --r-pill: 999px;  /* tagy, chipy */

  /* spacing */
  --s-4: 4px;  --s-8: 8px;   --s-12: 12px; --s-16: 16px;
  --s-20: 20px; --s-24: 24px; --s-32: 32px; --s-40: 40px;
  --s-48: 48px; --s-64: 64px; --s-80: 80px; --s-120: 120px;

  /* layout */
  --container: 1160px;
  --nav-width: 1000px;
  --nav-top:   24px;

  /* fonty */
  --font-sans: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, 'SF Mono', monospace;
}
```

### Typografický rebríček

Veľkosti sú desktopové. Na mobile ich škáluj cez `clamp()` — pozri poznámku pod tabuľkou.

| Trieda | Font | Veľkosť / riadkovanie | Tracking | Kde |
|---|---|---|---|---|
| `.t-display-xl` | Inter Semi Bold | 76 / 84 | −0.02em | meno v hero |
| `.t-display-l` | Inter Semi Bold | 56 / 64 | −0.015em | názov case study |
| `.t-heading-xl` | Inter Semi Bold | 44 / 52 | −0.01em | nadpisy sekcií |
| `.t-heading-l` | Inter Semi Bold | 32 / 40 | −0.005em | názvy projektov |
| `.t-heading-m` | Inter Semi Bold | 24 / 32 | −0.003em | nadpisy kariet |
| `.t-heading-s` | Inter Semi Bold | 18 / 26 | 0 | názvy škôl, logo |
| `.t-body-l` | Inter Regular | 18 / 30 | 0 | lead odseky |
| `.t-body-m` | Inter Regular | 16 / 26 | 0 | bežný text |
| `.t-body-s` | Inter Regular | 14 / 22 | 0 | poznámky |
| `.t-label-m` | Inter Medium | 15 / 20 | 0 | tlačidlá, navigácia |
| `.t-label-s` | Inter Medium | 13 / 18 | 0 | tagy |
| `.t-mono-m` | JetBrains Mono Medium | 15 / 22 | 0.01em | e-mail |
| `.t-mono-s` | JetBrains Mono Medium | 13 / 18 | 0.02em | roky, meta |
| `.t-eyebrow` | JetBrains Mono Medium | 12 / 16 | 0.08em | „01 — ABOUT" |

Fluidné škálovanie pre veľké nadpisy:

```css
.t-display-xl { font-size: clamp(40px, 5.3vw, 76px); }
.t-heading-xl { font-size: clamp(30px, 3.1vw, 44px); }
```

Fonty ťahaj cez `@fontsource/inter` a `@fontsource/jetbrains-mono`
(npm balíky, self-hosted) — nie z Google Fonts CDN. Je to rýchlejšie
a nerieši sa tým GDPR.

---

## 6. Dátový model

Jazykovo nezávislé veci (technológie, odkazy, obrázky, roky) žijú v TypeScripte.
Texty žijú v i18n JSONoch pod kľúčom podľa `slug`. Tým sa nekopírujú dáta
medzi jazykmi.

```ts
// src/data/projects.ts
export type Project = {
  slug: string;
  year: string;
  featured: boolean;
  tech: string[];
  links: { live?: string; github?: string };
  cover: string;
  gallery: { src: string; captionKey: string }[];
};

export const projects: Project[] = [
  {
    slug: 'gemer-grand-slam',
    year: '2025',
    featured: true,
    tech: ['React', 'Vite', 'Java', 'Spring Boot', 'PostgreSQL'],
    links: { live: 'https://…', github: 'https://github.com/…' },
    cover: '/images/projects/gemer-grand-slam/cover.jpg',
    gallery: [
      { src: '/images/projects/gemer-grand-slam/draw.jpg',  captionKey: 'draw' },
      { src: '/images/projects/gemer-grand-slam/admin.jpg', captionKey: 'admin' },
    ],
  },
  // …
];
```

```jsonc
// src/i18n/sk.json (výrez)
{
  "nav": { "home": "Domov", "about": "O mne", "projects": "Projekty", "contact": "Kontakt" },
  "hero": {
    "status": "Otvorený novým príležitostiam",
    "roles": ["Full-stack vývojár", "Frontend vývojár", "Data Science"],
    "lead": "Tvorím webové aplikácie od začiatku do konca…",
    "cta": { "projects": "Pozrieť projekty", "cv": "Stiahnuť životopis" }
  },
  "projects": {
    "gemer-grand-slam": {
      "title": "Gemer Grand Slam",
      "summary": "Web pre regionálnu tenisovú sériu…",
      "caseStudy": {
        "problem": "…", "built": "…", "how": "…", "learned": "…"
      },
      "gallery": { "draw": "Zobrazenie pavúka", "admin": "Administrácia — zápis výsledku" }
    }
  }
}
```

`hero.roles` je pole — z neho číta typewriter animácia.

---

## 7. Prepínanie jazyka

- `react-i18next` + `i18next-browser-languagedetector`
- poradie detekcie: `localStorage` → `navigator.language` → fallback `sk`
- pri zmene jazyka nastav aj `document.documentElement.lang` (kvôli
  čítačkám obrazovky a správnemu deleniu slov)
- **URL sa nemení** — jazyk je stav aplikácie, nie cesta. Jednoduchšie na
  údržbu; nevýhodou je, že Google indexuje len jednu jazykovú verziu.
  Pri portfóliu to nevadí, ľudia ťa hľadajú podľa mena.

---

## 8. Kontaktný formulár

Web3Forms — free plán: **250 správ mesačne**, neobmedzený počet formulárov
a domén, hCaptcha + honeypot, 30-dňová história správ. Prílohy free plán nemá.

```
POST https://api.web3forms.com/submit
Content-Type: application/json

{ "access_key": "…", "name": "…", "email": "…", "message": "…", "botcheck": "" }
```

- Kľúč dáš do `.env` ako `VITE_WEB3FORMS_KEY`. **Je to verejný kľúč** —
  Vite ho zabuduje do bundlu a to je v poriadku, tak je služba navrhnutá.
  Neplatí to pre žiadne iné tajomstvá.
- Pridaj skryté honeypot pole `botcheck` (CSS `display:none`). Boti ho vyplnia,
  ľudia nie — Web3Forms takú správu zahodí.
- Stavy formulára ošetri všetky štyri: `idle` → `submitting` → `success` | `error`.
  Pri chybe nechaj vyplnené hodnoty, nech človek nepíše správu druhýkrát.
- Validácia na klientovi: meno neprázdne, e-mail cez regex, správa aspoň 10 znakov.

Vedľa formulára je viditeľný `mailto:` odkaz na `molnarbenjamin1@gmail.com`.

---

## 9. Nasadenie

**Cloudflare Pages, free plán:** 500 buildov mesačne, 1 súbežný build,
20-minútový limit na build, 20 000 súborov na deployment, 25 MiB na súbor,
**neobmedzená prevádzka pre statické súbory**, 100 vlastných domén na projekt.

Postup:

1. GitHub repo → Cloudflare Pages → Connect to Git
2. Build command `npm run build`, output directory `dist`
3. Environment variable `VITE_WEB3FORMS_KEY`
4. `public/_redirects` so SPA fallbackom:
   ```
   /*    /index.html   200
   ```
   Bez tohto vráti `/project/gemer-grand-slam` po refreshi 404.
5. Doména `bmlnr.com` je už kúpená v tom istom Cloudflare účte — v Pages
   projekte stačí *Custom domains* → *Set up a custom domain*. DNS aj HTTPS
   sa nastavia automaticky, netreba ručne pridávať žiadne záznamy.

Každý push do `main` = nový deploy. Pull requesty dostanú preview URL.

---

## 10. Poradie prác

| # | Míľnik | Hotové keď |
|---|---|---|
| M0 | Scaffold | `npm create vite`, tokens.css, global.css, fonty, prázdne routy |
| M1 | Layout shell | plávajúci navbar, sekcie, smooth scroll, scroll-spy, footer |
| M2 | Hero + About | vrátane typewriter animácie a všetkých kariet |
| M3 | Projects + detail | karty zo `projects.ts`, routa `/project/:slug` |
| M4 | Kontakt | Web3Forms, všetky stavy, honeypot, validácia |
| M5 | Jazyky | i18next, oba JSONy kompletné, prepínač |
| M6 | Mobil | breakpoint 768px, hamburger menu, mobilné rozloženia |
| M7 | Leštenie | animácie pri scrolle, focus stavy, meta + OG, favicon, Lighthouse |
| M8 | Nasadenie | Cloudflare Pages + doména + analytika |

M0–M2 sú najväčší kus. M5 je rýchly, ak sa od začiatku píšu texty cez `t()`
a nie natvrdo — **to je najdôležitejšia vec pri M1–M4.**

---

## 11. Konvencie

- Komponenty `PascalCase.tsx`, jeden komponent na súbor, štýly vedľa ako
  `Component.module.css`
- **Žiadne natvrdo napísané farby, radiusy ani veľkosti fontov** — vždy `var(--token)`
- **Žiadne natvrdo napísané texty v JSX** — vždy `t('kluc')`, od prvého dňa
- Sekcie majú `id` zhodné s kotvou v navigácii: `home` `about` `projects` `contact`
- `scroll-margin-top: calc(var(--nav-top) + 80px)` na každej sekcii,
  inak sa nadpis schová pod plávajúci navbar
- Commity: `feat:`, `fix:`, `style:`, `chore:` + krátky popis
- Vetvy: práca na `feat/nazov`, merge do `main` cez PR (kvôli preview deployom)

---

## 12. Prvé príkazy

```bash
npm create vite@latest portfolio -- --template react-ts
cd portfolio
npm i react-router-dom react-i18next i18next i18next-browser-languagedetector
npm i @fontsource/inter @fontsource/jetbrains-mono
npm i -D @types/node
cp .env.example .env        # doplň VITE_WEB3FORMS_KEY
npm run dev
```

---

## 13. Rozhodnutia a otvorené body

**Rozhodnuté:**

- **Štýly:** CSS Modules. Každý komponent má vlastný `.module.css`,
  žiadne CSS frameworky, tokeny vždy ako `var(--token)`.
- **Doména:** `bmlnr.com`, kúpená.
- **Font:** Inter + JetBrains Mono.
- **Docker:** Dockerfile v repe pre prenositeľnosť, nasadenie cez Cloudflare Pages.
- **Jazyk:** jazyk je stav aplikácie, nie cesta v URL.

**Otvorené:**

- [ ] Reálne texty namiesto vymyslených vo Figme — Introduction, soft skills,
      tretí projekt, celá case study pre Gemer Grand Slam
- [ ] Fotky a screenshoty do pripravených miest vo Figme
- [ ] CV v PDF do `public/cv/`
- [ ] Odkazy na GitHub, LinkedIn, Instagram, Facebook do `sk.json` / `en.json`
- [ ] Pri M3 sa rozhodne, či case study ostane v i18n JSONoch, alebo sa
      presunie do Markdown súborov — závisí od toho, aké dlhé tie texty vyjdú

---

## 14. Ako pokračovať

Ďalší krok je **M0 + M1**. V praxi to znamená:

1. Spustiť príkazy z §12
2. Vytvoriť `src/styles/tokens.css` s hodnotami z §5 — presne, nič nezaokrúhľovať
3. Postaviť layout shell: `Navbar`, `Section`, `Container`, `Footer`,
   hooky `useScrollSpy` a `useLockBodyScroll`
4. Založiť `sk.json` a `en.json` a **od prvého komponentu písať texty cez `t()`**

Bod 4 je najdôležitejší. Ak sa texty píšu natvrdo s tým, že „preklad sa doplní
neskôr", M5 sa zmení z hodinovej práce na prepisovanie každého komponentu.

Vizuálna predloha pre M1 je vo Figme na stránke `💻 Website — Desktop`,
rám `Desktop — Home (EN)`. Špecifikácia navbaru je v §5 tohto dokumentu
a komponent `Navbar / Floating` na stránke `🧩 Components`.
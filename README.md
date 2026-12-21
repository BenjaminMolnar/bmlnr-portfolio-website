# bmlnr-portfolio-website

Osobná portfólio stránka [bmlnr.com](https://bmlnr.com). Jedna scrollujúca
stránka so sekciami Domov, O mne, Projekty a Kontakt, ku každému projektu
samostatná podstránka s case study a galériou. Dvojjazyčná (SK/EN), tmavý
dizajn, prispôsobená mobilom. Bez vlastného backendu: kontaktný formulár
posiela správy cez Web3Forms.

## Technológie

- **React 19** + **TypeScript**
- **Vite** — dev server a produkčný build
- **React Router** — podstránky projektov
- **i18next / react-i18next** — preklady SK/EN
- **CSS Modules** + CSS premenné (dizajnové tokeny), bez CSS frameworku
- **Web3Forms** — odosielanie kontaktného formulára
- **oxlint** — linter
- **Cloudflare Pages** — hosting
- **Docker + nginx** — voliteľné spustenie v kontajneri

## Spustenie

Potrebuješ **Node.js 22** alebo novší.

```bash
npm install
cp .env.example .env    # doplň VITE_WEB3FORMS_KEY (kľúč z web3forms.com)
npm run dev             # http://localhost:5173
```

Bez kľúča stránka funguje normálne, len kontaktný formulár nepošle správu.

## Príkazy

| Príkaz | Čo robí |
|---|---|
| `npm run dev` | spustí vývojový server |
| `npm run build` | skontroluje typy a zostaví produkčnú verziu do `dist/` |
| `npm run preview` | lokálne spustí zostavenú verziu z `dist/` |
| `npm run lint` | skontroluje kód linterom |

## Docker

```bash
docker compose up --build   # http://localhost:8080
```

## Nasadenie

Cloudflare Pages zostaví a nasadí stránku pri každom pushi do `main`
(build príkaz `npm run build`, výstup `dist`). Premenná `VITE_WEB3FORMS_KEY`
sa nastavuje v administrácii Cloudflare Pages. Súbor `public/_redirects`
zabezpečuje, aby fungovali priame odkazy na podstránky projektov.

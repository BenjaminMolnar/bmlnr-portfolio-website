# J-Elkor — dizajn a štruktúra ponukových stránok

Referenčný dokument pre podstránky jednotlivých služieb (`/sluzby/:slug`) v repozitári
`j-elkor-web` (samostatný projekt, nie je súčasťou tohto portfólia — sem patrí len
ako plánovací podklad, kým sa J-Elkor reálne nezačne stavať).

Benjamin Molnár · založené 2026-09-15

---

## Prečo tri rozloženia, nie jedno

Pôvodný predpoklad (jeden zdieľaný layout komponent pre všetkých šesť služieb) nesedí —
služby sa dostatočne líšia obsahom na to, aby si vyžiadali tri rôzne štruktúry stránky.
Vždy dve služby zdieľajú jedno rozloženie:

| Skupina | Služby | Rozloženie |
|---|---|---|
| A | Elektroinštalácie · Výkopové práce | ❌ zatiaľ nešpecifikované |
| B | Bleskozvody · NN prípojky | ❌ zatiaľ nešpecifikované |
| C | Zabezpečovacie systémy · Vrátniky | ❌ zatiaľ nešpecifikované |

---

## Čo treba doplniť pre každú skupinu

Pre každé z troch rozložení (A, B, C):

- [ ] Sekcie na stránke a ich poradie (napr. hero, popis služby, galéria, cenník, FAQ, CTA)
- [ ] Čím sa táto skupina líši od ostatných dvoch — prečo práve tieto dve služby patria
      spolu (podobný typ realizácie? podobná dĺžka textu? iný typ galérie?)
- [ ] Počet a typ obrázkov v galérii
- [ ] Špecifický CTA text/formulár, ak sa líši od všeobecného vzoru

Bez tohto sa podstránky nedajú postaviť — toto je len kostra rozdelenia, nie hotový návrh.

---

## Ako sa to prejavuje v kóde (budúcnosť)

Namiesto jedného `ServicePage.tsx` komponentu, ktorý sa líši len dátami, budú tri:

```
src/pages/services/
├─ ServicePageInstallations.tsx   # skupina A
├─ ServicePageInfrastructure.tsx  # skupina B
└─ ServicePageSecurity.tsx        # skupina C
```

Každý slug zo šiestich služieb sa namapuje na jeden z troch komponentov podľa tabuľky
vyššie. Presné názvy komponentov aj dátová štruktúra sa doladia, až keď budú hotové
rozloženia jednotlivých skupín.

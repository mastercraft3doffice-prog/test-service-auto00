# Ghid operațional de testare

Acest ghid descrie verificările reproductibile pentru Static Site Core. Testele automate acoperă contractul merge-ului, iar verificarea TypeScript, compilarea și controlul vizual validează integrarea completă.

## Comenzi obligatorii

Comenzile se rulează din rădăcina repository-ului, în ordinea următoare:

```bash
pnpm test
pnpm check
pnpm build
```

| Comandă | Scop | Rezultat acceptat |
|---|---|---|
| `pnpm test` | Verifică regulile funcției `deepMerge` pe sursa reală | Toate cazurile sunt marcate ca reușite |
| `pnpm check` | Verifică tipurile TypeScript fără emitere | Proces încheiat cu codul `0` |
| `pnpm build` | Produce versiunea statică de producție | Proces încheiat cu codul `0` și director `dist` creat |

Testele folosesc funcționalitatea nativă din Node.js 22.13.0 pentru eliminarea tipurilor TypeScript la execuție. Nu este instalat un cadru de testare și nu este adăugată nicio dependență.

## Matricea testelor automate

Fișierul `tests/site.merge.test.ts` importă direct implementarea din `client/src/config/site.merge.ts`.

| Caz | Intrare relevantă | Comportament așteptat |
|---|---|---|
| Merge recursiv | Obiect de bază și suprascriere parțială imbricată | Proprietățile nesuprascrise sunt păstrate, iar cele indicate sunt înlocuite |
| Înlocuirea tablourilor | Tablouri diferite în bază și suprascriere | Rezultatul conține numai tabloul din suprascriere |
| Valori explicite | `false`, șir gol și tablou gol | Valorile sunt păstrate ca suprascrieri valide |
| Valoare nedefinită | Proprietate cu `undefined` | Valoarea existentă rămâne neschimbată |
| Valoare nulă | Proprietate cu `null` | Este generată o eroare explicită |

## Exemplu de acceptanță pentru obiecte și tablouri

Configurația de bază poate conține mai multe proprietăți și mai multe elemente:

```ts
const base = {
  company: {
    name: "Bază",
    tagline: "Text de bază",
  },
  sections: {
    hero: true,
    gallery: false,
  },
  navigation: [
    { section: "services", label: "Servicii" },
    { section: "contact", label: "Contact" },
  ],
};
```

Suprascrierea modifică numai o parte din obiecte, dar furnizează un tablou complet nou:

```ts
const override = {
  company: {
    tagline: "Text suprascris",
  },
  sections: {
    gallery: true,
  },
  navigation: [{ section: "about", label: "Despre" }],
};
```

Rezultatul obligatoriu păstrează proprietățile obiectelor și înlocuiește integral tabloul:

```ts
const expected = {
  company: {
    name: "Bază",
    tagline: "Text suprascris",
  },
  sections: {
    hero: true,
    gallery: true,
  },
  navigation: [{ section: "about", label: "Despre" }],
};
```

> Un tablou din configurația clientului trebuie tratat ca lista finală pentru acel câmp. Elementele din valori implicite sau preset nu sunt păstrate automat.

## Exemplu de acceptanță pentru `layoutOrder`

Configurația clientului poate defini explicit ordinea secțiunilor:

```ts
export const siteClientConfig: DeepPartial<SiteConfig> = {
  sections: {
    hero: true,
    about: true,
    services: true,
    gallery: true,
    contact: true,
  },
  layoutOrder: ["hero", "about", "services", "gallery", "contact"],
};
```

Verificarea vizuală trebuie să confirme aceeași succesiune. O secțiune dezactivată nu este afișată chiar dacă identificatorul ei este prezent în `layoutOrder`.

## Verificarea selectorului de preset

Presetul este ales numai prin `sitePresetId` din `client/src/config/site.client.ts`. Verificarea statică poate fi executată astfel:

```bash
grep -Rni "VITE_SITE_PRESET" client/src docs README.md vite.config.ts || true
```

Rezultatul acceptat nu conține utilizări active ale selectorului vechi. Mențiunile explicative din documentație pot apărea numai pentru a interzice mecanismul vechi.

## Verificarea structurii media

Căile vechi și directoarele neacceptate sunt căutate înainte de compilare:

```bash
grep -Rni "/images/client/" client/src docs README.md || true
find client/public/images -mindepth 1 -maxdepth 1 -type d -printf "%f\n" | sort
```

Lista directoarelor acceptate este:

```text
about
brand
gallery
hero
services
```

Fiecare cale configurată trebuie să corespundă unui fișier real în `client/public/images/`. Fișierele `.gitkeep` păstrează structura, dar nu reprezintă conținut publicabil.

## Verificarea temelor

După o schimbare în `design-tokens.ts` sau într-o componentă comună, se verifică succesiv temele `light-professional`, `dark-industrial` și `warm-hospitality`. Pentru fiecare temă se controlează textul, suprafețele, contururile, butoanele, focalizarea și stările interactive.

Valorile cromatice specifice clientului nu se introduc în `site.client.ts`. Auditul poate porni de la comanda:

```bash
grep -RniE "#[0-9a-fA-F]{3,8}|rgb\\(|hsl\\(" client/src \
  --include="*.ts" --include="*.tsx" --include="*.css" || true
```

Rezultatele acceptate sunt limitate la registrul central de tokenuri sau la cazuri tehnice documentate.

## Verificarea manuală

| Domeniu | Procedură | Rezultat acceptat |
|---|---|---|
| Navigație | Se activează și se dezactivează secțiuni | Meniul conține numai destinații disponibile |
| Ordine | Se schimbă `layoutOrder` | Secțiunile urmează configurația |
| Servicii | Se verifică `grid` și `list` | Conținutul rămâne lizibil și complet |
| Comportament responsiv | Se verifică lățimi de telefon, tabletă și ecran mare | Nu există depășiri, suprapuneri sau acțiuni inaccesibile |
| Tastatură | Se parcurg elementele interactive fără mouse | Focalizarea este vizibilă și ordinea este logică |
| Media | Se verifică încărcarea și textele alternative | Nu există căi rupte sau descrieri fictive |
| Contact | Se verifică telefonul, e-mailul și destinațiile | Datele afișate corespund legăturilor |
| Metadate | Se verifică titlul, descrierea și adresa canonică | Valorile sunt finale și aprobate |

## Înregistrarea rezultatului

Rezultatul se notează în `docs/QA_CHECKLIST.md`, împreună cu ramura, commitul, data și responsabilul. Orice abatere este descrisă cu pași de reproducere, rezultat așteptat, rezultat observat și severitate.

Un build reușit nu înlocuiește verificarea conținutului și controlul vizual. Publicarea este permisă numai când testele, verificarea TypeScript, compilarea și elementele QA blocante sunt închise.

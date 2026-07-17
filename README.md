# Static Site Core

Static Site Core este un șablon reutilizabil, bazat pe configurare, pentru site-uri statice de prezentare. Proiectul conține exclusiv interfața construită cu React, TypeScript și Vite și nu include servicii backend.

## Cerințe și comenzi

| Element | Valoare |
|---|---|
| Versiune Node.js recomandată | `22.13.0` |
| Manager de pachete | `pnpm` |
| Pornire locală | `pnpm dev` |
| Teste pentru merge | `pnpm test` |
| Verificare TypeScript | `pnpm check` |
| Compilare de producție | `pnpm build` |
| Director rezultat | `dist` |
| Backend | Nu există |

Pentru instalare și pornire locală se folosesc comenzile următoare:

```bash
pnpm install
pnpm dev
```

## Arhitectura configurației

Configurația finală este compusă în ordinea **valori implicite → preset de nișă → configurația clientului**. Fiecare nivel îl suprascrie pe cel anterior, iar tablourile sunt înlocuite integral, nu concatenate.

| Nivel | Fișier | Responsabilitate |
|---|---|---|
| 1. Valori implicite | `client/src/config/site.defaults.ts` | Definește structura completă și valori neutre, sigure pentru orice proiect. |
| 2. Preset de nișă | `client/src/presets/{presetId}.ts` | Adaugă alegeri reutilizabile pentru o industrie, fără identitate de client sau afirmații comerciale neverificate. |
| 3. Configurația clientului | `client/src/config/site.client.ts` | Conține exclusiv date aprobate pentru client, inclusiv identitate, contact, texte, media și suprascrieri de prezentare. |

Fișierul `client/src/config/site.client.ts` este singurul punct de configurare specific unui client. Exportul `sitePresetId` selectează presetul, iar exportul `siteClientConfig` conține suprascrierile de tip `DeepPartial<SiteConfig>`. Selectarea presetului prin variabile de mediu nu este acceptată.

```ts
export const sitePresetId: PresetId = "auto-service";

export const siteClientConfig: DeepPartial<SiteConfig> = {
  // Se adaugă numai informații confirmate de client.
};
```

| Preset | Fișier de configurare |
|---|---|
| `auto-service` | `client/src/presets/auto-service.ts` |
| `guesthouse` | `client/src/presets/guesthouse.ts` |
| `restaurant` | `client/src/presets/restaurant.ts` |
| `medical` | `client/src/presets/medical.ts` |
| `fitness` | `client/src/presets/fitness.ts` |

Un identificator de preset necunoscut oprește verificarea TypeScript sau compilarea. Componentele nu trebuie să conțină date specifice unui client.

## Prezentare, secțiuni și teme

Șablonul include două strategii de prezentare. Varianta `conversion` prioritizează serviciile, acțiunile și contactul, iar varianta `experience` prioritizează povestea vizuală, atmosfera și galeria.

Ordinea secțiunilor poate fi controlată prin `layoutOrder`. Sunt acceptate numai identificatoarele `hero`, `services`, `about`, `benefits`, `gallery`, `testimonials`, `faq`, `cta` și `contact`. Dacă `layoutOrder` lipsește, este folosită ordinea implicită de conversie.

| Temă semantică | Utilizare orientativă |
|---|---|
| `light-professional` | Interfețe luminoase și profesionale |
| `dark-industrial` | Interfețe cu contrast ridicat și caracter tehnic |
| `warm-hospitality` | Interfețe calde pentru ospitalitate și experiențe |

Culorile se aplică prin tokenuri semantice centralizate în `client/src/config/design-tokens.ts`. Nu se introduc culori specifice clientului direct în componente.

## Structura media

Fișierele aprobate se salvează în `client/public/images/`, în directoarele oficiale de mai jos. În configurație se folosesc căi publice care încep cu `/images/`.

```text
client/public/images/
├── brand/
├── hero/
├── about/
├── services/
└── gallery/
```

Detaliile despre denumire, formate și verificare sunt definite în `docs/IMAGE_STRUCTURE.md`.

## Publicare statică

Proiectul poate fi publicat pe o platformă compatibilă cu Vite folosind comanda `pnpm build` și directorul rezultat `dist`. Pentru Cloudflare Pages se configurează rădăcina repository-ului ca director de lucru și `dist` ca director publicat.

| Setare | Valoare |
|---|---|
| Preset de framework | `Vite` |
| Comandă de compilare | `pnpm build` |
| Director rezultat | `dist` |
| Director rădăcină | `/` |
| Versiune Node.js | `22.13.0` |

Nu se configurează Worker, comandă Wrangler, Pages Functions sau alt runtime de server pentru acest șablon.

## Documentație

| Document | Scop |
|---|---|
| `docs/TEMPLATE_GUIDE.md` | Contractul șablonului și regulile de configurare |
| `docs/CLIENT_ONBOARDING_GUIDE.md` | Colectarea datelor și configurarea unui client |
| `docs/CLIENT_INPUT.md` | Formularul standard pentru informațiile clientului |
| `docs/AI_PROMPT_GUIDE.md` | Fluxul eficient pentru agenți AI |
| `docs/MANUS_RULES.md` | Reguli obligatorii pentru modificări automate |
| `docs/IMAGE_STRUCTURE.md` | Structura, denumirea și validarea fișierelor media |
| `docs/QA_CHECKLIST.md` | Verificările obligatorii înainte de publicare |
| `docs/TESTING_GUIDE.md` | Testele automate, exemplele de acceptanță și verificările manuale |

Repository-ul nu trebuie să conțină baze de date, autentificare, CMS, funcții server, credențiale, domenii de producție sau fișiere media ale unui client fără aprobare explicită.

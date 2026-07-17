# Ghidul șablonului Static Site Core

## Scop

Static Site Core este un șablon frontend pentru site-uri statice de prezentare. Configurația definește conținutul și opțiunile de afișare, componentele implementează interfața reutilizabilă, iar mecanismul de randare stabilește ordinea secțiunilor active.

Personalizarea unui proiect se face prin configurație și fișiere media aprobate. Datele unui client nu se introduc în componente, în valorile implicite sau în preset-urile de nișă.

## Pornire și validare

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Înainte de publicare sunt obligatorii verificarea TypeScript și compilarea de producție:

```bash
pnpm check
pnpm build
```

Rezultatul compilării este generat în `dist`. Proiectul nu pornește un proces server în producție.

## Structura relevantă

| Cale | Responsabilitate |
|---|---|
| `client/src/config/site.types.ts` | Definește contractul `SiteConfig`, tipul recursiv `DeepPartial<T>` și identificatorii acceptați. |
| `client/src/config/site.defaults.ts` | Definește configurația completă și neutră folosită ca bază. |
| `client/src/config/site.merge.ts` | Combină recursiv obiectele și înlocuiește integral tablourile. |
| `client/src/config/site.client.ts` | Selectează presetul și conține toate suprascrierile specifice clientului. |
| `client/src/config/site.config.ts` | Asamblează cele trei niveluri și exportă configurația finală. |
| `client/src/config/design-tokens.ts` | Definește temele și tokenurile cromatice semantice. |
| `client/src/presets/` | Conține preset-urile reutilizabile pentru nișe. |
| `client/src/components/site/` | Conține componente fără date specifice clientului. |
| `client/src/layouts/SectionRenderer.tsx` | Randază secțiunile active în ordinea configurată. |
| `client/src/layouts/SiteTemplate.tsx` | Aplică strategia de prezentare selectată. |
| `client/src/index.css` | Leagă tokenurile semantice de stilurile interfeței. |

## Sistemul de configurare în trei niveluri

Configurația finală este obținută în ordinea următoare:

| Prioritate | Nivel | Conținut permis |
|---|---|---|
| 1 | Valori implicite | Structură completă și valori neutre, fără identitate comercială. |
| 2 | Preset de nișă | Terminologie generică, opțiuni de prezentare, temă și structură potrivite unei categorii de activitate. |
| 3 | Configurația clientului | Numai informații confirmate, aprobate și pregătite pentru proiectul curent. |

Un nivel ulterior îl suprascrie pe cel anterior. Obiectele sunt combinate recursiv. **Tablourile sunt înlocuite integral**, ceea ce înseamnă că o listă definită în `siteClientConfig` nu este concatenată cu lista din preset sau din valorile implicite.

Preset-urile și configurația clientului folosesc `DeepPartial<SiteConfig>`. Valorile implicite folosesc `SiteConfig`, deoarece trebuie să furnizeze structura completă.

## Selectarea presetului

Presetul activ este selectat exclusiv prin exportul `sitePresetId` din `client/src/config/site.client.ts`. Variabilele de mediu nu sunt acceptate pentru această operațiune.

```ts
import type { DeepPartial, PresetId, SiteConfig } from "./site.types";

export const sitePresetId: PresetId = "auto-service";

export const siteClientConfig: DeepPartial<SiteConfig> = {
  // Se adaugă numai suprascrierile necesare și confirmate.
};
```

| Identificator | Strategie implicită | Utilizare orientativă |
|---|---|---|
| `auto-service` | `conversion` | Atelier sau servicii de întreținere auto |
| `medical` | `conversion` | Cabinet sau clinică de prezentare |
| `fitness` | `conversion` | Studio sau centru de mișcare |
| `guesthouse` | `experience` | Pensiune sau proprietate turistică |
| `restaurant` | `experience` | Restaurant, bistro sau concept gastronomic |

Un identificator necunoscut trebuie să producă o eroare explicită. Nu se adaugă un mecanism alternativ de selecție.

## Contractul configurației

| Grup | Responsabilitate |
|---|---|
| `company` | Identitatea aprobată a organizației și sigla opțională |
| `contact` | Canalele și datele de contact confirmate |
| `seo` | Metadatele paginii, adresa canonică și imaginea socială opțională |
| `links` | Acțiunile principale, legăturile sociale și juridice |
| `sections` | Activarea sau dezactivarea secțiunilor |
| `navigation` | Etichetele și destinațiile navigației interne |
| `hero` | Conținutul introductiv, acțiunile și media principală |
| `services` | Introducerea și lista serviciilor confirmate |
| `about` | Prezentarea organizației, faptele și media asociată |
| `benefits` | Beneficiile formulate factual |
| `gallery` | Imaginile aprobate și descrierile alternative |
| `testimonials` | Recenziile reale, sursa și nota de transparență |
| `faq` | Întrebările și răspunsurile validate |
| `cta` | Acțiunea finală |
| `contactSection` | Textele secțiunii de contact |
| `footer` | Rezumatul și informațiile de subsol |

Câmpurile specifice trebuie verificate direct în `site.types.ts` înainte de editare. Nu se inventează proprietăți noi pentru a evita respectarea contractului existent.

## Activarea și ordinea secțiunilor

Obiectul `sections` controlează vizibilitatea, iar `layoutOrder` controlează ordinea. Identificatorii acceptați sunt `hero`, `services`, `about`, `benefits`, `gallery`, `testimonials`, `faq`, `cta` și `contact`.

```ts
export const siteClientConfig: DeepPartial<SiteConfig> = {
  sections: {
    hero: true,
    services: true,
    about: true,
    benefits: false,
    gallery: true,
    testimonials: false,
    faq: true,
    cta: true,
    contact: true,
  },
  layoutOrder: ["hero", "services", "about", "gallery", "faq", "contact"],
};
```

Dacă `layoutOrder` lipsește, este folosită ordinea implicită de conversie. O secțiune dezactivată nu este randată chiar dacă identificatorul ei apare în `layoutOrder`. Duplicatele și identificatorii necunoscuți nu sunt permise de contractul tipat.

## Servicii și strategii de prezentare

Sunt acceptate numai variantele de servicii `grid` și `list`. Alte valori nu se adaugă fără schimbarea explicită a contractului, componentelor și documentației.

| Strategie | Scop |
|---|---|
| `conversion` | Prioritizează serviciile, acțiunile, întrebările frecvente și contactul. |
| `experience` | Prioritizează povestea vizuală, atmosfera și galeria. |

Strategia de prezentare nu înlocuiește `layoutOrder`; aceasta stabilește comportamentul vizual general, iar `layoutOrder` stabilește succesiunea secțiunilor.

## Culori și teme

Culorile sunt gestionate prin tokenurile semantice din `client/src/config/design-tokens.ts`. Componentele și fișierul CSS trebuie să consume roluri precum suprafață, text, accent și contur, nu valori cromatice specifice unui client.

| Temă | Caracter general |
|---|---|
| `light-professional` | Luminoasă și profesională |
| `dark-industrial` | Întunecată și tehnică |
| `warm-hospitality` | Caldă și orientată spre experiență |

O temă nouă se adaugă numai în registrul central și trebuie să furnizeze toate tokenurile cerute. Nu se introduc culori directe în `site.client.ts`.

## Fișiere media

Câmpul `src` este opțional pentru elementele media. Când lipsește, componenta trebuie să păstreze o prezentare neutră fără a pretinde existența unei imagini reale.

Fișierele aprobate se organizează exclusiv în directoarele `brand`, `hero`, `about`, `services` și `gallery` din `client/public/images/`. În configurație se folosesc căi publice precum `/images/hero/hero-main.webp`.

Regulile complete de denumire, formate, text alternativ și proveniență sunt definite în `docs/IMAGE_STRUCTURE.md`.

## Reguli de conținut

Preset-urile și valorile implicite nu trebuie să conțină nume de firme, adrese, numere de telefon, domenii, prețuri, reduceri, statistici, garanții, certificări, program, facilități sau alte afirmații care necesită confirmare.

Configurația clientului poate conține asemenea informații numai după validarea lor printr-o sursă furnizată sau aprobată de client. Recenziile se adaugă numai dacă sunt reale, atribuibile și aprobate.

## Publicare statică

Pentru Cloudflare Pages se folosesc setările următoare [1]:

| Setare | Valoare |
|---|---|
| Preset de framework | `Vite` |
| Comandă de compilare | `pnpm build` |
| Director rezultat | `dist` |
| Director rădăcină | `/` |
| Versiune Node.js | `22.13.0` |

Nu se adaugă `wrangler.toml`, Worker, Pages Functions sau comandă de publicare Wrangler. Ramura de producție este aleasă de operator numai după aprobarea conținutului și finalizarea verificărilor.

## Referințe

[1]: https://developers.cloudflare.com/pages/configuration/build-configuration/ "Cloudflare Pages — configurarea compilării"

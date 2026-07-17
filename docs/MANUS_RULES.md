# Reguli de implementare pentru Static Site Core

Acest document definește constrângerile obligatorii pentru orice agent sau dezvoltator care modifică șablonul. Scopul este păstrarea unei arhitecturi statice, reutilizabile, tipate și ușor de auditat.

## Contract tehnic

| Element | Regulă obligatorie |
|---|---|
| Tehnologii | Se păstrează React, TypeScript și Vite din repository. |
| Versiune Node.js | Se folosește versiunea `22.13.0` sau mediul compatibil stabilit de proiect. |
| Manager de pachete | Se folosește `pnpm`. |
| Verificare TypeScript | Se rulează `pnpm check`. |
| Compilare | Se rulează `pnpm build`. |
| Rezultat | Compilarea trebuie să genereze directorul `dist`. |
| Server | Nu se adaugă backend, funcții server, bază de date, autentificare sau CMS. |
| Dependențe | Nu se instalează pachete noi fără necesitate demonstrată și aprobare. |
| Ramuri | Modificările se pregătesc pe ramura de lucru; nu se face merge automat în `main`. |

Pentru stabilizarea versiunii 1.0, ramura de lucru este `development`.

## Arhitectura în trei niveluri

Configurația se asamblează exclusiv în ordinea `site.defaults.ts` → preset de nișă → `site.client.ts`.

> Tot conținutul specific unui client trebuie să existe în `client/src/config/site.client.ts` sau în fișierele media locale aprobate la care acest fișier face referire.

| Nivel | Tip | Conținut permis |
|---|---|---|
| Valori implicite | `SiteConfig` | Structură completă și neutră |
| Preset de nișă | `DeepPartial<SiteConfig>` | Alegeri reutilizabile și generice pentru nișă |
| Configurația clientului | `DeepPartial<SiteConfig>` | Date confirmate și suprascrieri specifice proiectului |

Obiectele sunt combinate recursiv. Tablourile sunt înlocuite integral, nu concatenate. Implementarea merge-ului nu folosește `any` pentru a evita contractul tipat.

## Selectarea presetului

Presetul este selectat exclusiv prin `sitePresetId` exportat din `client/src/config/site.client.ts`. Nu se folosește `VITE_SITE_PRESET`, altă variabilă de mediu sau un al doilea selector.

Identificatorii acceptați sunt `auto-service`, `medical`, `fitness`, `guesthouse` și `restaurant`. Un identificator necunoscut trebuie să producă o eroare explicită.

## Sursa unică pentru client

Componentele, valorile implicite și preset-urile nu conțin identitate, contact, domenii, media sau afirmații specifice unui client. Nu se introduc ramificații după numele clientului în `Home.tsx`, componente sau strategii de prezentare.

| Modificare dorită | Loc corect |
|---|---|
| Nume, texte, contact, metadate | `site.client.ts` |
| Preset activ | `site.client.ts` prin `sitePresetId` |
| Secțiuni active | `site.client.ts` prin `sections` |
| Ordinea secțiunilor | `site.client.ts` prin `layoutOrder` |
| Temă existentă | `site.client.ts` sau preset, prin identificator semantic |
| Media | `client/public/images/` și referințe în `site.client.ts` |
| Comportament reutilizabil nou | Contract tipat și componentă generică, după aprobare |

## Secțiuni și strategii de prezentare

Identificatorii de secțiune acceptați sunt `hero`, `services`, `about`, `benefits`, `gallery`, `testimonials`, `faq`, `cta` și `contact`.

Activarea se controlează prin `sections`, iar ordinea prin `layoutOrder`. Nu se comentează componente și nu se șterg secțiuni reutilizabile pentru a produce o versiune simplificată.

| Strategie | Scop |
|---|---|
| `conversion` | Prioritizează serviciile, acțiunile și contactul. |
| `experience` | Prioritizează povestea vizuală, atmosfera și galeria. |

O secțiune nouă necesită actualizarea tipului `SectionId`, a registrului `sections`, a componentei reutilizabile și a registrului central de randare. Schimbarea trebuie documentată și validată în ambele strategii.

## Servicii

Variantele acceptate sunt numai `grid` și `list`. Nu se introduc valori precum `featured` sau alte variante fără actualizarea aprobată a tipurilor, componentelor, preset-urilor, testelor și documentației.

## Culori și teme

Culorile sunt definite prin tokenuri semantice în `client/src/config/design-tokens.ts`. Temele acceptate sunt `light-professional`, `dark-industrial` și `warm-hospitality`.

Nu se introduc valori HEX, RGB sau HSL specifice clientului în componente, preset-uri ori `site.client.ts`. O temă nouă trebuie să furnizeze toate rolurile semantice și să fie verificată în toate componentele.

## Conținut și verificabilitate

Nu se inventează nume, adrese, telefoane, domenii, program, prețuri, reduceri, disponibilitate, facilități, statistici, rezultate, ani de experiență, certificări, garanții sau recenzii.

| Situație | Regulă |
|---|---|
| Informație confirmată | Poate fi introdusă în `site.client.ts`. |
| Informație lipsă | Se omite sau se dezactivează secțiunea dependentă. |
| Afirmație contestabilă | Se solicită sursa și aprobarea. |
| Recenzie fără sursă | Nu se publică. |
| Marcator temporar | Nu ajunge în versiunea publicabilă. |

Recenziile rămân dezactivate până la furnizarea textului exact, atribuirii, sursei și permisiunii de publicare.

## Fișiere media

Media trebuie să fie furnizată sau aprobată și organizată conform `docs/IMAGE_STRUCTURE.md`. Sunt permise numai directoarele `brand`, `hero`, `about`, `services` și `gallery` sub `client/public/images/`.

Câmpul `alt` descrie imaginea reală, nu intenția vizuală. Nu se reutilizează fișierele altui client, nu se păstrează imagini demonstrative și nu se publică legături externe neverificate.

## Dependențe și structură

Nu se schimbă framework-ul, nu se adaugă backend și nu se reorganizează structural site-ul fără cerință explicită. Pentru modificări vizuale se preferă CSS-ul, tokenurile și componentele existente.

Dacă un pachet nou devine strict necesar, înainte de instalare se documentează problema, alternativa fără pachet, efectul asupra dimensiunii rezultatului și motivul alegerii.

## Verificări obligatorii

Orice livrare trebuie să treacă prin următoarele verificări:

```bash
pnpm check
pnpm build
```

Se verifică manual presetul activ, ambele strategii de prezentare când modificarea le poate afecta, secțiunile dezactivate, ordinea dinamică, navigația, acțiunile, contactul, media și comportamentul responsiv.

Auditul final confirmă absența identității unui client anterior, a căilor media vechi, a selectorului `VITE_SITE_PRESET`, a valorilor cromatice directe și a afirmațiilor comerciale neverificate.

## Salvare și publicare

Înainte de commit se verifică `git status` și diferențele complete. Se salvează numai fișierele intenționate. Nu se rescrie istoricul partajat și nu se face merge în `main` fără instrucțiune explicită.

Publicarea are loc numai după verificarea tehnică, controlul vizual și aprobarea conținutului.

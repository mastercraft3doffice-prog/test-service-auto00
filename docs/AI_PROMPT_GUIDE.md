# Ghid pentru configurarea eficientă prin AI

Acest document descrie fluxul recomandat pentru generarea unui site nou cu modificări minime și consum redus de context. Agentul trebuie să reutilizeze contractul existent și să editeze în principal `client/src/config/site.client.ts`.

## Principiul de lucru

Configurația finală este compusă din valori implicite, preset de nișă și configurația clientului. Agentul nu trebuie să copieze configurația completă și nici să rescrie componentele pentru diferențe de conținut, culoare sau ordine.

> Regula principală: generează numai suprascrierile necesare, folosind exclusiv informații confirmate.

| Nivel | Fișier | Acțiunea agentului |
|---|---|---|
| Valori implicite | `site.defaults.ts` | Nu se modifică pentru un client. |
| Preset de nișă | `presets/{id}.ts` | Se selectează; se modifică numai pentru o îmbunătățire reutilizabilă a nișei. |
| Configurația clientului | `site.client.ts` | Se completează cu diferențele confirmate pentru proiectul curent. |

## Date minime de intrare

Înainte de configurare, agentul trebuie să ceară sau să primească informațiile din `docs/CLIENT_INPUT.md`. Dacă o informație lipsește, câmpul dependent rămâne necompletat, neutru sau secțiunea este dezactivată.

| Categorie | Informații necesare |
|---|---|
| Identitate | Nume public, nume scurt, descriere aprobată |
| Contact | Telefon, e-mail, adresă și program, numai dacă sunt confirmate |
| Ofertă | Servicii reale și descrieri aprobate |
| Acțiuni | Destinația apelului, formularului sau rezervării |
| Media | Fișiere aprobate, proveniență și texte alternative |
| Încredere | Recenzii, certificări sau statistici numai cu sursă verificabilă |
| Publicare | Titlu SEO, descriere, adresă canonică și limbă |

## Selectarea presetului

Agentul setează `sitePresetId` în `client/src/config/site.client.ts`. Nu folosește variabile de mediu și nu creează selectori suplimentari.

```ts
export const sitePresetId: PresetId = "auto-service";
```

Identificatorii acceptați sunt `auto-service`, `medical`, `fitness`, `guesthouse` și `restaurant`.

## Configurația minimă

Agentul adaugă numai proprietățile care diferă de preset și de valorile implicite.

```ts
export const siteClientConfig: DeepPartial<SiteConfig> = {
  company: {
    name: "[nume aprobat]",
    tagline: "[formulare aprobată]",
  },
  contact: {
    phone: "[telefon confirmat]",
    email: "[adresă confirmată]",
  },
};
```

Parantezele drepte indică date care trebuie furnizate; nu sunt conținut publicabil. Agentul nu inventează valori pentru a elimina acești marcatori.

## Controlul secțiunilor

Vizibilitatea se controlează prin `sections`, iar ordinea prin `layoutOrder`. Nu se editează componentele pentru aceste operațiuni.

```ts
export const siteClientConfig: DeepPartial<SiteConfig> = {
  sections: {
    gallery: true,
    testimonials: false,
  },
  layoutOrder: ["hero", "services", "about", "gallery", "faq", "contact"],
};
```

Sunt acceptați numai identificatorii `hero`, `services`, `about`, `benefits`, `gallery`, `testimonials`, `faq`, `cta` și `contact`. Tabloul `layoutOrder` suprascrie integral valoarea moștenită.

## Teme și variante

Agentul selectează o temă semantică și nu introduce coduri HEX, RGB, HSL sau clase cromatice specifice clientului.

| Opțiune | Valori acceptate |
|---|---|
| `theme` | `light-professional`, `dark-industrial`, `warm-hospitality` |
| `layout` | `conversion`, `experience` |
| `serviceVariant` | `grid`, `list` |

Varianta `grid` oferă o prezentare compactă în grilă, iar varianta `list` afișează serviciile într-o succesiune liniară. O valoare precum `featured` nu face parte din contract și nu trebuie generată.

## Reguli pentru conținut

Agentul separă informațiile confirmate de presupuneri. Presetul oferă structură, nu adevăr comercial despre un client.

| Situație | Acțiune corectă |
|---|---|
| Lipsește programul | Se omite sau se păstrează o formulare neutră; nu se inventează ore. |
| Lipsesc recenziile | Secțiunea `testimonials` se dezactivează. |
| Lipsesc imagini aprobate | `src` rămâne absent și se păstrează prezentarea neutră. |
| O certificare nu are sursă | Afirmația nu se publică. |
| Prețul sau reducerea nu sunt confirmate | Informația nu se adaugă. |
| Adresa canonică nu este stabilită | Se solicită confirmare înainte de publicare. |

Sunt interzise afirmațiile inventate despre vechime, număr de clienți, procente, satisfacție, garanții, certificări, disponibilitate, facilități, gratuități sau rezultate.

## Reguli pentru media

Fișierele aprobate se salvează în directoarele oficiale din `client/public/images/`. Agentul folosește căi publice de forma `/images/{categorie}/{nume-fisier}` și completează texte alternative factuale.

Nu se descarcă și nu se publică imagini doar pentru că sunt accesibile pe internet. Proveniența și dreptul de utilizare trebuie validate conform `docs/IMAGE_STRUCTURE.md`.

## Format recomandat pentru o cerere

O cerere eficientă furnizează date structurate și separă clar informațiile confirmate de preferințele de prezentare.

```text
Configurează Static Site Core folosind presetul [identificator].
Editează numai site.client.ts și adaugă fișierele media aprobate.
Nu inventa informații și nu modifica componentele.

Date confirmate:
[date structurate furnizate de client]

Preferințe:
- temă: [identificator valid]
- strategie: [conversion sau experience]
- secțiuni active: [listă]
- ordine: [listă de identificatori valizi]
```

## Flux operațional pentru agent

| Pas | Rezultat obligatoriu |
|---|---|
| 1. Citește contractul | Sunt cunoscute tipurile și valorile acceptate. |
| 2. Verifică intrarea | Datele lipsă și afirmațiile nesusținute sunt identificate. |
| 3. Selectează presetul | `sitePresetId` conține un identificator valid. |
| 4. Generează suprascrierile | `siteClientConfig` conține numai diferențele necesare. |
| 5. Organizează media | Căile și textele alternative respectă ghidul media. |
| 6. Verifică referințele | Nu există căi vechi, variabile de mediu sau valori neacceptate. |
| 7. Rulează validarea | `pnpm check` și `pnpm build` se încheie cu succes. |
| 8. Aplică lista QA | Toate elementele relevante din `QA_CHECKLIST.md` sunt confirmate. |

## Reguli pentru economie de context

Agentul nu copiază fișiere nemodificate în răspunsuri și nu redefinește obiecte moștenite corect. Înainte de editare, citește numai contractul, presetul selectat, configurația clientului și componentele strict relevante.

Modificările repetitive se fac prin configurație. O componentă nouă este justificată numai dacă există o cerință funcțională care nu poate fi reprezentată prin contractul actual și dacă schimbarea a fost aprobată explicit.

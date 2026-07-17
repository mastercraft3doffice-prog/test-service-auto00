# Ghid pentru preluarea și configurarea unui client

Acest ghid descrie procesul prin care informațiile unui client sunt colectate, verificate, aprobate și transformate într-o configurație publicabilă. Formularul operațional asociat este `docs/CLIENT_INPUT.md`.

## Principii obligatorii

Configurația unui client se bazează numai pe informații furnizate sau aprobate explicit. Presetul de nișă oferă structură și terminologie generală, nu dovedește nimic despre organizația configurată.

> O informație lipsă nu se completează prin presupunere. Se solicită confirmare, se omite câmpul dependent sau se dezactivează secțiunea.

| Principiu | Aplicare |
|---|---|
| Sursă identificabilă | Fiecare afirmație comercială provine de la client sau dintr-o sursă aprobată de acesta. |
| Configurație minimă | `site.client.ts` conține numai diferențele necesare față de preset și valorile implicite. |
| Media aprobată | Fiecare fișier are drept de utilizare clar și text alternativ factual. |
| Fără dublare | Datele nu se copiază în componente sau preset-uri. |
| Validare înainte de publicare | Verificarea TypeScript, compilarea și lista QA sunt obligatorii. |

## Roluri și responsabilități

| Rol | Responsabilitate |
|---|---|
| Client | Furnizează datele, confirmă exactitatea și aprobă versiunea finală. |
| Operator | Organizează intrarea, marchează lipsurile și păstrează sursele de confirmare. |
| Agent AI | Transformă numai datele confirmate în configurație validă. |
| Responsabil QA | Verifică funcționalitatea, conținutul, media și pregătirea pentru publicare. |

Aceeași persoană poate îndeplini mai multe roluri, dar etapele de confirmare nu se omit.

## Etapa 1: colectarea informațiilor

Se transmite clientului formularul `docs/CLIENT_INPUT.md`. Datele sunt păstrate într-un document structurat, fără a modifica încă sursele proiectului.

### Identitate

| Câmp | Cerință |
|---|---|
| Nume public | Forma exactă care trebuie afișată |
| Nume scurt | Opțional; folosit numai dacă este aprobat |
| Denumire juridică | Se solicită dacă este necesară în subsol sau în pagini juridice |
| Descriere | Formulare aprobată, factuală, fără superlative nesusținute |
| Slogan | Opțional; trebuie aprobat în forma finală |
| Siglă | Fișier sursă și confirmarea dreptului de utilizare |

### Contact și program

| Câmp | Verificare |
|---|---|
| Telefon | Număr complet și forma dorită pentru afișare |
| E-mail | Adresă publică și activă |
| Adresă | Formă completă aprobată pentru publicare |
| Localitate și țară | Ortografie și diacritice confirmate |
| Program | Zile, ore, excepții și fus orar, dacă este relevant |
| Destinația acțiunii | Apel, e-mail, formular, hartă sau sistem extern aprobat |

Niciun canal de contact și niciun program nu sunt considerate implicite pentru o nișă.

### Servicii și conținut comercial

Clientul furnizează denumirea și descrierea fiecărui serviciu publicabil. Pentru prețuri, promoții, garanții, certificări, rezultate, statistici, vechime sau disponibilitate este necesară confirmare explicită.

| Tip de informație | Condiție pentru publicare |
|---|---|
| Serviciu | Este oferit în realitate și descrierea este aprobată. |
| Preț sau reducere | Valoarea, moneda, perioada și condițiile sunt confirmate. |
| Certificare | Denumirea și deținătorul pot fi verificate. |
| Statistică | Metoda, perioada și valoarea sunt furnizate. |
| Garanție | Domeniul, durata și condițiile sunt aprobate. |
| Recenzie | Textul, autorul, sursa și permisiunea sunt clarificate. |

### Metadate și publicare

Se colectează titlul paginii, descrierea pentru motoarele de căutare, limba, adresa canonică și imaginea socială opțională. Adresa canonică se introduce numai după stabilirea domeniului final.

Setarea `seo.locale` descrie limba și regiunea metadatelor. Ea nu traduce automat conținutul; toate textele publicate trebuie furnizate în limba dorită.

## Etapa 2: colectarea fișierelor media

Clientul furnizează fișierele originale sau indică sursele aprobate. Pentru fiecare fișier se înregistrează categoria, proveniența, dreptul de utilizare și textul alternativ.

| Categorie | Director |
|---|---|
| Identitate vizuală | `client/public/images/brand/` |
| Imagine principală | `client/public/images/hero/` |
| Prezentare | `client/public/images/about/` |
| Servicii | `client/public/images/services/` |
| Galerie | `client/public/images/gallery/` |

Regulile complete sunt definite în `docs/IMAGE_STRUCTURE.md`. Nu se publică fișiere descărcate arbitrar de pe internet.

## Etapa 3: validarea intrării

Operatorul clasifică fiecare informație înainte de configurare.

| Stare | Semnificație | Acțiune |
|---|---|---|
| Confirmat | Informația poate fi publicată în forma primită. | Se introduce în configurație. |
| De revizuit | Informația există, dar formularea sau exactitatea nu este aprobată. | Se solicită clarificare. |
| Lipsă | Informația nu a fost furnizată. | Se omite sau se dezactivează secțiunea dependentă. |
| Respins | Informația nu trebuie publicată. | Nu se introduce în proiect. |

Înainte de continuare trebuie clarificate cel puțin identitatea, acțiunea principală, serviciile publicate și canalele de contact afișate.

## Etapa 4: selectarea presetului

Se alege presetul care oferă cea mai apropiată structură, fără a presupune că toate elementele sale se aplică acelui client.

| Preset | Utilizare orientativă |
|---|---|
| `auto-service` | Atelier și servicii auto |
| `medical` | Cabinet sau clinică de prezentare |
| `fitness` | Studio sau centru de mișcare |
| `guesthouse` | Pensiune sau proprietate turistică |
| `restaurant` | Restaurant sau concept gastronomic |

Presetul este selectat exclusiv în `client/src/config/site.client.ts`:

```ts
export const sitePresetId: PresetId = "auto-service";
```

## Etapa 5: configurarea clientului

Fișierul `site.client.ts` conține numai suprascrierile confirmate. Se păstrează tipul `DeepPartial<SiteConfig>`.

```ts
export const siteClientConfig: DeepPartial<SiteConfig> = {
  company: {
    name: "[valoare confirmată]",
  },
  contact: {
    phone: "[valoare confirmată]",
    email: "[valoare confirmată]",
  },
};
```

Marcatorii dintre paranteze drepte sunt instrucțiuni de colectare și nu trebuie publicați. Dacă valoarea reală nu este disponibilă, proprietatea se elimină.

Tablourile sunt înlocuite integral de mecanismul de merge. Când se suprascriu `services.items`, `navigation`, `gallery.items`, `faq.items`, `links.social` sau alte tablouri, configurația clientului trebuie să conțină lista completă care trebuie afișată.

## Etapa 6: structurarea paginii

Secțiunile se activează prin `sections` și se ordonează prin `layoutOrder`.

```ts
export const siteClientConfig: DeepPartial<SiteConfig> = {
  sections: {
    gallery: true,
    testimonials: false,
  },
  layoutOrder: ["hero", "services", "about", "gallery", "faq", "contact"],
};
```

O secțiune se activează numai dacă există conținut suficient și aprobat. Recenziile se dezactivează când nu există recenzii reale, iar galeria se dezactivează când nu există fișiere aprobate.

## Etapa 7: verificarea locală

Operatorul rulează comenzile următoare din rădăcina repository-ului:

```bash
pnpm check
pnpm build
```

Apoi pornește proiectul local și verifică vizual conținutul, ordinea, tema și comportamentul responsiv. Se testează toate legăturile, acțiunile și datele de contact.

Lista completă este `docs/QA_CHECKLIST.md`.

## Etapa 8: commit pe `development` și Cloudflare Preview

După verificarea locală, modificările se salvează exclusiv pe ramura `development`.

Fluxul obligatoriu este:

```text
site.client.ts și media aprobate
→ verificare locală
→ commit în development
→ push în development
→ Cloudflare Preview
```

Reguli:

1. Agentul AI sau operatorul nu face merge direct în `main`.
2. Branch-ul `main` rămâne sursa versiunii de producție.
3. Cloudflare Pages trebuie să genereze un deployment de preview pentru `development`.
4. Adresa preview-ului se notează în lista QA și în fișa internă a proiectului.
5. Dacă preview-ul nu este generat sau build-ul eșuează, procesul se oprește până la remediere.

## Etapa 9: QA intern și revizie consolidată

Preview-ul Cloudflare este verificat intern înainte de a fi trimis clientului. Se controlează minimum:

- conținutul și datele de contact;
- ordinea și activarea secțiunilor;
- tema semantică și contrastul;
- navigația și acțiunile;
- imaginile și textele alternative;
- afișarea pe telefon, tabletă și desktop;
- titlul, descrierea și adresa canonică;
- absența datelor demonstrative sau provenite de la alt client.

Observațiile interne se consolidează într-o singură listă. După corectare se rulează din nou:

```bash
pnpm check
pnpm build
```

și se verifică un nou deployment de preview.

Clientului i se solicită o singură listă consolidată de revizii în limita pachetului contractat. Observațiile trimise separat sau după aprobarea finală sunt tratate conform politicii comerciale de modificări.

## Etapa 10: aprobarea clientului

Clientul primește adresa Cloudflare Preview și confirmă în scris următoarele elemente:

| Domeniu | Confirmare necesară |
|---|---|
| Identitate | Nume, descriere, slogan și siglă |
| Comercial | Servicii, beneficii, prețuri și condiții, dacă există |
| Contact | Telefon, e-mail, adresă și program |
| Media | Selecție, decupare și texte alternative relevante |
| Juridic | Legături și denumire juridică, dacă sunt utilizate |
| Publicare | Domeniu, titlu, descriere și limbă |

Aprobarea trebuie să identifice versiunea verificată, prin adresa preview-ului sau commitul corespunzător. După aprobarea finală, orice cerere nouă este tratată ca modificare ulterioară.

## Etapa 11: Pull Request, merge și producție

După aprobarea clientului și închiderea elementelor QA blocante:

1. Se creează un Pull Request din `development` către `main`.
2. Se verifică lista completă de fișiere și diferențele față de `main`.
3. Se confirmă că nu au fost modificate componente, preset-uri sau dependențe fără justificare.
4. Operatorul aprobă și execută merge-ul; agentul AI nu face merge automat.
5. Cloudflare Pages publică versiunea de producție din `main`.
6. Se verifică adresa de producție după deployment.

Verificarea de producție include minimum:

- pagina se încarcă fără erori;
- domeniul și certificatul SSL sunt active, dacă domeniul final este conectat;
- telefonul, e-mailul, acțiunile și legăturile funcționează;
- imaginile și metadatele sunt corecte;
- nu există diferențe neașteptate față de preview-ul aprobat.

Dacă producția diferă de versiunea aprobată, publicarea este considerată incompletă și problema se remediază înainte de închiderea proiectului.

## Etapa 12: backup și închiderea configurării

După verificarea producției:

1. Se creează un backup ZIP al repository-ului sau al versiunii finale relevante, fără credențiale și fără directoare generate inutile.
2. Se actualizează fișa internă a proiectului cu:
   - numele clientului și presetul;
   - repository-ul GitHub;
   - proiectul Cloudflare Pages;
   - ramura de producție;
   - adresa preview;
   - adresa de producție;
   - domeniul final;
   - commitul sau tagul lansat;
   - data lansării;
   - data reînnoirii serviciului;
   - locația backupului.
3. Se păstrează aprobarea clientului și lista consolidată de revizii.
4. Se marchează proiectul ca publicat numai după completarea listei QA.

## Rezumat operațional

| Pas | Livrabil |
|---|---|
| Colectare | Formular completat și fișiere media primite |
| Validare | Informații marcate ca confirmate, lipsă, de revizuit sau respinse |
| Configurare | `site.client.ts` minim și tipat |
| Media | Fișiere organizate în directoarele oficiale |
| Verificare locală | `pnpm check`, `pnpm build` și control vizual reușite |
| Preview | Commit în `development` și Cloudflare Preview funcțional |
| QA și revizie | Listă internă și revizie client consolidate, apoi reverificare |
| Aprobare | Confirmare scrisă pentru preview-ul sau commitul final |
| Publicare | Pull Request verificat, merge în `main` și producție validată |
| Închidere | Backup ZIP, fișă internă și dovezi de aprobare arhivate |

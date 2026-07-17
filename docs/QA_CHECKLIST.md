# Listă QA pentru verificare și publicare

Lista se completează pentru fiecare site derivat din șablon și pentru orice modificare reutilizabilă a nucleului. Un element neverificat rămâne deschis și este raportat înainte de publicare.

## Identificarea verificării

| Câmp | Valoare |
|---|---|
| Proiect |  |
| Ramură |  |
| Commit verificat |  |
| Preset activ |  |
| Strategie de prezentare |  |
| Temă |  |
| Data verificării |  |
| Responsabil |  |
| Adresă Cloudflare Preview |  |
| Pull Request |  |
| Adresă producție |  |
| Domeniu final |  |
| Locație backup |  |

## Arhitectura configurației

- [ ] Configurația finală este compusă în ordinea valori implicite → preset → client.
- [ ] `sitePresetId` este exportat exclusiv din `client/src/config/site.client.ts`.
- [ ] Nu există referințe la `VITE_SITE_PRESET` sau alt selector de preset prin mediu.
- [ ] Presetul și configurația clientului folosesc `DeepPartial<SiteConfig>`.
- [ ] Funcția de merge nu folosește `any`.
- [ ] Obiectele sunt combinate recursiv.
- [ ] Tablourile sunt înlocuite integral și nu sunt concatenate.
- [ ] Un identificator de preset necunoscut produce eroare explicită.
- [ ] Componentele nu conțin date specifice clientului.

## Preset și conținut

- [ ] Presetul activ corespunde structurii generale dorite.
- [ ] Valorile implicite și presetul rămân neutre și reutilizabile.
- [ ] Datele textuale, contactul, domeniul, setările și referințele media ale clientului există numai în `site.client.ts`; fișierele media aprobate există numai în `client/public/images/`.
- [ ] Serviciile afișate sunt reale și aprobate.
- [ ] Programul, disponibilitatea și facilitățile sunt confirmate.
- [ ] Nu există prețuri, reduceri, statistici, rezultate, vechime, certificări, garanții sau promisiuni neverificate.
- [ ] Recenziile sunt reale, atribuibile și aprobate; în caz contrar secțiunea este dezactivată.
- [ ] Întrebările frecvente reflectă procese confirmate.
- [ ] Nu există marcatori între paranteze drepte, texte demonstrative sau valori temporare în versiunea publicabilă.

## Secțiuni și ordine

- [ ] Secțiunile sunt activate sau dezactivate numai prin `sections`.
- [ ] `layoutOrder` conține numai identificatori acceptați.
- [ ] Ordinea vizuală corespunde exact configurației.
- [ ] Secțiunile dezactivate nu sunt randate chiar dacă apar în ordinea configurată.
- [ ] Navigația nu afișează destinații către secțiuni inactive.
- [ ] Toate legăturile interne ajung la secțiunea corectă.
- [ ] Acțiunea principală și acțiunea secundară au destinații valide.
- [ ] Dezactivarea secțiunilor nu produce spații goale sau tranziții nefirești.
- [ ] Modificările comune au fost verificate în ambele strategii, dacă le pot afecta.

## Servicii și variante

- [ ] `serviceVariant` folosește numai `grid` sau `list`.
- [ ] Lista de servicii suprascrisă este completă, deoarece tablourile sunt înlocuite integral.
- [ ] Fiecare serviciu are titlu și descriere aprobate.
- [ ] Pictogramele și etichetele corespund serviciului descris.
- [ ] Ambele variante au fost verificate vizual când s-a modificat componenta comună.

## Teme și culori

- [ ] Tema este una dintre `light-professional`, `dark-industrial` sau `warm-hospitality`.
- [ ] Componentele folosesc tokenuri semantice și nu valori cromatice specifice clientului.
- [ ] Nu există culori HEX, RGB sau HSL introduse în `site.client.ts`.
- [ ] Nu există clase cromatice directe care ocolesc sistemul semantic în componentele modificate.
- [ ] Textul, contururile, butoanele și stările interactive au contrast vizibil în tema activă.
- [ ] Toate cele trei teme sunt verificate după o schimbare în tokenurile centrale.

## Contact și legături

- [ ] Numărul afișat și destinația apelului reprezintă același număr.
- [ ] Adresa de e-mail este corectă și aprobată pentru publicare.
- [ ] Adresa fizică, localitatea și țara sunt corecte.
- [ ] Programul sau disponibilitatea sunt actuale.
- [ ] Legăturile sociale și juridice folosesc destinații reale și aprobate.
- [ ] Nu există domenii demonstrative sau destinații moștenite de la alt proiect.
- [ ] Legăturile externe sunt verificate pentru protocol și destinație.

## Fișiere media

- [ ] Sunt folosite numai directoarele `brand`, `hero`, `about`, `services` și `gallery`.
- [ ] Nu există căi vechi precum `/images/client/` sau directoare cu numele nișei.
- [ ] Toate referințele din configurație corespund exact fișierelor locale.
- [ ] Nu există legături directe către imagini externe în versiunea publicabilă.
- [ ] Fiecare fișier are proveniență și drept de utilizare confirmate.
- [ ] Nu există sigle, imagini sau fișiere aparținând altui client.
- [ ] Fiecare imagine informativă are text alternativ factual.
- [ ] Nu există imagini demonstrative sau marcatori vizuali neaprobați.
- [ ] Formatele, denumirile și compresia respectă `docs/IMAGE_STRUCTURE.md`.
- [ ] Imaginea socială și pictograma de filă sunt verificate, dacă sunt configurate.

## Metadate și document

- [ ] Titlul și descrierea pentru motoarele de căutare sunt aprobate.
- [ ] Adresa canonică folosește domeniul final și protocolul corect.
- [ ] Limba documentului și `seo.locale` corespund conținutului.
- [ ] Nu există metadate, domenii sau nume din proiectul-sursă.
- [ ] Pagina 404 folosește limba și tonul proiectului final.
- [ ] Titlul filei și previzualizarea socială au fost verificate.

## Accesibilitate și comportament responsiv

- [ ] Există un singur titlu principal, iar ierarhia titlurilor este logică.
- [ ] Focalizarea tastaturii este vizibilă pe legături, butoane și elemente interactive.
- [ ] Navigația și acțiunile pot fi folosite fără mouse.
- [ ] Textele alternative și etichetele accesibile descriu corect scopul elementelor.
- [ ] Preferința `prefers-reduced-motion` este respectată.
- [ ] Conținutul a fost verificat la lățimi de telefon, tabletă și ecran mare.
- [ ] Textele lungi nu ies din containere și nu acoperă acțiunile.
- [ ] Meniul mobil se deschide, se închide și transferă corect focalizarea.
- [ ] Formularele sau legăturile de contact afișează stări clare, dacă există.

## Verificări tehnice

Se rulează din rădăcina repository-ului:

```bash
node --version
pnpm check
pnpm build
```

- [ ] Mediul țintă folosește versiunea Node.js stabilită de proiect.
- [ ] `pnpm check` se încheie fără erori.
- [ ] `pnpm build` se încheie fără erori.
- [ ] Directorul rezultat este `dist`.
- [ ] Nu au fost adăugate dependențe neaprobate.
- [ ] Repository-ul nu conține backend, funcții server, bază de date sau autentificare.
- [ ] Pentru Cloudflare, proiectul este de tip Pages și nu folosește Worker sau Wrangler.
- [ ] Fișierele generate nu includ date sensibile sau artefacte locale.

## Audit în repository

Comenzile următoare pot fi folosite ca punct de pornire; rezultatele trebuie analizate, nu doar executate:

```bash
grep -Rni "VITE_SITE_PRESET" client/src docs README.md vite.config.ts || true
grep -Rni "/images/client/" client/src docs README.md || true
grep -RniE "#[0-9a-fA-F]{3,8}|rgb\\(|hsl\\(" client/src --include="*.ts" --include="*.tsx" --include="*.css" || true
git status --short
git diff --check
```

- [ ] Căutarea selectorului vechi nu returnează rezultate active.
- [ ] Căutarea căilor media vechi nu returnează rezultate active.
- [ ] Rezultatele cromatice sunt limitate la registrul de tokenuri sau la cazuri documentate.
- [ ] `git diff --check` nu raportează spații eronate.
- [ ] `git status` conține numai fișiere intenționate.

## Flux GitHub, Cloudflare și publicare

### Ramura de lucru și preview

- [ ] Toate modificările clientului au fost salvate pe ramura `development`.
- [ ] Agentul AI nu a făcut merge direct în `main`.
- [ ] Commitul din `development` conține numai fișierele intenționate.
- [ ] Push-ul în `development` a generat un deployment Cloudflare Preview.
- [ ] Adresa preview-ului a fost înregistrată în identificarea verificării și în fișa internă a proiectului.
- [ ] Preview-ul corespunde commitului verificat.
- [ ] Preview-ul se încarcă fără erori de build, resurse lipsă sau erori vizibile în pagină.

### QA intern și revizie consolidată

- [ ] Preview-ul a fost verificat intern înainte de trimiterea către client.
- [ ] Observațiile interne au fost grupate într-o singură listă consolidată.
- [ ] După corecturi au fost rulate din nou `pnpm check` și `pnpm build`.
- [ ] După corecturi a fost verificat un nou deployment de preview.
- [ ] Clientul a primit o singură solicitare de revizie consolidată în limita pachetului.
- [ ] Revizia clientului a fost primită și arhivată într-o singură listă.
- [ ] Versiunea finală de preview a fost aprobată în scris de client.
- [ ] Aprobarea identifică preview-ul sau commitul exact verificat.

### Pull Request și merge

- [ ] A fost creat un Pull Request din `development` către `main`.
- [ ] Pull Request-ul a fost verificat înainte de merge.
- [ ] Lista fișierelor modificate corespunde scopului proiectului.
- [ ] Orice modificare în componente, preset-uri, layout-uri sau dependențe este justificată și aprobată.
- [ ] Nu există fișiere temporare, credențiale, rezultate locale sau directoare generate incluse accidental.
- [ ] Toate elementele QA blocante sunt închise înainte de merge.
- [ ] Merge-ul în `main` a fost executat de operator, nu automat de agentul AI.
- [ ] Commitul sau merge commitul de producție a fost înregistrat.

### Producție

- [ ] Merge-ul în `main` a generat deploymentul Cloudflare Pages de producție.
- [ ] Adresa de producție se încarcă fără erori.
- [ ] Versiunea de producție corespunde preview-ului aprobat.
- [ ] Domeniul final indică proiectul corect, dacă este conectat.
- [ ] Certificatul SSL este activ și nu există avertismente de securitate.
- [ ] Telefonul, e-mailul, acțiunile, navigația și legăturile externe funcționează în producție.
- [ ] Imaginile, faviconul, metadatele și previzualizarea socială sunt corecte în producție.
- [ ] Nu există diferențe neașteptate între preview și producție.

### Backup și închidere

- [ ] A fost creat un backup ZIP al versiunii finale, fără credențiale și fără directoare generate inutile.
- [ ] Locația backupului a fost înregistrată.
- [ ] Fișa internă a proiectului conține repository-ul, proiectul Cloudflare, domeniul, ramura de producție și adresele de preview/producție.
- [ ] Fișa internă conține presetul, tema, commitul lansat, data lansării și data reînnoirii serviciului.
- [ ] Aprobarea clientului și lista consolidată de revizii au fost arhivate.
- [ ] Proiectul a fost marcat drept publicat numai după verificarea producției și completarea acestei liste.

## Aprobare finală

| Domeniu | Responsabil | Dată | Stare | Observații |
|---|---|---|---|---|
| Conținut |  |  |  |  |
| Identitate și media |  |  |  |  |
| Contact și legături |  |  |  |  |
| Accesibilitate și comportament responsiv |  |  |  |  |
| Conformitate |  |  |  |  |
| Verificare tehnică |  |  |  |  |
| Preview Cloudflare |  |  |  |  |
| Aprobare client |  |  |  |  |
| Pull Request și merge |  |  |  |  |
| Producție |  |  |  |  |
| Backup și închidere |  |  |  |  |

# Structura și gestionarea fișierelor media

## Scop

Toate fișierele media ale unui client trebuie să urmeze aceeași structură. Organizarea previne amestecarea proiectelor, simplifică verificarea căilor și permite înlocuirea sigură a conținutului.

## Structura obligatorie

```text
client/public/images/
├── brand/
│   ├── logo.svg
│   ├── favicon.svg
│   └── og-image.webp
├── hero/
│   └── hero-main.webp
├── about/
│   └── about-main.webp
├── services/
│   ├── service-01.webp
│   └── service-02.webp
└── gallery/
    ├── gallery-01.webp
    └── gallery-02.webp
```

Cele cinci directoare oficiale sunt `brand`, `hero`, `about`, `services` și `gallery`. Nu se creează directoare alternative pentru același rol și nu se păstrează căi moștenite de la alte proiecte.

## Responsabilitatea directoarelor

| Director | Conținut permis |
|---|---|
| `brand` | Siglă, pictogramă de filă și imagine pentru distribuire socială |
| `hero` | Imaginea principală și alternativele aprobate pentru zona introductivă |
| `about` | Imagini pentru prezentarea organizației, spațiului sau echipei |
| `services` | Imagini asociate serviciilor reale |
| `gallery` | Imagini aprobate pentru galerie |

Un fișier se salvează în directorul corespunzător rolului său principal. Nu se folosesc directoare precum `client`, `misc`, `assets` sau numele nișei.

## Denumirea fișierelor

Numele folosesc litere mici, cifre și cratimă. Nu se folosesc spații, diacritice, liniuță de subliniere sau nume generice provenite direct de la cameră.

| Regulă | Corect | Incorect |
|---|---|---|
| Litere mici și cratimă | `hero-main.webp` | `Hero_Main.webp` |
| Numerotare cu două cifre | `gallery-01.webp` | `gallery-1.webp` |
| Rol clar | `service-inspection.webp` | `img-2034.webp` |
| Fără marcatori temporari | `about-workspace.webp` | `final-new-2.webp` |

Dacă un fișier este înlocuit fără schimbarea rolului, numele poate fi păstrat pentru a evita modificări inutile în configurație. Cache-ul platformei de publicare trebuie luat în considerare separat.

## Formate acceptate

| Tip | Format recomandat | Alternative acceptate | Utilizare |
|---|---|---|---|
| Fotografie | WebP | JPEG sau PNG | Zone vizuale, servicii și galerie |
| Siglă vectorială | SVG | PNG | Antet și subsol |
| Pictogramă de filă | SVG | ICO sau PNG | Filă de browser |
| Imagine socială | WebP | JPEG sau PNG | Metadate sociale |

Fișierele SVG se acceptă numai din surse de încredere și se verifică înainte de includere. Nu se păstrează în repository fișiere sursă de editare care nu sunt folosite de aplicație.

## Dimensiuni orientative

Dimensiunile de mai jos sunt puncte de pornire și pot fi ajustate în funcție de decuparea reală și de densitatea afișajului.

| Rol | Dimensiune orientativă | Raport orientativ |
|---|---|---|
| Imagine principală | `1920 × 1080` | `16:9` |
| Serviciu | `600 × 400` | `3:2` |
| Prezentare | `800 × 600` | `4:3` |
| Galerie | `800 × 600` | `4:3` |
| Imagine socială | `1200 × 630` | aproximativ `1.91:1` |

Sigla se păstrează în format vectorial când este disponibilă. Pentru o siglă raster se verifică lizibilitatea la dimensiunile efective din antet și subsol.

## Pregătirea fișierelor

Înainte de copiere, fiecare fișier este verificat pentru proveniență, drept de utilizare, conținut și necesitate. Metadatele sensibile sunt eliminate când este cazul, iar imaginile sunt redimensionate și comprimate fără degradare vizibilă.

| Verificare | Cerință |
|---|---|
| Proveniență | Sursa fișierului este cunoscută. |
| Drept de utilizare | Clientul sau titularul a aprobat utilizarea. |
| Relevanță | Imaginea reprezintă proiectul și secțiunea în care apare. |
| Confidențialitate | Nu sunt expuse persoane, documente sau date fără acord. |
| Calitate | Imaginea nu este pixelată, distorsionată sau comprimată excesiv. |
| Dimensiune | Fișierul nu este mai mare decât necesarul de afișare. |

## Referințe în configurație

Fișierele din `client/public/images/` sunt referite prin căi publice care încep cu `/images/`. Prefixul `client/public` nu apare în valoarea `src`.

```ts
export const siteClientConfig: DeepPartial<SiteConfig> = {
  company: {
    logoSrc: "/images/brand/logo.svg",
  },
  hero: {
    media: {
      src: "/images/hero/hero-main.webp",
      alt: "[descriere factuală aprobată]",
    },
  },
  about: {
    media: {
      src: "/images/about/about-main.webp",
      alt: "[descriere factuală aprobată]",
    },
  },
  gallery: {
    items: [
      {
        src: "/images/gallery/gallery-01.webp",
        alt: "[descriere factuală aprobată]",
      },
    ],
  },
  seo: {
    ogImage: "/images/brand/og-image.webp",
  },
};
```

Marcatorii dintre paranteze drepte nu sunt text publicabil. Ei trebuie înlocuiți cu descrieri reale sau proprietatea dependentă trebuie eliminată.

## Textul alternativ

Textul alternativ descrie concis conținutul și scopul relevant al imaginii. Nu adaugă informații care nu pot fi observate și nu transformă imaginea într-o afirmație comercială.

| Situație | Tratament |
|---|---|
| Imagine informativă | Se descrie concret subiectul relevant. |
| Imagine decorativă | Se folosește tratamentul decorativ permis de componentă. |
| Siglă | Se indică numele public aprobat al organizației, dacă este necesar. |
| Text vizibil în imagine | Se verifică dacă trebuie redat și în conținutul accesibil. |
| Persoană identificabilă | Se evită identificarea fără permisiune explicită. |

Sunt evitate formulările vagi precum „imagine”, „fotografie”, „poză” sau „substituent” atunci când acestea nu oferă informație utilă.

## Fișiere externe

Versiunea publicabilă folosește fișiere locale. Nu se păstrează legături directe către rețele de livrare ale unor terți, site-uri de stoc sau domenii controlate de alt client.

Un fișier găsit pe internet nu devine utilizabil doar pentru că poate fi descărcat. Licența, atribuirea și aprobarea trebuie stabilite înainte de copierea în repository.

## Separarea clienților

Fiecare proiect folosește propriul set de fișiere aprobate. Nu se copiază imagini din proiectul unui alt client și nu se păstrează fișiere demonstrative în versiunea finală.

La inițierea unui client nou, directoarele oficiale sunt golite de fișierele proiectului anterior, păstrând numai fișierele `.gitkeep` până la adăugarea materialelor aprobate.

## Flux operațional

| Pas | Acțiune |
|---|---|
| 1. Colectare | Se primesc fișierele și informațiile despre proveniență. |
| 2. Aprobare | Se confirmă dreptul de utilizare și selecția. |
| 3. Pregătire | Se redenumesc, redimensionează și comprimă fișierele. |
| 4. Organizare | Se copiază în directoarele oficiale. |
| 5. Referențiere | Se actualizează numai `site.client.ts`. |
| 6. Verificare | Se confirmă existența căilor și textele alternative. |
| 7. Validare | Se rulează verificarea TypeScript, compilarea și controlul vizual. |

## Listă de verificare media

- [ ] Toate fișierele provin din surse cunoscute și au drept de utilizare confirmat.
- [ ] Nu există materiale aparținând altui client.
- [ ] Sunt folosite numai directoarele `brand`, `hero`, `about`, `services` și `gallery`.
- [ ] Numele fișierelor respectă convenția cu litere mici și cratimă.
- [ ] Formatele sunt adecvate rolului și aplicației.
- [ ] Căile din configurație corespund exact fișierelor locale.
- [ ] Fiecare imagine informativă are un text alternativ factual și aprobat.
- [ ] Nu există marcatori temporari, imagini demonstrative sau legături externe.
- [ ] Fișierele au dimensiuni și compresie rezonabile.
- [ ] Imaginile sunt verificate pe ecrane înguste și late.
- [ ] `pnpm build` se încheie fără erori de referință.

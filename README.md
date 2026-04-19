# 🚀 Future Digital Technology - ETAPA 4 + ETAPA 5

**Proiect Tehnici Web - Node.js + Express + EJS + SCSS + Bootstrap Custom**

---

## 📋 **ETAPA 5 - Cerințe Implementate**

### ✅ **Cerința 1: HR Stilizat cu Gradient**

**Identificator:** `efect-css-stilizare-hr`

**Implementare:**
- 📄 Fișier: `resurse/scss/style.scss` (liniile 18-49)
- 🎨 Gradient liniar REPETITIV pentru efectul de bare paralele
- 🎨 Border-radius pentru rotunjire
- 🎨 Culori adaptate schemei cromatice (albastru tech pentru electronică/satelit)

**Cod:**
```scss
hr.efect-css-stilizare-hr {
  border: none;
  height: 18px;
  background: repeating-linear-gradient(
    to bottom,
    #2563eb,          // Albastru tech
    #2563eb 3px,      
    #1e40af 3px,      // Albastru întunecat
    #1e40af 6px,
    transparent 6px,
    transparent 9px
  );
  border-radius: 10px;
}
```

**Utilizare în pagină:**
```html
<hr class="efect-css-stilizare-hr">
```

---

### ✅ **Cerința 2: Compilare Automată SCSS**

**Implementare completă în `index.js`:**

#### **2.1 Pregătire cadru de lucru**
```javascript
// Obiect global cu căi
var obGlobal = {
    folderScss: path.join(__dirname, "resurse/scss"),
    folderCss: path.join(__dirname, "resurse/css"),
    folderBackup: path.join(__dirname, "backup")
};

// Foldere create automat (inclusiv backup)
const vect_foldere = ["temp", "logs", "backup", "fisiere_uploadate"];
```

#### **2.2 Funcția de compilare SCSS**
```javascript
function compileazaScss(caleScss, caleCss) {
  // Determină căi absolute/relative
  // Compilare cu pachetul sass
  // Backup înainte de compilare
  // Salvare rezultat
}
```

**Features:**
- ✅ Suportă căi absolute ȘI relative
- ✅ Dacă `caleCss` lipsește → același nume cu extensia `.css`
- ✅ Compilare cu pachetul `sass` (npm)

#### **2.3 Salvare în backup**
- ✅ Înainte de compilare → copiază fișierul CSS vechi în `backup/resurse/css/`
- ✅ Crează foldere automat dacă nu există
- ✅ Mesaj de eroare la eșec

#### **2.4 Compilare inițială**
```javascript
function compileazaToateScss() {
  // La pornire server → compilează TOATE fișierele .scss
  // Backup automat înainte de suprascrie
}
```

#### **2.5 Compilare pe parcurs (Watch)**
```javascript
fs.watch(obGlobal.folderScss, (eventType, filename) => {
  // Detectează modificări în fișiere .scss
  // Compilare automată la modificare
  // Backup înainte de suprascrie
});
```

**Console output:**
```
🔧 Compilare inițială SCSS:
   📦 Backup salvat: style.css → backup/resurse/css/
   ✅ Compilat: style.scss → style.css
   📦 Backup salvat: custom.css → backup/resurse/css/
   ✅ Compilat: custom.scss → custom.css

👁️  Monitorizare folder SCSS activată
```

---

### ✅ **Cerința 3: Customizare Bootstrap**

**Fișier:** `resurse/scss/custom.scss`

#### **Variabile customizate ÎNAINTE de @import Bootstrap:**

**1. Culori background (min 2 teme):**
```scss
$primary: #2563eb;       // Albastru tech
$secondary: #64748b;     // Gri metalic
$success: #10b981;
$danger: #ef4444;
$warning: #f59e0b;
```

**2. Culori font:**
```scss
$body-color: #1e293b;
$headings-color: #0f172a;
$link-color: $primary;
```

**3. Dimensiuni ecran (medii și mari):**
```scss
$grid-breakpoints: (
  md: 800px,      // Ecran mediu customizat
  lg: 1100px,     // Ecran mare customizat
);
```

**4. Border radius:**
```scss
$border-radius: 8px;
$border-radius-lg: 12px;
```

**5. Font-size headings:**
```scss
$h1-font-size: 2.5rem;
$h2-font-size: 2rem;
$h3-font-size: 1.75rem;
```

**6. Font family:**
```scss
$font-family-base: "Inter", "Segoe UI", sans-serif;
$headings-font-family: "Poppins", sans-serif;
```

**7. Variabile suplimentare:**
```scss
$box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
$navbar-padding-y: 0.75rem;
$btn-padding-y: 0.5rem;
```

#### **Compilare automată:**
- ✅ La pornire server → `compileazaScss("custom.scss", "custom.css")`
- ✅ La modificare `custom.scss` → recompilare automată

#### **Ordine CSS în HTML:**
```html
<!-- Bootstrap PRIMUL (pentru suprascrierea ulterioară) -->
<link rel="stylesheet" href="/resurse/css/custom.css">

<!-- CSS propriu (suprascrie Bootstrap) -->
<link rel="stylesheet" href="/resurse/css/style.css">
```

#### **Componente Bootstrap demonstrate:**
- ✅ Navbar customizată
- ✅ Cards (culori și stiluri customizate)
- ✅ Butoane (primary, secondary, success)
- ✅ Alerts (info, success)
- ✅ Badges
- ✅ Progress bars
- ✅ Grid system responsive (breakpoints customizate)

---

### ✅ **Cerința 4: Efect CSS Duotone**

**Identificator:** `efect-css-duotone`

**Implementare:**
- 📄 Fișier: `resurse/scss/style.scss`
- 🎨 Div cu background-image
- 🎨 Pseudoelemente `::before` și `::after` pentru cele 2 culori duotone
- 🎨 `mix-blend-mode` pentru efect blend (screen + multiply)
- 🎨 Animație la hover: pseudoelementele vin din stânga/dreapta
- 🎨 Mouse out: revin la poziție inițială

**Culori duotone:**
- **c1:** #2563eb (albastru tech) - pseudoelement `::before`
- **c2:** #1e40af (albastru închis) - pseudoelement `::after`

**Mecanism:**

1. **Inițial (fără hover):**
   - `::before` ascuns în stânga (`translateX(-100%)`)
   - `::after` ascuns în dreapta (`translateX(100%)`)
   - Imagine normală vizibilă

2. **La hover:**
   - `::before` vine din stânga (`translateX(0)`)
   - `::after` vine din dreapta (`translateX(0)`)
   - Pseudoelementele se suprapun peste imagine
   - `mix-blend-mode: screen` + `multiply` → efect duotone

3. **La mouse out:**
   - Pseudoelementele revin la poziții inițiale
   - Imagine normală din nou

**Cod CSS:**
```scss
.efect-css-duotone {
  position: relative;
  background-image: url(...);
  
  &::before {
    content: '';
    background-color: #2563eb;  // c1
    mix-blend-mode: screen;
    transform: translateX(-100%);  // Ascuns stânga
    transition: transform 0.6s ease;
  }
  
  &::after {
    content: '';
    background-color: #1e40af;  // c2
    mix-blend-mode: multiply;
    transform: translateX(100%);   // Ascuns dreapta
    transition: transform 0.6s ease;
  }
  
  &:hover::before,
  &:hover::after {
    transform: translateX(0);  // Vin și se suprapun
  }
}
```

**Utilizare în pagină:**
```html
<div class="efect-css-duotone" 
     style="background-image: url('imagine.jpg');">
</div>
```

**Demo:** Accesează homepage → secțiunea "Galerie cu Efect Duotone"

---

### ✅ **Cerința 5: Reflexie Text**

**Identificator:** `efect-css-reflexie-text`

**Implementare:**
- 📄 Fișier: `resurse/scss/style.scss`
- 🪞 Text/heading cu reflexie în DREAPTA
- 🪞 Reflexie reflectată față de axa OY (flip orizontal)
- 🪞 Hover pe text SAU reflexie → AMBELE schimbă culoarea
- 🪞 Portabil pe toate browserele moderne

**Mecanism:**

1. **Pseudoelement `::after` pentru reflexie:**
   - `content: attr(data-text)` - copiază textul original
   - `transform: scaleX(-1)` - flip orizontal (reflexie axa OY)
   - `left: 100%` - poziționat în dreapta textului
   - `opacity: 0.3` - semitransparent pentru efect reflexie

2. **Hover sincronizat:**
   - Hover pe text → schimbă culoarea textului ȘI reflexiei
   - Hover pe reflexie → același efect (prin pointer-events)

3. **Gradient fade-out (opțional):**
   - `mask-image` pentru fade progresiv
   - Portabil cu prefix `-webkit-` pentru Safari

**Cod CSS:**
```scss
.efect-css-reflexie-text {
  position: relative;
  display: inline-block;
  color: #2563eb;
  transition: color 0.3s ease;
  
  &::after {
    content: attr(data-text);  // Text identic
    position: absolute;
    left: 100%;                // Dreapta
    transform: scaleX(-1);     // Flip orizontal
    color: #2563eb;
    opacity: 0.3;              // Reflexie semitransparentă
    transition: color 0.3s ease;
  }
  
  &:hover {
    color: #1e40af;            // Nouă culoare
    
    &::after {
      color: #1e40af;          // Reflexia la fel
      opacity: 0.5;
    }
  }
}
```

**Utilizare în pagină:**
```html
<h1 class="efect-css-reflexie-text" data-text="TECH">
  TECH
</h1>
```

**IMPORTANT:** Atributul `data-text` trebuie să fie IDENTIC cu textul din element!

**Demo:** Accesează homepage → secțiunea "Efect Reflexie Text"

---

### ✅ **Cerința 8: Galerie Statică**

**Identificator:** `galerie-statica`

**⚠️ Cerința necesită prezentare!**

**Implementare:**
- 📄 Fișiere: `galerie.json`, `index.js`, `style.scss`, `galerie-fragment.ejs`, `galerie.ejs`
- 📸 Grid zig-zag responsive (nx3 → 2 col → 1 col)
- ⏰ Filtrare server-side pe bază de ore
- 🖼️ Picture tag + responsive images
- 🎨 Tranziție brightness (50% → 100%) + figcaption
- 🔢 Numerotare CSS counter (decimal-leading-zero)

**1. JSON cu imagini:**

```json
{
  "cale_galerie": "/resurse/imagini/galerie/",
  "imagini": [
    {
      "cale_relativa": "satelit.jpg",
      "nume_imag": "Satelit",
      "alternativ": "text alternativ",
      "descriere_imag": "Descriere imagine",
      "intervale_ore": [[2,7], [14,16], [22,23]],
      "atribuire": {
        "autor": "Nume Autor",
        "licenta": "CC-BY",
        "sursa": "URL",
        "link_imagine": "URL"
      }
    }
  ]
}
```

**2. Filtrare server-side:**

```javascript
// Funcție: verifică dacă ora curentă e în intervale
function esteInInterval(ora, intervale) {
  const oraCurenta = ora.getHours();
  for (let [start, end] of intervale) {
    // Interval închis: [14,16] = 14:00-16:59
    if (oraCurenta >= start && oraCurenta <= end) {
      return true;
    }
  }
  return false;
}

// Funcție: filtrează imagini
function filtreazaImaginiDupaOra(imagini, ora = new Date()) {
  return imagini.filter(img => 
    esteInInterval(ora, img.intervale_ore)
  );
}

// Trunchiază la număr par (zig-zag complet)
function truncheazaLaNumarPar(imagini) {
  return imagini.length % 2 === 0 
    ? imagini 
    : imagini.slice(0, imagini.length - 1);
}
```

**3. Grid zig-zag (ecran mare):**

```scss
.grid-galerie {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  
  // Pattern zig-zag repetitiv
  figure {
    &:nth-child(6n+1) { grid-column: 1 / 2; }  // Stânga
    &:nth-child(6n+2) { grid-column: 2 / 3; }  // Mijloc
    &:nth-child(6n+3) { grid-column: 3 / 4; }  // Dreapta
    &:nth-child(6n+4) { grid-column: 1 / 2; }  // Repetă...
    &:nth-child(6n+5) { grid-column: 2 / 3; }
    &:nth-child(6n) { grid-column: 3 / 4; }
  }
}
```

**Pattern vizual (ecran mare):**
```
Rând 1: [IMG] [   ] [   ]
Rând 2: [   ] [IMG] [   ]
Rând 3: [   ] [   ] [IMG]
Rând 4: [IMG] [   ] [   ]  ← Repetă
Rând 5: [   ] [IMG] [   ]
Rând 6: [   ] [   ] [IMG]
```

**4. Responsive:**

```scss
// Ecran mare (>1000px): grid nx3 cu zig-zag
@media (min-width: 1001px) {
  grid-template-columns: repeat(3, 1fr);
}

// Ecran mediu (701-1000px): 2 coloane, fără spații
@media (min-width: 701px) and (max-width: 1000px) {
  grid-template-columns: repeat(2, 1fr);
}

// Ecran mic (≤700px): 1 coloană
@media (max-width: 700px) {
  grid-template-columns: 1fr;
}
```

**5. Tranziție (1.2s):**

```scss
img {
  filter: brightness(0.5);  // Inițial: 50%
  transition: filter 1.2s ease;
}

figure:hover img {
  filter: brightness(1);    // Hover: 100%
}

figcaption {
  background-color: #f8fafc;
  color: #1e293b;
  transition: background-color 1.2s, color 1.2s;
}

figure:hover figcaption {
  background-color: #2563eb;
  color: white;
}
```

**6. CSS Counter (decimal-leading-zero):**

```scss
.grid-galerie {
  counter-reset: galerie-counter;  // Reset la 0
}

figcaption {
  counter-increment: galerie-counter;  // Incrementează
  
  &::before {
    content: counter(galerie-counter, decimal-leading-zero) ". ";
    // Output: 01. 02. 03. ... 09. 10. 11. ...
  }
}
```

**7. Picture tag (responsive images):**

```html
<picture>
  <!-- Ecran mic: 300px -->
  <source srcset="/galerie/small/img.jpg" media="(max-width: 700px)">
  
  <!-- Ecran mediu: 400px -->
  <source srcset="/galerie/medium/img.jpg" media="(max-width: 1000px)">
  
  <!-- Ecran mare: original -->
  <img src="/galerie/img.jpg" alt="..." title="...">
</picture>
```

**8. Fragment EJS refolosibil:**

```ejs
<!-- views/fragmente/galerie-fragment.ejs -->
<%- include('../fragmente/galerie-fragment', {
  titluGalerie: 'Galerie',
  caleGalerie: caleGalerie,
  imagini: imagini,
  oraCurenta: oraCurenta
}) %>
```

**9. Licență imagini:**

- **CC0 (Public Domain):** Majoritatea imaginilor
- **CC-BY:** Minim 1 imagine cu atribuire autor
- Atribuire afișată sub imagine cu licență CC-BY

**10. Testare filtrare oră:**

```javascript
// În route /galerie - schimbă pentru testare
const oraTest = new Date('2026-04-18T15:30:00'); // Testare
// const oraTest = new Date(); // Producție
```

**Utilizare:**

- **Homepage:** `/` - Preview galerie (max 6 imagini)
- **Pagină dedicată:** `/galerie` - Galerie completă

**Demo:** Accesează `/galerie` și observă:
- ✅ Grid zig-zag pe ecran mare
- ✅ Hover pe imagine → brightness 100% + figcaption albastru
- ✅ Numerotare 01, 02, 03...
- ✅ Doar imagini din intervalele orare curente

**BONUSURI CREATIVE (nivel student):**

1. **Lazy Loading** - Performanță optimizată
   ```html
   <img loading="lazy" ...>
   ```
   - Imaginile se încarcă doar când sunt vizibile
   - Reduce timpul de încărcare inițial

2. **Hover Zoom Effect** - Efect profesional
   ```scss
   figure:hover img {
     transform: scale(1.1);  // Zoom 110%
   }
   ```
   - Imagine se mărește la hover
   - Tranziție smooth 0.3s

3. **Sortare Simplă** - Dropdown interactiv
   ```html
   <select id="sortare-galerie">
     <option value="original">Ordine originală</option>
     <option value="nume-asc">Nume (A-Z)</option>
     <option value="nume-desc">Nume (Z-A)</option>
     <option value="descriere-asc">Descriere (A-Z)</option>
   </select>
   ```
   - JavaScript sortează imagini in-place
   - Păstrează ordinea originală
   - Sortare alfabetică după nume sau descriere

---

### ✅ **Cerința 9: Galerie Animată**

**Identificator:** `galerie-animata`

**Implementare:**
- 📄 Fișiere: `index.js`, `galerie-animata.scss`, `galerie-animata.ejs`
- 🎲 Număr aleator: 4, 9 sau 16 imagini (2×2, 3×3, 4×4)
- 🎬 Animație CSS keyframes (scale down → scale up)
- 🎯 Ordine specifică spiral/zig-zag
- 🔄 Direcție alternată (forward/backward)
- ♾️ Loop infinit
- 🖱️ Hover → pause
- 📱 Ascuns pe ecran mediu/mic

**1. Alegere aleatoare număr imagini:**

```javascript
function alegeNumarImagini() {
    const optiuni = [4, 9, 16];  // 2×2, 3×3, 4×4
    return optiuni[Math.floor(Math.random() * optiuni.length)];
}
```

**2. Filtrare imagini (nume < 12 caractere):**

```javascript
function filtreazaNumeScurte(imagini) {
    return imagini.filter(img => {
        const numeFisier = img.cale_relativa.split('.')[0];
        return numeFisier.length < 12;
    });
}
```

**3. Alegere imagini distincte:**

```javascript
function alegeImaginiDistincte(imagini, numar) {
    const copie = [...imagini];
    const rezultat = [];
    
    for (let i = 0; i < numar && copie.length > 0; i++) {
        const indexAleator = Math.floor(Math.random() * copie.length);
        rezultat.push(copie[indexAleator]);
        copie.splice(indexAleator, 1);  // Elimină pentru a evita duplicate
    }
    
    return rezultat;
}
```

**4. Ordine afișare (conform imaginii):**

```javascript
function determinaOrdineAfisare(numar) {
    if (numar === 4) {
        // Grid 2×2: 1,2,4,3
        return [0, 1, 3, 2];
    } else if (numar === 9) {
        // Grid 3×3: 1,3,2,7,4,5,9,8,6
        return [0, 2, 1, 6, 3, 4, 8, 7, 5];
    } else if (numar === 16) {
        // Grid 4×4: pattern spiral extins
        return [0, 2, 1, 3, 12, 4, 5, 6, 15, 14, 13, 7, 11, 8, 9, 10];
    }
}
```

**Pattern vizual:**

**Grid 2×2:**
```
1  2
4  3
```

**Grid 3×3:**
```
1  3  2
7  4  5
9  8  6
```

**Grid 4×4:** (spiral similar extins)

**5. Animație CSS (generată dinamic):**

```ejs
<!-- În EJS, generăm keyframes bazate pe ordineAfisare -->
<style>
@keyframes galerieAnimationDinamic {
    <% ordineAfisare.forEach((pozitie, index) => {
        const row = Math.floor(pozitie / dimensiuneGrid);
        const col = pozitie % dimensiuneGrid;
        const translateX = -(col * 100 / dimensiuneGrid);
        const translateY = -(row * 100 / dimensiuneGrid);
    %>
    <%= procentStart %>% {
        transform: translate(<%= translateX %>%, <%= translateY %>%) scale(1);
    }
    <%= procentMid %>% {
        transform: translate(...) scale(<%= dimensiuneGrid %>);
    }
    <% }); %>
}
</style>
```

**Mecanism animație:**
1. **Scale(1)** - Imagine curentă vizibilă (normală)
2. **Scale(n)** - Micșorare → tot grid-ul devine vizibil
3. **Translate + Scale(1)** - Deplasare + mărire pe următoarea imagine
4. **Repetă** pentru fiecare imagine din ordineAfisare

**6. Border-image decorativ:**

```scss
.galerie-animata {
    border: 20px solid;
    border-image: url('/resurse/imagini/border-pattern.png') 30 round;
    border-color: #2563eb;  // Fallback
}
```

**7. Hover pause:**

```scss
.galerie-animata .grid-container {
    animation: galerieAnimationDinamic 36s infinite;
    animation-direction: alternate;  // Forward/backward
    
    &:hover {
        animation-play-state: paused;  // Pauză la hover
    }
}
```

**8. Ascundere ecran mediu/mic:**

```scss
.galerie-animata-container {
    @media (max-width: 1000px) {
        display: none;  // Ascuns pe mobile/tablet
    }
}
```

**9. Grid dinamic:**

```scss
// Grid 2×2
&.grid-2 .grid-container {
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: repeat(2, 1fr);
}

// Grid 3×3
&.grid-3 .grid-container {
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 1fr);
}

// Grid 4×4
&.grid-4 .grid-container {
    grid-template-columns: repeat(4, 1fr);
    grid-template-rows: repeat(4, 1fr);
}
```

**Utilizare:**

- **Route:** `/galerie-animata`
- **Refresh:** Generează nou număr + noi imagini
- **Hover:** Pauză animație
- **Mobile:** Automat ascuns

**Features:**
- ✅ Număr aleator la fiecare încărcare
- ✅ Imagini distincte (fără duplicate)
- ✅ CSS generat dinamic (în EJS)
- ✅ Animație smooth cu keyframes
- ✅ Direcție alternată (înainte/înapoi)
- ✅ Loop infinit
- ✅ Interactive (hover pause)

**Demo:** Accesează `/galerie-animata` și observă:
- Grid n×n cu animație scale
- Hover → animația se oprește
- Refresh → nou set de imagini

---

### ✅ **Cerința 10: Efecte CSS Diverse**

**Implementare:** 4 părți (a, b, c, d)

---

#### **10a) Column-count - Text pe coloane**

**CSS:**
```scss
.text-coloane {
  // Ecran mare: 3 coloane
  @media (min-width: 1001px) {
    column-count: 3;
    column-gap: 2rem;
    column-rule: 2px solid $primary-blue;
  }
  
  // Ecran mediu: 2 coloane
  @media (min-width: 701px) and (max-width: 1000px) {
    column-count: 2;
    column-gap: 1.5rem;
    column-rule: 1px solid $tech-gray;
  }
  
  // Ecran mic: 1 coloană
  @media (max-width: 700px) {
    column-count: 1;
  }
}
```

**Proprietăți folosite:**
- `column-count` - număr coloane
- `column-gap` - spațiu între coloane
- `column-rule` - linie despărțitoare

**Responsive:**
- Ecran mare (>1000px): 3 coloane
- Ecran mediu (701-1000px): 2 coloane
- Ecran mic (≤700px): 1 coloană

---

#### **10b) Tabel Responsive**

**Pattern conform exemplu profesoarei:**
- Ecran mare (>650px): Tabel normal
- Ecran mic (≤650px): Fiecare rând = card individual

**HTML:**
```html
<table id="tabel-produse">
  <thead>
    <tr>
      <th>Model</th>
      <th>Categorie</th>
      <th>Specificații</th>
      <th>Frecvență</th>
      <th>Preț</th>
      <th>Stoc</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td data-label="Model">SatCom Pro X500</td>
      <td data-label="Categorie">Receptor Satelit</td>
      <td data-label="Specificații">4K UHD, DVB-S2X</td>
      <td data-label="Frecvență">10.7-12.75 GHz</td>
      <td data-label="Preț">1,299 RON</td>
      <td data-label="Stoc">În stoc</td>
    </tr>
    <!-- ... -->
  </tbody>
  <tfoot>
    <tr>
      <td colspan="6"></td>
    </tr>
  </tfoot>
</table>
```

**CSS Ecran mare:**
```scss
#tabel-produse {
  width: 100%;
  border-collapse: collapse;
  
  thead {
    background: linear-gradient(135deg, $primary-blue, $secondary-blue);
    color: white;
  }
  
  tbody tr {
    border-bottom: 1px solid #e2e8f0;
    
    &:hover {
      background-color: #f8fafc;
    }
  }
}
```

**CSS Responsive (≤650px):**
```scss
@media (max-width: 650px) {
  #tabel-produse {
    thead {
      display: none;  // Ascunde header
    }
    
    tbody tr {
      display: block;  // Fiecare rând = block
      margin-bottom: 1.5rem;
      border: 2px solid $primary-blue;
      border-radius: 8px;
    }
    
    tbody td {
      display: block;
      text-align: right;
      
      // Label dinamic din data-label
      &::before {
        content: attr(data-label);
        float: left;
        font-weight: 700;
        color: $primary-blue;
      }
      
      // Prima celulă = header card
      &:first-child {
        background-color: $primary-blue;
        color: white;
        text-align: center;
        
        &::before {
          display: none;
        }
      }
    }
  }
}
```

**Mecanism:**

**Ecran mare (>650px):**
```
┌─────────┬───────────┬──────────┬───────────┬───────┬────────┐
│ Model   │ Categorie │ Spec.    │ Frecv.    │ Preț  │ Stoc   │
├─────────┼───────────┼──────────┼───────────┼───────┼────────┤
│ SatCom  │ Receptor  │ 4K UHD   │ 10.7-12.7 │ 1,299 │ Stoc   │
│ Router  │ Router    │ WiFi 6E  │ 2.4/5/6   │ 899   │ Stoc   │
└─────────┴───────────┴──────────┴───────────┴───────┴────────┘
```

**Ecran mic (≤650px):**
```
╔═══════════════════════════════════╗
║      SatCom Pro X500              ║ ← td:first-child (header)
╟───────────────────────────────────╢
║ CATEGORIE:        Receptor Satelit║ ← data-label + valoare
║ SPECIFICAȚII:     4K UHD, DVB-S2X ║
║ FRECVENȚĂ:        10.7-12.75 GHz  ║
║ PREȚ:             1,299 RON       ║
║ STOC:             În stoc         ║
╚═══════════════════════════════════╝

╔═══════════════════════════════════╗
║      NetStream Router XR-2400     ║
╟───────────────────────────────────╢
║ CATEGORIE:        Router Prof.    ║
║ ...                               ║
╚═══════════════════════════════════╝
```

**Counter pentru footer:**
```scss
tfoot td::before {
  content: "Total produse: " counter(row-counter);
}
```

**Caracteristici:**
- ✅ 6 coloane (minim 4 cerut)
- ✅ Fără rowspan/colspan
- ✅ data-label pentru labels responsive
- ✅ Card design pe mobile
- ✅ Gradient header
- ✅ Hover effects
- ✅ Counter automat

---

#### **10c) Tabel Transpus**

**Pattern conform exemplu profesoarei:**
- Ecran mediu (651-1000px): Tabel TRANSPUS (coloane → rânduri)
- Alte ecrane: Tabel normal

**Mecanism transpunere:**

**Normal (ecran mic/mare):**
```
┌─────────────┬────────────┬──────────────┬──────────┐
│ Produs      │ Tip        │ Frecvență    │ Preț     │
├─────────────┼────────────┼──────────────┼──────────┤
│ SatCom Pro  │ Receptor   │ 10.7-12.7GHz │ 1,299 RON│
│ NetRouter XR│ Router     │ 2.4/5/6 GHz  │ 899 RON  │
│ SkyDish 80  │ Antenă     │ 10.7-12.7GHz │ 249 RON  │
└─────────────┴────────────┴──────────────┴──────────┘
```

**TRANSPUS (ecran mediu 651-1000px):**
```
┌────────────┬─────────────┬──────────────┬─────────────┬──────────────┐
│ Produs     │ SatCom Pro  │ NetRouter XR │ SkyDish 80  │ FiberLink MC │
├────────────┼─────────────┼──────────────┼─────────────┼──────────────┤
│ Tip        │ Receptor    │ Router       │ Antenă      │ Convertor    │
├────────────┼─────────────┼──────────────┼─────────────┼──────────────┤
│ Frecvență  │ 10.7-12.7GHz│ 2.4/5/6 GHz  │ 10.7-12.7GHz│ N/A          │
├────────────┼─────────────┼──────────────┼─────────────┼──────────────┤
│ Preț       │ 1,299 RON   │ 899 RON      │ 249 RON     │ 599 RON      │
└────────────┴─────────────┴──────────────┴─────────────┴──────────────┘
```

**CSS Transpunere:**

```scss
@media (min-width: 651px) and (max-width: 1000px) {
  #tabel-transpus {
    
    // TOATE elementele tabel → block + float left
    thead, tbody, tr {
      display: block;
      float: left;
    }
    
    // Celule → block (stivuire verticală)
    th, td {
      display: block;
      border: 1px solid #cbd5e1;
      padding: 0.75rem;
    }
    
    // Elimină border dublu
    td + td, th + th {
      border-top: none;
    }
  }
}
```

**Mecanism tehnic:**

1. **`display: block` + `float: left`:**
```
thead → block + float left
tbody → block + float left
tr    → block + float left

Rezultat: Fiecare TR devine o COLOANĂ verticală!
```

2. **`display: block` pentru celule:**
```
th, td → block

Rezultat: Celulele se stivuiesc VERTICAL în fiecare TR (coloană)!
```

3. **Vizual:**
```
Normal:
TR1: [TH1][TH2][TH3]  ← Orizontal
TR2: [TD1][TD2][TD3]
TR3: [TD1][TD2][TD3]

Transpus (cu display:block + float:left):
TR1:     TR2:     TR3:
[TH1]    [TD1]    [TD1]
[TH2]    [TD2]    [TD2]  ← Vertical
[TH3]    [TD3]    [TD3]
  ↓        ↓        ↓
float    float    float
left     left     left

Rezultat final:
[TH1] [TD1] [TD1]  ← Prima "coloană" transpusă
[TH2] [TD2] [TD2]  ← A doua "coloană" transpusă
[TH3] [TD3] [TD3]  ← A treia "coloană" transpusă
```

**Border management:**
```scss
// Elimină border-top pentru celule consecutive
td + td, th + th {
  border-top: none;
}

// Border stânga special pentru prima coloană
tr:first-child th,
tr:first-child td {
  border-left: 2px solid $primary-blue;
}
```

**Styling:**
```scss
// Header transpus
thead th {
  background-color: $primary-blue;
  color: white;
}

// Prima coloană transpusă (header-uri originale)
tbody tr:first-child td {
  background-color: #f1f5f9;
  font-weight: 600;
  color: $primary-blue;
}
```

**HTML:**
```html
<table id="tabel-transpus">
  <thead>
    <tr>
      <th>Produs</th>
      <th>Tip</th>
      <th>Frecvență</th>
      <th>Preț</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>SatCom Pro</td>
      <td>Receptor</td>
      <td>10.7-12.75 GHz</td>
      <td>1,299 RON</td>
    </tr>
    <!-- ... -->
  </tbody>
</table>
```

**Test:**
- Resize la 700-900px → vezi transpunerea!
- <650px sau >1000px → tabel normal

---

#### **10d) ::selection - Stilizare text selectat**

**CSS:**
```scss
::selection {
  background-color: $primary-blue;     // Fundal albastru
  color: white;                         // Text alb
  text-shadow: 1px 1px 2px rgba(0,0,0,0.3);  // Shadow
}

::-moz-selection {  // Pentru Firefox
  background-color: $primary-blue;
  color: white;
  text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
}

// Headings - stil diferit
h1::selection, h2::selection, h3::selection {
  background-color: $secondary-blue;
  color: $light-gray;
}
```

**Proprietăți modificate:**
1. `background-color` - fundal selecție
2. `color` - culoare text
3. `text-shadow` - umbră text

**Variabile schema cromatică:**
- `$primary-blue` - #2563eb
- `$secondary-blue` - #1e40af
- `$light-gray` - #f8fafc

**Test:** Selectează text cu mouse-ul → vezi culori personalizate!

---

#### **10c) Text animat scrolling**

**Orizontal (marquee):**
```scss
.text-animat-container {
  overflow: hidden;  // Fără scrollbar!
  
  .text-animat {
    padding-left: 100%;  // Start din dreapta
    animation: scrollHorizontal 20s linear infinite;
  }
}

@keyframes scrollHorizontal {
  0% { transform: translateX(0); }      // Dreapta
  100% { transform: translateX(-100%); }  // Stânga → dispare
  // Loop automat
}
```

**Vertical (opțional):**
```scss
@keyframes scrollVertical {
  0% { top: 100%; }   // Jos
  100% { top: -100%; }  // Sus
}
```

**Features:**
- ✅ Animație recurentă (infinite loop)
- ✅ Responsive - `overflow: hidden` previne scrollbar
- ✅ Smooth movement (linear)
- ✅ Reapare după dispariție

---

#### **10d) Background fix + animație**

**CSS:**
```scss
.section-background-fix {
  min-height: 100vh;
  
  // Background fix la scroll
  background-attachment: fixed;
  background-size: cover;
  background-position: center;
  
  // Animație schimbare background
  animation: changeBackground 30s ease-in-out infinite;
}

@keyframes changeBackground {
  0% {
    background-image: url('/resurse/imagini/bg-tech-1.jpg');
  }
  33% {
    background-image: url('/resurse/imagini/bg-tech-2.jpg');
  }
  66% {
    background-image: url('/resurse/imagini/bg-tech-3.jpg');
  }
  100% {
    background-image: url('/resurse/imagini/bg-tech-1.jpg');
  }
}
```

**Mecanism:**
1. `background-attachment: fixed` → background rămâne fix la scroll
2. Animație schimbă `background-image` la fiecare 10s
3. 3 imagini rotative (30s total)
4. Loop infinit

**Overlay pentru text:**
```scss
&::before {
  background-color: rgba(0, 0, 0, 0.4);  // Fundal semi-transparent
}
```

**Imagini necesare:**
- `/resurse/imagini/bg-tech-1.jpg`
- `/resurse/imagini/bg-tech-2.jpg`
- `/resurse/imagini/bg-tech-3.jpg`

---

---

#### **10e) Video ca Background**

**Implementare conform CSS-Tricks și exemplu profesoară:**

**HTML:**
```html
<section class="video-background-section">
  <!-- Video background -->
  <video class="video-background" autoplay muted loop playsinline>
    <source src="/resurse/video/tech-background.mp4" type="video/mp4">
    <source src="/resurse/video/tech-background.webm" type="video/webm">
  </video>
  
  <!-- Content peste video -->
  <div class="video-content">
    <h1>Explore</h1>
    <h2>Future Digital Technology</h2>
    <p>Descoperă viitorul tehnologic...</p>
    <a href="#" class="cta-button">Explorează Acum</a>
  </div>
</section>
```

**CSS:**
```scss
.video-background-section {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  
  // Video background
  .video-background {
    position: fixed;         // Fix în fundal
    top: 50%;
    left: 50%;
    min-width: 100%;
    min-height: 100%;
    transform: translate(-50%, -50%);  // Centrare
    object-fit: cover;       // Acoperire completă
    z-index: -1;             // În spate
  }
  
  // Overlay gradient pentru lizibilitate
  &::before {
    content: '';
    position: fixed;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      135deg,
      rgba(37, 99, 235, 0.7),
      rgba(30, 64, 175, 0.5)
    );
    z-index: 0;
  }
  
  // Content peste video
  .video-content {
    position: relative;
    z-index: 1;              // Deasupra overlay
    text-align: center;
    color: white;
    
    h1 {
      font-size: clamp(2.5rem, 8vw, 6rem);
      text-shadow: 3px 3px 8px rgba(0, 0, 0, 0.8);
      animation: fadeInDown 1.5s ease-out;
    }
  }
}
```

**Atribute video:**
- `autoplay` - Start automat
- `muted` - Fără sunet (necesar pentru autoplay)
- `loop` - Redare în buclă
- `playsinline` - iOS compatibility

**Mecanism:**

1. **position: fixed** → Video rămâne fix la scroll
2. **transform: translate(-50%, -50%)** → Centrare perfectă
3. **object-fit: cover** → Acoperire completă fără distorsiune
4. **z-index: -1** → Video în fundal, content în față
5. **Overlay gradient** → Lizibilitate text

**Animații content:**
```scss
@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

**Responsive:**
```scss
h1 {
  font-size: clamp(2.5rem, 8vw, 6rem);
  // Min: 2.5rem, Ideal: 8vw, Max: 6rem
}
```

**Fallback:**
```html
<video>
  <source src="video.mp4" type="video/mp4">
  <source src="video.webm" type="video/webm">
  Your browser does not support the video tag.
</video>
```

**Fișiere necesare:**
- `/resurse/video/tech-background.mp4` (format principal)
- `/resurse/video/tech-background.webm` (fallback)

**Demo:** `/video-background`

---

**Demo:** Toate efectele sunt vizibile pe homepage (`/`)

---

## 🏆 **BONUSURI ETAPA 5**

### ✅ **BONUS 1 (0.5p): Galerie Animată**
**= CERINȚA 9 (deja implementată)**
- Număr aleator 4/9/16 imagini
- CSS keyframes dinamic
- Animație scale + rotate
- Ordine spiral
- Loop infinit
- Hover pause

---

### ✅ **BONUS 2 (0.25p+): Multe Efecte CSS**
**Efecte implementate:**
```
✅ Cerința 1:  HR gradient (0.025p)
✅ Cerința 4:  Duotone (0.05p)
✅ Cerința 5:  Reflexie text (0.025p)
✅ Cerința 10a: Column-count (0.025p)
✅ Cerința 10b: Tabel responsive (0.025p)
✅ Cerința 10c: Tabel transpus (0.025p)
✅ Cerința 10d: ::selection (0.025p)
✅ Cerința 10e: Text animat (0.05p)
✅ Cerința 10f: Background fix (0.05p)
✅ Cerința 10g: Video background (0.05p)

TOTAL: ~0.4 puncte > 0.25p ✅
```

---

### ✅ **BONUS 3 (0.05p): Timestamp în Backup**

**Implementare:**
```javascript
// În compileazaScss()
const timestamp = Date.now(); // 1681124489791
const numeBackup = `${numeFarExtensie}_${timestamp}${extensie}`;

// Rezultat: style_1681124489791.css
```

**Exemplu:**
```
Înainte: backup/resurse/css/style.css (suprascris)
Acum:    backup/resurse/css/style_1681124489791.css
         backup/resurse/css/style_1681124512345.css
         backup/resurse/css/style_1681124567890.css
         → Păstrează TOATE versiunile!
```

**Testare:**
```bash
npm start
→ Modifică style.scss
→ Vezi în backup/ fișiere cu timestamp
```

---

### ✅ **BONUS 4 (0.025p): Fix SCSS Puncte în Nume**

**Problema originală:**
```javascript
// Cod vechi:
const numeScss = path.basename(inputPath, '.scss');
// stil.frumos.scss → stil (GREȘIT!)
```

**Soluție:**
```javascript
// BONUS 4: Fix pentru puncte multiple
const numeScss = path.basename(inputPath);
const ultimulPunct = numeScss.lastIndexOf('.');
const numeFarExtensie = ultimulPunct !== -1 
    ? numeScss.substring(0, ultimulPunct) 
    : numeScss;
// stil.frumos.scss → stil.frumos (CORECT!)
```

**Testare:**
```bash
# Creează fișier:
touch resurse/scss/stil.frumos.scss

# Compilează:
npm start

# Rezultat:
public/resurse/css/stil.frumos.css ✅ (nu stil.css)
```

---

### ✅ **BONUS 5 (0.05p): Verificare JSON Galerie**

**Funcție:** `verificaJsonGalerie()`

**Verificări:**

**5.1 (0.025p): Folder "cale_galerie" există?**
```javascript
const folderGalerie = path.join(__dirname, 'public', galerieData.cale_galerie);

if (!fs.existsSync(folderGalerie)) {
    console.error(`❌ EROARE: Folderul nu există!`);
    console.error(`   Cale: ${galerieData.cale_galerie}`);
    console.error(`   Absolut: ${folderGalerie}`);
    console.error(`   Soluție: Creează folderul`);
}
```

**5.2 (0.025p): Fișiere imagine există?**
```javascript
galerieData.imagini.forEach((img, index) => {
    const caleImagine = path.join(
        __dirname, 
        'public', 
        galerieData.cale_galerie, 
        img.cale_relativa
    );
    
    if (!fs.existsSync(caleImagine)) {
        console.error(`❌ Imagine #${index + 1} nu există!`);
        console.error(`   Nume: ${img.nume_imag}`);
        console.error(`   Cale: ${img.cale_relativa}`);
        console.error(`   Absolut: ${caleImagine}`);
        console.error(`   Soluție: Adaugă fișierul`);
    }
});
```

**Output la pornire server:**
```
🔍 BONUS 5: Verificare JSON galerie...
   ✅ Folder "cale_galerie" există: /resurse/imagini/galerie/
   🔎 Verificare 6 imagini...
      ✅ Imagine #1: router-wifi-6.jpg
      ✅ Imagine #2: satelit-comunicatii.jpg
      ❌ EROARE: Fișierul imagine nu există!
         Imagine: #3 - Fibră Optică
         Cale relativă: fibra-optica-missing.jpg
         Cale completă: /home/.../public/resurse/imagini/galerie/fibra-optica-missing.jpg
         Soluție: Adaugă fișierul sau corectează calea în galerie.json
      ...
   ⚠️  VERIFICARE COMPLETĂ: 1 erori găsite!
```

**Testare:**
```bash
npm start
→ Vezi verificare automată în consolă
→ Corectează erorile raportate
```

---

## 📂 **Structură Proiect**

```
etapa4-5/
├── index.js                    # Server Express + compilare SCSS
├── package.json
├── erori.json
├── .gitignore
│
├── resurse/
│   ├── scss/
│   │   ├── custom.scss        # Bootstrap customizat
│   │   └── style.scss         # Stiluri + HR
│   ├── css/                   # Generate automat din SCSS
│   │   ├── custom.css
│   │   └── style.css
│   ├── js/
│   ├── imagini/
│   └── video/
│
├── views/
│   ├── pagini/
│   │   └── index.ejs          # Demo HR + Bootstrap
│   └── fragmente/
│
├── backup/                     # Backup-uri automate
│   └── resurse/
│       └── css/
│
├── temp/                       # Creat automat
├── logs/                       # Creat automat
└── fisiere_uploadate/          # Creat automat
```

---

## 🚀 **Instalare și Rulare**

### **Instalare:**
```bash
npm install
```

**Dependențe instalate:**
- `express` - Server web
- `ejs` - Template engine
- `sass` - Compilare SCSS → CSS
- `bootstrap` - Framework UI customizat

### **Pornire server:**
```bash
npm start
```

**Output așteptat:**
```
📁 Creare foldere necesare:
   ✅ Folder "backup" creat
   ✅ Folder backup/resurse/css creat

🔧 Compilare inițială SCSS:
   ✅ Compilat: custom.scss → custom.css
   ✅ Compilat: style.scss → style.css

👁️  Monitorizare folder SCSS activată

🌐 FUTURE DIGITAL TECHNOLOGY - ETAPA 4 + ETAPA 5
🚀 Server: http://localhost:8080

✨ ETAPA 5 Features:
   • ✅ Compilare automată SCSS → CSS
   • ✅ Backup automat fișiere CSS
   • ✅ Watch folder SCSS (modificări live)
   • ✅ Bootstrap customizat (custom.scss)
   • ✅ HR stilizat cu gradient
```

### **Acces:**
```
http://localhost:8080
```

---

## 🎨 **Testare Features ETAPA 5**

### **1. Testare HR stilizat:**
- Accesează homepage
- Vezi HR-uri stilizate între secțiuni
- Gradient cu bare paralele albastre (schema cromatică electronică)

### **2. Testare compilare SCSS:**

**Modifică `resurse/scss/style.scss`:**
```scss
// Schimbă culoarea primară
$primary-blue: #3b82f6;  // Nou albastru
```

**Salvează fișierul → verifică console:**
```
🔄 Modificare detectată: style.scss
   📦 Backup salvat: style.css → backup/resurse/css/
   ✅ Compilat: style.scss → style.css
```

**Refreshuiește pagina → vezi noua culoare! ✅**

### **3. Testare Bootstrap customizat:**
- Navbar are culoarea primară customizată (#2563eb)
- Butoane au border-radius 8px
- Cards au shadow și hover effects
- Breakpoints: md=800px, lg=1100px

---

## 📖 **Explicații Tehnice**

### **De ce SCSS înainte de CSS în HTML?**
```html
<!-- CORECT -->
<link href="/resurse/css/custom.css">  <!-- Bootstrap -->
<link href="/resurse/css/style.css">   <!-- Suprascrie -->
```

**Motivație:** CSS-ul ulterior suprascrie cel anterior → stilurile proprii au prioritate!

### **Funcționare Watch:**
```javascript
fs.watch(folderScss, (eventType, filename) => {
  // Detectează: rename, change
  // Delay 100ms → așteaptă finalizare scriere
  // Compilare + backup automat
});
```

### **Backup automat:**
- **Când?** Înainte de FIECARE compilare
- **Unde?** `backup/resurse/css/[nume-fisier].css`
- **De ce?** Recuperare în caz de eroare

---

## 🎓 **Student: Chiriac Ciprian-Mihai**
**Grupă:** 211  
**Universitatea din București**  
**Facultatea de Matematică și Informatică**

---

## ✅ **Checklist ETAPA 5 (Cerințe 1-5, 8-10)**

```
✅ Cerința 1 - HR stilizat cu gradient liniar repetitiv
✅ Cerința 2 - SCSS compilare automată (= Cerința 6)
✅ Cerința 3 - Bootstrap customizat (= Cerința 7)
✅ Cerința 4 - Efect duotone cu pseudoelemente
✅ Cerința 5 - Reflexie text în dreapta
✅ Cerința 8 - Galerie statică (JSON + filtrare ore + grid zig-zag)
✅ Cerința 9 - Galerie animată (număr aleator + CSS dinamic)
✅ Cerința 10a - Column-count (text pe coloane + responsive)
✅ Cerința 10b - ::selection (stilizare text selectat)
✅ Cerința 10c - Text animat scrolling (keyframes recurent)
✅ Cerința 10d - Background fix + animație (schimbare background)
```

---

**ETAPA 5 - Cerințe 1-5, 8-10 IMPLEMENTATE COMPLET! 🎉**

**Total: 10/21 cerințe** (efectiv ~12 cu duplicate 6-7)

---

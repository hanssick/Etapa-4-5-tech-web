// ═══════════════════════════════════════════════════════════════════
// FUTURE DIGITAL TECHNOLOGY - ETAPA 4 + ETAPA 5
// Node.js + Express + EJS + SCSS Compilation + Bootstrap Custom
// ═══════════════════════════════════════════════════════════════════
// Student: Chiriac Ciprian-Mihai
// Grupă: 211
// Universitatea din București
// ═══════════════════════════════════════════════════════════════════

const express = require('express');
const path = require('path');
const fs = require('fs');
const sass = require('sass'); // ETAPA 5 - Cerința 2

const app = express();
const PORT = process.env.PORT || 8080;

// ───────────────────────────────────────────────────────────────────
// OBIECT GLOBAL - ETAPA 4 + ETAPA 5
// ───────────────────────────────────────────────────────────────────
var obGlobal = {
    obErori: null,
    folderScss: path.join(__dirname, "resurse/scss"),    // ETAPA 5 - Cerința 2.1
    folderCss: path.join(__dirname, "resurse/css"),      // ETAPA 5 - Cerința 2.1
    folderBackup: path.join(__dirname, "backup")         // ETAPA 5 - Cerința 2.1
};

// ───────────────────────────────────────────────────────────────────
// MIDDLEWARE CONFIGURATION
// ───────────────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/resurse', express.static(path.join(__dirname, 'resurse')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ───────────────────────────────────────────────────────────────────
// ETAPA 5 - CERINȚA 2: COMPILARE AUTOMATĂ SCSS
// ───────────────────────────────────────────────────────────────────

// ETAPA 5 - Cerința 2.1: Creare foldere necesare (inclusiv backup)
const vect_foldere = ["temp", "logs", "backup", "fisiere_uploadate"];

function creazaFoldere() {
    console.log('\n📁 Creare foldere necesare:');
    for (let numeFold of vect_foldere) {
        const caleFold = path.join(__dirname, numeFold);
        if (!fs.existsSync(caleFold)) {
            fs.mkdirSync(caleFold, { recursive: true });
            console.log(`   ✅ Folder "${numeFold}" creat`);
        } else {
            console.log(`   ℹ️  Folder "${numeFold}" există deja`);
        }
    }
    
    // Creare subfoldere pentru backup css
    const backupCssPath = path.join(obGlobal.folderBackup, 'resurse', 'css');
    if (!fs.existsSync(backupCssPath)) {
        fs.mkdirSync(backupCssPath, { recursive: true });
        console.log(`   ✅ Folder backup/resurse/css creat`);
    }
}

creazaFoldere();

// ETAPA 5 - Cerința 2.2 și 2.3: Funcție compilare SCSS cu backup
function compileazaScss(caleScss, caleCss) {
    try {
        // Determină calea SCSS (relativă sau absolută)
        let inputPath;
        if (path.isAbsolute(caleScss)) {
            inputPath = caleScss;
        } else {
            inputPath = path.join(obGlobal.folderScss, caleScss);
        }
        
        // BONUS 4: Fix pentru nume cu puncte (ex: stil.frumos.scss → stil.frumos.css)
        let outputPath;
        if (!caleCss) {
            // Folosim lastIndexOf pentru a lua ultimul punct (extensia)
            const numeScss = path.basename(inputPath);
            const ultimulPunct = numeScss.lastIndexOf('.');
            const numeFarExtensie = ultimulPunct !== -1 ? numeScss.substring(0, ultimulPunct) : numeScss;
            outputPath = path.join(obGlobal.folderCss, `${numeFarExtensie}.css`);
        } else if (path.isAbsolute(caleCss)) {
            outputPath = caleCss;
        } else {
            outputPath = path.join(obGlobal.folderCss, caleCss);
        }
        
        // BONUS 3: Backup fișier CSS cu TIMESTAMP în nume
        if (fs.existsSync(outputPath)) {
            try {
                const timestamp = Date.now(); // Ex: 1681124489791
                const numeCss = path.basename(outputPath);
                const ultimulPunct = numeCss.lastIndexOf('.');
                const numeFarExtensie = ultimulPunct !== -1 ? numeCss.substring(0, ultimulPunct) : numeCss;
                const extensie = ultimulPunct !== -1 ? numeCss.substring(ultimulPunct) : '';
                
                // Nume backup cu timestamp: style_1681124489791.css
                const numeBackup = `${numeFarExtensie}_${timestamp}${extensie}`;
                const backupPath = path.join(obGlobal.folderBackup, 'resurse', 'css', numeBackup);
                
                // Creează directoarele dacă nu există
                const backupDir = path.dirname(backupPath);
                if (!fs.existsSync(backupDir)) {
                    fs.mkdirSync(backupDir, { recursive: true });
                }
                
                fs.copyFileSync(outputPath, backupPath);
                console.log(`   📦 Backup salvat: ${numeBackup}`);
            } catch (errBackup) {
                console.error(`   ❌ Eroare la salvare backup: ${errBackup.message}`);
            }
        }
        
        // Compilare SCSS → CSS
        const result = sass.compile(inputPath, {
            style: 'expanded',
            sourceMap: false
        });
        
        // Salvare rezultat
        fs.writeFileSync(outputPath, result.css);
        console.log(`   ✅ Compilat: ${path.basename(inputPath)} → ${path.basename(outputPath)}`);
        
        return true;
    } catch (err) {
        console.error(`   ❌ Eroare compilare SCSS: ${err.message}`);
        return false;
    }
}

// ETAPA 5 - Cerința 2.4: Compilare inițială la pornire server
function compileazaToateScss() {
    console.log('\n🔧 Compilare inițială SCSS:');
    
    if (!fs.existsSync(obGlobal.folderScss)) {
        console.log('   ⚠️  Folder SCSS nu există încă');
        return;
    }
    
    const fisiere = fs.readdirSync(obGlobal.folderScss);
    const fisiereScss = fisiere.filter(f => f.endsWith('.scss'));
    
    if (fisiereScss.length === 0) {
        console.log('   ℹ️  Nu există fișiere SCSS de compilat');
        return;
    }
    
    fisiereScss.forEach(fisier => {
        compileazaScss(fisier);
    });
}

compileazaToateScss();

// ETAPA 5 - Cerința 2.5: Watch pentru compilare automată pe modificări
if (fs.existsSync(obGlobal.folderScss)) {
    console.log('\n👁️  Monitorizare folder SCSS activată');
    
    fs.watch(obGlobal.folderScss, (eventType, filename) => {
        if (filename && filename.endsWith('.scss')) {
            console.log(`\n🔄 Modificare detectată: ${filename}`);
            
            // Mic delay pentru a aștepta finalizarea scrierii fișierului
            setTimeout(() => {
                compileazaScss(filename);
            }, 100);
        }
    });
}

// ───────────────────────────────────────────────────────────────────
// VERIFICARE JSON ERORI (ETAPA 4)
// ───────────────────────────────────────────────────────────────────
function verificaJSONErori() {
    const caleErori = path.join(__dirname, 'erori.json');
    
    if (!fs.existsSync(caleErori)) {
        console.error('\n❌ EROARE: Fișierul erori.json nu există!');
        process.exit(1);
    }
    
    const continutString = fs.readFileSync(caleErori, 'utf8');
    let obJSON;
    
    try {
        obJSON = JSON.parse(continutString);
    } catch (err) {
        console.error('\n❌ EROARE: erori.json nu este valid!');
        process.exit(1);
    }
    
    const proprietatiObligatorii = ['info_erori', 'cale_baza', 'eroare_default'];
    for (let prop of proprietatiObligatorii) {
        if (!obJSON.hasOwnProperty(prop)) {
            console.error(`\n❌ Lipsește proprietatea: ${prop}`);
            return false;
        }
    }
    
    return true;
}

function initErori() {
    if (!verificaJSONErori()) {
        process.exit(1);
    }
    
    const caleErori = path.join(__dirname, 'erori.json');
    const continut = fs.readFileSync(caleErori, 'utf8');
    obGlobal.obErori = JSON.parse(continut);
    console.log('✅ Erori încărcate din erori.json');
}

initErori();

// ───────────────────────────────────────────────────────────────────
// RUTE (ETAPA 4)
// ───────────────────────────────────────────────────────────────────

// Homepage
app.get('/', (req, res) => {
    try {
        // Citește galerie pentru preview pe homepage
        const galerieData = JSON.parse(
            fs.readFileSync(path.join(__dirname, 'galerie.json'), 'utf8')
        );
        
        const oraTest = new Date();
        let imaginiFiltrate = filtreazaImaginiDupaOra(galerieData.imagini, oraTest);
        
        // Pe homepage afișăm doar primele 6 (sau mai puține)
        imaginiFiltrate = truncheazaLaNumarPar(imaginiFiltrate);
        const imaginiPreview = imaginiFiltrate.slice(0, 6);
        
        res.render('pagini/index', {
            titlu: 'Future Digital Technology - Acasă',
            caleGalerie: galerieData.cale_galerie,
            imagini: imaginiPreview,
            oraCurenta: oraTest
        });
    } catch (err) {
        console.error('Eroare la citire galerie.json pentru homepage:', err);
        res.render('pagini/index', {
            titlu: 'Future Digital Technology - Acasă',
            caleGalerie: '',
            imagini: [],
            oraCurenta: new Date()
        });
    }
});

// Istoric
app.get('/istoric', (req, res) => {
    res.render('pagini/istoric', {
        titlu: 'Istoric - Future Digital Technology'
    });
});

// Despre
app.get('/despre', (req, res) => {
    res.render('pagini/despre', {
        titlu: 'Despre - Future Digital Technology'
    });
});

// Video
app.get('/video', (req, res) => {
    res.render('pagini/video', {
        titlu: 'Video - Future Digital Technology'
    });
});

// ───────────────────────────────────────────────────────────────────
// ETAPA 5 - CERINȚA 8: GALERIE STATICĂ
// ───────────────────────────────────────────────────────────────────

// Funcție helper: verifică dacă ora curentă e în intervalele specificate
function esteInInterval(ora, intervale) {
    const oraCurenta = ora.getHours();
    
    for (let interval of intervale) {
        const [start, end] = interval;
        // Interval închis: [14,16] = 14:00 până la 16:59
        if (oraCurenta >= start && oraCurenta <= end) {
            return true;
        }
    }
    
    return false;
}

// Funcție: filtrează imaginile pe bază de oră
function filtreazaImaginiDupaOra(imagini, ora = new Date()) {
    return imagini.filter(img => {
        if (!img.intervale_ore || img.intervale_ore.length === 0) {
            return true; // Afișează dacă nu are restricții
        }
        return esteInInterval(ora, img.intervale_ore);
    });
}

// Funcție: trunchiază la cel mai mic număr par (pentru zig-zag complet)
function truncheazaLaNumarPar(imagini) {
    const numar = imagini.length;
    if (numar % 2 === 0) {
        return imagini; // Deja par
    }
    return imagini.slice(0, numar - 1); // Elimină ultima
}

// Route: Galerie (pagină dedicată)
app.get('/galerie', (req, res) => {
    try {
        // Citește JSON galerie
        const galerieData = JSON.parse(
            fs.readFileSync(path.join(__dirname, 'galerie.json'), 'utf8')
        );
        
        // MODIFICĂ AICI pentru testare ore diferite
        // const oraTest = new Date('2026-04-18T15:30:00'); // Testare
        const oraTest = new Date(); // Ora curentă reală
        
        // Filtrează imagini după oră
        let imaginiFiltrate = filtreazaImaginiDupaOra(galerieData.imagini, oraTest);
        
        // Trunchiază la număr par
        imaginiFiltrate = truncheazaLaNumarPar(imaginiFiltrate);
        
        res.render('pagini/galerie', {
            titlu: 'Galerie - Future Digital Technology',
            caleGalerie: galerieData.cale_galerie,
            imagini: imaginiFiltrate,
            oraCurenta: oraTest
        });
    } catch (err) {
        console.error('Eroare la citire galerie.json:', err);
        res.status(500).send('Eroare la încărcare galerie');
    }
});

// ───────────────────────────────────────────────────────────────────
// ETAPA 5 - CERINȚA 9: GALERIE ANIMATĂ
// ───────────────────────────────────────────────────────────────────

// Funcție: alegere număr aleator (4, 9, 16)
function alegeNumarImagini() {
    const optiuni = [4, 9, 16];
    return optiuni[Math.floor(Math.random() * optiuni.length)];
}

// Funcție: filtrează imagini cu nume < 12 caractere
function filtreazaNumeScurte(imagini) {
    return imagini.filter(img => {
        const numeComplet = img.cale_relativa || img.nume_imag || '';
        // Extrage doar numele fișierului fără extensie
        const numeFisier = numeComplet.split('.')[0];
        return numeFisier.length < 12;
    });
}

// Funcție: alege imagini distincte aleator
function alegeImaginiDistincte(imagini, numar) {
    const copie = [...imagini];
    const rezultat = [];
    
    for (let i = 0; i < numar && copie.length > 0; i++) {
        const indexAleator = Math.floor(Math.random() * copie.length);
        rezultat.push(copie[indexAleator]);
        copie.splice(indexAleator, 1); // Elimină pentru a evita duplicate
    }
    
    return rezultat;
}

// Funcție: determină ordinea de afișare (spiral/zig-zag)
function determinaOrdineAfisare(numar) {
    // Pattern-uri conform imaginii
    if (numar === 4) {
        // 2x2: 1,2,4,3
        return [0, 1, 3, 2]; // Index-uri în array
    } else if (numar === 9) {
        // 3x3: 1,3,2,7,4,5,9,8,6
        return [0, 2, 1, 6, 3, 4, 8, 7, 5];
    } else if (numar === 16) {
        // 4x4: pattern extins (spiral)
        return [0, 2, 1, 3, 12, 4, 5, 6, 15, 14, 13, 7, 11, 8, 9, 10];
    }
    return [];
}

// Route: Galerie Animată
app.get('/galerie-animata', (req, res) => {
    try {
        // Citește JSON galerie
        const galerieData = JSON.parse(
            fs.readFileSync(path.join(__dirname, 'galerie.json'), 'utf8')
        );
        
        // Alege număr aleator (4, 9, 16)
        const numarImagini = alegeNumarImagini();
        const dimensiuneGrid = Math.sqrt(numarImagini); // 2, 3, sau 4
        
        // Filtrează imagini cu nume scurt
        let imaginiEligibile = filtreazaNumeScurte(galerieData.imagini);
        
        // Alege imagini distincte aleator
        const imaginiAlese = alegeImaginiDistincte(imaginiEligibile, numarImagini);
        
        // Determină ordinea de afișare
        const ordineAfisare = determinaOrdineAfisare(numarImagini);
        
        // Generează CSS dinamic pentru animație
        // (Acest CSS va fi generat din SCSS)
        
        res.render('pagini/galerie-animata', {
            titlu: 'Galerie Animată - Future Digital Technology',
            caleGalerie: galerieData.cale_galerie,
            imagini: imaginiAlese,
            numarImagini: numarImagini,
            dimensiuneGrid: dimensiuneGrid,
            ordineAfisare: ordineAfisare
        });
    } catch (err) {
        console.error('Eroare la galerie animată:', err);
        res.status(500).send('Eroare la încărcare galerie animată');
    }
});

// ───────────────────────────────────────────────────────────────────
// ETAPA 5 - CERINȚA 10e: VIDEO CA BACKGROUND
// ───────────────────────────────────────────────────────────────────

app.get('/video-background', (req, res) => {
    res.render('pagini/video-background', {
        titlu: 'Video Background - Future Digital Technology'
    });
});

// Contact
app.get('/contact', (req, res) => {
    res.render('pagini/contact', {
        titlu: 'Contact - Future Digital Technology'
    });
});

// ───────────────────────────────────────────────────────────────────
// GESTIONARE ERORI (ETAPA 4)
// ───────────────────────────────────────────────────────────────────

// 403 pentru foldere
app.use((req, res, next) => {
    if (req.path.endsWith('/') && req.path !== '/') {
        return res.status(403).render('pagini/eroare', {
            titlu: 'Eroare 403 - Acces Interzis',
            codEroare: 403,
            mesaj: 'Acces interzis la directoare',
            imagine: '/imagini/eroare403.png'
        });
    }
    next();
});

// 400 pentru .ejs
app.use((req, res, next) => {
    if (req.path.endsWith('.ejs')) {
        return res.status(400).render('pagini/eroare', {
            titlu: 'Eroare 400 - Cerere Invalidă',
            codEroare: 400,
            mesaj: 'Cerere invalidă - fișiere template nu pot fi accesate direct',
            imagine: '/imagini/eroare400.png'
        });
    }
    next();
});

// 404 pentru rute necunoscute
app.use((req, res) => {
    res.status(404).render('pagini/eroare', {
        titlu: 'Eroare 404 - Pagină Negăsită',
        codEroare: 404,
        mesaj: 'Pagina solicitată nu a fost găsită',
        imagine: '/imagini/eroare404.png'
    });
});

// ───────────────────────────────────────────────────────────────────
// ETAPA 5 - BONUS 5: VERIFICARE JSON GALERIE
// ───────────────────────────────────────────────────────────────────

function verificaJsonGalerie() {
    console.log('\n🔍 BONUS 5: Verificare JSON galerie...');
    
    try {
        // Citește JSON galerie
        const galerieData = JSON.parse(
            fs.readFileSync(path.join(__dirname, 'galerie.json'), 'utf8')
        );
        
        let erori = 0;
        
        // BONUS 5.1 (0.025p): Verifică dacă folderul "cale_galerie" există
        if (galerieData.cale_galerie) {
            // Construiește calea completă (relativă la /public)
            const folderGalerie = path.join(__dirname, 'public', galerieData.cale_galerie);
            
            if (!fs.existsSync(folderGalerie)) {
                console.error(`   ❌ EROARE: Folderul specificat în "cale_galerie" nu există!`);
                console.error(`      Cale specificată: ${galerieData.cale_galerie}`);
                console.error(`      Cale absolută: ${folderGalerie}`);
                console.error(`      Soluție: Creează folderul sau corectează calea în galerie.json`);
                erori++;
            } else {
                console.log(`   ✅ Folder "cale_galerie" există: ${galerieData.cale_galerie}`);
            }
        } else {
            console.error(`   ❌ EROARE: Proprietatea "cale_galerie" lipsește din JSON!`);
            erori++;
        }
        
        // BONUS 5.2 (0.025p): Verifică dacă fișierele imagine există
        if (galerieData.imagini && Array.isArray(galerieData.imagini)) {
            console.log(`   🔎 Verificare ${galerieData.imagini.length} imagini...`);
            
            galerieData.imagini.forEach((img, index) => {
                if (!img.cale_relativa) {
                    console.error(`   ❌ EROARE: Imaginea #${index + 1} nu are proprietatea "cale_relativa"!`);
                    erori++;
                    return;
                }
                
                // Construiește calea completă către imagine
                const caleImagine = path.join(
                    __dirname, 
                    'public', 
                    galerieData.cale_galerie, 
                    img.cale_relativa
                );
                
                if (!fs.existsSync(caleImagine)) {
                    console.error(`   ❌ EROARE: Fișierul imagine nu există!`);
                    console.error(`      Imagine: #${index + 1} - ${img.nume_imag || img.cale_relativa}`);
                    console.error(`      Cale relativă: ${img.cale_relativa}`);
                    console.error(`      Cale completă: ${caleImagine}`);
                    console.error(`      Soluție: Adaugă fișierul sau corectează calea în galerie.json`);
                    erori++;
                }
            });
        } else {
            console.error(`   ❌ EROARE: Proprietatea "imagini" lipsește sau nu este un array!`);
            erori++;
        }
        
        // Rezumat verificare
        if (erori === 0) {
            console.log(`   ✅ VERIFICARE COMPLETĂ: Toate verificările au trecut! 🎉\n`);
        } else {
            console.log(`   ⚠️  VERIFICARE COMPLETĂ: ${erori} erori găsite! Corectează erorile de mai sus.\n`);
        }
        
    } catch (err) {
        console.error(`   ❌ EROARE la citire galerie.json: ${err.message}\n`);
    }
}

// ───────────────────────────────────────────────────────────────────
// START SERVER
// ───────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
    console.log('\n═══════════════════════════════════════════════════════════════');
    console.log(`🌐 FUTURE DIGITAL TECHNOLOGY - ETAPA 4 + ETAPA 5`);
    console.log('═══════════════════════════════════════════════════════════════');
    console.log(`\n🚀 Server: http://localhost:${PORT}`);
    console.log('\n📄 Pagini disponibile:');
    console.log(`   • http://localhost:${PORT}/`);
    console.log(`   • http://localhost:${PORT}/istoric`);
    console.log(`   • http://localhost:${PORT}/despre`);
    console.log(`   • http://localhost:${PORT}/galerie`);
    console.log(`   • http://localhost:${PORT}/galerie-animata`);
    console.log(`   • http://localhost:${PORT}/video`);
    console.log(`   • http://localhost:${PORT}/video-background`);
    console.log(`   • http://localhost:${PORT}/contact`);
    console.log('\n✨ ETAPA 5 Features:');
    console.log('   • ✅ Compilare automată SCSS → CSS');
    console.log('   • ✅ Backup automat cu TIMESTAMP (BONUS 3)');
    console.log('   • ✅ Fix SCSS puncte în nume (BONUS 4)');
    console.log('   • ✅ Watch folder SCSS (modificări live)');
    console.log('   • ✅ Bootstrap customizat (custom.scss)');
    console.log('   • ✅ Galerie animată (BONUS 1)');
    console.log('   • ✅ Multe efecte CSS (BONUS 2)');
    
    // BONUS 5: Verificare JSON galerie
    verificaJsonGalerie();
    
    console.log('💡 Pentru oprire: Ctrl+C\n');
});

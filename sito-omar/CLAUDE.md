# Il Panino da Omar — Sito vetrina

Sito one-page in HTML + Tailwind (CDN) + JS vanilla per la paninoteca **Il Panino da Omar** (Piazza XI Maggio 8, Livorno · tel. 340 670 5066).

Stack volutamente minimale: nessun build, nessun framework. Si apre con doppio click su `index.html`.

---

## File

- `index.html` — l'intero sito (markup, stili, dati menu, logica)
- `omar-logo.png` — logo "OMAR" usato nella nav
- `omar-hero-logo.png` — logo grande "Il Panino da Omar" nel hero
- `omar-personaggio.png` — illustrazione cartoon di Omar nel hero
- `CLAUDE.md` — questo file

Tutte le immagini sono referenziate con path relativi (`src="omar-...png"`) → spostare la cartella non rompe nulla.

---

## Design system

### Palette (CSS variables in `:root`)
- `--bordeaux: #6b1320` — sfondo principale
- `--bordeaux-dark: #4a0a14` — sezioni alternate + ombre
- `--giallo: #f5c518` — accento primario (CTA, prezzi, titoli)
- `--giallo-soft: #ffd84a` — accento gradient
- `--crema: #fff8e7` — testo su bordeaux
- `--rosso: #d62828` — badge NOVITÀ, dettagli grembiule

### Font (Google Fonts)
- **Bungee** → titoli grossi, prezzi, CTA (vibe insegna/fumetto)
- **Caveat** → titoli sezione manoscritti, accenti decorativi
- **Fredoka** → testo body, paragrafi, label

### Classi utility custom (definite in `<style>` di `index.html`)
- `.bg-paper` — sfondo bordeaux con texture diagonale + bagliori giallo
- `.panino-card` — card menu (gradient bordeaux + bordo giallo + hover lift)
- `.price-tag` — pill gialla con ombra bordeaux, `z-index: 20` (sta sopra al burst NOVITÀ)
- `.sticker` / `.sticker-yellow-burst` — bottoni e bollini stile fumetto
- `.section-title` — titoli grandi manoscritti gialli con ombra
- `.chip` — pillole selezionabili nel configuratore
- `.tape` — effetto nastro adesivo sui riquadri
- `.floaty` / `.spin-slow` — animazioni hero
- `.wa-float` — bottone WhatsApp fisso in basso a destra

---

## Sezioni (in ordine nel DOM)

### 1. Nav `<nav>` — sticky in alto
- Glassmorphism bordeaux 92% + bordo giallo
- Logo `omar-logo.png` a sinistra (`h-20 md:h-28`, sborda sopra/sotto la nav)
- Link: Menu · Componi il tuo · Bibite · Dove siamo (**solo desktop**, `hidden md:flex`)
- Pill telefono "340 670 5066" a destra
- ⚠️ **Manca menu hamburger mobile** — vedi note migliorie

### 2. `#hero` — sezione di apertura
- Grid 2 colonne (collassa su mobile)
- **Sinistra**: "Boia dé, che panini!" (Caveat) → `omar-hero-logo.png` → descrizione → CTA "Vedi il menu" + "Come arrivare" → stats (4,7★ Google · orari domicilio)
- **Destra**: `omar-personaggio.png` con animazione `floaty`, badge fluttuanti "4,7 ★" e "DAL 1986 (più o meno)"

### 3. `#menu` — su sfondo `--bordeaux-dark`
- Titolo: "Ecco i nostri panini" (Caveat) + "Il Menu" (section-title)
- 4 tab: **Classici · Vecchia Scuola · Speciali e Novità · Fate Ammodo**
- Dati hardcoded nella costante JS `MENU` (oggetto con 4 array di `{ n, d, p, novita? }`)
- Render dinamico via `renderMenu(cat)` → griglia `panino-card`
- Card con `novita: true` mostrano stellina rossa "NOVITÀ" in alto a destra

### 4. `#componi` — configuratore panino
- 2 base card cliccabili: **Affettato + Salsa (€6)** o **Carne + Salsa (€7)**
- 4 step di selezione (chips):
  1. Base (affettato o carne — popolato in base alla card scelta)
  2. Salsa (singola)
  3. Formaggi (multipli, con prezzo)
  4. Verdure (multipli, con prezzo)
- Riepilogo live + totale aggiornato in tempo reale
- CTA "Ordina su WhatsApp" → genera messaggio precompilato a `wa.me/393406705066`
- Ingredienti hardcoded in costante JS `ING`

### 5. `#bibite` — sfondo `--bordeaux-dark`
- Lista 2 colonne dei prezzi bibite (costante JS `BIBITE`)

### 6. `#contatti`
- Card sinistra: indirizzo, telefono, orari (apertura + domicilio), Instagram, CTA telefono + WhatsApp
- Card destra: iframe Google Maps di Piazza XI Maggio 8

### 7. Footer — sfondo `--bordeaux-dark`
- Riga unica: logo testo · copyright · "Boia dé, ciao!"

### 8. Float WhatsApp — `<a class="wa-float">` fisso, sempre visibile

---

## Convenzioni e gotcha

- **Dati**: tutto il contenuto editoriale (panini, bibite, ingredienti, prezzi) sta nelle costanti JS in fondo a `index.html`. Modificare lì, non nel markup.
- **Telefono e WhatsApp**: numero `340 670 5066` ripetuto in più punti (nav, hero stats, contatti, footer, link WhatsApp `wa.me/393406705066`). Se cambia, search & replace.
- **Indirizzo**: anche l'embed Google Maps usa l'indirizzo letterale `Piazza+XI+Maggio+8,+57122+Livorno`.
- **Prezzi del configuratore**: i prezzi degli extra (formaggi/verdure) sono dentro `ING` e si sommano al `basePrice` (6 o 7). Modificando, aggiornare `ING.formaggi`/`ING.verdure`.
- **Stellina NOVITÀ vs prezzo**: il prezzo ha `z-index: 20` per stare sopra alla stellina rossa quando si sovrappongono.
- **z-index gerarchia**: nav `z-50`, WhatsApp float `z-100`, prezzi `z-20`, badge hero variabile.

---

## Migliorie note (TODO)

In ordine di impatto:

1. **Menu mobile** — la nav `hidden md:flex` non offre nessun accesso alle sezioni su telefono. Aggiungere hamburger + drawer.
2. **Foto panini** — sostituire le card text-only con foto reali dei panini più ordinati.
3. **Meta social** — aggiungere `<meta property="og:image">`, `og:title`, `og:description` per anteprima professionale quando si condivide il link su WhatsApp/Instagram.
4. **Validazione configuratore** — bottone "Ordina su WhatsApp" abilitato solo se base + salsa selezionate; aggiungere campo nome opzionale.
5. **CTA "Apri in Maps"** — link diretto `https://maps.google.com/?q=...` accanto all'iframe (cruciale su mobile per indicazioni).
6. **"DAL 1986 (più o meno)"** — verificare data reale o rimuovere.
7. **Footer** — aggiungere P.IVA, link Instagram cliccabile.
8. **Accessibilità** — focus state visibile sui chip e sui tab del menu.

---

## Modifiche frequenti — dove guardare

| Cosa vuoi cambiare | File / sezione |
|---|---|
| Aggiungere o togliere un panino | `index.html` → costante JS `MENU` |
| Cambiare prezzo bibita | `index.html` → costante JS `BIBITE` |
| Aggiungere ingrediente al configuratore | `index.html` → costante JS `ING` |
| Cambiare orari | `index.html` → sezione `#contatti` (markup) e hero (`Domicilio: 11.30–14.30...`) |
| Cambiare telefono | search & replace su `340 670 5066` e `393406705066` |
| Cambiare indirizzo | sezione `#contatti` + `src` dell'iframe Maps |
| Cambiare palette | CSS variables in `:root` dentro `<style>` |
| Sostituire logo / personaggio | sovrascrivere i `.png` con lo stesso nome |

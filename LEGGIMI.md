# Materiali dei corsi · Intelligenza artificiale

Sito statico: aprire `index.html` con un browser.

## Struttura
- `index.html` · indice dei moduli e indice dei nomi
- `moduli/` · una pagina per modulo, da 01-storia a 14-tesi; 04-fare-arte, 05-chi e 06-copia formano una serie su arte, autore e diritto d'autore
- `assets/site.css` · stile comune · `assets/fonts.css` · font incorporati
- `assets/site.js` · navigazione, frecce ← →, lingua
- `assets/schede.js` · schede dei pensatori (un'unica fonte per tutti i moduli)
- `img/slide/` · immagini tratte dalle slide · `img/web/` · immagini facoltative (vedi LEGGIMI.txt)

## Aggiornare
- Modelli di frontiera: blocco `MODELS` in cima a `moduli/01-storia.html`.
- Nuova persona: una voce in `PEOPLE` dentro `assets/schede.js`; nel testo `<button class="p" data-p="id">Nome</button>`.
- Nuovo modulo: copiare un modulo esistente come modello e aggiungere una riga all'elenco in `index.html`.

## Tradurre
Ogni blocco di testo ha `lang="it"`. Per l'inglese si affianca il gemello con `lang="en"`:
il selettore IT/EN compare da solo. Nelle schede si aggiunge un blocco `en` accanto a `it`.

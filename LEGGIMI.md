# Materiali dei corsi · Intelligenza artificiale

Sito statico: aprire `index.html` con un browser.

## Struttura
- `index.html` · indice dei moduli e indice dei nomi
- `moduli/` · una pagina per modulo, da 01-storia a 15-ambiente; 14-macchine e 15-ambiente formano la serie «Problemi dell'IA», che chiude l'elenco; 04-fare-arte, 05-chi e 06-copia formano una serie su arte, autore e diritto d'autore
- `assets/site.css` · stile comune · `assets/fonts.css` · font incorporati
- `assets/site.js` · navigazione, frecce ← →, lingua
- `assets/schede.js` · schede dei pensatori (un'unica fonte per tutti i moduli)
- `img/slide/` · immagini tratte dalle slide · `img/web/` · immagini facoltative (vedi LEGGIMI.txt)

## Aggiornare
- Modelli di frontiera: blocco `MODELS` in cima a `moduli/01-storia.html`.
- Nuova persona: una voce in `PEOPLE` dentro `assets/schede.js`; nel testo `<button class="p" data-p="id">Nome</button>`.
- Nuovo modulo: copiare un modulo esistente come modello e aggiungere una riga all'elenco in `index.html`.

## Tradurre
Il sito è bilingue. Ogni pagina italiana ha una gemella inglese con il suffisso `-en`
(`index-en.html`, `moduli/03-panico-en.html`), e le due si dichiarano a vicenda in
`<html data-twin="...">`; il selettore IT/EN passa all'altra restando nella stessa sezione,
e la scelta resta memorizzata per le pagine successive. Fa eccezione il modulo 1, che tiene
le due lingue nella stessa pagina con `lang="it"` e `lang="en"` affiancati.
Un modulo nuovo va quindi scritto due volte, come `NN-nome.html` e `NN-nome-en.html`,
con i collegamenti della versione inglese rivolti alle altre pagine `-en`.
Nelle schede ogni voce ha un blocco `it` e un blocco `en`.

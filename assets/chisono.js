/* ============================================================
   CHI SONO · dati della sezione di presentazione
   Per aggiornare basta modificare questo file:
   - bio: paragrafi di testo (si può usare <em>, <a>)
   - libri / opere / video: aggiungi o togli righe; le immagini stanno in img/chisono/
   - video: 'id' è il codice del video YouTube (quello dopo watch?v=)
   - link: indirizzi esterni
   L'ordine delle righe è l'ordine in cui compaiono.
   ============================================================ */
window.CHISONO = {
  nome: "Francesco D'Isa",
  sottotitolo: "Firenze, 1980 · filosofo, artista visivo, scrittore",
  bio: [
    "Sono un filosofo, un artista visivo e uno scrittore. Insegno Intelligenza artificiale applicata all'arte alla LABA, Libera Accademia di Belle Arti, nelle sedi di Firenze e di Brescia, e collaboro con l'Università di Modena e Reggio Emilia.",
    "Dirigo la rivista culturale <a href=\"https://www.indiscreto.org\" target=\"_blank\" rel=\"noopener\">L'Indiscreto</a> e scrivo, come autore e illustratore, per varie testate; in inglese pubblico su The Philosophical Salon, Los Angeles Review of Books e Philosophy Now. Ho scritto romanzi, saggi e graphic novel. Il mio libro filosofico <em>L'assurda evidenza</em> (Tlon) è in traduzione per Columbia University Press.",
    "Nella mia pratica artistica, che parte dall'arte digitale e arriva all'IA generativa, lavoro sull'uso creativo del prompt e sugli errori dei modelli, che tratto come materiale espressivo. Sul piano teorico mi occupo soprattutto di quelli che chiamo <em>attrattori semantici</em> nello spazio latente, dell'immagine come ideogramma e del fenomeno che ho chiamato <em>deeptrue</em>; sono gli stessi temi che attraversano i moduli di questo corso."
  ],
  libri: [
    { titolo: "La rivoluzione algoritmica delle immagini", editore: "Luca Sossella", anno: "2024", img: "rivoluzione.jpg" },
    { titolo: "Sunyata", editore: "Eris Edizioni", anno: "2023", img: "sunyata.jpg", nota: "Graphic novel sperimentale realizzata con l'IA generativa, disponibile in open access." },
    { titolo: "Introduzione alla meditazione", editore: "Tlon", anno: "2023", img: "meditazione.jpg", nota: "Con Adriano Ercolani." },
    { titolo: "L'assurda evidenza. Un diario filosofico", editore: "Tlon", anno: "2022", img: "assurda.jpg" },
    { titolo: "La stanza di Therese", editore: "Tunuè", anno: "", img: "therese.jpg" }
  ],
  opere: [
    { img: "latent-rooms.jpg", titolo: "Latent Rooms", testo: "Mostra personale a cura di Serena Tabacchi, Rifugio Digitale, Firenze, 9–25 aprile 2026." },
    { img: "tokyo-gendai.jpg", titolo: "Tokyo Gendai", testo: "Con TAEX, 10–13 settembre 2026." },
    { img: "unum.jpg", titolo: "Unum", testo: "Film realizzato con l'IA generativa." },
    { img: "manifesta-2.jpg", titolo: "Ai Manifesta", testo: "Con Chiara Moresco, Sineglossa e Fondazione Gramsci, Bologna. Uno studio sulla retorica della propaganda politica, ridotta a puro pathos, astratto e illeggibile eppure stranamente efficace." },
    { img: "ai-yoga.jpg", titolo: "AI Yoga per Intelligenze Artistiche", testo: "MEET Digital Culture Center, Milano, 2024." },
    { img: "digital-reform.jpg", titolo: "Scoletta dell'Arte: Digital Reform", testo: "Collettiva con TAEX, 2024." },
    { img: "sunyata-tavola.jpg", titolo: "Sunyata", testo: "Una tavola della graphic novel, 2023." },
    { img: "opera-1.jpg", titolo: "", testo: "Lavoro generativo." },
    { img: "opera-4.jpg", titolo: "", testo: "Lavoro generativo." },
    { img: "opera-2.jpg", titolo: "", testo: "Lavoro generativo." },
    { img: "opera-3.jpg", titolo: "", testo: "Lavoro generativo." }
  ],
  video: [
    { titolo: "Unum", id: "VVqUzPYZcns", img: "yt-unum.jpg", testo: "Film, 7 minuti." },
    { titolo: "Strangers", id: "hb0T6FIb93I", img: "yt-strangers.jpg", testo: "4 minuti." },
    { titolo: "Haenyeo", id: "nRCKrdPzgHA", img: "yt-haenyeo.jpg", testo: "4 minuti." },
    { titolo: "Hamlet", id: "eC1NQjCv7OM", img: "yt-hamlet.jpg", testo: "1 minuto e mezzo." },
    { titolo: "Bedtime", id: "hGCHt14N2QA", img: "yt-bedtime.jpg", testo: "2 minuti." }
  ],
  link: [
    { testo: "Sito personale", url: "https://francescodisa.netlify.app/" },
    { testo: "L'Indiscreto", url: "https://www.indiscreto.org" },
    { testo: "Instagram @disa_fran", url: "https://www.instagram.com/disa_fran/" },
    { testo: "YouTube", url: "https://www.youtube.com/@francescodisa" }
  ]
};

(function(){
  const D=window.CHISONO; if(!D) return;
  const $=id=>document.getElementById(id), esc=s=>String(s||''), base='../img/chisono/';
  const st=document.createElement('style');
  st.textContent=`
  #cs-bio{display:flex;flex-direction:column;gap:.9em}#cs-bio p{margin:0}
  .cs-sub{font-family:var(--mono);font-size:.72em;letter-spacing:.08em;color:var(--soft);text-transform:uppercase;margin-bottom:1rem}
  .cs-links{list-style:none;padding:0;margin:0;border-top:3px solid var(--ink)}
  .cs-links li{border-bottom:1px solid var(--rule)}
  .cs-links a{display:flex;justify-content:space-between;padding:.7em 0;color:var(--ink);text-decoration:none;font-family:var(--mono);font-size:.78em;letter-spacing:.04em;transition:padding .3s}
  .cs-links a:hover{padding-left:.4em}
  .cs-books{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:1.4rem}
  .cs-books figure,.cs-works figure{margin:0}
  .cs-books img{width:100%;aspect-ratio:2/3;object-fit:cover;display:block}
  .cs-books figcaption b,.cs-works figcaption b,.cs-vid b{display:block;font-family:var(--display);font-size:1.05em;line-height:1.2;margin:.6em 0 .2em;color:var(--ink)}
  .cs-works{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:1.4rem}
  .cs-works img{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:top;display:block}
  .cs-vids{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,420px),1fr));gap:1.6rem}
  .cs-vid .play{all:unset;cursor:pointer;position:relative;display:block;width:100%;aspect-ratio:16/9;background:#000 center/cover no-repeat}
  .cs-vid .play::after{content:"";position:absolute;left:50%;top:50%;width:68px;height:68px;margin:-34px 0 0 -34px;border-radius:50%;background:rgba(0,0,0,.55);border:2px solid #fff;transition:transform .3s}
  .cs-vid .play::before{content:"";position:absolute;left:50%;top:50%;margin:-12px 0 0 -6px;border-style:solid;border-width:12px 0 12px 20px;border-color:transparent transparent transparent #fff;z-index:1}
  .cs-vid .play:hover::after{transform:scale(1.08)}
  .cs-vid iframe{width:100%;aspect-ratio:16/9;border:0;display:block;background:#000}
  .cs-vid .meta{display:flex;justify-content:space-between;align-items:baseline;gap:1em;font-size:.85em;color:var(--ink2)}
  .cs-vid .meta a{font-family:var(--mono);font-size:.78em;white-space:nowrap}`;
  document.head.appendChild(st);
  if($('cs-bio')) $('cs-bio').innerHTML=`<p class="cs-sub">${esc(D.sottotitolo)}</p>`+D.bio.map(p=>`<p lang="it">${p}</p>`).join('');
  if($('cs-link')) $('cs-link').innerHTML=`<ul class="cs-links">${D.link.map(l=>`<li><a href="${l.url}" target="_blank" rel="noopener"><span>${esc(l.testo)}</span><span>↗</span></a></li>`).join('')}</ul>`;
  if($('cs-libri')) $('cs-libri').innerHTML=`<div class="cs-books">${D.libri.map(b=>`<figure><img src="${base+b.img}" alt="Copertina di ${esc(b.titolo)}" loading="lazy"><figcaption><b>${esc(b.titolo)}</b>${esc(b.editore)}${b.anno?', '+b.anno:''}${b.nota?'. '+b.nota:''}</figcaption></figure>`).join('')}</div>`;
  if($('cs-opere')) $('cs-opere').innerHTML=`<div class="cs-works">${D.opere.map(o=>`<figure><img src="${base+o.img}" alt="${esc(o.titolo||o.testo)}" loading="lazy"><figcaption>${o.titolo?`<b>${esc(o.titolo)}</b>`:''}${esc(o.testo)}</figcaption></figure>`).join('')}</div>`;
  if($('cs-video')){
    $('cs-video').innerHTML=`<div class="cs-vids">${D.video.map((v,i)=>`<div class="cs-vid"><div class="frame"><a class="play" data-i="${i}" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener" aria-label="Riproduci ${esc(v.titolo)}" style="background-image:url('${base+v.img}')"></a></div><b>${esc(v.titolo)}</b><div class="meta"><span>${esc(v.testo)}</span><a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">YouTube ↗</a></div></div>`).join('')}</div>`;
    let framed=true;try{framed=window.self!==window.top}catch(e){}
    if(!framed) $('cs-video').querySelectorAll('.play').forEach(b=>b.onclick=e=>{e.preventDefault();const v=D.video[+b.dataset.i];
      b.parentNode.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0" title="${esc(v.titolo)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`});
  }
})();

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
  sottotitolo: "Florence, 1980 · philosopher, visual artist, writer",
  bio: [
    "I am a philosopher, a visual artist and a writer. I teach Artificial Intelligence applied to art at LABA, the Libera Accademia di Belle Arti, at its Florence and Brescia campuses, and I collaborate with the University of Modena and Reggio Emilia.",
    "I edit the cultural magazine <a href=\"https://www.indiscreto.org\" target=\"_blank\" rel=\"noopener\">L'Indiscreto</a> and write, as author and illustrator, for several publications; in English I publish in The Philosophical Salon, the Los Angeles Review of Books and Philosophy Now. I have written novels, essays and graphic novels. My philosophical book <em>L'assurda evidenza</em> (Tlon) is being translated for Columbia University Press.",
    "My artistic practice, which began in digital art and has moved into generative AI, works with the creative use of the prompt and with the errors of the models, which I treat as expressive material. On the theoretical side I am chiefly concerned with what I call <em>semantic attractors</em> in latent space, with the image as ideogram, and with the phenomenon I have named the <em>deeptrue</em>; these are the same themes that run through the modules of this course."
  ],
  libri: [
    { titolo: "La rivoluzione algoritmica delle immagini", editore: "Luca Sossella", anno: "2024", img: "rivoluzione.jpg", nota: "The algorithmic revolution of images." },
    { titolo: "Sunyata", editore: "Eris Edizioni", anno: "2023", img: "sunyata.jpg", nota: "An experimental graphic novel made with generative AI, available in open access." },
    { titolo: "Introduzione alla meditazione", editore: "Tlon", anno: "2023", img: "meditazione.jpg", nota: "An introduction to meditation, with Adriano Ercolani." },
    { titolo: "L'assurda evidenza. Un diario filosofico", editore: "Tlon", anno: "2022", img: "assurda.jpg", nota: "The absurd evidence: a philosophical diary." },
    { titolo: "La stanza di Therese", editore: "Tunuè", anno: "", img: "therese.jpg", nota: "Therese's room." }
  ],
  opere: [
    { img: "latent-rooms.jpg", titolo: "Latent Rooms", testo: "Solo exhibition curated by Serena Tabacchi, Rifugio Digitale, Florence, 9–25 April 2026." },
    { img: "tokyo-gendai.jpg", titolo: "Tokyo Gendai", testo: "With TAEX, 10–13 September 2026." },
    { img: "unum.jpg", titolo: "Unum", testo: "A film made with generative AI." },
    { img: "manifesta-2.jpg", titolo: "Ai Manifesta", testo: "With Chiara Moresco, Sineglossa and Fondazione Gramsci, Bologna. A study of the rhetoric of political propaganda reduced to pure pathos, abstract and illegible yet strangely effective." },
    { img: "ai-yoga.jpg", titolo: "AI Yoga per Intelligenze Artistiche", testo: "MEET Digital Culture Center, Milan, 2024." },
    { img: "digital-reform.jpg", titolo: "Scoletta dell'Arte: Digital Reform", testo: "Group show with TAEX, 2024." },
    { img: "sunyata-tavola.jpg", titolo: "Sunyata", testo: "A page from the graphic novel, 2023." },
    { img: "opera-1.jpg", titolo: "", testo: "Generative work." },
    { img: "opera-4.jpg", titolo: "", testo: "Generative work." },
    { img: "opera-2.jpg", titolo: "", testo: "Generative work." },
    { img: "opera-3.jpg", titolo: "", testo: "Generative work." }
  ],
  video: [
    { titolo: "Unum", id: "VVqUzPYZcns", img: "yt-unum.jpg", testo: "Film, 7 minutes." },
    { titolo: "Strangers", id: "hb0T6FIb93I", img: "yt-strangers.jpg", testo: "4 minutes." },
    { titolo: "Haenyeo", id: "nRCKrdPzgHA", img: "yt-haenyeo.jpg", testo: "4 minutes." },
    { titolo: "Hamlet", id: "eC1NQjCv7OM", img: "yt-hamlet.jpg", testo: "A minute and a half." },
    { titolo: "Bedtime", id: "hGCHt14N2QA", img: "yt-bedtime.jpg", testo: "2 minutes." }
  ],
  link: [
    { testo: "Personal website", url: "https://francescodisa.netlify.app/" },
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
  if($('cs-bio')) $('cs-bio').innerHTML=`<p class="cs-sub">${esc(D.sottotitolo)}</p>`+D.bio.map(p=>`<p>${p}</p>`).join('');
  if($('cs-link')) $('cs-link').innerHTML=`<ul class="cs-links">${D.link.map(l=>`<li><a href="${l.url}" target="_blank" rel="noopener"><span>${esc(l.testo)}</span><span>↗</span></a></li>`).join('')}</ul>`;
  if($('cs-libri')) $('cs-libri').innerHTML=`<div class="cs-books">${D.libri.map(b=>`<figure><img src="${base+b.img}" alt="Cover of ${esc(b.titolo)}" loading="lazy"><figcaption><b>${esc(b.titolo)}</b>${esc(b.editore)}${b.anno?', '+b.anno:''}${b.nota?'. <i>'+b.nota+'</i>':''}</figcaption></figure>`).join('')}</div>`;
  if($('cs-opere')) $('cs-opere').innerHTML=`<div class="cs-works">${D.opere.map(o=>`<figure><img src="${base+o.img}" alt="${esc(o.titolo||o.testo)}" loading="lazy"><figcaption>${o.titolo?`<b>${esc(o.titolo)}</b>`:''}${esc(o.testo)}</figcaption></figure>`).join('')}</div>`;
  if($('cs-video')){
    $('cs-video').innerHTML=`<div class="cs-vids">${D.video.map((v,i)=>`<div class="cs-vid"><div class="frame"><a class="play" data-i="${i}" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener" aria-label="Play ${esc(v.titolo)}" style="background-image:url('${base+v.img}')"></a></div><b>${esc(v.titolo)}</b><div class="meta"><span>${esc(v.testo)}</span><a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">YouTube ↗</a></div></div>`).join('')}</div>`;
    let framed=true;try{framed=window.self!==window.top}catch(e){}
    if(!framed) $('cs-video').querySelectorAll('.play').forEach(b=>b.onclick=e=>{e.preventDefault();const v=D.video[+b.dataset.i];
      b.parentNode.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0" title="${esc(v.titolo)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`});
  }
})();

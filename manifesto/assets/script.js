/* Tema chiaro e scuro, link alle singole obiezioni, lingua che conserva la sezione. */
(function(){
  const R=document.documentElement,K='corsi-tema';
  let t=null;try{t=localStorage.getItem(K)}catch(e){}
  if(t=='light'||t=='dark')R.dataset.theme=t;
  const en=R.lang=='en';
  const sys=()=>matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';
  const cur=()=>R.dataset.theme||sys();
  function label(b){const d=cur()=='dark';b.textContent=en?(d?'◐ Light':'◑ Dark'):(d?'◐ Chiaro':'◑ Scuro')}
  function init(){
    const b=document.querySelector('.tema');
    if(b){label(b);b.onclick=()=>{const n=cur()=='dark'?'light':'dark';R.dataset.theme=n;try{localStorage.setItem(K,n)}catch(e){}label(b)}}
    // il selettore di lingua porta alla stessa obiezione nell'altra lingua
    document.querySelectorAll('.lang a:not(.on)').forEach(a=>a.addEventListener('click',e=>{
      if(location.hash){e.preventDefault();location.href=a.getAttribute('href')+location.hash}}));
    const toast=document.createElement('div');toast.className='toast';document.body.appendChild(toast);
    document.querySelectorAll('.copia').forEach(c=>c.addEventListener('click',()=>{
      const id=c.closest('section').id;
      const url='https://francescodisa.github.io/ia-corsi/manifesto/'+(en?'index-en.html':'')+'#'+id;
      const ok=()=>{toast.textContent=en?'Link copied':'Link copiato';toast.classList.add('on');setTimeout(()=>toast.classList.remove('on'),1600)};
      if(navigator.clipboard)navigator.clipboard.writeText(url).then(ok,()=>{location.hash=id});
      else location.hash=id;
    }));
  }
  if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

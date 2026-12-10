/* Look & Listen player: shared by every set page. */
{
const LL=window.LL||{},BASE=LL.base||'';
const BIRDS=(LL.birds||window.LL_BIRDS.map(b=>b.id)).map(id=>window.LL_BIRDS.find(b=>b.id===id)).filter(Boolean);
// photo: {src, by, lic, obs} — obs is the iNaturalist observation number; EXTRA adds more photos per bird
const EXTRA=window.LL_EXTRA||{};
BIRDS.forEach(b=>{b.photos=[b.photo,...(EXTRA[b.id]||[])]});
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let pi=0;
function pcap(){const p=bird.photos[pi];$('pcap').innerHTML='Photo '+(pi+1)+' of '+bird.photos.length+': '+esc(p.by)+', '+p.lic+', <a href="https://www.inaturalist.org/observations/'+p.obs+'">iNaturalist observation '+p.obs+'</a>';document.querySelectorAll('#dots button').forEach((d,i)=>d.setAttribute('aria-current',i===pi))}
function goPhoto(i){const s=$('slides');pi=(i+bird.photos.length)%bird.photos.length;s.scrollTo({left:pi*s.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});pcap()}
const $=id=>document.getElementById(id);
const audio=$('audio'),track=$('track'),scroller=$('scroller'),head=$('head'),seek=$('seek');
let cur=null,zoom=1,dragging=false,raf=0;
$('picker').innerHTML=BIRDS.map(b=>`<button role="tab" id="t-${b.id}" data-id="${b.id}" aria-selected="false" style="--c:${b.c}"><i></i>${b.m}<small>${b.e}</small></button>`).join('');
$('yax').innerHTML=[10,8,6,4,2,0].map(k=>`<span style="top:${(1-k/10)*100}%">${k} kHz</span>`).join('')+'<b style="top:-2px;transform:translateX(-44px)">high</b><b style="bottom:-2px;transform:translateX(-44px)">low</b>';
function fmt(t){return t.toFixed(1)+' s'}
function marks(){
  if(!cur||!scroller.clientWidth)return;
  const W=scroller.clientWidth*zoom; track.style.width=W+'px';
  const pxs=W/cur.dur, step=pxs>500?0.1:pxs>220?0.25:pxs>110?0.5:1;
  let h='';[2,4,6,8].forEach(k=>h+=`<div class="grid" style="top:${(1-k/10)*100}%;height:0;top:calc(var(--h)*${1-k/10})"></div>`);
  for(let t=0;t<=cur.dur+1e-6;t+=step){const v=Math.round(t*100)/100;h+=`<div class="tick" style="left:${v/cur.dur*100}%">${Number.isInteger(v)?v:v.toFixed(step<0.25?1:2).replace(/0$/,'')}</div>`}
  $('marks').innerHTML=h; place(audio.currentTime||0,false);
}
function place(t,follow=true){
  const f=Math.min(1,Math.max(0,t/cur.dur));
  head.style.left=(f*100)+'%';
  if(!dragging) seek.value=Math.round(f*1000);
  $('time').textContent=fmt(f*cur.dur)+' / '+fmt(cur.dur);
  if(follow&&zoom>1){const w=scroller.clientWidth,max=track.clientWidth-w;scroller.scrollLeft=Math.max(0,Math.min(max,f*track.clientWidth-w/2))}
}
function loop(){place(audio.currentTime);if(!audio.paused)raf=requestAnimationFrame(loop)}
function setPlaying(p){$('ptext').textContent=p?'Pause':'Play';$('play').setAttribute('aria-label',p?'Pause':'Play');$('picon').innerHTML=p?'<path d="M4 3h4v14H4zM12 3h4v14h-4z"/>':'<path d="M5 3l12 7-12 7z"/>'}
let bird=BIRDS[0],ci=0,mode='colour';try{mode=localStorage.getItem('seeBirdSongMode')||'colour'}catch(e){}
function applyMode(){track.classList.toggle('colour',mode==='colour');document.querySelectorAll('#mode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mode));if(cur)$('spec').src=mode==='colour'?BASE+'specc/'+cur.file+'.jpg':BASE+'spec/'+cur.file+'.png'}
function select(id,c=0){
  bird=BIRDS.find(b=>b.id===id)||BIRDS[0];ci=Math.min(Math.max(0,c|0),bird.calls.length-1);
  document.documentElement.style.setProperty('--bird',bird.c);
  const call=bird.calls[ci];cur={...call,file:call.f||bird.id+'-'+(ci+1)};
  audio.pause();audio.src=BASE+'audio/'+cur.file+'.mp3';audio.playbackRate=rate();
  applyMode();$('spec').alt='Spectrogram: '+(bird.e||bird.m)+', '+call.label;
  $('mname').textContent=bird.m;$('ename').textContent=bird.e;$('sname').textContent=bird.s;
  $('calls').innerHTML=bird.calls.map((c,i)=>`<button data-i="${i}" aria-pressed="${i===ci}">${c.label}</button>`).join('');
  $('listen').textContent=call.listen;$('fact').textContent=bird.fact;
  const ph=$('photo');ph.classList.toggle('has',!!bird.photo);$('stage').classList.toggle('withphoto',!!bird.photo);
  if(bird.photo){const n=bird.photos.length;$('slides').innerHTML=bird.photos.map((p,i)=>`<img src="${BASE+p.src}" alt="${esc((bird.e||bird.m)+', photo '+(i+1)+' of '+n)}" loading="${i?'lazy':'eager'}">`).join('');$('dots').innerHTML=n>1?bird.photos.map((p,i)=>`<button aria-label="Photo ${i+1}" data-i="${i}"></button>`).join(''):'';$('pprev').hidden=$('pnext').hidden=n<2;$('slides').scrollLeft=0;pi=0;pcap()}
  $('credit').innerHTML=call.nocredit?'':'Recording '+recLink(call)+' by '+call.by+', '+call.where+(call.url?'':' (xeno-canto, CC BY-NC-SA 4.0)')+'.';
  document.querySelectorAll('#picker button').forEach(b=>b.setAttribute('aria-selected',b.dataset.id===bird.id));
  setPlaying(false);scroller.scrollLeft=0;marks();place(0);
  const h=bird.id+(ci?'-'+(ci+1):'');if(location.hash.slice(1)!==h)history.replaceState(null,'','#'+h);
}
function recLink(c){return '<a href="'+(c.url||'https://xeno-canto.org/'+c.rec.slice(2))+'">'+c.rec+'</a>'}
function showView(info){$('vBirds').hidden=info;$('vInfo').hidden=!info;$('navInfo').setAttribute('aria-current',info?'page':'false');$('navBirds').setAttribute('aria-current',info?'false':'page');if(info){audio.pause();window.scrollTo(0,0)}else requestAnimationFrame(marks)}
function fromHash(){const h=location.hash;if(h==='#info'||h==='#more'){if(!cur){select(BIRDS[0].id);history.replaceState(null,'',h)}showView(true);if(h==='#more')requestAnimationFrame(()=>$('more').scrollIntoView());return}showView(false);const m=location.hash.slice(1).match(/^([a-z]+)(?:-(\d))?$/);select(m?m[1]:'',m&&m[2]?m[2]-1:0)}
function rate(){return +document.querySelector('#speed [aria-pressed=true]').dataset.r}
$('picker').addEventListener('click',e=>{const b=e.target.closest('button');if(b)select(b.dataset.id)});
$('picker').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;const i=BIRDS.indexOf(bird),n=(i+(e.key==='ArrowRight'?1:-1)+BIRDS.length)%BIRDS.length;select(BIRDS[n].id);$('t-'+BIRDS[n].id).focus()});
$('play').addEventListener('click',()=>{if(audio.paused){if(audio.currentTime>=cur.dur-0.02)audio.currentTime=0;audio.play().catch(()=>{})}else audio.pause()});
audio.addEventListener('play',()=>{setPlaying(true);cancelAnimationFrame(raf);loop()});
audio.addEventListener('pause',()=>{setPlaying(false);place(audio.currentTime)});
audio.addEventListener('ended',()=>{setPlaying(false);place(cur.dur)});
audio.addEventListener('loadedmetadata',()=>{if(isFinite(audio.duration))cur.dur=Math.min(cur.dur,audio.duration)||cur.dur});
seek.addEventListener('input',()=>{const t=seek.value/1000*cur.dur;audio.currentTime=t;place(t)});
$('speed').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;document.querySelectorAll('#speed button').forEach(x=>x.setAttribute('aria-pressed',x===b));audio.playbackRate=+b.dataset.r;audio.preservesPitch=true});
$('zoom').addEventListener('input',e=>{const f=(scroller.scrollLeft+scroller.clientWidth/2)/track.clientWidth;zoom=+e.target.value;marks();scroller.scrollLeft=f*track.clientWidth-scroller.clientWidth/2});
function tAt(e){const r=track.getBoundingClientRect();return Math.min(1,Math.max(0,(e.clientX-r.left)/r.width))*cur.dur}
track.addEventListener('pointerdown',e=>{dragging=true;track.setPointerCapture(e.pointerId);const t=tAt(e);audio.currentTime=t;place(t,false)});
track.addEventListener('pointermove',e=>{if(!dragging)return;const t=tAt(e);audio.currentTime=t;place(t,false)});
const end=()=>{dragging=false};track.addEventListener('pointerup',end);track.addEventListener('pointercancel',end);
document.addEventListener('keydown',e=>{if(e.target.matches('input,button')&&e.key===' ')return;if(e.key===' '){e.preventDefault();$('play').click()}});
const ro=new ResizeObserver(()=>marks());ro.observe(scroller);
$('navBirds').addEventListener('click',e=>{e.preventDefault();location.hash=bird.id+(ci?'-'+(ci+1):'')});
$('pprev').addEventListener('click',()=>goPhoto(pi-1));$('pnext').addEventListener('click',()=>goPhoto(pi+1));
$('dots').addEventListener('click',e=>{const b=e.target.closest('button');if(b)goPhoto(+b.dataset.i)});
$('slides').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();goPhoto(pi-1)}if(e.key==='ArrowRight'){e.preventDefault();goPhoto(pi+1)}});
let st=0;$('slides').addEventListener('scroll',()=>{clearTimeout(st);st=setTimeout(()=>{const s=$('slides');const i=Math.round(s.scrollLeft/Math.max(1,s.clientWidth));if(i!==pi){pi=i;pcap()}},80)});
$('mode').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;mode=b.dataset.m;try{localStorage.setItem('seeBirdSongMode',mode)}catch(e){}applyMode()});
$('calls').addEventListener('click',e=>{const b=e.target.closest('button');if(b)select(bird.id,+b.dataset.i)});
window.addEventListener('hashchange',fromHash);
fromHash();
}

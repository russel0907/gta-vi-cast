const el = id => document.getElementById(id);
let index = 0;
let renderId = 0;
const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease = 'cubic-bezier(.2,.8,.2,1)';
const pop = (node, delay = 0) => {
  if (!motion || !node) return;
  node.animate(
    [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }],
    { duration: 420, delay, easing: ease, fill: 'backwards' }
  );
};
function setName(text) {
  const h = el('name');
  const sr = document.createElement('span');
  sr.className = 'sr-only';
  sr.textContent = text;
  h.replaceChildren(sr, ...[...text].map((ch, i) => {
    const s = document.createElement('span');
    s.textContent = ch === ' ' ? '\u00a0' : ch;
    s.setAttribute('aria-hidden', 'true');
    s.style.setProperty('--i', i);
    return s;
  }));
  h.classList.remove('anim');
  void h.offsetWidth;
  h.classList.add('anim');
  fitName();
}
function fitName() {
  const h = el('name');
  if (!h) return;
  h.style.removeProperty('--fit');
  const box = h.closest('article') || h.parentElement;
  const cs = getComputedStyle(box);
  const avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const width = h.scrollWidth;
  if (avail > 0 && width > avail + 0.5) h.style.setProperty('--fit', (avail / width).toFixed(4));
}
const tiles = cast.map(([slug,name]) => {
  const a=document.createElement('a');
  a.href='#cast/'+slug;
  a.className='card';
  const img=new Image();
  img.src='assets/'+slug+'-thumb.webp';
  img.alt='';
  a.append(img,name);
  el('roster').append(a);
  return a;
});
function showVideos() {
  const videos=document.querySelector('.videos');
  if(videos.childElementCount) return;
  for(const [title,id] of [['Trailer 1','QdBZY2fkU-0'],['Trailer 2','VQRLujxTm3c']]){
    const section=document.createElement('section');
    const h=document.createElement('h2'); h.textContent=title;
    const frame=document.createElement('div');frame.className='frame';
    const player=document.createElement('iframe');
    player.title='Grand Theft Auto VI '+title;
    player.src='https://www.youtube-nocookie.com/embed/'+id;
    player.allowFullscreen=true;
    player.addEventListener('load',()=>section.classList.add('ready'),{once:true});
    frame.append(player);
    const link=document.createElement('a');
    link.href='https://www.youtube.com/watch?v='+id;
    link.target='_blank';link.rel='noopener';link.textContent='Watch on YouTube ↗';
    section.append(h,frame,link);videos.append(section);
  }
}
async function render(){
  const version=++renderId;
  const trailers=location.hash==='#trailers';
  el('cast').hidden=trailers;el('trailers').hidden=!trailers;
  el('castLink').toggleAttribute('aria-current',!trailers);
  el('trailerLink').toggleAttribute('aria-current',trailers);
  if(trailers){document.title='Trailers · GTA VI';showVideos();return;}
  document.querySelector('.videos').replaceChildren();
  index=Math.max(0,cast.findIndex(c=>'#cast/'+c[0]===location.hash));
  const [slug,name,role,...paragraphs]=cast[index];
  document.title=name+' · GTA VI Cast';
  el('castLink').href='#cast/'+slug;
  setName(name);el('role').textContent=role;
  el('bio').replaceChildren(...paragraphs.map(s=>{const p=document.createElement('p');p.textContent=s;return p}));
  el('count').textContent=String(index+1).padStart(2,'0')+' / 10';
  pop(el('role'),60);
  [...el('bio').children].forEach((p,i)=>pop(p,120+i*55));
  tiles.forEach((tile,i)=>{if(i===index)tile.setAttribute('aria-current','true');else tile.removeAttribute('aria-current')});
  const strip=el('roster'), active=tiles[index];
  strip.scrollTo({left:strip.scrollLeft+active.getBoundingClientRect().left-strip.getBoundingClientRect().left-(strip.clientWidth-active.offsetWidth)/2,behavior:motion?'smooth':'auto'});
  const img=new Image();img.alt='';img.src='assets/'+slug+'.webp';
  await img.decode();
  if (version !== renderId) return;
  const menuEdges = { aldo: 56, brian: 59, cal: 58, drequan: 58, jason: 61,
    karim: 57, boobie: 58, lucia: 60, moses: 54, raul: 57 };
  const edge = menuEdges[slug];
  const portrait = document.createElement('div');
  portrait.className = 'portrait';
  portrait.style.setProperty('--aspect', img.naturalWidth / (img.naturalHeight - edge));
  portrait.style.setProperty('--menu-edge', edge / img.naturalHeight);
  portrait.append(img);
  el('art').replaceChildren(portrait);
}
function move(step){location.hash='cast/'+cast[(index+step+cast.length)%cast.length][0]}
el('prev').onclick=()=>move(-1);el('next').onclick=()=>move(1);
addEventListener('keydown',e=>{
 if(el('cast').hidden||e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();const step=e.key==='ArrowLeft'?-1:1;
   if(document.activeElement.classList.contains('card'))tiles[(index+step+cast.length)%cast.length].focus({preventScroll:true});
   move(step);
 }
});
let fitFrame;
addEventListener('resize',()=>{cancelAnimationFrame(fitFrame);fitFrame=requestAnimationFrame(fitName)});
addEventListener('hashchange',render);render();

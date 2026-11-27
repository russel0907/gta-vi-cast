const el = id => document.getElementById(id);
let index = 0;
let renderId = 0;
const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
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
    const player=document.createElement('iframe');
    player.title='Grand Theft Auto VI '+title;
    player.src='https://www.youtube-nocookie.com/embed/'+id;
    player.allowFullscreen=true;
    const link=document.createElement('a');
    link.href='https://www.youtube.com/watch?v='+id;
    link.target='_blank';link.rel='noopener';link.textContent='Watch on YouTube ↗';
    section.append(h,player,link);videos.append(section);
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
  el('name').textContent=name;el('role').textContent=role;
  el('bio').replaceChildren(...paragraphs.map(s=>{const p=document.createElement('p');p.textContent=s;return p}));
  el('count').textContent=String(index+1).padStart(2,'0')+' / 10';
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
addEventListener('hashchange',render);render();

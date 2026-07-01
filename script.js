const loader=document.getElementById('loader');
const loadBar=document.getElementById('loadBar');
const loadCount=document.getElementById('loadCount');
const loadText=document.getElementById('loadText');
const typeWelcome=document.getElementById('typeWelcome');
const welcome='Welcome GUYSS';
const lines=['anime boot starting...','typing welcome...','blue red motion online...','phone layout fixed...','portfolio ready.'];
let p=0,t=0;
function typeLoop(){
  if(!typeWelcome)return;
  typeWelcome.textContent=welcome.slice(0,t);
  if(t<welcome.length){t++;setTimeout(typeLoop,45)}
}
typeLoop();
const timer=setInterval(()=>{
  p=Math.min(p+3,100);
  if(loadBar)loadBar.style.width=p+'%';
  if(loadCount)loadCount.textContent=p+'%';
  if(loadText)loadText.textContent=lines[Math.min(lines.length-1,Math.floor(p/22))];
  if(p===100){clearInterval(timer);setTimeout(()=>loader&&loader.classList.add('hide'),520)}
},34);
window.addEventListener('load',()=>setTimeout(()=>loader&&loader.classList.add('hide'),3000));

const roleEl=document.getElementById('role');
const roles=['futuristic websites','cinematic videos','motion graphics','clean UI designs'];let i=0;
if(roleEl){setInterval(()=>{i=(i+1)%roles.length;roleEl.textContent=roles[i]},1600)}
const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
const hero=document.getElementById('tiltHero');
if(hero&&matchMedia('(pointer:fine)').matches){window.addEventListener('mousemove',e=>{const x=(e.clientX/window.innerWidth-.5)*10;const y=(e.clientY/window.innerHeight-.5)*-10;hero.style.transform=`rotateY(${x}deg) rotateX(${y}deg)`})}


// Review slider fix: duplicate cards on desktop for seamless marquee.
const reviewTrack = document.querySelector('.review-track');
if (reviewTrack && !reviewTrack.dataset.fixed) {
  reviewTrack.dataset.fixed = 'true';
  const cards = Array.from(reviewTrack.children);
  if (cards.length && window.matchMedia('(min-width: 901px)').matches) {
    cards.forEach(card => {
      const clone = card.cloneNode(true);
      clone.classList.remove('reveal');
      clone.setAttribute('aria-hidden', 'true');
      reviewTrack.appendChild(clone);
    });
  }
}

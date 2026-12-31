const $=s=>[...document.querySelectorAll(s)];document.documentElement.classList.add('js');
document.querySelector('header button').onclick=()=>document.querySelector('nav').classList.toggle('open');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('in');io.unobserve(t);
const b=t.querySelector('[data-n]');if(b){let s;const f=x=>{s??=x;const p=Math.min((x-s)/1500,1);b.textContent=Math.round(p*b.dataset.n);p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}}),{threshold:.1});
$('.rv').forEach(e=>io.observe(e));
const S=$('.slide');if(S.length){let n=0,timer;const box=document.querySelector('.dots');
const D=S.map((_,k)=>{const d=document.createElement('button');d.ariaLabel='Slide '+(k+1);d.onclick=()=>go(k);box.append(d);return d});
function go(k){n=k;S.forEach((s,j)=>s.classList.toggle('on',j==k));D.forEach((d,j)=>d.classList.toggle('on',j==k));clearInterval(timer);timer=setInterval(()=>go((n+1)%S.length),5000)}go(0)}
$('form').forEach(f=>f.onsubmit=e=>{e.preventDefault();const v=[...f.querySelectorAll('input')].map(i=>i.placeholder+': '+i.value);open('https://wa.me/919412408290?text='+encodeURIComponent([f.dataset.t,...v].join('\n')))});
$('.pic img').forEach(i=>i.onclick=()=>{const d=document.createElement('div');d.className='box';const c=new Image();c.src=i.src;c.alt=i.alt;d.append(c);d.onclick=()=>d.remove();document.body.append(d)});
addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('.box')?.remove()});
$('.yr').forEach(e=>e.textContent=new Date().getFullYear());
const head=document.querySelector('header'),hi=document.querySelector('.himg');
const onScroll=()=>{head.classList.toggle('solid',scrollY>30);if(hi&&innerWidth>850&&!matchMedia('(prefers-reduced-motion:reduce)').matches)hi.style.transform=`translateY(${Math.min(scrollY*.08,50)}px)`};
addEventListener('scroll',onScroll,{passive:true});onScroll();

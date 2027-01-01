(()=>{const home=document.getElementById('home');if(!home)return;
const menu=document.getElementById('hm'),list=document.getElementById('hl');
const toggle=o=>{list.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>toggle(!list.classList.contains('open'));
home.addEventListener('click',e=>{const a=e.target.closest('[data-s]');
if(a){e.preventDefault();toggle(false);document.getElementById(a.dataset.s).scrollIntoView()}
if(e.target.closest('[data-go]'))scrollTo(0,0);
if(e.target.closest('[data-legal]'))document.getElementById('pmod').hidden=false});
const see=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)list.querySelectorAll('a').forEach(a=>a.classList.toggle('cur2',a.dataset.s===e.target.id))}),{rootMargin:'-40% 0px -55%'});
['features','how','both','faq'].forEach(i=>see.observe(document.getElementById(i)));
document.getElementById('yr').textContent=new Date().getFullYear();})();

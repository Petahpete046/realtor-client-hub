(async()=>{
/* OWNER: replace these links with your own Gumroad / checkout URLs */
const PRODUCTS=[['The 2026 Buyer Representation & Commission Script Kit','17.90+','https://homebuyeros.gumroad.com/l/xnxkbp'],['The Modern iPad Listing Presentation & CMA Deck','17.90','https://homebuyeros.gumroad.com/l/oyyear'],['The 35+ Contract-to-Close Email & SMS Swipe Vault','19','https://homebuyeros.gumroad.com/l/nbvpf'],['Open House Lead-Capture & QR Sign-In System','19.90+','https://homebuyeros.gumroad.com/l/qyqspr'],['Pre-Listing Home Prep & Room-by-Room Staging Guide','17.70','https://homebuyeros.gumroad.com/l/fgwlue'],['Inspection & Repair Negotiation Playbook','27.90','https://homebuyeros.gumroad.com/l/ojvqqf'],['5-Year Post-Close Homeowner & Referral Kit','37.90+','https://homebuyeros.gumroad.com/l/goukle']];
const BUNDLE='https://homebuyeros.gumroad.com/l/mzqmb',SETUP='https://homebuyeros.gumroad.com/l/puhjxy',STARTER='https://homebuyeros.gumroad.com/l/reviu';

const $=id=>document.getElementById(id);
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const web=u=>safeUrl(u);
const tel=p=>String(p).replace(/[^\d+]/g,'');
const AF=[['n','Name','Alex'],['t','Title','Realtor®'],['b','Brokerage','Harbor & Co. Realty'],['p','Call number','+15550100200'],['x','Text/SMS number','+15550100200'],['e','Email address','alex@harborrealty.example'],['u','Scheduling / Booking URL (optional)',''],['h','Headshot image URL (https)',''],['l','Brokerage logo URL (optional)','']];
/* Collapsible checklist sections: closed by default, and whatever the user opens stays open through re-renders */
const openSec=new Map(),sec=(k,first)=>`data-sec="${k}"${openSec.get(k)??first?' open':''}`;
document.addEventListener('toggle',e=>{const k=e.target.dataset&&e.target.dataset.sec;if(k)openSec.set(k,e.target.open)},true);
/* Services per vendor, in ROLES order. A vendor's 7th field is a bitmask of the ticked ones, so keep this order and only append. */
const SVC=[['Pre-approval letters','Conventional, FHA & VA loans','Rate lock & loan estimates','First-time buyer programs','Bridge loans & refinancing'],
 ['Full structural & mechanical inspection','Roof, foundation & HVAC check','Sewer scope & radon testing','Termite / pest (WDI) inspection','Same-day digital photo report'],
 ['Escrow & earnest money holding','Title search & title insurance','Closing table & deed recording','Wire & mortgage payoff coordination','Mobile / remote online notary'],
 ['Full-service local & long-distance moving','Packing & furniture protection','Pre-listing repairs & handyman work','Junk removal & cleanout','Short-term storage']];
const ROLES=['Preferred Mortgage Lender','Home Inspector','Title / Closing Officer','Mover / Contractor'],UT=['Electric','Water','Internet','Trash / City Info'],g=(a,i,j)=>(Array.isArray(a)&&a[i]&&a[i][j])||'';
const PRE=[['Classic Luxury','#0F172A','#C59B27'],['Keller Williams Style','#B40101','#1E293B'],['RE/MAX Style','#003DA5','#DC1C2E'],['Coldwell Banker Style','#012169','#0072CE'],['Century 21 Style','#252526','#BEAF87'],['Compass / Modern','#000000','#64748B'],['Reset to Default','#0F172A','#C59B27']];
const fresh=()=>({...Object.fromEntries(AF.map(f=>[f[0],f[2]])),c1:'#0F172A',c2:'#C59B27',ls:[0,1,2].map(()=>['','','Active','']),ut:UT.map(()=>['','','']),st:'',pd:[0,1,2].map(()=>['','']),v:ROLES.map((r,i)=>[['Your Lender','Your Inspector','Your Title Officer','Your Mover'][i],'',''])});
const enc=o=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec=s=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
const hex=c=>/^#[0-9a-f]{6}$/i.test(c);

/* Sanitizers: every value decoded from ?d=, #fragment or localStorage passes through these */
const MAXQ=16000,str=(x,n)=>typeof x==='string'?x.replace(/[\u0000-\u001f\u007f]/g,'').trim().slice(0,n):'';
const FILL=/^(yes|no|n\/a|na|none|test|testing)$/i,nm=x=>{const t=str(x,80);return FILL.test(t.replace(/[.\s]+$/,''))?'':t};
const safeUrl=(x,max=1000)=>{const t=str(x,max);if(!/^https:\/\//i.test(t))return'';try{const u=new URL(t);return u.protocol==='https:'&&!u.username&&!u.password&&/^[a-z0-9-]+(\.[a-z0-9-]+)*\.([a-z]{2,}|xn--[a-z0-9-]+)$/i.test(u.hostname)?u.href:''}catch(e){return''}};
const safeMail=x=>{const t=str(x,120);return/^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/.test(t)?t:''};
const safeTel=x=>{const t=str(x,30);return/^[\d\s()+.\-]*$/.test(t)?t:''};
const safeImg=x=>(typeof x==='string'&&x.trim().length<=4000?safeUrl(x,4000):'')||(typeof x==='string'&&x.length<150000&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(x)?x:'');
const isDay=x=>typeof x==='string'&&/^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(x);
const hx6=x=>typeof x==='string'&&/^#[0-9a-f]{6}$/i.test(x);
/* offer fields, in the order they are stored in S.of and in the link */
const OFL=[['Offer label','t'],['Purchase price ($)','$'],['Financing type',['Cash','Conventional','FHA','VA','Other']],['Earnest money ($)','$'],['Inspection contingency',['Waived','7 Days','10 Days','14 Days','Standard']],['Appraisal / financing contingency',['Waived','Included']],['Seller concessions / credits ($)','$'],['Closing date','d']];
function clean(d,F){if(!d||typeof d!=='object'||Array.isArray(d))return F;const o={...F},has=k=>Object.prototype.hasOwnProperty.call(d,k),sub=(k,i)=>Array.isArray(d[k])&&Array.isArray(d[k][i])?d[k][i]:[];
 if(has('n'))o.n=str(d.n,80)||F.n;if(has('t'))o.t=str(d.t,80);if(has('b'))o.b=str(d.b,80);if(has('p'))o.p=safeTel(d.p);if(has('x'))o.x=safeTel(d.x);if(has('u'))o.u=safeUrl(d.u);if(has('fu'))o.fu=safeUrl(d.fu);if(has('e'))o.e=safeMail(d.e);
 else if(Object.keys(d).length){o.e=safeMail(d.u);if(!has('u'))o.u=''}
 if(has('h'))o.h=safeImg(d.h);if(has('l'))o.l=safeImg(d.l);
 if(has('c1'))o.c1=hx6(d.c1)?d.c1:F.c1;if(has('c2'))o.c2=hx6(d.c2)?d.c2:F.c2;if(has('st'))o.st=/^[1-6]$/.test(String(d.st))?String(d.st):'';
 if(Array.isArray(d.fl))o.fl=d.fl.slice(0,12).map(r=>[str(Array.isArray(r)?r[0]:'',60),str(Array.isArray(r)?r[1]:'',1000)]);if(Array.isArray(d.of))o.of=[0,1,2].map(i=>OFL.map((f,j)=>str(Array.isArray(d.of[i])?d.of[i][j]:'',60)));if(d.sv===2)o.sv=2;if(has('id'))o.id=str(d.id,12);if(has('nx'))o.nx=str(d.nx,120);if(Array.isArray(d.up))o.up=d.up.slice(0,10).map(u=>Array.isArray(u)?[isDay(u[0])?u[0]:'',str(u[1],60),str(u[2],160)]:['','','']).filter(u=>u[0]&&u[1]);if(has('cn'))o.cn=str(d.cn,80);if(has('ct'))o.ct=d.ct==='s'?'s':'b';if(has('tl'))o.tl=str(d.tl,60);if(has('wm'))o.wm=str(String(d.wm).replace(/\s+/g,' '),400);if(has('pa'))o.pa=str(d.pa,120);if(has('pp'))o.pp=str(d.pp,20);
 if(has('v'))o.v=ROLES.map((r,i)=>{const a=sub('v',i);/* older links had a separate service line and area: both now live in the note */
  const m=(parseInt(a[6],10)||0)&31;return[nm(a[0]),safeTel(a[1]),safeMail(a[2]),[str(a[3],90),str(a[4],60)].filter(Boolean).join(' • '),'',safeUrl(a[5]),m?String(m):'']});
 if(has('ls'))o.ls=[0,1,2].map(i=>{const a=sub('ls',i);return[str(a[0],120),str(a[1],30),['Active','Under Contract','Just Sold'].includes(a[2])?a[2]:'Active',safeUrl(a[3])]});
 if(has('pd'))o.pd=[0,1,2].map(i=>{const a=sub('pd',i);return[str(a[0],80),safeUrl(a[1]),['b','s'].includes(a[2])?a[2]:'']});
 if(has('ut'))o.ut=UT.map((r,i)=>{const a=sub('ut',i);return[nm(a[0]),safeTel(a[1]),safeUrl(a[2])]});
 if(Array.isArray(d.kd))o.kd=[0,1,2,3].map(i=>isDay(d.kd[i])?d.kd[i]:'');
 if(Array.isArray(d.cl))o.cl=d.cl.slice(0,12).map(x=>str(x,100)).filter(Boolean);
 if(Array.isArray(d.ck))o.ck=d.ck.filter(n=>Number.isInteger(n)&&n>=0&&n<12).slice(0,12);
 if(d.pf&&typeof d.pf==='object'){const n=x=>typeof x==='number'&&isFinite(x)&&x>0&&x<=1e8?x:0;o.pf={p:n(d.pf.p),s:n(d.pf.s),o:n(d.pf.o)}}
 return o}
let S=fresh(),shared=false,viewRole=null,FILE_KEY='';
const slug=()=>[S.n,S.cn,S.pa,seller()?'s':'b',S.id].map(x=>String(x||'').toLowerCase().replace(/[^a-z0-9]+/g,'-')).join(':');
const locked=()=>shared&&!!(S.fu||(S.fl||[]).length||S.ct||S.cn||S.pa||S.pp||S.tl||S.wm||(S.up||[]).length);
const seller=()=>(locked()?S.ct:viewRole??S.ct)==='s';
/* ?z= is deflate-compressed; ?d= (plain base64) links keep working */
const Q=new URLSearchParams(location.search),z=Q.get('z'),q=Q.get('d');
async function unzip(t){const bytes=Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 const rd=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(),dc=new TextDecoder();let out='';
 for(;;){const{done,value}=await rd.read();if(done)return out+dc.decode();out+=dc.decode(value,{stream:true});if(out.length>40000)throw new Error('too big')}}
async function loadFromURL(){const t=z||q;if(!t||t.length>MAXQ||!/^[\w-]+$/.test(t))return false;try{const d=z?JSON.parse(await unzip(z)):dec(q);if(JSON.stringify(d).length>30000)return false;S=clean(d,S);return true}catch(e){return false}}
try{shared=await loadFromURL();if(!shared)S=clean(JSON.parse(localStorage.getItem('hubDraft')||'{}'),S)}catch(e){}
if((z||q)&&!shared){document.body.innerHTML='<div class="wrap"><p class="alert" role="alert">This link could not be opened. Update your browser, or ask your agent to send the link again.</p></div>';return}
/* Agent master link (?agent=): profile only, saved to this browser; opens on Home with the menu unlocked. Client links win if both are present. */
const AGENT_KEYS=['n','t','b','p','x','e','u','fu','h','l','c1','c2','v','ls','ut','pd'],pickAgent=d=>Object.fromEntries(AGENT_KEYS.filter(k=>d[k]!==undefined).map(k=>[k,d[k]]));
if(!z&&!q&&Q.has('agent'))try{const t=Q.get('agent'),H=location.hash.slice(1),id=t+'#'+H;
 if(!t||t.length>MAXQ||!/^[\w-]+$/.test(t))throw 0;
 const d=pickAgent(dec(t)),imgs=new URLSearchParams(H);if(!d.n&&!d.b&&!d.e&&d.e!=='')throw 0;
 const next=clean(d,fresh());
 for(const k of['h','l']){const x=imgs.get(k);if(x&&x.length<150000&&/^[\w-]+=*$/.test(x))next[k]='data:image/jpeg;base64,'+x.replace(/-/g,'+').replace(/_/g,'/')}
 let seen='',had=false;try{seen=localStorage.getItem('hubAgentLink');had=!!localStorage.getItem('hubDraft')&&JSON.stringify(pickAgent(S))!==JSON.stringify(pickAgent(fresh()))}catch(e){}
 /* reopening the same link must not undo later edits; a different profile asks first */
 if(seen!==id&&(!had||window.confirm('Load the profile for '+next.n+'? This replaces the hub details saved in this browser.'))){S=next;
  try{localStorage.setItem('hubDraft',JSON.stringify(S));localStorage.setItem('hubAgentLink',id)}catch(e){}}
 Q.delete('view');
 try{if(localStorage.getItem('hubAgentLink')===id)history.replaceState(null,'',location.pathname)}catch(e){}
}catch(e){window.alert('This Agent Master Link could not be opened. Ask for a new copy.')}
if(!Array.isArray(S.v))S.v=fresh().v;{const fr=fresh();if(!Array.isArray(S.ls))S.ls=fr.ls;if(!Array.isArray(S.ut))S.ut=fr.ut;if(S.st==null)S.st=''}
// Uploaded images travel after # (never sent to the web server, so no "URL too long" errors)
if(shared){const H=new URLSearchParams(location.hash.slice(1));for(const k of['h','l']){const x=H.get(k);if(x&&x.length<150000&&/^[\w-]+=*$/.test(x))S[k]='data:image/jpeg;base64,'+x.replace(/-/g,'+').replace(/_/g,'/')}}
const uploaded=k=>String(S[k]).startsWith('data:');
const pic=u=>safeImg(u);
/* Store only what differs from the defaults. A blanked field stays as '' so the default does not come back. */
function compact(o){const F=fresh(),out={},trim=r=>{let n=r.length;while(n&&!r[n-1])n--;return r.slice(0,n)};
 for(const[k,v]of Object.entries(o)){if(k!=='e'&&(JSON.stringify(v)===JSON.stringify(F[k])||(v===''&&!F[k])))continue;out[k]=['v','ls','ut'].includes(k)?v.map(trim):v}return out}
function parts(photos,pf){const o={...S,h:String(S.h||'').trim(),l:String(S.l||'').trim()},x=[];if(!(o.ls||[]).some(l=>l&&l[0]))delete o.ls;if(!(o.ut||[]).some(u=>u&&u[0]))delete o.ut;if(!o.st)delete o.st;if(o.fl){o.fl=o.fl.filter(r=>normUrl(r[1]));if(!o.fl.length)delete o.fl}if(!(o.up||[]).length)delete o.up;if(o.ct!=='s'||!(o.of||[]).some(r=>r&&r.some(Boolean)))delete o.of;if(!(o.kd||[]).some(Boolean))delete o.kd;if(!(o.ck||[]).length)delete o.ck;if(!(o.cl||[]).length)delete o.cl;
 /* photos=false is the open house QR flyer: never print client dates on it */
 if(!photos){delete o.kd;delete o.ck;delete o.cl;delete o.id;delete o.up;delete o.nx;delete o.of;delete o.cn;delete o.ct;delete o.tl;delete o.wm;delete o.pa;delete o.pp;delete o.fu;delete o.fl}const pd=pdfAll();if(pd.length)o.pd=pd;else delete o.pd;if(pf)o.pf=pf;for(const k of['h','l'])if(uploaded(k)){if(photos)x.push(k+'='+S[k].split(',')[1].replace(/\+/g,'-').replace(/\//g,'_'));o[k]=''}
 return{base:location.href.split(/[?#]/)[0],o:compact(o),hash:x.length?'#'+x.join('&'):''}}
const link=(photos=true,pf=null)=>{const p=parts(photos,pf);return p.base+'?d='+enc(p.o)+p.hash};
async function zlink(photos=true,pf=null){const p=parts(photos,pf),plain=p.base+'?d='+enc(p.o)+p.hash;
 try{const st=new Blob([JSON.stringify(p.o)]).stream().pipeThrough(new CompressionStream('deflate-raw'));let b='';new Uint8Array(await new Response(st).arrayBuffer()).forEach(c=>b+=String.fromCharCode(c));
  const u=p.base+'?z='+btoa(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')+p.hash;return u.length<plain.length?u:plain}catch(e){return plain}}
/* Links are built ahead of the tap, because phones only allow copy/share straight from a tap */
let LIVE='',QRL='',PFL='',seq=0,KEY='',job;
const readPf=()=>{const pf={};[['p','pfp'],['s','pfs'],['o','pfo']].forEach(([k,id])=>{const n=Math.max(0,parseFloat($(id).value.replace(/[^\d.]/g,''))||0);if(n)pf[k]=n});return Object.keys(pf).length?pf:null};
function showLink(){$('link').value=LIVE;const n=LIVE.length,long=n>2000&&(uploaded('h')||uploaded('l'));$('warn').hidden=!long;
 if(!long&&((S.up||[]).length||(S.fl||[]).length)&&n>2000){$('warn').hidden=false;$('warn').textContent=`Your link is ${n.toLocaleString()} characters. Test it by text before sending; shorter notes, fewer updates or fewer folder links make a shorter link.`}else $('warn').textContent=long?`Your link is ${n.toLocaleString()} characters, over the 2,000 limit for reliable SMS/WhatsApp sharing. Remove the uploaded image and paste a hosted https image URL instead.`:''}
function refresh(){const pf=readPf(),a=link(),b=link(false),c=link(true,pf),key=[a,b,c].join();
 if(key===KEY){showLink();return job}
 KEY=key;const n=++seq;LIVE=a;QRL=b;PFL=c;showLink();
 return job=Promise.all([zlink(),zlink(false),zlink(true,pf)]).then(r=>{if(n===seq){[LIVE,QRL,PFL]=r;showLink()}})}
const logo=()=>pic(S.l)?`<img class="logo" src="${esc(S.l)}" alt="${esc(S.b)} logo">`:'';

function on(c){const l=[1,3,5].map(i=>{const v=parseInt(c.substr(i,2),16)/255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});const L=.2126*l[0]+.7152*l[1]+.0722*l[2];return 1.05/(L+.05)>=(L+.05)/.0597?'#FFFFFF':'#111827'}
function theme(){const r=document.documentElement.style,a=hex(S.c1)?S.c1:'#0F172A',b=hex(S.c2)?S.c2:'#C59B27';r.setProperty('--p',a);r.setProperty('--s',b);r.setProperty('--op',on(a));r.setProperty('--os',on(b));r.setProperty('--st',ink(b))}
function ink(c){let v=[1,3,5].map(i=>parseInt(c.substr(i,2),16)),h;const lum=()=>v.reduce((t,x,i)=>{x/=255;return t+[.2126,.7152,.0722][i]*(x<=.03928?x/12.92:((x+.055)/1.055)**2.4)},0);
 while(1.05/(lum()+.05)<4.5)v=v.map(x=>Math.floor(x*.92));return'#'+v.map(x=>x.toString(16).padStart(2,'0')).join('')}
const avatar=()=>{const i=esc(S.n.trim().split(/\s+/).map(w=>w[0]||'').slice(0,2).join('').toUpperCase());return`<div class="av">${pic(S.h)?`<img src="${esc(S.h)}" alt="${esc(S.n)}" data-i="${i}">`:`<img src="/avatar.png" alt="" data-i="${i}">`}</div>`};

/* calculators */
const money=n=>(n<0?'-$':'$')+Math.abs(Math.round(n)).toLocaleString('en-US');
const pmt=(L,r)=>{const i=r/1200;return L<=0?0:i?L*i/(1-(1+i)**-360):L/360};
const bal=(L,r,m)=>{const i=r/1200,P=pmt(L,r);return Math.max(0,i?L*(1+i)**m-P*((1+i)**m-1)/i:L-P*m)};
const price=['price','Home price',50000,2000000,5000,450000],down=['down','Down payment %',0,100,.5,10],rate=['rate','Interest rate %',0,12,.125,6.5],app=['app','Yearly appreciation %',-5,10,.5,3];
const C=[
['Cash-to-close & payment',0,[price,down,rate,['tax','Property tax % per year',0,4,.05,1.1],['ins','Insurance per year',0,10000,100,1800],['hoa','HOA per month',0,1500,10,0],['cc','Closing costs %',0,8,.25,3]],v=>{const L=v.price*(1-v.down/100),a=pmt(L,v.rate),t=v.price*v.tax/1200,m=v.down<20?L*.005/12:0;return[['Principal & interest',money(a)],['Taxes + insurance',money(t+v.ins/12)],['Mortgage insurance (est. 0.5%/yr under 20% down)',money(m)],['Monthly payment incl. HOA',money(a+t+v.ins/12+m+v.hoa)],['Cash needed at closing',money(v.price*(v.down+v.cc)/100)]]}],
['How much can I afford?',0,[['inc','Yearly gross income',20000,500000,1000,110000],['debt','Monthly debts',0,8000,50,500],['cash','Down payment $',0,500000,1000,40000],rate],v=>{const max=Math.max(0,Math.min(v.inc/12*.28,v.inc/12*.36-v.debt));const cost=P=>{const L=Math.max(0,P-v.cash);return pmt(L,v.rate)+P*.0145/12+(L>P*.8?L*.005/12:0)};let lo=0,hi=2e7;for(let i=0;i<50;i++){const m=(lo+hi)/2;cost(m)>max?hi=m:lo=m}return[['Comfortable max home price',money(lo),1],['Max monthly housing (28/36 rule)',money(max)],['Assumes taxes + insurance of','1.45% per year']]}],
['Rent vs. buy, 5 years',0,[['rent','Monthly rent',500,10000,50,2200],['inc','Yearly rent increase %',0,10,.5,4],price,down,rate,app],v=>{let r=0;for(let y=0;y<5;y++)r+=v.rent*12*(1+v.inc/100)**y;const L=v.price*(1-v.down/100),val=v.price*(1+v.app/100)**5,eq=val-bal(L,v.rate,60),own=(pmt(L,v.rate)+v.price*.015/12)*60;return[['Rent spent over 5 years',money(r)],['Owner payments (incl. 1.5% tax + insurance)',money(own)],['Home equity after 5 years',money(eq),eq>0],['Equity after 7% selling costs',money(eq-val*.07),eq>val*.07]]}],
['Cost of waiting',0,[price,down,rate,['later','Rate in 12 months %',0,12,.125,6],app],v=>{const P=v.price*(1+v.app/100),d=v.down/100,L=v.price*(1-d),a=pmt(L,v.rate),b=pmt(P*(1-d),v.later);return[['Buy today: principal & interest',money(a)],['Wait: principal & interest',money(b)],['Monthly change if you wait',money(b-a),b<a],['Extra down payment if you wait',money((P-v.price)*d)],['Equity gained in year 1 by buying today',money(P-v.price+L-bal(L,v.rate,12)),1]]}],
['Walk-away / net proceeds',1,[['sale','Expected sale price',50000,2000000,5000,500000],['pay','Mortgage payoff',0,1500000,5000,280000],['rep','Repairs & concessions',0,100000,500,5000],['bro','Brokerage fees %',0,8,.25,5],['cc','Other closing costs %',0,6,.25,2]],v=>{const f=v.sale*(v.bro+v.cc)/100,n=v.sale-v.pay-v.rep-f;return[['Expected sale price',money(v.sale)],['Less est. agent fees ('+v.bro+'%)',money(-v.sale*v.bro/100)],['Less other closing costs ('+v.cc+'%)',money(-v.sale*v.cc/100)],['Less mortgage payoff',money(-v.pay)],['Less repairs / concessions',money(-v.rep)],['Estimated net proceeds',money(n),n>=0]]}],
['Compare offers',1,[['pay','Estimated mortgage payoff',0,1500000,5000,0]].concat(['A','B','C'].flatMap((o,i)=>[['p'+i,`Offer ${o}: price`,50000,2000000,1000,[500000,510000,495000][i]],['c'+i,`Offer ${o}: concessions`,0,100000,500,[0,15000,0][i]],['k'+i,`Offer ${o}: closing costs %`,0,12,.25,7]])),v=>{const n=[0,1,2].map(i=>v['p'+i]*(1-v['k'+i]/100)-v['c'+i]),m=Math.max(...n);return n.flatMap((x,i)=>{const t='Offer '+'ABC'[i];return[[t+': net before payoff'+(x===m?' (highest)':''),money(x),x===m],[t+': estimated net after payoff',money(x-v.pay),x-v.pay>=0]]})}]
,['Closing cost estimator',0,[],()=>[]]
];
/* dpm: which down payment box was edited last; om/tm: fee unit */
const CC={price:450000,dp:10,dd:45000,dpm:'p',orig:1,om:'p',appr:650,title:1,tm:'p',taxr:1.1,taxm:6,ins:1800,insm:12,cred:0};
const CC0={...CC};
function ccMath(){const P=CC.price,down=CC.dpm==='p'?P*CC.dp/100:Math.min(CC.dd,P),loan=Math.max(0,P-down),orig=CC.om==='p'?loan*CC.orig/100:CC.orig,title=CC.tm==='p'?P*CC.title/100:CC.title,close=orig+CC.appr+title,tax=P*CC.taxr/100*CC.taxm/12,ins=CC.ins*CC.insm/12,pre=tax+ins,cred=Math.min(CC.cred,close+pre);
 return{P,down,loan,orig,title,close,tax,ins,pre,cred,total:down+close+pre-cred}}
const ccRows=m=>[['1. Down payment',money(m.down)],['2. Estimated closing costs',money(m.close)],['   Lender origination and fees',money(m.orig)],['   Appraisal and credit report',money(CC.appr)],['   Title, escrow and settlement',money(m.title)],['3. Prepaid items',money(m.pre)],['   Property taxes ('+CC.taxm+' months)',money(m.tax)],['   Homeowners insurance ('+CC.insm+' months)',money(m.ins)],['4. Less seller credits',money(-m.cred)],['5. Total estimated cash needed at closing',money(m.total)]];
const CCD='Rough estimates for planning only. This is NOT an official Loan Estimate (LE) or Closing Disclosure (CD). Ask your lender and title company for exact figures. Other costs, such as recording fees, transfer taxes, mortgage insurance, HOA fees, inspections and prepaid interest, may apply.';
const ccText=()=>'Estimated cash-to-close for a '+money(CC.price)+' home\n'+ccRows(ccMath()).map(r=>r[0]+': '+r[1]).join('\n')+'\n\n'+CCD;
function ccOut(skip){const m=ccMath();
 /* keep the other down payment box in step */
 if(CC.dpm==='p')CC.dd=Math.round(m.down);else CC.dp=m.P?Math.round(m.down/m.P*10000)/100:0;
 $('calc').querySelectorAll('[data-cc]').forEach(x=>{if(x!==skip&&x.tagName==='INPUT')x.value=CC[x.dataset.cc]});
 $('ccout').innerHTML=`<div style="background:#1E293B;color:#fff;border-radius:8px;padding:14px;text-align:center">Estimated Total Cash-to-Close<b style="display:block;font-size:32px">${money(m.total)}</b></div><div class="out" style="border-color:#B40101">${ccRows(m).map(r=>`<div><span${r[0][0]===' '?' style="padding-left:16px;font-size:14px"':''}>${r[0].trim()}</span><b>${r[1]}</b></div>`).join('')}</div>${CC.cred>m.cred?'<p class="alert" role="alert">Seller credits are limited here to closing costs and prepaid items. Your lender may set a lower limit.</p>':''}`;
 const body=ccText(),em=safeMail(S.e);
 $('ccsend').innerHTML=(tel(S.x)?`<a class="btn pri" href="${esc(smsHref(tel(S.x),body))}">Text My Estimate to ${esc(S.n)}</a>`:'')+emailA('sec','Email My Estimate',em,'My closing cost estimate',body)+'<button type="button" id="cccopy">Copy summary</button><button type="button" id="ccprint">Print summary</button>'}
function ccRender(){const f=(k,l)=>`<label>${l}<input data-cc="${k}" inputmode="decimal"></label>`,unit=(k,l,base)=>`<label>${l}<select data-cc="${k}"><option value="p"${CC[k]==='p'?' selected':''}>% of ${base}</option><option value="d"${CC[k]==='d'?' selected':''}>Flat $</option></select></label>`;
 $('calc').innerHTML=`<h2>Buyer Closing Cost Estimator</h2><div class="grid">${f('price','Home purchase price ($)')}${f('dp','Down payment (%)')}${f('dd','Down payment ($)')}${f('orig','Loan origination and lender fees')}${unit('om','Lender fee type','loan')}${f('appr','Appraisal and credit report ($)')}${f('title','Title, escrow and settlement')}${unit('tm','Title fee type','price')}${f('taxr','Property tax (% per year)')}${f('taxm','Months of tax prepaid')}${f('ins','Home insurance per year ($)')}${f('insm','Months of insurance prepaid')}${f('cred','Seller credits / concessions ($)')}</div><div id="ccout" aria-live="polite"></div><p class="nudge" style="border-color:#B40101"><b>Financial disclaimer:</b> ${CCD}</p><div class="row" id="ccsend"></div>`;ccOut()}
const V=C.map(c=>Object.fromEntries(c[2].map(f=>[f[0],f[5]])));let cur=0;
function calc(i){if(C[i][1]!==(seller()?1:0))i=seller()?4:0;cur=i;const[name,sd,fields,fn]=C[i];
 $('side').innerHTML='';
 $('picks').innerHTML=C.map((c,k)=>c[1]===sd?`<button class="${k===i?'on':''}" data-c="${k}">${c[0]}</button>`:'').join('');
 if(i===6){ccRender();return}
 $('calc').innerHTML=`<h2>${name}</h2><div class="grid">`+fields.map(f=>{const k=f[0];return`<div class="fld"><span>${f[1]}</span><div class="st"><button type="button" data-s="${k}" data-d="-1" aria-label="Decrease ${f[1]}">−</button><input class="num" inputmode="decimal" data-k="${k}" aria-label="${f[1]}" value="${fmt(V[i][k],f)}"><button type="button" data-s="${k}" data-d="1" aria-label="Increase ${f[1]}">+</button></div><input type="range" min="${f[2]}" max="${f[3]}" step="${f[4]}" value="${V[i][k]}" data-k="${k}" aria-label="${f[1]} slider"></div>`}).join('')+'</div><div class="out" aria-live="polite"></div><div class="row lead"></div><div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:10px 12px;font-size:12px;color:#475569;margin-top:8px">Ballpark Planning Estimate Only: Real estate agents do not originate loans or quote official rates. Actual monthly payments and closing costs depend on your credit, loan program, taxes, and insurance. Please verify official numbers with a licensed lender. <button type="button" class="lnk" data-lender="1" style="color:var(--st,#0F172A);font-weight:600">Connect with a Trusted Lender →</button></div>';result()}
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),smsHref=(n,b)=>'sms:'+n+(IOS?'&':'?')+'body='+encodeURIComponent(b);
const fmt=(n,f)=>f&&!/%/.test(f[1])?Math.round(n).toLocaleString('en-US'):String(n),FD=k=>C[cur][2].find(f=>f[0]===k);
function result(){if(cur===6)return;const[name,,fields,fn]=C[cur],r=fn(V[cur]),sh=r.some(x=>x[0]==='Estimated net proceeds'&&x[2]===false);
 const body=`Hi ${S.n}, here is my ${name} estimate (illustrative only):\n`+fields.map(f=>f[1]+': '+fmt(V[cur][f[0]],f)).join('\n')+'\n\n'+r.map(x=>x[0]+': '+x[1]).join('\n'),em=safeMail(S.e);
 const key=[3,0,2,2,5][cur];
 $('calc').querySelector('.out').innerHTML=(key!=null&&r[key]?`<div class="big"><span>${r[key][0]}</span><b>${r[key][1]}</b></div>`:'')+r.map(x=>`<div><span>${x[0]}</span><b class="${x[2]?'g':''}">${x[1]}</b></div>`).join('')+(sh?'<p class="alert" role="alert">Estimated shortfall: Seller may need to bring cash to closing or discuss a short sale.</p>':'')+(cur===4?'<p class="nudge"><b>Estimates only.</b> This is not a title company settlement statement. Taxes, fees and your lender payoff amount may differ.</p>':'');
 $('calc').querySelector('.lead').innerHTML=(tel(S.x)?`<a class="btn pri" href="${smsHref(tel(S.x),body)}">Text My Estimate to ${esc(S.n)}</a>`:'')+emailA('sec','Email My Estimate',em,'My '+name+' estimate',body)}
function put(k,n,src){V[cur][k]=n;$('calc').querySelectorAll(`[data-k="${k}"]`).forEach(x=>{if(x!==src)x.value=x.type==='range'?n:fmt(n,FD(k))});result()}
$('calc').oninput=e=>{const k=e.target.dataset.k;if(!k)return;let n=parseFloat(String(e.target.value).replace(/[^\d.-]/g,''));if(isNaN(n))n=0;put(k,k==='app'?n:Math.max(0,n),e.target)};
$('calc').onchange=e=>{const k=e.target.dataset.k;if(k&&e.target.type!=='range')e.target.value=fmt(V[cur][k],FD(k))};
$('calc').addEventListener('input',e=>{const k=e.target.dataset.cc;if(!k||e.target.tagName!=='INPUT')return;
 const max={dp:100,taxr:10,taxm:24,insm:24,orig:CC.om==='p'?10:1e7,title:CC.tm==='p'?10:1e7}[k]||1e8;
 CC[k]=Math.min(max,parseFloat(e.target.value.replace(/[^\d.]/g,''))||0);if(k==='dp')CC.dpm='p';if(k==='dd')CC.dpm='d';ccOut(e.target)});
$('calc').addEventListener('change',e=>{const k=e.target.dataset.cc;if(!k)return;
 if(k==='om'||k==='tm'){const m=ccMath(),v=k==='om'?'orig':'title',base=k==='om'?m.loan:m.P,amt=k==='om'?m.orig:m.title;CC[k]=e.target.value;CC[v]=CC[k]==='d'?Math.round(amt):base?Math.round(amt/base*10000)/100:0;ccOut()}else e.target.value=CC[k]});
$('calc').addEventListener('click',async e=>{const id=e.target.id;if(id==='cccopy'){if(await copyTxt(ccText()))flash(e.target)}
 if(id==='ccprint'){$('flyer').innerHTML=`<div class="row" style="justify-content:center"><button class="pri" data-act="print">Print</button><button data-act="close">Close</button></div><div class="sheet"><h2>Estimated Cash-to-Close</h2><p>${esc(S.cn?'Prepared for '+S.cn+' • ':'')}${money(CC.price)} home</p><div class="out">${ccRows(ccMath()).map(r=>`<div><span>${r[0].trim()}</span><b>${r[1]}</b></div>`).join('')}</div><p><small>${CCD}</small></p><p>${esc(S.n)} • ${esc(S.b)}</p></div>`;$('flyer').hidden=false;window.scrollTo(0,0)}});
$('t0').onclick=e=>{const d=e.target.dataset;if(d.lender){tab(2);$('tabs').scrollIntoView({block:'nearest'})}if(d.c)calc(+d.c);if(d.s){const f=FD(d.s),st=d.s==='down'?1:f[4];put(d.s,Math.min(f[3],Math.max(f[2],Math.round((V[cur][d.s]+st*d.d)*1e4)/1e4)),null)}};

/* hub */
const STAGES=[['Pre-Approval','Gather income documents for your lender|Get a pre-approval letter|Set your budget','Explains the process and connects you with lenders.'],['Home Search','List must-haves and deal-breakers|Tour homes and take notes|Compare neighborhoods','Sets up the search and schedules tours.'],['Making an Offer','Review comparable sales|Choose price, terms and contingencies|Deliver earnest money on time','Drafts and negotiates your offer.'],['Inspection & Negotiations','Schedule and attend the inspection|Review the report|Decide on repair requests','Negotiates repairs or credits and tracks deadlines.'],['Appraisal & Loan','Answer lender requests quickly|Avoid new debt or job changes|Secure homeowners insurance','Follows the appraisal and keeps lender and title aligned.'],['Closing Day','Review your Closing Disclosure|Do the final walkthrough|Verify wire instructions by phone using a known number','Confirms figures and coordinates closing and keys.']];
/* Referral share: agent branding only. Deal stage (st) and pre-filled prices (pf) are removed;
   My Deal notes live in localStorage and are never part of any link */
let REF='',refSeq=0;
function refBuild(){const keep={...S};S.st='';for(const k of['pf','kd','ck','cl','id','up','nx','of','cn','ct','tl','wm','pa','pp','fu','fl'])delete S[k];
 const p=parts(true,null),later=zlink(); /* both copy S before their first await */
 Object.assign(S,keep);
 REF=p.base+'?d='+enc(p.o)+p.hash;const n=++refSeq;later.then(u=>{if(n===refSeq)REF=u})}
const refCard=()=>`<div class="refer"><h3>Know someone thinking about buying or selling?</h3><p>Send them ${esc(S.n)}'s interactive real estate hub so they can run numbers and explore their timeline.</p><button type="button" class="sec" data-ref aria-live="polite">Share ${esc(S.n)}'s Hub</button></div>`;
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-ref]');if(!b)return;
 if(!shared&&!gate())return;const url=REF;
 if(navigator.share){try{await navigator.share({title:S.n+' | Real Estate Client Hub',text:`I've been using ${S.n}'s homebuying hub to track my numbers and timeline—thought this might be helpful for you too!`,url});return}catch(x){if(x.name==='AbortError')return}}
 if(!await copyTxt(url)){window.prompt('Copy this link',url);return}
 b.textContent='Link Copied! Ready to paste & send';clearTimeout(b._t);b._t=setTimeout(()=>b.textContent=`Share ${S.n}'s Hub`,3000)});
let done={};const ckey=()=>'hubChecks3:'+location.pathname+':'+slug(),loadDone=()=>{try{done=JSON.parse(localStorage.getItem(ckey())||'{}')||{}}catch(e){done={}}};loadDone();
function road(){loadDone();$('t1').innerHTML=stages().map((s,i)=>{const c=stageNo()==i+1;return`<details class="card fold${c?' curc':''}" ${sec('rd-'+(seller()?'s':'b')+i,c)}><summary>${i+1}. ${s[0]}${c?' <span class="cur">Current Step</span>':''}</summary><h3>Your actions</h3>${s[1].split('|').map((a,j)=>`<label><input type="checkbox" data-x="${i}-${j}" ${done[i+'-'+j]?'checked':''}>${a}</label>`).join('')}<h3>What your agent handles</h3><p>${s[2]}</p></details>`}).join('')+refCard()}
$('t1').onchange=e=>{if(!e.target.dataset.x)return;done[e.target.dataset.x]=e.target.checked;try{localStorage.setItem(ckey(),JSON.stringify(done))}catch(x){}nextRender()};
const SELL=[['Pricing & Prep','Gather upgrade, repair and HOA records|Review comparable sales|Agree on a list price and timing','Prepares the market analysis and listing plan.'],['Staging & Photography','Declutter and depersonalize|Complete agreed repairs|Approve listing photos','Coordinates staging advice, photography and marketing.'],['Active Marketing & Showings','Keep the home show-ready|Secure valuables and medications|Review showing feedback','Markets the listing, schedules showings and reports feedback.'],['Evaluating Offers','Compare price, terms and contingencies|Respond before offer deadlines|Sign the accepted contract','Presents each offer and negotiates on your behalf.'],['Under Contract & Inspection','Provide access for inspector and appraiser|Decide on repair or credit requests|Finish agreed repairs','Tracks deadlines and negotiates findings.'],['Closing & Handover','Verify wire instructions by phone using a known number|Schedule movers and utility shutoff|Hand over keys and garage remotes','Coordinates with title and confirms closing details.']];
const stages=()=>seller()?SELL:STAGES;
const stageNo=()=>!S.st?0:!seller()&&S.sv!==2?[1,3,4,5,6,6][S.st-1]:+S.st;
const TABS=['Calculators','Roadmap','Trusted Vendors','Knowledge','My Deal','PDFs'];
/* Custom agent PDFs: only slots with a valid https link are shared or shown */
const pdfAll=()=>(Array.isArray(S.pd)?S.pd:[]).slice(0,3).map(p=>[str(p&&p[0],80),normUrl(p&&p[1]),['b','s'].includes(p&&p[2])?p[2]:'']).filter(p=>p[1]);
const pdfList=()=>pdfAll().filter(p=>!p[2]||p[2]===(seller()?'s':'b'));
const pdfSec=document.createElement('section');pdfSec.id='t5';pdfSec.hidden=true;$('foot').before(pdfSec);
function pdfRender(){$('t5').innerHTML=pdfList().map(([t,u],i)=>`<div class="card" style="overflow-wrap:anywhere"><h3>${esc(t||'Guide '+(i+1))}</h3><a class="btn sec" style="display:block;text-align:center;font-weight:700;padding:12px" href="${esc(u)}" target="_blank" rel="noopener noreferrer">Open PDF ↗</a></div>`).join('')}
let curTab=0;
function bar(){const has=pdfList().length>0;if(curTab===5&&!has){curTab=0;TABS.forEach((t,i)=>$('t'+i).hidden=i!==0)}$('tabs').innerHTML=TABS.map((t,i)=>i===5&&!has?'':`<button class="${i===curTab?'on':''}" data-t="${i}">${t}</button>`).join('')}
function tab(n){if(n===5&&!pdfList().length)n=0;curTab=SV.t=n;saveV();TABS.forEach((t,i)=>$('t'+i).hidden=i!==n);if(n===1){const c=document.querySelector('#t1 .curc');if(c)c.scrollIntoView({block:'nearest'})}bar()}
$('tabs').onclick=e=>{if(e.target.dataset.t)tab(+e.target.dataset.t)};
const rb=document.createElement('div');rb.id='rolebar';rb.className='row';$('head').before(rb);
rb.onclick=e=>{const r=e.target.dataset.role;if(!r)return;viewRole=r;kf='';hub()};
function roleRender(){rb.hidden=locked()||!!rb.closest('#phone');rb.style.justifyContent='center';
 rb.innerHTML=[['b','Buyer View'],['s','Seller View']].map(([k,t])=>`<button type="button" data-role="${k}" class="${seller()===(k==='s')?'on':''}" aria-pressed="${seller()===(k==='s')}">${t}</button>`).join('')}
const css=document.createElement('style');css.textContent=`small,.tag,.fld,.lnk,.pill,.err,footer,#foot{font-size:14px}
#hub button,#hub .btn{min-height:44px;padding-left:16px;padding-right:16px}#hub a.btn{display:inline-flex;align-items:center}.st button{min-width:48px;min-height:44px}
input[type=checkbox]{width:22px;height:22px;flex:none}label:has(>input[type=checkbox]){padding:8px 0;min-height:44px}
.out b{font-size:20px}.out div:last-of-type b{font-size:24px;font-weight:800}.out .big{display:block;text-align:center;background:#1E293B;color:#fff;border-radius:8px;padding:12px;margin-top:10px}.out .big b{display:block;color:#fff;font-size:32px;font-weight:800}
@media(max-width:767px){#tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}#hub #tabs button{border-radius:99px;padding:6px;font-size:14px;line-height:1.2}}`;document.head.append(css);
/* Header, footer and tab title follow the agent's name. The untouched demo profile shows no name. */
function brandName(){const who=str(S.n,80),demo=who==='Alex'&&['b','p','e'].every(k=>S[k]===AF.find(f=>f[0]===k)[2]),name=who&&!demo?who+' | Realtor Client Hub':'Realtor Client Hub';
 document.title=name;const b=document.querySelector('.brand');if(b){b.style.cssText='min-width:0;overflow-wrap:anywhere';b.lastChild.textContent=name}const f=document.querySelector('.hfoot strong');if(f)f.textContent=name}
function hub(){brandName();roleRender();kb();theme();personalize();updateRender();refBuild();pdfRender();bar();road();dealRender();listings();result();icon();callRender();
 const book=safeUrl(S.u),bem=safeMail(S.e);
 $('head').innerHTML=logo()+avatar()+`<h1>${esc(S.n)}</h1><div>${esc(S.t)}</div><div>${esc(S.b)}</div><div class="row">${tel(S.p)?`<a class="btn sec" href="tel:${tel(S.p)}" data-call>Call</a>`:''}${tel(S.x)?`<a class="btn sec" href="sms:${tel(S.x)}">Text</a>`:''}${bem?emailA('sec','Email',bem,'Question for '+S.n,`Hi ${S.n},\n\n`):''}${book?`<a class="btn sec" href="${esc(book)}" target="_blank" rel="noopener noreferrer">Book Call</a>`:''}</div>`;
 $('t2').innerHTML='<p class="nudge" style="grid-column:1/-1;margin:0;border-color:#B40101">Recommended local pros vetted by your agent — you are always free to choose any provider.</p>'+(seller()?[2,3]:[0,1,2,3]).map(i=>{const[n='',p='',m='',d='',ar='',w='',sv='']=S.v[i]||[],ticked=SVC[i].filter((x,j)=>sv&(1<<j)),name=nm(n).replace(/^\s*(company|business|contact|name)\s*:\s*/i,''),info=[d,ar].filter(Boolean).join(' • '),site=safeUrl(w);return`<div class="card"><small>${ROLES[i]}</small><h3><b>${esc(name)||'Ask your agent'}</b></h3>${ticked.length?`<details class="fold" ${sec('vc-'+i)}><summary>View services (${ticked.length})</summary><ul style="list-style:none;margin:8px 0;padding:0">${ticked.map(x=>`<li style="display:flex;gap:8px;margin:4px 0"><b aria-hidden="true" style="color:#B40101">✓</b><span>${esc(x)}</span></li>`).join('')}</ul></details>`:''}${info?`<p>${esc(info)}</p>`:''}<div class="row">${tel(p)?`<a class="btn pri" href="tel:${tel(p)}">Call</a>`:''}${safeMail(m)?emailA('sec','Email',safeMail(m),'Question from a client of '+S.n,'Hello,\n\n'):''}${site?`<a class="btn" href="${esc(site)}" target="_blank" rel="noopener noreferrer">Website</a>`:''}</div></div>`}).join('')+utils();
 $('foot').innerHTML=`© ${new Date().getFullYear()} ${esc(S.b)}. Equal Housing Opportunity.<br>Information and estimates are for general planning only and are not legal, tax, lending or financial advice. Confirm all figures with licensed professionals.`+'<p><button type="button" class="lnk" id="pol">Terms of Use &amp; Privacy Policy</button></p>'}

/* setup */
function form(){extra();
 $('fAgent').innerHTML=AF.map(([k,l])=>{const img=k==='h'||k==='l',up=img&&uploaded(k);return`<div${k==='h'?' style="grid-row:span 2"':''}><label>${l}<input data-a="${k}" value="${up?'':esc(S[k])}" ${up?'placeholder="Using uploaded image"':k==='u'?'placeholder="e.g., https://calendly.com/your-name"':''}></label>${img?`<small data-badge="${k}" role="status"></small><input type="file" accept="image/*" data-up="${k}" hidden><button type="button" data-pick="${k}">${k==='h'?'Upload Photo':'Upload Logo'}</button> <button type="button" data-rm="${k}">Remove</button>`:''}</div>`}).join('');
 $('fVend').innerHTML=ROLES.map((r,i)=>`<div><h3>${r}</h3>${['Name / company','Phone','Email'].map((l,j)=>`<label>${l}<input data-v="${i}-${j}" placeholder="${['Jane Smith, First Home Lending','(555) 234-5678','name@example.com'][j]}" value="${esc(S.v[i]?.[j])}"></label>`).join('')}<details class="fold" ${sec('vs-'+i)}><summary>Manage Services</summary><small>Clients see only ticked ones.</small>${SVC[i].map((x,k)=>`<label style="display:flex;gap:10px;align-items:center"><input type="checkbox" data-svc="${i}-${k}"${(S.v[i]?.[6]||0)&(1<<k)?' checked':''}><span>${esc(x)}</span></label>`).join('')}</details><label>Custom Service / Area Note (optional)<input data-vx="${i}-3" maxlength="150" placeholder="Serves Greater Austin Area" value="${esc([S.v[i]?.[3],S.v[i]?.[4]].filter(Boolean).join(' • '))}"></label><label>Website<input data-vx="${i}-5" maxlength="300" placeholder="https://example.com" value="${esc(S.v[i]?.[5]||'')}"></label></div>`).join('');
 $('colors').innerHTML=[['c1','Primary'],['c2','Secondary']].map(([k,l])=>`<label>${l}<div class="row"><input type="color" data-a="${k}" value="${esc(S[k])}"><input data-a="${k}" value="${esc(S[k])}" maxlength="7" style="width:110px" aria-label="${l} hex"></div></label>`).join('')}
function status(k){const el=document.querySelector(`[data-badge="${k}"]`),u=String(S[k]||'').trim();if(!el)return;
 const show=ok=>{if(String(S[k]||'').trim()!==u)return;el.textContent=ok?'Image loaded ✓':'Invalid image link — must be a direct .jpg/.png URL';el.style.color=ok?'#047857':'#B91C1C'};
 if(!u){el.textContent='';return}if(!safeImg(u))return show(false);
 const im=new Image();im.onload=()=>show(true);im.onerror=()=>show(false);im.src=u}
function update(){hub();status('h');status('l');try{localStorage.setItem('hubDraft',JSON.stringify(S))}catch(e){}saveFile();return refresh()}
/* a new name or role is a new client: fresh saved state and no carried-over ticks */
const newId=()=>{S.id=Math.random().toString(36).slice(2,8);delete S.ck};
$('setup').addEventListener('change',e=>{const a=e.target.dataset.a;if(a==='cn'||a==='ct'){if(a==='ct')S.ct=e.target.value;newId();$('fDone').innerHTML=doneBoxes();update()}});
$('setup').addEventListener('input',e=>{const i=e.target.dataset.ga;if(i==null)return;(S.pd[i]=S.pd[i]||['','',''])[2]=e.target.value;update()});
$('setup').addEventListener('input',e=>{const k=e.target.dataset.vx;if(!k)return;const[i,j]=k.split('-').map(Number),r=S.v[i]=S.v[i]||['','',''];for(let n=0;n<6;n++)r[n]=r[n]||'';r[j]=j===5?normUrl(e.target.value):e.target.value;if(j===3)r[4]='';update()});
$('setup').addEventListener('input',e=>{const k=e.target.dataset.svc;if(!k)return;const[i,j]=k.split('-').map(Number),r=S.v[i]=S.v[i]||['','',''];for(let n=0;n<6;n++)r[n]=r[n]||'';const m=(r[6]||0)^0,bit=1<<j;r[6]=String(e.target.checked?m|bit:m&~bit);if(r[6]==='0')r[6]='';update()});
$('setup').addEventListener('input',e=>{if(e.target.dataset.a==='st'){S.sv=2;update()}});
$('setup').addEventListener('change',e=>{if(e.target.dataset.a==='ct'){viewRole=null;S.ct=e.target.value;form();update();return}if(e.target.dataset.a==='pp'){e.target.value=S.pp=fmtPrice(e.target.value);update();return}const l=e.target.dataset.l;if(l&&l.endsWith('-1')){const i=l.split('-')[0];e.target.value=(S.ls[i]=S.ls[i]||['','','Active',''])[1]=fmtPrice(e.target.value);update()}});
$('setup').addEventListener('input',e=>{const{a,v,l,u,g:pg}=e.target.dataset,val=e.target.value;if(a){if(/^c[12]$/.test(a)){if(!hex(val))return;document.querySelectorAll(`[data-a="${a}"]`).forEach(x=>{if(x!==e.target)x.value=val})}S[a]=val}else if(v){const[i,j]=v.split('-');(S.v[i]=S.v[i]||['','',''])[j]=val}else if(l){const[i,j]=l.split('-');(S.ls[i]=S.ls[i]||['','','Active',''])[j]=val}else if(u){const[i,j]=u.split('-');(S.ut[i]=S.ut[i]||['','',''])[j]=val}else if(pg){const[i,j]=pg.split('-');(S.pd[i]=S.pd[i]||['',''])[j]=val}else return;update()});
$('fAgent').onclick=e=>{const{pick,rm}=e.target.dataset;if(pick)document.querySelector(`[data-up="${pick}"]`).click();if(rm){S[rm]='';form();update()}};
$('fAgent').onchange=e=>{const k=e.target.dataset.up,file=k&&e.target.files[0];if(!file)return;const im=new Image(),src=URL.createObjectURL(file);
 im.onload=()=>{const c=document.createElement('canvas'),g=c.getContext('2d'),W=im.naturalWidth,H=im.naturalHeight;
  if(k==='h'){c.width=c.height=96}else{const r=Math.min(1,96/W,96/H);c.width=Math.max(1,Math.round(W*r));c.height=Math.max(1,Math.round(H*r))}
  g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);
  if(k==='h'){const m=Math.min(W,H);g.drawImage(im,(W-m)/2,(H-m)/2,m,m,0,0,96,96)}else g.drawImage(im,0,0,c.width,c.height);
  S[k]=c.toDataURL('image/jpeg',.6);URL.revokeObjectURL(src);form();update().then(()=>$('msg').textContent='Image added. Your link is now '+LIVE.length.toLocaleString()+' characters. The QR code leaves uploaded images out.')};
 im.onerror=()=>{URL.revokeObjectURL(src);alert('That image could not be read. Try a JPG or PNG.')};im.src=src};
$('presets').innerHTML=PRE.map((p,i)=>`<button data-p="${i}">${p[0]}</button>`).join('');
$('presets').onclick=e=>{const p=PRE[e.target.dataset.p];if(p){S.c1=p[1];S.c2=p[2];form();update()}};
async function copyTxt(t){try{await navigator.clipboard.writeText(t);return true}catch(e){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.focus();a.select();a.setSelectionRange(0,t.length);let ok=false;try{ok=document.execCommand('copy')}catch(x){}a.remove();return ok}}
function flash(b){const o=b.dataset.o||(b.dataset.o=b.textContent);b.textContent='Copied! ✓';clearTimeout(b._t);b._t=setTimeout(()=>b.textContent=o,2000)}
$('copy').onclick=async e=>{if(!gate())return;const ok=await copyTxt(LIVE);if(ok)flash(e.target);else $('link').select();$('msg').textContent=(ok?'Link copied.':'Press Ctrl+C or Cmd+C to copy.')+(location.protocol==='https:'?'':' Host this file on an https address before sending the link to clients.')};
const am=document.createElement('button');am.type='button';am.className='pri';am.textContent='Copy Agent Master Link (Setup)';$('copy').after(am);
function agentLink(){const o=pickAgent(S),x=[];o.pd=pdfAll();for(const k of['h','l'])if(uploaded(k)){x.push(k+'='+S[k].split(',')[1].replace(/\+/g,'-').replace(/\//g,'_'));o[k]=''}
 return{token:enc(compact(o)),url:location.href.split(/[?#]/)[0]+'?agent='+enc(compact(o))+(x.length?'#'+x.join('&'):'')}}
am.onclick=async()=>{if(!gate())return;const{token,url}=agentLink();
 if(token.length>MAXQ){$('msg').textContent='This profile is too long for a link. Shorten the URLs or vendor details.';return}
 if(await copyTxt(url)){flash(am);$('msg').textContent='Agent Master Link copied — send this to the Realtor so they can edit and generate client links'}
 else{$('link').value=url;$('link').select();$('msg').textContent='Copy the Agent Master Link from the box.'}};
$('share').onclick=async e=>{if(!gate())return;const u=LIVE;if(navigator.share){try{await navigator.share({title:(S.n||'My')+' | Client Hub',url:u});return}catch(x){if(x.name==='AbortError')return}}if(await copyTxt(u))flash(e.target)};
document.addEventListener('click',e=>{if(e.target.id==='pol'){$('pmod').hidden=false;$('pcl').focus()}else if(e.target.id==='pcl'||e.target.id==='pmod')$('pmod').hidden=true});document.addEventListener('keydown',e=>{if(e.key==='Escape')$('pmod').hidden=true});
const buy=(i,t)=>`<p class="nudge">${t} <a href="${PRODUCTS[i][2]}" target="_blank" rel="noopener noreferrer">${PRODUCTS[i][0]} ($${PRODUCTS[i][1]})</a></p>`;
$('nudges').innerHTML=buy(1,'Your hub has seller calculators. Pair them with')+buy(2,'Keep clients moving through the roadmap with these transaction scripts:');
$('vault').innerHTML=`<div class="card bundle"><h2>All-in-One Bundle: $99.90+</h2><p>All 7 resources. $158.20 bought separately, so you save $58.30 (37% off).</p><a class="btn" href="${BUNDLE}" target="_blank" rel="noopener noreferrer">Get the bundle</a></div><h2>Agent Resource Library</h2><div class="grid">${PRODUCTS.map(p=>`<div class="card"><h3>${p[0]}</h3><p>$${p[1]}</p><a class="btn" href="${p[2]}" target="_blank" rel="noopener noreferrer">View</a></div>`).join('')}</div><div class="card"><h2>Included Client Knowledge Hub (10 Built-In Buyer &amp; Seller Guides)</h2><p>These 10 interactive guides are already active inside your shared Client Hub link at zero cost. Clients see them under the Knowledge tab, in your brand colors and with no ads.</p><button class="pri" id="goKb">Open Live Client Preview → Knowledge Tab</button></div><div class="card" style="text-align:center;border-color:#C59B27"><h2>Not ready for the full bundle yet?</h2><p>Start small or let me set up your entire branded hub for you in 24 hours.</p><a class="btn" style="border:2px solid #C59B27;color:#0F172A;font-weight:600" href="${SETUP}" target="_blank" rel="noopener noreferrer">Done-For-You 24-Hour Hub Setup — $29</a><p style="margin:12px 0 0"><a style="color:#334155;font-size:14px" href="${STARTER}" target="_blank" rel="noopener noreferrer">Weekend Open House Starter Pack (Scripts + QR Flyer) — $19.90</a></p></div>`;

$('vault').onclick=e=>{if(e.target.id==='goKb'){mode('preview');tab(3)}};
function personalForm(){let box=$('pers');if(!box){box=document.createElement('div');box.className='card';box.id='pers';$('fDeal').closest('.card').before(box)}
 const f=(k,l,h,m)=>`<label>${l}<input data-a="${k}" maxlength="${m}" placeholder="${h}" value="${esc(S[k]||'')}"></label>`;
 box.innerHTML='<h2>Personalize Client Link</h2><small>All optional. These travel inside the link, readable by anyone who has it.</small><div class="grid">'+f('cn','Client First Name','Sarah',80)+`<label>Client type<select data-a="ct"><option value="b">Buyer</option><option value="s"${seller()?' selected':''}>Seller</option></select></label>`+f('pa',seller()?'Property Listing Address':'Target Neighborhood / Property Address (optional)',seller()?'124 Oak St':'Maple Heights',120)+f('pp',seller()?'Target List / Sale Price':'Target Budget / Max Purchase Price','$525,000',20)+f('tl',seller()?'Target Closing Timeline':'Target Move-In Timeline',seller()?'Closing by March 2027':'Move in by summer 2027',60)+`</div><label>Custom welcome message<textarea data-a="wm" rows="3" maxlength="400" placeholder="I'm glad to be working with you. Use this hub to run numbers, follow each step and reach me anytime.">${esc(S.wm||'')}</textarea></label>`}
document.addEventListener('click',e=>{if(!e.target.closest('[data-jump]'))return;tab(4);$('ckbox').open=true;$('prog').scrollIntoView({block:'center'})});
const wel=document.createElement('div');wel.id='welcome';$('head').before(wel);let PK='|';
function personalize(){const has=[S.cn,S.pa,S.pp,S.tl,S.wm,S.nx,S.st].some(Boolean)||!!(S.up||[]).length||(S.kd||[]).some(Boolean);wel.hidden=!has;
 wel.innerHTML=has?`<div class="card" style="border-top:5px solid #B40101;color:#1E293B;overflow-wrap:anywhere;margin-top:0"><span style="background:#1E293B;color:#fff;border-radius:99px;padding:3px 10px;font-size:12px">${seller()?'Seller Listing Hub':'Buyer Transaction Hub'}</span><h2 style="margin-top:10px">Welcome${S.cn?', '+esc(S.cn):''}</h2>${[[seller()?'Property Listing Address':'Target Neighborhood / Property',S.pa],[seller()?'Listing Price':'Target Budget',S.pp],[seller()?'Closing Timeline':'Move-In Timeline',S.tl]].filter(x=>x[1]).map(x=>`<div><b>${x[0]}:</b> ${esc(x[1])}</div>`).join('')}${S.wm?`<p style="margin:10px 0 0">${esc(S.wm)}</p>`:''}<div id="pills" style="display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));margin-top:12px"></div></div>`:'';
 /* calculators change only when the client type or price changes */
 const key=(seller()?'s':'b')+'|'+(S.pp||'');if(key===PK)return;PK=key;
 const n=Math.min(1e8,parseFloat(String(S.pp||'').replace(/[$,\s]/g,''))||0),pf=S.pf||{},dflt=(i,k)=>C[i][2].find(f=>f[0]===k)?.[5];
 if(seller()){if(!pf.s){V[4].sale=n||dflt(4,'sale');[0,1,2].forEach(i=>V[5]['p'+i]=n||dflt(5,'p'+i))}}else if(!pf.p){[0,2,3].forEach(i=>V[i].price=n||dflt(i,'price'));CC.price=n||450000}
 calc(seller()?4:0)}
function extra(){personalForm();offerForm();updateForm();
 $('fDeal').innerHTML='<div class="grid">'+`<label>Deal stage<select data-a="st"><option value="">None</option>${stages().map((x,i)=>`<option value="${i+1}"${stageNo()==i+1?' selected':''}>${i+1}. ${x[0]}</option>`).join('')}</select></label></div><div id="flinks"></div><small>Use a folder made for this client only. Set who can open it in Drive, Dropbox or Dotloop.</small>`+setupTools();linkForm();
 $('fExtra').innerHTML=`<h3>Featured listings (up to 3)</h3>`+[0,1,2].map(i=>`<div class="grid">`+['Address / title','Price','Status','Listing URL'].map((t,j)=>j===2?`<label>${t}<select data-l="${i}-2">${['Active','Under Contract','Just Sold'].map(o=>`<option${g(S.ls,i,2)===o?' selected':''}>${o}</option>`).join('')}</select></label>`:`<label>${t}<input data-l="${i}-${j}" placeholder="${['123 Oak St, Austin, TX','$525,000','','https://www.zillow.com/homedetails/...'][j]}" value="${esc(g(S.ls,i,j))}"></label>`).join('')+'</div><button type="button" data-clr="'+i+'">Clear listing '+(i+1)+'</button>').join('<hr>')+'<h3>Local utilities &amp; services</h3>'+UT.map((r,i)=>'<div class="grid">'+['name','phone','website'].map((t,j)=>`<label>${r} ${t}<input data-u="${i}-${j}" placeholder="${[['Austin Energy','Austin Water','Spectrum','City Waste Services'][i],'(555) 234-5678','https://example.com'][j]}" value="${esc(g(S.ut,i,j))}"></label>`).join('')+'</div>').join('<hr>')+'<h3>Custom PDFs &amp; Guides (up to 3)</h3>'+[0,1,2].map(i=>'<div class="grid">'+['PDF Title','PDF URL (https)'].map((t,j)=>`<label>${t}<input data-g="${i}-${j}" maxlength="${j?1000:80}" placeholder="${['e.g., 2026 Home Buyer Guide','https://drive.google.com/...'][j]}" value="${esc(g(S.pd,i,j))}"></label>`).join('')+`<label>Show to<select data-ga="${i}">${[['','Buyers and sellers'],['b','Buyers only'],['s','Sellers only']].map(([v,t])=>`<option value="${v}"${g(S.pd,i,2)===v?' selected':''}>${t}</option>`).join('')}</select></label></div><button type="button" data-clrp="${i}">Clear PDF ${i+1}</button>`).join('<hr>')}
const fmtPrice=p=>{const t=String(p||'').trim(),m=t.replace(/[$,\s]/g,'');return /^\d+(\.\d+)?$/.test(m)?'$'+Number(m).toLocaleString('en-US',{maximumFractionDigits:0}):t};
const normUrl=u=>{let t=String(u||'').trim();if(!t)return'';if(!/^[a-z][a-z0-9+.-]*:\/\//i.test(t))t='https://'+t.replace(/^\/+/,'');return safeUrl(t)};
function icon(){const m=document.querySelector('meta[name=apple-mobile-web-app-title]');if(m)m.content=(S.n||'Client Hub').slice(0,24);try{const c=document.createElement('canvas');c.width=c.height=180;const x=c.getContext('2d'),p=hex(S.c1)?S.c1:'#0F172A',q=hex(S.c2)?S.c2:'#C59B27';x.fillStyle=p;x.fillRect(0,0,180,180);x.fillStyle=q;x.fillRect(0,150,180,30);x.fillStyle=on(p);x.font='600 76px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText((S.n||'').trim().split(/\s+/).map(w=>w[0]||'').slice(0,2).join('').toUpperCase()||'H',90,70);$('ati').href=c.toDataURL('image/png')}catch(e){}}
function listings(){const L=(!seller()&&Array.isArray(S.ls)?S.ls:[]).filter(l=>l&&l[0]);$('listings').innerHTML=L.length?'<div class="strip">'+L.map(l=>{const c=normUrl(l[3]),T=c?'a':'div';return`<${T} class="lc"${c?` href="${esc(c)}" target="_blank" rel="noopener noreferrer"`:''}><span class="bdg ${{'Under Contract':'a2','Just Sold':'a3'}[l[2]]||'a1'}">${esc(l[2]||'Active')}</span><b>${esc(l[0])}</b>${l[1]?`<span class="pr">${esc(fmtPrice(l[1]))}</span>`:''}${c?'<small class="vl">View Listing ↗</small>':''}</${T}>`}).join('')+'</div>':''}
function utils(){const u=Array.isArray(S.ut)?S.ut:[];if(!u.some(x=>x&&nm(x[0])))return'';return`<div style="grid-column:1/-1;margin-top:8px"><h2>Local Utilities — ${seller()?'Disconnect &amp; Final Billing':'Start New Service'}</h2><p style="margin:0">${seller()?'Schedule your final meter reading and shutoff date for closing day.':'Contact providers 3–5 days before closing to transfer service into your name.'}</p></div>`+UT.map((r,i)=>{const[n0,p,w]=u[i]||[],n=nm(n0);return n?`<div class="card"><h3>${r}</h3><p>${esc(n)}</p><div class="row">${tel(p)?`<a class="btn pri" href="tel:${tel(p)}">Call</a>`:''}${web(w)?`<a class="btn sec" href="${esc(w)}" target="_blank" rel="noopener noreferrer">Website</a>`:''}</div></div>`:''}).join('')}
function applyPf(){const p=S.pf;if(!p||typeof p!=='object')return;const n=x=>Math.max(0,Math.min(1e8,+x||0));if(p.p){[0,2,3].forEach(i=>V[i].price=n(p.p));CC.price=n(p.p)}if(p.s){V[4].sale=n(p.s);[0,1,2].forEach(i=>V[5]['p'+i]=n(p.s))}if(p.o)V[4].pay=V[5].pay=n(p.o)}
$('pfg').onclick=async()=>{if(!gate())return;const u=PFL;$('pfl').value=u;if(await copyTxt(u))$('msg').textContent='Custom link copied.';else $('pfl').select()};
['pfp','pfs','pfo'].forEach(id=>$(id).addEventListener('input',refresh));
/* validation */
const MSG={name:'Enter a real name (at least 2 letters, no random characters).',vend:'Enter a real business or provider name, not a placeholder like "Yes", "N/A" or "Test".',addr:'Enter a real address or title, e.g. 123 Oak St, Austin, TX.',phone:'Enter a valid phone number with 10 to 15 digits, e.g. (555) 234-5678.',book:'Please enter a valid email address or full https:// booking link.',email:'Enter a valid email address, e.g. name@example.com.',url:'Please enter a valid website URL (e.g., https://example.com).',price:'Enter a number greater than $1,000, e.g. $525,000.',hex:'Enter a 6-character hex color, e.g. #0F172A.'};
const KB5=['qwert','werty','ertyu','rtyui','tyuio','yuiop','asdfg','sdfgh','dfghj','fghjk','ghjkl','zxcvb','xcvbn','cvbnm'];
const gib=w=>{const l=w.toLowerCase();if(/(.)\1{3,}/.test(l))return true;if(l.length<4||!/[a-z]/.test(l))return false;if(!/[aeiouy]/.test(l)||/[^aeiouy]{5,}/.test(l))return true;if(l.length>=8&&(l.match(/[aeiouy]/g)||[]).length/l.length<.2)return true;return KB5.some(q=>l.includes(q)||l.includes([...q].reverse().join('')))};
const nameBad=t=>{t=t.trim();return t.length<2||t.replace(/[^\p{L}]/gu,'').length<2||t.split(/[^\p{L}]+/u).filter(Boolean).some(gib)};
const phoneBad=t=>{if(/[a-z]/i.test(t)||/[^\d\s()+.\-]/.test(t))return true;const d=t.replace(/\D/g,'');return d.length<10||d.length>15||/^(\d)\1+$/.test(d)};
const emailOk=t=>/^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/.test(t);
const urlOk=(t,strict)=>{t=t.trim();if(!t||(strict&&!/^https:\/\//i.test(t)))return false;if(!/^[a-z][a-z0-9+.-]*:\/\//i.test(t))t='https://'+t;try{const u=new URL(t);if(u.protocol!=='https:')return false;const p=u.hostname.split('.');return p.length>=2&&p.every(x=>/^[a-z0-9-]+$/i.test(x)&&x[0]!=='-'&&x.slice(-1)!=='-')&&/^([a-z]{2,}|xn--[a-z0-9-]+)$/i.test(p[p.length-1])}catch(e){return false}};
const priceBad=t=>{const m=t.replace(/[$,\s]/g,'');return !/^\d+(\.\d+)?$/.test(m)||+m<=1000};
function rule(el){const d=el.dataset,j=x=>+String(x).split('-')[1];
 if(d.fl)return d.fl.endsWith('-1')?['url',0]:null;
 if(d.a){if(el.type==='color')return null;return({n:['name',1],t:['name',1],b:['name',0],p:['phone',0],x:['phone',0],e:['email',0],u:['url',0],fu:['url',0],h:['url',0],l:['url',0],c1:['hex',1],c2:['hex',1]})[d.a]||null}
 if(d.v)return[['name',0],['phone',0],['email',0]][j(d.v)];
 if(d.l)return[['addr',0],['price',0],null,['url',0]][j(d.l)];
 if(d.u)return[['name',0],['phone',0],['url',0]][j(d.u)];
 if(d.g)return[null,['url',0]][j(d.g)];
 return({pfp:['price',0],pfs:['price',0],pfo:['price',0]})[el.id]||null}
function vMsg(el){const r=rule(el);if(!r)return'';const d=el.dataset;if((d.a==='h'||d.a==='l')&&uploaded(d.a))return'';
 const t=el.value.trim(),ty=r[0];let req=r[1];
 if(d.l){const sl=d.l.split('-')[0];req=[0,1,3].some(k=>(document.querySelector(`[data-l="${sl}-${k}"]`)||{value:''}).value.trim())}
 if(d.g){req=!!(document.querySelector(`[data-g="${d.g.split('-')[0]}-0"]`)||{value:''}).value.trim();if(!t&&req)return'Add the PDF URL, or clear the slot.'}
 if(!t)return req?({price:'Add a price for this listing, or clear the slot.',url:'Add the listing URL, or clear the slot.',addr:'Add the address or title for this listing, or clear the slot.'}[ty]||MSG[ty]):'';
 return({name:()=>nameBad(t)||((d.v||d.u)&&FILL.test(t.replace(/[.\s]+$/,''))),addr:()=>t.length<5||nameBad(t),phone:()=>phoneBad(t),book:()=>!(emailOk(t)||urlOk(t,1)),email:()=>!emailOk(t),url:()=>!urlOk(t),price:()=>priceBad(t),hex:()=>!hex(t)})[ty]()?((d.v||d.u)&&ty==='name'&&!nameBad(t)?MSG.vend:MSG[ty]):''}
function vEl(el,force){if(!rule(el))return;const m=vMsg(el),show=m&&(force||el.value.trim()),c=el.closest('label')||el.parentNode,kk=['a','v','l','u','g','fl'].find(x=>el.dataset[x]!=null),kid=kk?kk+el.dataset[kk]:el.id;
 let er=c.querySelector(`.err[data-k="${kid}"]`);if(!er){er=document.createElement('small');er.className='err';er.dataset.k=kid;er.setAttribute('role','alert');c.append(er)}
 er.textContent=show?m:'';el.classList.toggle('bad',!!show);el.setAttribute('aria-invalid',show?'true':'false')}
function gate(){const bad=[...$('setup').querySelectorAll('input,select')].filter(el=>rule(el)).filter(el=>{vEl(el,true);return vMsg(el)});if(!bad.length)return true;$('msg').textContent='Please fix the highlighted fields before copying or sharing your link.';for(let p=bad[0];p=p.parentElement.closest('details:not([open])');)p.open=true;bad[0].scrollIntoView({block:'center'});bad[0].focus();return false}
$('setup').addEventListener('input',e=>{const el=e.target,d=el.dataset;if(d.g){const o=document.querySelector(`[data-g="${d.g.split('-')[0]}-1"]`);if(o&&o!==el)vEl(o,false)}if(!rule(el))return;vEl(el,false);if(d.l)[0,1,3].forEach(k=>{const o=document.querySelector(`[data-l="${d.l.split('-')[0]}-${k}"]`);if(o&&o!==el)vEl(o,false)});if(/^c\d$/.test(d.a||''))document.querySelectorAll(`[data-a="${d.a}"]`).forEach(x=>vEl(x,false))});
$('setup').addEventListener('focusout',e=>{const el=e.target,r=rule(el);if(!r)return;const v=el.value,t=v.trim();let n=t;
 if(r[0]==='phone'&&!phoneBad(t)&&!t.startsWith('+')&&t.replace(/\D/g,'').length===10){const x=t.replace(/\D/g,'');n=`(${x.slice(0,3)}) ${x.slice(3,6)}-${x.slice(6)}`}
 else if(r[0]==='url'&&urlOk(t)&&!/^[a-z][a-z0-9+.-]*:\/\//i.test(t))n='https://'+t;
 else if(r[0]==='price'&&!priceBad(t))n=fmtPrice(t);
 if(n!==v){el.value=n;el.dispatchEvent(new Event('input',{bubbles:true}))}vEl(el,true)});
$('setup').addEventListener('click',e=>{const c=e.target.dataset.clr;if(c==null)return;S.ls[c]=['','','Active',''];extra();update()});
$('setup').addEventListener('click',e=>{const c=e.target.dataset.clrp;if(c==null)return;S.pd[c]=['',''];extra();update()});
/* QR: byte mode, error correction L, mask 0 */
function qr(text){const E=[7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],N=[1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25];
 const b=new TextEncoder().encode(text);let v=0,raw,cap,e,n;
 do{if(++v>40)return null;let r=(16*v+128)*v+64;if(v>1){const a=(v/7|0)+2;r-=(25*a-10)*a-55;if(v>6)r-=36}raw=r/8|0;e=E[v-1];n=N[v-1];cap=raw-e*n}while(4+(v<10?8:16)+b.length*8>cap*8);
 const bits=[],put=(x,l)=>{while(l--)bits.push(x>>>l&1)};put(4,4);put(b.length,v<10?8:16);b.forEach(x=>put(x,8));put(0,Math.min(4,cap*8-bits.length));while(bits.length%8)bits.push(0);
 const d=[];for(let i=0;i<bits.length;i+=8)d.push(parseInt(bits.slice(i,i+8).join(''),2));for(let p=236;d.length<cap;p^=253)d.push(p);
 const mul=(x,y)=>{let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*285);z^=(y>>>i&1)*x}return z};
 const div=Array(e).fill(0);div[e-1]=1;for(let i=0,root=1;i<e;i++,root=mul(root,2))for(let j=0;j<e;j++){div[j]=mul(div[j],root);if(j+1<e)div[j]^=div[j+1]}
 const short=n-raw%n,len=raw/n|0,bl=[];for(let i=0,k=0;i<n;i++){const x=d.slice(k,k+=len-e+(i<short?0:1)),r=Array(e).fill(0);x.forEach(c=>{const f=c^r.shift();r.push(0);div.forEach((q,j)=>r[j]^=mul(q,f))});if(i<short)x.push(0);bl.push(x.concat(r))}
 const out=[];for(let i=0;i<bl[0].length;i++)bl.forEach((x,j)=>{if(i!==len-e||j>=short)out.push(x[i])});
 const s=v*4+17,m=[...Array(s)].map(()=>Array(s).fill(0)),F=m.map(r=>r.slice()),set=(x,y,c)=>{m[y][x]=c?1:0;F[y][x]=1};
 for(let i=0;i<s;i++){set(6,i,!(i&1));set(i,6,!(i&1))}
 for(const[cx,cy]of[[3,3],[s-4,3],[3,s-4]])for(let y=-4;y<5;y++)for(let x=-4;x<5;x++){const k=Math.max(Math.abs(x),Math.abs(y));if(cx+x>=0&&cx+x<s&&cy+y>=0&&cy+y<s)set(cx+x,cy+y,k!==2&&k!==4)}
 if(v>1){const a=(v/7|0)+2,step=v===32?26:Math.ceil((v*4+4)/(a*2-2))*2,P=[6];for(let p=s-7;P.length<a;p-=step)P.splice(1,0,p);P.forEach((cx,i)=>P.forEach((cy,j)=>{if((!i&&!j)||(!i&&j===a-1)||(i===a-1&&!j))return;for(let y=-2;y<3;y++)for(let x=-2;x<3;x++)set(cx+x,cy+y,Math.max(Math.abs(x),Math.abs(y))!==1)}))}
 let r=8;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*1335);const fm=((8<<10)|r)^21522,B=i=>fm>>>i&1;
 for(let i=0;i<6;i++)set(8,i,B(i));set(8,7,B(6));set(8,8,B(7));set(7,8,B(8));for(let i=9;i<15;i++)set(14-i,8,B(i));
 for(let i=0;i<8;i++)set(s-1-i,8,B(i));for(let i=8;i<15;i++)set(8,s-15+i,B(i));set(8,s-8,1);
 if(v>6){let t=v;for(let i=0;i<12;i++)t=(t<<1)^((t>>>11)*7973);const w=v<<12|t;for(let i=0;i<18;i++){const a=s-11+i%3,c=i/3|0;set(a,c,w>>>i&1);set(c,a,w>>>i&1)}}
 let i=0;for(let R=s-1;R>0;R-=2){if(R===6)R=5;for(let t=0;t<s;t++)for(let j=0;j<2;j++){const x=R-j,y=(R+1)&2?t:s-1-t;if(!F[y][x]&&i<out.length*8){m[y][x]=out[i>>>3]>>>(7-(i&7))&1;i++}}}
 let path='';for(let y=0;y<s;y++)for(let x=0;x<s;x++)if(m[y][x]^(!F[y][x]&&!((x+y)&1)))path+=`M${x+4} ${y+4}h1v1h-1z`;
 return`<svg viewBox="0 0 ${s+8} ${s+8}" shape-rendering="crispEdges" role="img" aria-label="QR code"><rect width="100%" height="100%" fill="#fff"/><path d="${path}" fill="#000"/></svg>`}
$('mkFlyer').onclick=()=>{if(!gate())return;const code=qr(QRL);if(!code){$('msg').textContent='Your link is too long for a QR code. Shorten the URLs or vendor details.';return}
 $('flyer').innerHTML=`<div class="row"><button class="pri" data-act="print">Print / Save as PDF</button><button data-act="close">Close</button></div><div class="sheet">${logo()}${avatar()}<h2>${esc(S.n)}</h2><p>${esc(S.t)}, ${esc(S.b)}</p><h1>Scan to calculate your monthly payment on this home &amp; access the full buyer roadmap.</h1>${code}<p>${esc(S.p)}</p><small>Illustrative estimates for planning purposes only. Equal Housing Opportunity.</small></div>`;$('flyer').hidden=false};

const SV=(()=>{try{return JSON.parse(sessionStorage.getItem('hubView'))||{}}catch(e){return{}}})(),saveV=()=>{try{sessionStorage.setItem('hubView',JSON.stringify(SV))}catch(e){}};
function mode(m){if(m==='setup'){viewRole=null}SV.m=m;saveV();$('home').hidden=m!=='home';$('setup').hidden=m!=='setup';$('kits').hidden=m!=='kits';$('clientSlot').hidden=m!=='preview';$('stick').hidden=m!=='setup';$(m==='setup'?'phone':'clientSlot').append($('hub'));[['mH','home'],['mS','setup'],['mC','preview'],['mK','kits']].forEach(([i,k])=>$(i).className=m===k?'on':'');scrollTo(0,0);hub()}
const menu=o=>{$('drawer').hidden=$('veil').hidden=!o;$('burger').setAttribute('aria-expanded',o)};
const go=m=>{mode(m);menu(false);window.scrollTo(0,0)};
$('burger').onclick=()=>{menu(true);$('mH').focus()};$('veil').onclick=$('drawer').querySelector('.x').onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('drawer')&&!$('drawer').hidden){menu(false);$('burger').focus()}});
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
$('mH').onclick=()=>go('home');$('mS').onclick=()=>go('setup');$('mC').onclick=()=>go('preview');$('mK').onclick=()=>go('kits');$('goPrev').onclick=()=>go('preview');

const KB=[
['b',`Pre-Approval vs. Pre-Qualification: What’s the Difference?`,`A pre-qualification is only a rough estimate based on numbers you tell a lender over the phone, whereas a formal pre-approval means a lender has verified your income, credit, and assets. In a competitive market, sellers treat a verified pre-approval letter as proof you can actually close. Getting fully pre-approved before touring homes locks in your true budget and puts your offer at the front of the line.`,`Ask your lender for a "fully underwritten pre-approval" if possible—it makes your offer almost as strong as cash.`],
['b',`How Much Cash Do I Actually Need at Closing?`,`Beyond your down payment (typically 3% to 20% of the purchase price), buyers also pay closing costs that generally run 2% to 5% of the loan amount. These cover lender origination fees, appraisal, title insurance, property tax escrows, and homeowner's insurance. Your earnest money deposit—usually 1% to 2% paid right after offer acceptance—is credited toward that final total on closing day.`,`Use the Cash-to-Close Calculator in the Calculators tab to model your exact numbers before writing an offer.`],
['b',`How Buyer Representation & Agent Compensation Work in 2026`,`Under current industry rules, home buyers sign a written Buyer Representation Agreement before touring properties so your agent's duties, services, and fee structure are 100% transparent upfront. You and your agent agree on their compensation ahead of time, and in many transactions, we can still negotiate for the seller to cover some or all of that fee as part of your offer concessions. Having dedicated representation ensures someone is legally obligated to protect your price, terms, and inspection rights.`,`Never tour a home with the listing agent alone expecting them to represent your side—their legal duty is to get the highest price for the seller.`],
['b',`What Does a Home Inspection Cover (and What Doesn't It)?`,`A general home inspector evaluates the visible, accessible systems of the property—including the roof, foundation, electrical panel, plumbing, HVAC, attic, and major appliances. However, standard inspections do not look inside walls or inspect underground sewer lines, septic tanks, pools, or radon levels unless you add specialized scopes. The goal isn't to find a "perfect" house, but to uncover major safety or structural issues before your contingency deadline expires.`,`Focus negotiations on major safety, roof, foundation, or mechanical items rather than minor cosmetic wear like scuffed paint.`],
['b',`Underwriting & The "Credit Freeze" Rule Before Closing`,`Between offer acceptance and closing day, your mortgage lender verifies your financial stability from start to finish—and they will pull your credit and verify employment one final time right before funding. Opening a new credit card, financing furniture or a car, moving undocumented cash between bank accounts, or changing jobs can delay or derail your loan approval. Keep every account steady until the keys are officially in your hand.`,`Wait until the day after closing to order new appliances, mattresses, or living room furniture.`],
['s',`How We Price Your Home to Win the First 14 Days on Market`,`Buyer activity and online views peak during the first two weeks a home hits the market, making your initial list price your strongest marketing lever. Overpricing "just to leave room to negotiate" causes qualified buyers to skip your listing while helping nearby homes sell faster—often forcing price cuts that net you less in the end. Pricing strategically based on recent comparable sales creates urgency and drives stronger early offers.`,`Online automated estimates don't see your upgrades, lot privacy, or interior condition—always rely on a custom Comparative Market Analysis.`],
['s',`Understanding Seller Net Proceeds ("Your Walk-Away Check")`,`Your sale price is only the starting number—your true bottom line is your net proceeds after subtracting your remaining mortgage payoff, prorated property taxes, title/escrow fees, any agreed buyer concessions, and brokerage compensation. Reviewing a clear net sheet before accepting an offer lets you compare competing bids based on what you actually keep, not just the top-line offer price.`,`Test different sale prices and concession scenarios anytime using the Seller Net Proceeds Calculator in the Calculators tab.`],
['s',`Top 5 High-ROI Prep Steps Before Listing Photos`,`You don't need an expensive remodel to command top dollar—small, high-impact updates deliver the best return on investment. Focus on decluttering 30% of closets and countertops, swapping all bulbs to matching warm-white LEDs, touching up scuffed baseboards, refreshing front-yard mulch, and scheduling a deep professional clean. Bright, uncluttered spaces photograph larger and create an immediate emotional connection online.`,`Buyers judge a home within the first 7 seconds of viewing the main MLS photo and walking up to the front porch.`],
['s',`Repair Credits vs. Fixing Items: How Inspection Negotiations Work`,`After the buyer's inspection, they may ask for repairs or a closing cost credit to address legitimate system or safety findings. Offering an agreed closing credit is often faster and less stressful than hiring contractors on a tight deadline, while letting the buyer handle updates after closing. Every repair request is negotiable, and we weigh each item against your net bottom line and backup buyer demand.`,`Knocking out obvious small maintenance fixes like leaky faucets, burnt bulbs, and dirty HVAC filters before listing prevents buyers from over-inspecting.`],
['s',`What Happens Between Clear-to-Close and Handing Over the Keys?`,`Once the buyer's lender issues "Clear-to-Close," the title company prepares the final settlement statement (ALTA/CD) showing your exact net wire payout. You will sign your closing documents, the buyer completes a final walkthrough to confirm the home is broom-clean and in agreed condition, and once funds disburse and the deed records, ownership officially transfers. Always verify wire instructions by phone using a known number to protect against wire fraud.`,`Cancel homeowner's insurance and transfer utilities effective the day after closing so there is zero gap in coverage.`]];
const md=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<i>$1</i>');
let kf='',kq='';
$('t3').innerHTML=`<input id="kq" type="search" placeholder="Search guides, closing costs, inspections..." aria-label="Search guides"><div class="row" id="kp">${[['','All (10)'],['b','For Buyers (5)'],['s','For Sellers (5)']].map(p=>`<button data-f="${p[0]}">${p[1]}</button>`).join('')}</div><div id="kl"></div>`;
function kb(){$('kp').querySelectorAll('button').forEach(b=>b.className=b.dataset.f===kf?'on':'');
 $('kp').hidden=locked();const f=locked()?(seller()?'s':'b'):kf;
 const r=KB.filter(k=>(!f||k[0]===f)&&(k[1]+' '+k[2]+' '+k[3]).toLowerCase().includes(kq)).sort((a,b)=>(b[0]===(seller()?'s':'b'))-(a[0]===(seller()?'s':'b')));
 $('kl').innerHTML=r.map(k=>`<details class="card kb"><summary><span class="tag">${k[0]==='b'?'For buyers':'For sellers'}</span>${md(k[1])}</summary><div class="body"><p>${md(k[2])}</p><p class="tip"><b>Pro Tip:</b> ${md(k[3])}</p></div></details>`).join('')||'<p class="card">No guides match your search.</p>'}
$('kq').oninput=e=>{kq=e.target.value.trim().toLowerCase();kb()};$('kp').onclick=e=>{if(e.target.dataset.f!==undefined){kf=e.target.dataset.f;kb()}};kb();
/* Email triggers: native mailto on phones, a small choice menu on desktop */
const mailtoUrl=(to,su,body)=>'mailto:'+to+'?subject='+encodeURIComponent(su)+'&body='+encodeURIComponent(body);
const gmailUrl=(to,su,body)=>{let b=body;while(encodeURIComponent(b).length>6000)b=b.slice(0,Math.floor(b.length*.8))+'…';return'https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(to)+'&su='+encodeURIComponent(su)+'&body='+encodeURIComponent(b)};
const emailA=(cls,label,to,su,body)=>`<a class="btn ${cls} em" href="${esc(mailtoUrl(to,su,body))}" data-to="${esc(to)}" data-su="${esc(su)}" data-body="${esc(body)}">${label}</a>`;
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a.em');
 if(!a||innerWidth<768)return;e.preventDefault();
 window.open(gmailUrl(a.dataset.to,a.dataset.su,a.dataset.body),'_blank','noopener,noreferrer')});
/* My Deal (client notes, saved only in this browser) */
let deal={tours:[],rep:[],safe:{}},curR='Maybe';
const R3=['Love It','Maybe','Pass'],RT=['Safety / Major','Cosmetic'],RP=['Ask for Credit','Ask for Repair'],SAFE=['Confirmed wire instructions by calling a verified phone number (never trusted email changes)','No new credit cards, loans, or large purchases before closing','No job or income changes before funding','Homeowners insurance policy sent to lender'];
const dkey=()=>'hubDeal2:'+location.pathname+':'+slug();
function loadDeal(){try{const d=JSON.parse(localStorage.getItem(dkey())||'{}')||{},a=x=>Array.isArray(x)?x.slice(0,30):[];deal={tours:a(d.tours).map(t=>({a:str(t&&t.a,120),r:R3.includes(t&&t.r)?t.r:'Maybe',n:str(t&&t.n,300)})).filter(t=>t.a),rep:a(d.rep).map(t=>({i:str(t&&t.i,120),t:RT.includes(t&&t.t)?t.t:RT[0],p:RP.includes(t&&t.p)?t.p:RP[0]})).filter(t=>t.i),safe:d.safe&&typeof d.safe==='object'?d.safe:{},kd:d.kd&&typeof d.kd==='object'?d.kd:{},ck:d.ck&&typeof d.ck==='object'?d.ck:{}}}catch(e){deal={tours:[],rep:[],safe:{},kd:{},ck:{}}}}
const saveDeal=()=>{try{localStorage.setItem(dkey(),JSON.stringify(deal))}catch(e){}};
function dsend(body,label,subj){const em=safeMail(S.e);return(tel(S.x)?`<a class="btn pri" href="${smsHref(tel(S.x),body)}">${label} ${esc(S.n)}</a>`:'')+emailA('sec','Email '+esc(S.n),em,subj,body)}
/* Closing dates, action checklist and loan rules */
const KD=['Earnest Money Due Date','Inspection Contingency Deadline','Loan Commitment / Appraisal Date','Closing / Key Handover Date'];
const STEPS=['Submit Earnest Money Deposit','Schedule & Attend Home Inspection','Send Updated Pay Stubs & Bank Statements to Lender',"Bind Homeowner's Insurance Policy",'Complete Final Walkthrough','Confirm Wire Instructions by Phone (Wire Fraud Check)'];
const DONT=["Don't open new credit cards or loans (even \"0% APR\" store cards)","Don't buy furniture, appliances, or a car until after keys are in hand","Don't move large undocumented cash between bank accounts","Don't change jobs or pay structure without talking to your lender first","Don't miss any current bill payments"];
const SSTEPS=['Complete Home Prep & Photos','Review and Sign Seller Disclosures','Keep the Home Show-Ready','Review Offers with Your Agent','Provide Access for Inspection & Appraisal','Confirm Wire Instructions by Phone (Wire Fraud Check)'];
const steps=()=>S.cl&&S.cl.length?S.cl:seller()?SSTEPS:STEPS;
/* Deal details and dates come only from the agent; the client view never edits them */
const agentDay=i=>(S.kd&&S.kd[i])||'',day=agentDay;
const nice=d=>d?new Date(d+'T00:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}):'To be confirmed';
const summary=()=>`<div class="grid">${[['Client',S.cn],[seller()?'Listing address':'Target property',S.pa],[seller()?'Listing price':'Target budget',S.pp],['Deal stage',S.st&&stages()[stageNo()-1][0]]].map(([l,v])=>`<div class="card sum"><small>${l}</small><b>${esc(v||'To be confirmed')}</b></div>`).join('')}</div>`;
const stepDone=(t,i)=>Object.prototype.hasOwnProperty.call(deal.ck,t)?!!deal.ck[t]:(S.ck||[]).includes(i);
function badge(){const el=$('cdown');if(!el)return;const c=day(3);if(!c){el.textContent='Add your closing date';return}
 const[y,m,d]=c.split('-').map(Number),t=new Date(),n=Math.round((Date.UTC(y,m-1,d)-Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()))/864e5);
 el.textContent=n>0?n+(n===1?' Day':' Days')+' Until Closing':n===0?'Closing Day!':'Closed'}
function pills(){const box=$('pills');if(!box)return;const n=stageNo(),t=new Date(),today=new Date(t-t.getTimezoneOffset()*6e4).toISOString().slice(0,10),next=KD.map((l,i)=>[agentDay(i),l]).filter(x=>x[0]>=today).sort()[0],all=steps(),done=all.filter(stepDone).length;
 const pill=(h,v,tag='div',x='')=>`<${tag} ${x} style="border:1px solid #E2E8F0;border-left:4px solid #B40101;border-radius:8px;padding:8px 10px;background:#fff;color:#1E293B;text-align:left;min-width:0"><small>${h}</small><b style="font-size:15px">${esc(v)}</b></${tag}>`;
 box.innerHTML=pill('Current Stage',n?`Stage ${n} of 6: ${stages()[n-1][0]}`:'To be confirmed')+pill('Next Deadline',next?`${nice(next[0])} · ${next[1]}`:'Dates TBD')+pill('Action Checklist',`${done}/${all.length} Tasks Done ›`,'button','type="button" data-jump="1"')}
function progress(){pills();const l=steps(),n=l.filter(stepDone).length;$('prog').textContent=n+' of '+l.length+' Completed';$('pbar').max=l.length;$('pbar').value=n}
const toolCards=()=>summary()+`<div class="card cd"><div class="cdh"><h2>Closing Countdown &amp; Key Dates</h2><strong id="cdown" role="status"></strong></div><ol class="tl">${KD.map((t,i)=>`<li><small>${t}</small><b>${nice(day(i))}</b></li>`).join('')}</ol><button type="button" class="pri" id="ics">Add Key Dates to Calendar</button><small id="icsmsg" role="status"></small></div>
<details class="card fold" id="ckbox" ${sec('ck')}><summary><span>Your Action Checklist<br><b id="prog"></b></span></summary><progress id="pbar"></progress>${steps().map((t,i)=>`<label class="chk"><input type="checkbox" data-step="${i}" ${stepDone(t,i)?'checked':''}><span>${esc(t)}</span></label>`).join('')}</details>
<div class="warnc"><h3>5 Things NOT to Do Before Closing</h3><ul>${DONT.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
function ics(){const rows=KD.map((t,i)=>[t,day(i),i]).filter(r=>r[1]);if(!rows.length){$('icsmsg').textContent='Enter at least one date first.';return}
 const ymd=x=>x.toISOString().slice(0,10).replace(/-/g,''),stamp=new Date().toISOString().replace(/[-:]|\.\d+/g,''),tx=x=>x.replace(/[\\;,]/g,'\\$&');
 const ev=rows.flatMap(([t,v,i])=>{const a=new Date(v+'T00:00:00Z'),b=new Date(+a+864e5);return['BEGIN:VEVENT','UID:keydate-'+i+'@realtor-client-hub','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+ymd(a),'DTEND;VALUE=DATE:'+ymd(b),'SUMMARY:'+tx(t),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+tx(t),'TRIGGER:-P1D','END:VALARM','END:VEVENT']});
 const url=URL.createObjectURL(new Blob([['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Realtor Client Hub//EN',...ev,'END:VCALENDAR',''].join('\r\n')],{type:'text/calendar;charset=utf-8'})),a=document.createElement('a');
 a.href=url;a.download='closing-key-dates.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);$('icsmsg').textContent='Calendar file created. Open it to add your dates.'}
$('t4').addEventListener('click',e=>{if(e.target.id==='ics')ics()});
$('t4').addEventListener('change',e=>{const{step}=e.target.dataset;
 if(step!=null){deal.ck[steps()[step]]=e.target.checked;saveDeal();progress();nextRender()}});
setInterval(badge,60000);document.addEventListener('visibilitychange',badge);
/* agent setup fields */
const setupTools=()=>`<h3>Key contract dates</h3><small>These dates, the checklist and its ticks travel inside this client's link.</small><div class="grid">${KD.map((t,i)=>`<label>${t}<input type="date" data-kd="${i}" value="${agentDay(i)}"></label>`).join('')}</div><details class="fold" ${sec('cl')}><summary>Edit Client Checklist</summary><label>One step per line (up to 12)<textarea data-cl rows="7">${esc(steps().join('\n'))}</textarea></label><small>Tick any step already completed.</small><div id="fDone">${doneBoxes()}</div></details><button type="button" data-clrk>Clear dates &amp; checklist</button>`;
const doneBoxes=()=>steps().map((t,i)=>`<label><input type="checkbox" data-cd="${i}" ${(S.ck||[]).includes(i)?'checked':''}>${esc(t)}</label>`).join('');
$('setup').addEventListener('input',e=>{const{kd,cd,cl}=e.target.dataset;
 if(kd!=null){S.kd=[0,1,2,3].map(agentDay);S.kd[kd]=e.target.value}
 else if(cd!=null){S.ck=(S.ck||[]).filter(n=>n!==+cd);if(e.target.checked)S.ck.push(+cd)}
 else if(cl!=null){const done=(S.ck||[]).map(n=>steps()[n]);S.cl=e.target.value.split('\n').map(x=>x.trim().slice(0,100)).filter(Boolean).slice(0,12);S.ck=steps().map((t,i)=>done.includes(t)?i:-1).filter(i=>i>=0);$('fDone').innerHTML=doneBoxes()}
 else return;update()});
$('setup').addEventListener('click',e=>{if(e.target.dataset.clrk==null)return;delete S.kd;delete S.ck;delete S.cl;extra();update()});
const pre=(i,j)=>(S.of&&S.of[i]&&S.of[i][j])||'';
/* client edits stay on this device, kept separate for each client and property */
const okey=()=>'hubOffers:'+location.pathname+':'+[S.n,S.cn,S.pa].map(x=>String(x||'').toLowerCase().replace(/[^a-z0-9]+/g,'-')).join(':')+FILE_KEY;
let OE={},ofOpen=null,ofType;
const loadOf=()=>{try{const d=JSON.parse(localStorage.getItem(okey())||'{}');OE=d&&typeof d==='object'?d:{}}catch(e){OE={}}},saveOf=()=>{try{localStorage.setItem(okey(),JSON.stringify(OE))}catch(e){}};
const ov=(i,j)=>Object.prototype.hasOwnProperty.call(OE,i+'-'+j)?str(OE[i+'-'+j],60):pre(i,j);
const amt=t=>{const m=String(t).replace(/[$,\s]/g,'');return /^\d+(\.\d+)?$/.test(m)?+m:null};
function ofField(i,j,val,attr){const[l,type]=OFL[j],a=`${attr}="${i}-${j}" aria-label="Offer ${i+1} ${l}"`;
 return`<label>${l}${Array.isArray(type)?`<select ${a}><option value="">Select</option>${type.map(o=>`<option${val===o?' selected':''}>${o}</option>`).join('')}</select>`:`<input ${a} ${type==='d'?'type="date"':type==='$'?'inputmode="decimal"':'maxlength="60"'} placeholder="${type==='t'?'Offer '+(i+1)+' — Conventional':''}" value="${esc(val)}">`}</label>`}
const ofCols=fn=>`<div style="display:grid;grid-auto-flow:column;grid-auto-columns:minmax(220px,1fr);gap:10px;overflow-x:auto;padding-bottom:8px">${[0,1,2].map(i=>`<div style="border:1px solid #E2E8F0;border-top:4px solid #B40101;border-radius:8px;padding:10px;min-width:0"><b style="color:#1E293B">Offer ${i+1}</b>${fn(i)}</div>`).join('')}</div>`;
function ofResults(){const O=[0,1,2].map(i=>{const v=OFL.map((f,j)=>ov(i,j)),price=amt(v[1]),c=amt(v[6]),bad=[1,3,6].some(j=>v[j]&&amt(v[j])===null);
  return{name:v[0]||'Offer '+(i+1),v,price,net:price&&(!v[6]||c!==null)?price-(c||0):null,bad}});
 O.forEach((o,i)=>{$('onet'+i).innerHTML=(o.net===null?'—':money(o.net))+(o.bad?'<span class="err">Use numbers only in dollar fields.</span>':'')});
 const L=O.filter(o=>o.net!==null),out=[];
 const add=(label,list,get,best,show)=>{if(list.length<2)return;const vals=list.map(get),top=best(vals),who=list.filter(o=>get(o)===top);
  out.push(`<li><b>${label}:</b> ${who.length===list.length?'Same for all compared':who.map(o=>esc(o.name)).join(' &amp; ')}${show?' ('+show(top)+')':''}</li>`)};
 const max=a=>Math.max(...a),min=a=>Math.min(...a),first=a=>[...a].sort()[0];
 add('Highest Net Offer Value',L,o=>o.net,max,money);
 add('Highest Purchase Price',L,o=>o.price,max,money);
 add('Largest Earnest Money',L.filter(o=>amt(o.v[3])!==null),o=>amt(o.v[3]),max,money);
 if(L.every(o=>o.v[4]&&o.v[5]))add('Fewest Contingencies',L,o=>(o.v[4]!=='Waived')+(o.v[5]!=='Waived'),min,n=>n+' of 2');
 add('Earliest Closing',L.filter(o=>o.v[7]),o=>o.v[7],first,nice);
 const cash=L.filter(o=>o.v[2]==='Cash');if(cash.length)out.push(`<li><b>Cash:</b> ${cash.map(o=>esc(o.name)).join(' &amp; ')}</li>`);
 $('osum').innerHTML=L.length<2?'<small>Add a price to at least two offers to see the differences.</small>':`<ul style="margin:0;padding-left:18px">${out.join('')}</ul>`}
function ofRender(){loadOf();if(ofType!==seller()){ofType=seller();ofOpen=null}
 $('t4').insertAdjacentHTML('afterbegin',`<details class="card" id="ofbox"${(ofOpen??seller())?' open':''}><summary class="btn" style="background:#1E293B;color:#fff;border-color:#1E293B">Offer Comparison</summary>
 <p>Compare up to 3 offers. Your edits are saved on this device only.</p>${ofCols(i=>OFL.map((f,j)=>ofField(i,j,ov(i,j),'data-o')).join('')+`<div style="border-top:2px solid #1E293B;padding-top:6px">Estimated Net Offer Value<b id="onet${i}" style="display:block;font-size:22px;color:#1E293B"></b></div>`)}
 <div style="border-left:4px solid #B40101;background:#F1F5F9;color:#1E293B;padding:10px 12px;margin:10px 0;overflow-wrap:anywhere"><h3>Key Trade-Offs Summary</h3><div id="osum" aria-live="polite"></div></div>
 <small>Net Offer Value is purchase price minus seller concessions. Actual net proceeds depend on closing costs, commissions, taxes and mortgage payoff. Review every offer's full terms with your agent.</small>
 <button type="button" id="oreset" style="margin-top:8px">Reset to agent's figures</button></details>`);
 $('ofbox').ontoggle=e=>{ofOpen=e.target.open};ofResults()}
$('t4').addEventListener('input',e=>{const k=e.target.dataset.o;if(k){OE[k]=e.target.value;saveOf();ofResults()}});
$('t4').addEventListener('change',e=>{const k=e.target.dataset.o;if(k&&OFL[k.split('-')[1]][1]==='$'){e.target.value=OE[k]=fmtPrice(e.target.value);saveOf();ofResults()}});
$('t4').addEventListener('click',e=>{if(e.target.id==='oreset'&&e.target.dataset.sure){OE={};saveOf();ofOpen=true;dealRender()}else if(e.target.id==='oreset'){e.target.dataset.sure=1;e.target.textContent='Tap again to erase your edits'}});
/* agent pre-fill */
function offerForm(){let box=$('ofset');if(!box){box=document.createElement('details');box.className='card';box.id='ofset';$('pers').after(box)}
 box.hidden=!seller();box.innerHTML='<summary>Offer comparison: pre-fill up to 3 offers (optional)</summary><small>These travel inside the client link and are readable by anyone who has it.</small>'+ofCols(i=>OFL.map((f,j)=>ofField(i,j,pre(i,j),'data-of')).join(''))}
function ofAgent(e){const k=e.target.dataset.of;if(!k)return;const[i,j]=k.split('-').map(Number);if(e.type==='change'&&OFL[j][1]==='$')e.target.value=fmtPrice(e.target.value);
 S.of=[0,1,2].map(a=>OFL.map((f,b)=>pre(a,b)));S.of[i][j]=e.target.value;loadOf();delete OE[k];saveOf();update()}
$('setup').addEventListener('input',ofAgent);$('setup').addEventListener('change',ofAgent);
const MILES={b:['Pre-Approval Complete','Offer Submitted','Offer Accepted','Home Inspection Completed','Appraisal Received','Clear to Close','Closing Scheduled','Closed'],
 s:['Home Prep & Photos Complete','Listed on MLS','Open House / Showings Active','Offers Received','Under Contract','Inspection & Repairs Agreed','Clear to Close','Closed']};
/* newest first; for the same date, the one added last wins */
const ups=()=>(S.up||[]).map((u,i)=>[...u,i]).sort((a,b)=>b[0].localeCompare(a[0])||b[3]-a[3]);
const badgeUp=t=>`<span style="background:#1E293B;color:#fff;border-radius:99px;padding:2px 10px;font-size:12px;font-weight:700">${esc(t)}</span>`;
const upWrap=document.createElement('div');upWrap.id='updates';$('head').before(upWrap);
function updateRender(){const L=ups(),nx=S.nx||'',on=L.length||nx||[S.cn,S.pa,S.pp,S.tl,S.wm].some(Boolean);upWrap.hidden=!on;if(!on){upWrap.innerHTML='';return}
 if(!L.length&&!nx){upWrap.innerHTML='<div class="card" style="border-left:5px solid #B40101;color:#1E293B">Hub active — awaiting first transaction milestone</div>';return}
 const li=u=>`<li style="border-left:3px solid #B40101;padding:0 0 12px 12px;margin:0">${badgeUp(u[1])} <small>${nice(u[0])}</small>${u[2]?`<div>${esc(u[2])}</div>`:''}</li>`,list=a=>`<ul style="list-style:none;padding:0;margin:8px 0 0">${a.map(li).join('')}</ul>`,t=L[0];
 upWrap.innerHTML=`<div class="card" style="color:#1E293B;overflow-wrap:anywhere"><h2>Transaction Updates</h2><div style="border:2px solid #B40101;background:#FEF2F2;border-radius:8px;padding:12px"><h3>Latest Update &amp; Next Step</h3>${t?`<div>${badgeUp(t[1])} <small style="display:inline">${nice(t[0])}</small></div>${t[2]?`<div>${esc(t[2])}</div>`:''}`:''}${nx?`<div style="margin-top:8px"><b style="color:#B40101">Next expected action:</b> ${esc(nx)}</div>`:''}</div>${mvDue()?'<button type="button" class="pri" id="mvgo" style="margin-top:10px;width:100%">Open your moving checklist</button>':''}${L.length?`<h3 style="margin-top:12px">Timeline</h3>${list(L.slice(0,3))}${L.length>3?`<details><summary>Earlier updates (${L.length-3})</summary>${list(L.slice(3))}</details>`:''}`:''}</div>`}
upWrap.onclick=e=>{if(e.target.id!=='mvgo')return;tab(4);mvOpen=true;$('mvbox').open=true;$('mvbox').scrollIntoView({block:'start'})};
/* agent composer */
function updateForm(){let box=$('upset');if(!box){box=document.createElement('div');box.className='card';box.id='upset';$('pers').after(box)}
 const d=new Date(),today=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
 box.innerHTML=`<h2>Transaction Updates &amp; Next Step</h2><small>These travel inside the client link, readable by anyone who has it. Send the new link after each change.</small><label>Next expected action<input data-a="nx" maxlength="120" placeholder="Review inspection report by Friday" value="${esc(S.nx||'')}"></label><div class="grid"><label>Date<input type="date" id="ud" value="${today}"></label><label>Milestone<select id="um">${MILES[seller()?'s':'b'].map(m=>`<option>${m}</option>`).join('')}<option value="">Custom update</option></select></label><label>Custom title (custom only)<input id="uc" maxlength="60"></label><label>Short note<input id="un" maxlength="160" placeholder="Sellers signed this morning"></label></div><button type="button" class="pri" id="uadd">Add update</button><small class="err" id="uerr" role="alert"></small>${ups().map(u=>`<div class="dcard">${badgeUp(u[1])} ${nice(u[0])}<p>${esc(u[2])}</p><button type="button" data-udel="${u[3]}">Delete</button></div>`).join('')}`}
$('setup').addEventListener('click',e=>{const del=e.target.dataset.udel;
 if(e.target.id==='uadd'){const date=$('ud').value,title=$('um').value||str($('uc').value,60),err=!isDay(date)?'Choose a date.':!title?'Enter a custom title.':(S.up||[]).length>=10?'You can keep up to 10 updates. Delete an old one first.':'';if(err){$('uerr').textContent=err;return}S.up=[...(S.up||[]),[date,title,str($('un').value,160)]]}
 else if(del!=null)S.up=S.up.filter((u,i)=>i!==+del);else return;
 updateForm();update()});
/* after-closing checklist: ticks and custom tasks stay on this device */
const MOVE=['Schedule moving company or truck rental','Set up and transfer utilities (electric, gas, water, trash)','Schedule internet and Wi-Fi installation','Update mailing address with USPS, banks and subscriptions'];
const HOMEB=['Confirm active homeowners insurance policy and binder','Re-key exterior locks and update smart home / garage codes','Save final Closing Disclosure (CD), deed and title policy in a safe place','File for Homestead Property Tax Exemption (where applicable)','Test smoke / CO detectors and locate main water and electrical shutoffs'];
const HOMES=['Keep homeowners insurance active until the sale has closed and recorded, then cancel','Hand over keys, garage remotes and smart home access','Save the final Closing Disclosure or settlement statement for your taxes','Confirm your mortgage payoff and watch for any escrow refund','Ask a tax professional about reporting the sale'];
const mvGroups=()=>[['Moving & Setup',MOVE,'m'],[seller()?'Post-Closing Seller Essentials':'Post-Closing Homeowner Essentials',seller()?HOMES:HOMEB,'h']];
const mkey=()=>'hubMove:'+location.pathname+':'+[S.n,S.cn,S.pa,seller()?'s':'b'].map(x=>String(x||'').toLowerCase().replace(/[^a-z0-9]+/g,'-')).join(':')+FILE_KEY;
let MV={done:{},own:[]},mvOpen=null,mvWas;
function loadMv(){try{const d=JSON.parse(localStorage.getItem(mkey())||'{}')||{};MV={done:d.done&&typeof d.done==='object'?d.done:{},own:(Array.isArray(d.own)?d.own:[]).slice(0,30).map(x=>({t:str(x&&x.t,120),d:!!(x&&x.d)})).filter(x=>x.t)}}catch(e){MV={done:{},own:[]}}}
const saveMv=()=>{try{localStorage.setItem(mkey(),JSON.stringify(MV))}catch(e){}};
const mvDue=()=>(S.up||[]).some(u=>u[1]==='Clear to Close'||u[1]==='Closed');
function mvProg(){const all=mvGroups().flatMap(([,a,p])=>a.map((t,i)=>!!MV.done[p+i])).concat(MV.own.map(x=>x.d)),n=all.filter(Boolean).length;$('mvn').textContent=n+' of '+all.length+' completed';$('mvbar').max=all.length;$('mvbar').value=n}
function mvBody(){const row=(t,on,attr,extra='')=>`<div style="display:flex;gap:8px;align-items:flex-start"><label class="chk" style="display:flex;gap:4px;flex:1;overflow-wrap:anywhere"><input type="checkbox" ${attr} ${on?'checked':''}><span>${esc(t)}</span></label>${extra}</div>`;
 $('mvlist').innerHTML=mvGroups().map(([h,a,p])=>`<h3 style="margin-top:14px">${h}</h3>`+a.map((t,i)=>row(t,MV.done[p+i],`data-mv="${p+i}"`)).join('')).join('')+(MV.own.length?'<h3 style="margin-top:14px">My tasks</h3>'+MV.own.map((x,i)=>row(x.t,x.d,`data-mvown="${i}"`,`<button type="button" data-mvdel="${i}" aria-label="Delete ${esc(x.t)}">Delete</button>`)).join(''):'');mvProg()}
function mvRender(){loadMv();const due=mvDue();if(mvWas!==due){mvWas=due;mvOpen=null}
 $('t4').insertAdjacentHTML(due?'afterbegin':'beforeend',`<details class="card fold" id="mvbox"${mvOpen?' open':''}${due?' style="border:2px solid #B40101"':''}><summary>After Closing &amp; Moving Checklist${due?' <span style="background:#B40101;color:#fff;border-radius:99px;padding:2px 9px;font-size:12px">Suggested now</span>':''}</summary><b id="mvn" role="status" style="display:block;margin-top:10px"></b><progress id="mvbar" aria-label="Checklist progress" style="accent-color:#B40101"></progress><div id="mvlist"></div><label>Add your own task<input id="mvnew" maxlength="120" placeholder="Arrange pet and child care for moving day"></label><button type="button" class="pri" id="mvadd">Add task</button><small class="err" id="mverr" role="alert"></small><button type="button" class="lnk" id="mvreset">Reset Checklist</button></details>`);
 $('mvbox').ontoggle=e=>{mvOpen=e.target.open};mvBody()}
function mvAdd(){const t=str($('mvnew').value,120);if(t.length<3){$('mverr').textContent='Enter at least 3 characters.';return}if(MV.own.length>=30){$('mverr').textContent='You can add up to 30 tasks.';return}MV.own.push({t,d:false});$('mvnew').value='';$('mverr').textContent='';saveMv();mvBody()}
$('t4').addEventListener('change',e=>{const{mv,mvown}=e.target.dataset;if(mv)MV.done[mv]=e.target.checked;else if(mvown!=null)MV.own[mvown].d=e.target.checked;else return;saveMv();mvProg()});
$('t4').addEventListener('keydown',e=>{if(e.target.id==='mvnew'&&e.key==='Enter')mvAdd()});
$('t4').addEventListener('click',e=>{const b=e.target,d=b.dataset.mvdel;if(b.id==='mvadd')mvAdd();else if(d!=null){MV.own.splice(+d,1);saveMv();mvBody()}
 else if(b.id==='mvreset'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Tap again to clear ticks and your tasks';return}MV={done:{},own:[]};saveMv();delete b.dataset.sure;b.textContent='Reset Checklist';mvBody()}});
/* Recommended next step: agent's note, then the current Roadmap stage, then the My Deal checklist */
const nextEl=document.createElement('div');nextEl.id='nextup';wel.after(nextEl);
const TOOLS=[[/tour homes/i,'tl','Open Home-Tour Scorecard'],[/compare price|review offers/i,'ofbox','Open 3-Offer Comparison'],[/repair|inspection report|review the report/i,'rl','Open Repair Request Builder'],[/wire instructions/i,'sf','Open Safety Check'],[/schedule.*inspection/i,'sch','Request a Time']];
function nextStep(){const nx=str(S.nx,120),n=stageNo(),list=()=>{const l=steps(),i=l.findIndex((t,i)=>!stepDone(t,i));return i<0?null:{text:l[i],from:'Your action checklist',deal:l[i]}};
 if(nx&&!done['nx:'+nx])return{text:nx,from:'From your agent',road:'nx:'+nx};
 if(!n)return list();
 const[name,acts]=stages()[n-1],a=acts.split('|'),j=a.findIndex((x,j)=>!done[(n-1)+'-'+j]);
 if(j>=0)return{text:a[j],from:'Stage '+n+': '+name,road:(n-1)+'-'+j};
 return S.cl&&S.cl.length?list():null}
function nextRender(){const x=nextStep(),tool=x&&TOOLS.find(t=>t[0].test(x.text)&&(seller()?['ofbox','sch'].includes(t[1]):t[1]!=='ofbox')&&(t[1]!=='sch'||tel(S.x)||safeMail(S.e))),card='class="card" style="border:2px solid #B40101;border-left-width:8px;color:#1E293B;overflow-wrap:anywhere;margin-top:0"';
 nextEl.innerHTML=x?`<div ${card}><small>Recommended Next Step</small><h2>${esc(x.text)}</h2><small>${esc(x.from)}</small><div class="row"><button type="button" data-done style="background:#B40101;border-color:#B40101;color:#fff">Mark Done</button>${tool?`<button type="button" data-open="${tool[1]}">${tool[2]}</button>`:''}</div></div>`:`<div ${card}><small>Recommended Next Step</small><h2>You're all caught up</h2><small>Your agent will share what comes next.</small></div>`}
nextEl.onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.open){const k=b.dataset.open;tab(4);if(k==='ofbox'){ofOpen=true;$('ofbox').open=true}
  const el=k==='ofbox'?$('ofbox'):k==='sch'?$('schbox'):k==='sf'?$('t4').querySelector('[data-sf]').closest('.card'):$(k).closest('.card');if(el.tagName==='DETAILS')el.open=true;el.scrollIntoView({block:'start'});return}
 const x=nextStep();if(!x)return;
 if(x.road){done[x.road]=true;try{localStorage.setItem(ckey(),JSON.stringify(done))}catch(z){}road()}
 else{deal.ck[x.deal]=true;saveDeal();const c=$('t4').querySelector(`[data-step="${steps().indexOf(x.deal)}"]`);if(c)c.checked=true;progress()}
 nextRender()};
/* Transaction folder links: up to 12 per client. A single link saved earlier (fu) shows as the first one. */
function linkRows(){return Array.isArray(S.fl)?S.fl:S.fu?[['',S.fu]]:[]}
function linkForm(){const box=$('flinks'),R=linkRows().length?linkRows():[['','']];
 box.innerHTML='<h3>Shared Transaction Folder URL</h3>'+R.map(([n,u],i)=>`<div class="grid"><label>Link name (optional)<input data-fl="${i}-0" maxlength="60" placeholder="e.g. Purchase Agreement" value="${esc(n)}"></label><label>Link URL ${i+1}<input data-fl="${i}-1" maxlength="1000" placeholder="Google Drive, Dropbox, or Dotloop link" value="${esc(u)}"></label></div><div class="row"><button type="button" data-flrm="${i}">Remove link</button></div>`).join('')+`<div class="row"><button type="button" class="sec" data-fladd${R.length>=12?' disabled':''}>Add Another Link</button></div><small>${R.length} of 12 links</small><br>`}
const editLinks=()=>{const R=linkRows().map(r=>[...r]);if(!R.length)R.push(['','']);S.fl=R;delete S.fu;return R};
$('setup').addEventListener('input',e=>{const k=e.target.dataset.fl;if(k==null)return;const[i,j]=k.split('-').map(Number);editLinks()[i][j]=e.target.value;update()});
$('setup').addEventListener('click',e=>{const b=e.target.closest('[data-fladd],[data-flrm]');if(!b)return;const R=editLinks(),add=b.hasAttribute('data-fladd');
 if(add){if(R.length<12)R.push(['',''])}else R.splice(+b.dataset.flrm,1);
 linkForm();update();if(add)document.querySelector(`[data-fl="${R.length-1}-0"]`).focus()});
/* Consultation / tour request and the agent's external folder. Nothing is sent or stored by the hub. */
const SCH={b:['Buyer Consultation','Property Tour','Inspection / Walkthrough Review'],s:['Pricing & Listing Walkthrough','Staging / Photo Prep Check-In','Offer Review Call']};
function schedRender(){const ref=$('t4').querySelector('.refer'),folders=linkRows().map(([n,u])=>[n,normUrl(u)]).filter(r=>r[1]),d=new Date(),today=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),text=tel(S.x),mail=safeMail(S.e);
 ref.insertAdjacentHTML('beforebegin',(text||mail?`<div class="card" id="schbox"><h2>Schedule a Consultation / Tour</h2><div class="grid"><label>Request type<select id="sty">${SCH[seller()?'s':'b'].map(o=>`<option>${esc(o)}</option>`).join('')}</select></label><label id="sal" hidden>Property address (optional)<input id="sad" maxlength="120" placeholder="123 Oak St"></label><label>Preferred date<input type="date" id="sdt" min="${today}"></label><label>Time of day<select id="stm"><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label></div><div class="row">${text?'<a class="btn pri" id="ssms">Send Request via Text</a>':''}${mail?emailA('sec','Send Request via Email',mail,'',''):''}</div><small>Your messaging app opens with the request filled in. Your agent confirms the time.</small></div>`:'')+(folders.length?`<div class="card"><h2>Transaction Documents Folder</h2><div class="row">${folders.map(([n,u],i)=>`<a class="btn pri" href="${esc(u)}" target="_blank" rel="noopener noreferrer" style="overflow-wrap:anywhere">${esc(n||(folders.length>1?'Shared Link '+(i+1):'Open Shared Folder'))}</a>`).join('')}</div><small style="margin-top:8px">Opens your agent's external secure document folder</small></div>`:''));
 schedFill()}
function schedFill(){const box=$('schbox');if(!box)return;const type=$('sty').value,tour=type==='Property Tour';$('sal').hidden=!tour;
 const addr=tour?str($('sad').value,120):'',date=$('sdt').value,body=`Hi ${S.n},${S.cn?' this is '+S.cn+'.':''} I'd like to request: ${type}.${addr?'\nProperty: '+addr:''}\nPreferred date: ${isDay(date)?nice(date):'Flexible'}\nTime of day: ${$('stm').value}\nDoes that work for you?`,su='Request: '+type+(S.cn?' from '+S.cn:''),a=$('ssms'),m=box.querySelector('a.em');
 if(a)a.href=smsHref(tel(S.x),body);
 if(m){m.dataset.su=su;m.dataset.body=body;m.href=mailtoUrl(m.dataset.to,su,body)}}
for(const ev of['input','change'])$('t4').addEventListener(ev,e=>{if(['sty','sad','sdt','stm'].includes(e.target.id))schedFill()});
function dealRender(){loadDeal();$('t4').innerHTML=toolCards()+`<div class="card"><h2>Home Tour Scorecard</h2><div class="grid"><label>Property address<input id="ta" maxlength="120" placeholder="e.g. 123 Oak St, Austin, TX"></label><label>Notes<input id="tn" maxlength="300" placeholder="e.g. Big yard, small kitchen"></label></div><div class="row">${R3.map(r=>`<button type="button" data-tr="${r}" class="${r===curR?'on':''}">${r}</button>`).join('')}<button type="button" class="sec" id="tadd">Add property</button></div><small class="err" id="terr"></small><div id="tl"></div><div class="row" id="tsend"></div></div>
<div class="card"><h2>Inspection &amp; Repair Request Builder</h2><div class="grid"><label>Issue / Room<input id="ri" maxlength="120" placeholder="e.g. Roof leak in upstairs bathroom"></label><label>Type<select id="rt">${RT.map(o=>`<option>${o}</option>`).join('')}</select></label><label>Preference<select id="rp">${RP.map(o=>`<option>${o}</option>`).join('')}</select></label></div><div class="row"><button type="button" class="sec" id="radd">Add item</button></div><small class="err" id="rerr"></small><div id="rl"></div><div class="row" id="rsend"></div></div>
<details class="card fold" ${sec('sf')}><summary>Underwriting &amp; Wire-Fraud Safety Check</summary>${SAFE.map((s,i)=>`<label class="chk"><input type="checkbox" data-sf="${i}"><span>${s}</span></label>`).join('')}</details>`+refCard();dealLists();badge();progress();schedRender();if(seller()){ofRender();/* hidden, not removed: list code still writes into these */
 for(const q of['#ta','#ri','[data-sf]'])$('t4').querySelector(q).closest('.card').hidden=true;const w=$('t4').querySelector('.warnc');if(w)w.hidden=true}mvRender();nextRender()}
function dealLists(){
 $('tl').innerHTML=deal.tours.map((t,i)=>`<div class="dcard"><span class="pill ${{'Love It':'p1','Maybe':'p2','Pass':'p3'}[t.r]}">${t.r}</span> <b>${esc(t.a)}</b>${t.n?`<p>${esc(t.n)}</p>`:''}<button type="button" data-del="tours-${i}">Delete</button></div>`).join('')||'<small>No properties added yet.</small>';
 $('tsend').innerHTML=deal.tours.length?dsend(`Hi ${S.n}, here are my home tour notes:\n`+deal.tours.map((t,i)=>`${i+1}. ${t.a} - ${t.r}${t.n?' - '+t.n:''}`).join('\n'),'Text My Tour Notes to','My home tour notes'):'';
 $('rl').innerHTML=deal.rep.map((t,i)=>`<div class="dcard"><span class="pill ${t.t===RT[0]?'p4':'p3'}">${t.t}</span> <b>${esc(t.i)}</b><p>${t.p}</p><button type="button" data-del="rep-${i}">Delete</button></div>`).join('')||'<small>No items added yet.</small>';
 $('rsend').innerHTML=deal.rep.length?dsend(`Hi ${S.n}, here are my inspection repair priorities:\n`+deal.rep.map((t,i)=>`${i+1}. ${t.i} - ${t.t} - ${t.p}`).join('\n'),'Send Repair Priorities to','My repair priorities'):'';
 $('t4').querySelectorAll('[data-sf]').forEach(c=>c.checked=!!deal.safe[c.dataset.sf])}
$('t4').addEventListener('click',e=>{const d=e.target.dataset,id=e.target.id;
 if(d.tr){curR=d.tr;$('t4').querySelectorAll('[data-tr]').forEach(b=>b.classList.toggle('on',b.dataset.tr===curR))}
 else if(id==='tadd'){const a=str($('ta').value,120);if(a.length<5){$('terr').textContent='Enter the property address (at least 5 characters).';return}if(deal.tours.length>=30){$('terr').textContent='You can save up to 30 properties.';return}$('terr').textContent='';deal.tours.push({a,r:curR,n:str($('tn').value,300)});$('ta').value=$('tn').value='';saveDeal();dealLists()}
 else if(id==='radd'){const i=str($('ri').value,120);if(i.length<3){$('rerr').textContent='Describe the issue or room (at least 3 characters).';return}if(deal.rep.length>=30){$('rerr').textContent='You can save up to 30 items.';return}$('rerr').textContent='';deal.rep.push({i,t:$('rt').value,p:$('rp').value});$('ri').value='';saveDeal();dealLists()}
 else if(d.del){const[k,i]=d.del.split('-');if(k==='tours'||k==='rep'){deal[k].splice(+i,1);saveDeal();dealLists()}}});
$('t4').addEventListener('change',e=>{const k=e.target.dataset.sf;if(k!=null){deal.safe[k]=e.target.checked;saveDeal()}});
if(!S.ct&&S.pf&&S.pf.s&&!S.pf.p)viewRole='s';applyPf();calc(S.pf&&S.pf.s&&!S.pf.p?4:0);tab(SV.t>=0&&SV.t<6?SV.t:0);
/* Profile card sits first. Call offers "now" or "later"; a later time is saved on this device and sent by the client. */
$('hub').prepend($('head'));
const callEl=document.createElement('div');callEl.id='callbox';nextEl.after(callEl);
const cmod=document.createElement('div');cmod.id='cmod';cmod.hidden=true;document.body.append(cmod);
css.textContent+=`details.fold>summary{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:44px;list-style:none;cursor:pointer}details.fold>summary::-webkit-details-marker{display:none}details.fold>summary::after{content:"";flex:none;width:8px;height:8px;margin-right:4px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg);transition:transform .2s}details.fold[open]>summary::after{transform:rotate(225deg)}details.fold[open]>summary{border-bottom:1px solid #E2E8F0;margin-bottom:8px}`;
css.textContent+=`#cmod{position:fixed;inset:0;background:rgba(15,23,42,.6);z-index:21;display:grid;place-items:center;padding:12px 12px calc(12px + env(safe-area-inset-bottom,0px))}#cmod[hidden]{display:none}#cmod .mbox{width:100%;max-width:420px;box-sizing:border-box;color:#1E293B}#cmod .btn,#cmod button,#callbox .btn,#callbox button{display:flex;align-items:center;justify-content:center;min-height:48px;width:100%;box-sizing:border-box;margin-top:10px}#cmod .red{background:#B40101;border-color:#B40101;color:#fff}`;
const TOPICS={b:['General Question','Property Tour / Showing','Offer / Contract Review','Closing Prep'],s:['General Question','Showing / Open House','Offer / Contract Review','Closing Prep']};
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)},clock=t=>{const[h,m]=t.split(':').map(Number);return(h%12||12)+':'+String(m).padStart(2,'0')+(h<12?' AM':' PM')};
const validCall=c=>c&&isDay(c.d)&&/^([01]\d|2[0-3]):[0-5]\d$/.test(c.t),upcoming=c=>validCall(c)&&new Date(c.d+'T'+c.t)>Date.now()-18e5;
const callKey=()=>ckey()+':call';let memCall={};
function loadCall(){let c=memCall[callKey()];try{c=JSON.parse(localStorage.getItem(callKey()))||c}catch(e){}return upcoming(c)?c:null}
function saveCall(c){memCall[callKey()]=c;try{c?localStorage.setItem(callKey(),JSON.stringify(c)):localStorage.removeItem(callKey())}catch(e){}}
function sendLinks(c){const when=nice(c.d)+' at '+clock(c.t),body=`Hi ${S.n},${S.cn?' this is '+S.cn+'.':''} I'd like to schedule a call.\nDate: ${nice(c.d)}\nTime: ${clock(c.t)} (my local time)\nTopic: ${c.p}\nDoes that work for you?`,su='Call request: '+when+(S.cn?' from '+S.cn:''),text=tel(S.x),mail=safeMail(S.e);
 return(text?`<a class="btn red" style="background:#B40101;color:#fff" href="${esc(smsHref(text,body))}">Send Time via Text</a>`:'')+(mail?emailA('sec','Send Time via Email',mail,su,body):'')+'<button type="button" data-ics>Add to Calendar (.ics)</button>'}
function callRender(){const c=loadCall();callEl.innerHTML=c?`<div class="card" style="border-left:8px solid #B40101;background:#FEF2F2;color:#1E293B;overflow-wrap:anywhere"><h3>Your Scheduled Call</h3><b>${esc(nice(c.d))} at ${esc(clock(c.t))}</b><div>${esc(c.p)}</div><small>Saved on this device. Send it to ${esc(S.n)} and wait for a reply to confirm.</small>${sendLinks(c)}<button type="button" data-rm>Remove</button></div>`:''}
function callIcs(c){const f=d=>d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'T'+String(d.getHours()).padStart(2,'0')+String(d.getMinutes()).padStart(2,'0')+'00',a0=new Date(c.d+'T'+c.t),t=x=>String(x).replace(/[\\;,]/g,'\\$&').replace(/[\r\n]+/g,' ');
 const url=URL.createObjectURL(new Blob([['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Realtor Client Hub//EN','BEGIN:VEVENT','UID:call-'+f(a0)+'@realtor-client-hub','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d+/g,''),'DTSTART:'+f(a0),'DTEND:'+f(new Date(+a0+18e5)),'SUMMARY:'+t('Call with '+S.n+': '+c.p),'DESCRIPTION:'+t('Requested time. Confirm with your agent. '+(tel(S.p)||'')),'BEGIN:VALARM','TRIGGER:-PT30M','ACTION:DISPLAY','DESCRIPTION:Call reminder','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n')],{type:'text/calendar;charset=utf-8'})),a=document.createElement('a');
 a.href=url;a.download='call-reminder.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000)}
const shut=()=>{cmod.hidden=true;cmod.innerHTML=''},show=(title,html)=>{cmod.innerHTML=`<div class="mbox" role="dialog" aria-modal="true" aria-labelledby="ct"><h2 id="ct">${esc(title)}</h2>${html}<button type="button" data-close>Close</button></div>`;cmod.hidden=false;cmod.querySelector('a,input,button').focus()};
function openCall(){const book=safeUrl(S.u);show('Talk with '+S.n,`<a class="btn red" style="background:#B40101;color:#fff" href="tel:${tel(S.p)}">Call Now</a>`+(book?`<a class="btn" href="${esc(book)}" target="_blank" rel="noopener noreferrer" data-book>Book a Call Later</a>`:'<button type="button" data-later>Book a Call Later</button>'))}
function picker(){show('Book a Call Later',`<label>Date<input type="date" id="cd" min="${today()}"></label><label>Time<input type="time" id="cti"></label><label>Call topic<select id="ctp">${TOPICS[seller()?'s':'b'].map(x=>`<option>${esc(x)}</option>`).join('')}</select></label><p id="cerr" role="alert" style="color:#B40101;margin:8px 0 0"></p><button type="button" class="red" data-ok>Confirm &amp; Notify Agent</button>`)}
$('head').addEventListener('click',e=>{if(!e.target.closest('[data-call]'))return;e.preventDefault();openCall()});
for(const el of[cmod,callEl])el.addEventListener('click',e=>{const t=e.target,has=k=>t.closest('['+k+']');
 if(t===cmod||has('data-close')||has('data-book'))return void setTimeout(shut);
 if(has('data-later'))return picker();
 if(has('data-ics')){const c=loadCall();if(c)callIcs(c);return}
 if(has('data-rm')){saveCall(null);return callRender()}
 if(has('data-ok')){const c={d:$('cd').value,t:$('cti').value,p:$('ctp').value};
  if(!upcoming(c)||new Date(c.d+'T'+c.t)<Date.now()){$('cerr').textContent='Choose a date and time in the future.';return}
  saveCall(c);callRender();show('One more step',`<p>Saved on this device. <b>${esc(S.n)} has not been notified yet.</b> Send the time below.</p>`+sendLinks(c))}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!cmod.hidden)shut()});
/* Agent's own call log: typed in by the agent, kept in this browser, never part of any link. */
const logBox=document.createElement('div');logBox.id='calllog';$('fAgent').after(logBox);
let calls=[];try{calls=(JSON.parse(localStorage.getItem('hubCallLog'))||[]).filter(validCall)}catch(e){}
logBox.innerHTML=`<h3>Scheduled Calls Log</h3><small>Add times clients send you. Saved in this browser only.</small><div class="grid"><label>Date<input type="date" id="ld"></label><label>Time<input type="time" id="lt"></label><label>Topic<input id="lp" maxlength="80"></label></div><button type="button" id="ladd">Add to log</button><p id="lmsg" role="status"></p><div id="llist"></div>`;
/* each call belongs to the client file that was open when it was added */
let callFile='c1';
function logRender(){calls.sort((a,b)=>(a.d+a.t).localeCompare(b.d+b.t));const L=calls.map((c,i)=>[c,i]).filter(([c])=>upcoming(c)&&(c.k||'c1')===callFile);
 $('llist').innerHTML=L.length?L.map(([c,i])=>`<div style="border-left:3px solid #B40101;padding-left:10px;margin-bottom:10px;overflow-wrap:anywhere"><b>${esc(nice(c.d))} at ${esc(clock(c.t))}</b><div>${esc([c.x?c.n:'',c.p].filter(Boolean).join(' • '))}</div><button type="button" data-del="${i}">Delete</button></div>`).join(''):'<small>No upcoming calls.</small>'}
logBox.addEventListener('click',e=>{const t=e.target,del=t.dataset.del;
 if(t.id==='ladd'){const c={k:callFile,d:$('ld').value,t:$('lt').value,p:str($('lp').value,80)};if(!upcoming(c)){$('lmsg').textContent='Enter an upcoming date and time.';return}calls.push(c);for(const k of['ld','lt','lp'])$(k).value=''}
 else if(del!=null)calls.splice(+del,1);else return;
 $('lmsg').textContent='';try{localStorage.setItem('hubCallLog',JSON.stringify(calls))}catch(x){$('lmsg').textContent='This browser could not save the log.'}logRender()});
logRender();
/* Client files: each client's details and calculator entries are kept separately in this browser.
   Agent profile, colors, vendors, listings, utilities and PDFs stay shared across all clients. */
const CF=['id','cn','ct','pa','pp','tl','wm','nx','up','of','st','sv','kd','cl','ck','pf','fu','fl'],PFI=['pfp','pfs','pfo'];
let files=[],active='c1',barHtml='';
const fileBar=document.createElement('div');fileBar.id='clientfiles';fileBar.className='card';
const stored=()=>{try{const d=JSON.parse(localStorage.getItem('hubClients'));return d&&Array.isArray(d.list)?d:null}catch(e){return null}};
const snap=()=>({k:active,c:Object.fromEntries(CF.filter(k=>S[k]!==undefined).map(k=>[k,S[k]])),pf:PFI.map(i=>$(i).value),v:V,cc:CC,cur});
function saveFile(){if(shared||!files.length)return;const d=stored(),m=new Map(files.map(f=>[f.k,f]));if(d)d.list.forEach(f=>m.set(f.k,f));
 m.set(active,JSON.parse(JSON.stringify(snap())));files=[...m.values()];
 try{localStorage.setItem('hubClients',JSON.stringify({active,list:files}))}catch(e){$('msg').textContent='This browser could not save the client file.'}drawFiles()}
function drawFiles(){const h='<h2>Client files</h2><div class="row">'+files.map((f,i)=>`<button type="button" data-file="${esc(f.k)}" class="${f.k===active?'on':''}" aria-pressed="${f.k===active}" style="overflow-wrap:anywhere">${esc(str(f.c.cn,80)||'Client '+(i+1))} · ${f.c.ct==='s'?'Seller':'Buyer'}</button>`).join('')+'<button type="button" class="sec" data-new style="font-weight:700">+ New Client</button></div><small>Each client is saved separately in this browser. Tap a name to switch.</small><div class="row"><button type="button" data-hide>Close Client Files</button></div>';
 if(h!==barHtml)fileBar.innerHTML=barHtml=h}
/* load one file into the app, starting from clean defaults so nothing carries over */
function openFile(f){active=f.k;FILE_KEY=active==='c1'?'':':'+active;
 const c=clean({...f.c,e:''},{});delete c.e;delete c.u;for(const k of CF)delete S[k];Object.assign(S,c);S.st=S.st||'';
 viewRole=null;kf='';curR='Maybe';ofOpen=null;ofType=undefined;mvOpen=null;mvWas=undefined;
 V.forEach((v,i)=>{for(const x of C[i][2]){const n=f.v?.[i]?.[x[0]];v[x[0]]=Number.isFinite(n)?n:x[5]}});
 for(const k in CC0)CC[k]=typeof f.cc?.[k]===typeof CC0[k]?f.cc[k]:CC0[k];
 PK=(seller()?'s':'b')+'|'+(S.pp||'');
 PFI.forEach((id,j)=>{const el=$(id);el.value=str(f.pf?.[j],20);el.classList.remove('bad');el.parentNode.querySelectorAll('.err').forEach(x=>x.textContent='')});
 for(const id of['pfl','link','ld','lt','lp'])$(id).value='';$('msg').textContent=$('lmsg').textContent='';shut();
 calc(Number.isInteger(f.cur)&&C[f.cur]?f.cur:seller()?4:0)}
function switchTo(f){openFile(f);callFile=active;logRender();form();update();tab(0);$('phone').scrollTop=0;scrollTo(0,0)}
fileBar.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-hide'))return showFiles(false);saveFile();
 if(b.hasAttribute('data-new')){const k='c'+Date.now().toString(36),f={k,c:{id:Math.random().toString(36).slice(2,8)}};files.push(f);switchTo(f)}
 else if(b.dataset.file!==active){const f=files.find(x=>x.k===b.dataset.file);if(f)switchTo(f)}};
/* Client Files stays hidden until it is opened from the button at the top right of Agent Setup */
const mF=document.createElement('button');mF.type='button';mF.id='mF';mF.className='sec';mF.textContent='Client Files';mF.setAttribute('aria-controls','clientfiles');
const mFRow=document.createElement('div');mFRow.style.cssText='grid-column:1/-1;order:-1;display:flex;justify-content:flex-end;margin-top:12px';mFRow.append(mF);
const showFiles=o=>{fileBar.hidden=!o;mF.className=o?'sec on':'sec';mF.setAttribute('aria-expanded',o);};
mF.onclick=()=>showFiles(fileBar.hidden);
for(const id of['mH','mS','mC','mK','goPrev'])$(id).addEventListener('click',()=>showFiles(false));
if(!shared){$('setup').append(mFRow);showFiles(false);$('setup').firstElementChild.prepend(fileBar);const d=stored();
 if(d&&d.list.length){files=d.list.filter(f=>f&&typeof f.k==='string'&&f.c);const f=files.find(x=>x.k===d.active)||files[0];if(f)openFile(f)}
 /* first visit after this update: the details already saved become the first client file */
 if(!files.length){files=[snap()];saveFile()}
 /* calls saved with a typed name move to the matching client file, or the first one (name kept) */
 const nm=v=>String(v||'').trim().toLowerCase();let moved=false;
 for(const c of calls)if(!c.k){const f=files.find(f=>nm(f.c.cn)&&nm(f.c.cn)===nm(c.n));c.k=(f||files[0]).k;if(!f)c.x=1;moved=true}
 if(moved)try{localStorage.setItem('hubCallLog',JSON.stringify(calls))}catch(e){}
 callFile=active;logRender();
 for(const ev of['input','change','click'])$('hub').addEventListener(ev,saveFile);
 PFI.forEach(id=>$(id).addEventListener('input',saveFile))}
if(shared){hub();for(const id of['burger','veil','drawer'])$(id).remove();document.querySelector('.top').style.marginBottom='12px';$('setup').remove();$('kits').remove();$('stick').remove();$('home').remove();$('clientSlot').append($('hub'))}else{form();update();const vw=Q.get('view');mode(vw==='client'?'preview':vw==='setup'||vw==='kits'?vw:'home')}

document.addEventListener('error',e=>{const el=e.target;if(!el||el.tagName!=='IMG')return;if(el.classList.contains('logo'))el.remove();else if(el.closest('.av'))el.replaceWith(document.createTextNode(el.dataset.i||''))},true);
document.addEventListener('click',e=>{const a=e.target.dataset&&e.target.dataset.act;if(a==='print')window.print();if(a==='close')$('flyer').hidden=true});
})();

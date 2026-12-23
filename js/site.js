(()=>{
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');
/* o olho: abre, mostra a tattoo na pupila e troca a cada piscada */
{const hero=$('.hero'),olho=$('.olho'),vivo=$('.vivo'),tr=$('.tracos'),lu=$('.lu'),lb=$('.li'),ci=$('.ci'),pup=$('.pupila img');
let visivel=true,geo;new IntersectionObserver(e=>{visivel=e[0].isIntersecting}).observe(hero);
const mede=()=>{const pe=matchMedia('(orientation:portrait)').matches,c=vivo.getBoundingClientRect(),X=pe?1.36:3.7,r=c.width/2/X;
  geo={r,x:c.width/2,y:2*r,a:(pe?1.32:2.45)*r,u:(pe?.97:.95)*r,l:(pe?.93:.9)*r,n:pe?46:72}};
const sorte=Array.from({length:80},(_,i)=>.82+.3*(((i*7919)%97)/97));
const f=n=>n.toFixed(1);
function desenha(t){const {r,x,y,a,u,l,n}=geo,k=4/3,q=l*.72,yu=(-u+(q+u)*t)*k,yl=(l+(q-l)*t)*k;
  const U=`${f(x-a/2)} ${f(y+yu)} ${f(x+a/2)} ${f(y+yu)} ${f(x+a)} ${f(y)}`,I=`${f(x+a/2)} ${f(y+yl)} ${f(x-a/2)} ${f(y+yl)} ${f(x-a)} ${f(y)}`;
  vivo.style.clipPath=`path("M${f(x-a)} ${f(y)}C${U}C${I}Z")`;
  lu.setAttribute('d',`M${f(x-a)} ${f(y)}C${U}`);lb.setAttribute('d',`M${f(x+a)} ${f(y)}C${I}`);
  let d='';for(let i=0;i<n;i++){const s=.05+.9*i/(n-1),m=1-s,bx=x-a*m*m*m-1.5*a*m*m*s+1.5*a*m*s*s+a*s*s*s,by=y+3*s*m*yu,
    c=r*.34*(.5+.5*Math.sin(Math.PI*s))*sorte[i],dx=(s-.5)*1.25,dy=-1+1.7*t,w=r*.0135;
    d+=`M${f(bx-w)} ${f(by)}Q${f(bx+dx*c*.35)} ${f(by+dy*c*.62)} ${f(bx+dx*c*1.15)} ${f(by+dy*c)}Q${f(bx+dx*c*.35+w)} ${f(by+dy*c*.55)} ${f(bx+w)} ${f(by)}Z`}
  ci.setAttribute('d',d)}
const pronto=()=>{mede();lu.setAttribute('stroke-width',f(geo.r*.075));lb.setAttribute('stroke-width',f(geo.r*.03))};
const vai=(de,ate,ms,e)=>new Promise(ok=>{let i0;const p=h=>{i0??=h;const v=Math.min(1,(h-i0)/ms);desenha(de+(ate-de)*e(v));v<1?requestAnimationFrame(p):ok()};requestAnimationFrame(p)});
const sai=v=>1-(1-v)**3,entra=v=>v*v;
const fila=['choque','india','leao','onca','kali','tigre','gueixa','medalha'],suf=()=>geo.r*1.54*Math.min(devicePixelRatio,2)>560?'':'-p';let vez=0,pisca=true;
pronto();desenha(1);
const carrega=n=>{const i=new Image;i.src=`img/pupila/${n}${suf()}.webp`;return i.decode().then(()=>i.src,()=>null)};
async function troca(){if(pisca||!visivel||document.hidden)return;pisca=true;const s=await carrega(fila[(vez+1)%fila.length]);
  if(s){vez++;await vai(0,1,150,entra);pup.src=s;await pup.decode().catch(()=>{});await vai(1,0,380,sai)}pisca=false}
Promise.all([$('.iris>img'),$('.esclera'),$('.pele'),pup].map(i=>i.decode().catch(()=>{}))).then(async()=>{
  if(calmo){desenha(0);pisca=false;return}await new Promise(r=>setTimeout(r,120));await vai(1,0,620,sai);pisca=false;setInterval(troca,3300)});
addEventListener('resize',()=>{pronto();if(!pisca)desenha(0)});}
/* imagens abaixo da dobra entram logo depois da abertura */
const solta=()=>{$$('[data-src]').forEach(e=>{e.src=e.dataset.src;e.removeAttribute('data-src')})};
addEventListener('load',()=>setTimeout(solta,1500));['pointerdown','scroll','keydown'].forEach(e=>addEventListener(e,solta,{once:true,passive:true}));
const nav=$('.nav');addEventListener('scroll',()=>nav.classList.toggle('desceu',scrollY>30),{passive:true});
const ob=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');ob.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});$$('.sobe').forEach(e=>ob.observe(e));
/* menu */
const menu=$('#menu'),abre=$('.abre');const fm=v=>{menu.hidden=!v;abre.setAttribute('aria-expanded',v);abre.textContent=v?'Fechar':'Menu';document.body.style.overflow=v?'hidden':''};
abre.onclick=()=>fm(menu.hidden);menu.onclick=e=>{if(e.target.closest('a'))fm(false)};
/* grade */
const grade=$('.grade'),obras=$$('.obra');let vis=obras;
const corta=()=>{vis.forEach((o,i)=>o.classList.toggle('resto',i>=12));$('#mais').parentElement.hidden=grade.classList.contains('tudo')||vis.length<=12};corta();
$('#mais').onclick=()=>{grade.classList.add('tudo');corta()};
$$('.filtros button').forEach(b=>b.onclick=()=>{$$('.filtros button').forEach(x=>x.setAttribute('aria-pressed',x===b));vis=obras.filter(o=>{const s=!b.dataset.f||o.dataset.e.split(' ').includes(b.dataset.f);o.hidden=!s;o.classList.remove('entra');return s});void grade.offsetWidth;vis.forEach(o=>o.classList.add('entra'));corta()});
/* ampliar */
const luz=$('#luz'),li=$('img',luz),lc=$('figcaption',luz);let at=0,volta;
const poe=i=>{at=(i+vis.length)%vis.length;const o=vis[at];li.src=o.dataset.g;li.alt=o.dataset.t;lc.textContent=o.dataset.t};
const fecha=()=>{luz.hidden=true;document.body.style.overflow='';volta&&volta.focus({preventScroll:true})};
obras.forEach(o=>o.onclick=()=>{volta=o;poe(vis.indexOf(o));luz.hidden=false;document.body.style.overflow='hidden';$('.fecha').focus()});
$('.fecha').onclick=fecha;$('.ant').onclick=()=>poe(at-1);$('.prox').onclick=()=>poe(at+1);luz.onclick=e=>{if(e.target===luz)fecha()};
addEventListener('keydown',e=>{if(luz.hidden){if(e.key==='Escape'&&!menu.hidden)fm(false);return}if(e.key==='Escape')fecha();if(e.key==='ArrowLeft')poe(at-1);if(e.key==='ArrowRight')poe(at+1);if(e.key==='Tab'){const f=$$('button',luz),i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
let tx;luz.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});luz.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)poe(at+(d<0?1:-1))});
/* pedido */
const form=$('#form'),ideia=$('#ideia');const vai=(t,est)=>{ideia.value=t;if(est){const r=$(`[name=tema][value="${est}"]`);if(r)r.checked=true}form.classList.add('vis');form.scrollIntoView({behavior:calmo?'auto':'smooth',block:'start'})};
$('#assim').onclick=()=>{const t=vis[at].dataset.t;fecha();vai(`Quero uma tattoo no estilo da peça "${t}".`)};

const nome=$('#nome'),erro=$('#erro');nome.oninput=()=>{erro.hidden=true;nome.removeAttribute('aria-invalid')};
form.onsubmit=e=>{e.preventDefault();const d=new FormData(form),v=k=>(d.get(k)||'').trim();if(!v('nome')){erro.hidden=false;nome.setAttribute('aria-invalid','true');nome.focus();return}
const m=[`Olá, Pedro! Sou *${v('nome')}* e quero um orçamento.`,''];[['Estilo','tema'],['Cobertura ou reforma','cob'],['Local','local'],['Tamanho','tam'],['Melhor dia','disp'],['Ideia','ideia']].forEach(([r,k])=>{if(v(k))m.push(`*${r}:* ${v(k)}`)});m.push('','(pedido enviado pelo site)');
window.open('https://wa.me/5511934577389?text='+encodeURIComponent(m.join('\n')),'_blank','noopener')};
$$('[data-quero]').forEach(b=>b.addEventListener('click',()=>{$('#ideia').value=`Quero o projeto disponível "${b.dataset.quero}".`;$('#form').scrollIntoView({behavior:calmo?'auto':'smooth'})}));
})();

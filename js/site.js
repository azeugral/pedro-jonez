(()=>{
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');
/* rostos em faixas: cada faixa desliza sozinha, as tattoos se misturam e travam num rosto inteiro */
{const hero=$('.hero'),filas=$$('.fila'),cor=$('.cor'),nome=$$('.hero h1 span'),E='cubic-bezier(.3,.75,.2,1)';
const ordem=['choque','leao','india','mascara','gueixa','anubis','kali'];let at=0,visivel=true;
new IntersectionObserver(e=>{visivel=e[0].isIntersecting}).observe(hero);
const espera=t=>new Promise(r=>setTimeout(r,t)),passo=()=>filas[0].firstElementChild.getBoundingClientRect().width;
const some=v=>cor.animate([{opacity:v?0:1},{opacity:v?1:0}],{duration:v?420:200,easing:'ease-out',fill:'forwards'}).finished;
const torto=['.07em','-.07em','.07em'],solta=i=>nome[i].style.transform=`translateX(${torto[i]})`;
const anda=async(i,n)=>{solta(i);const f=filas[i];await f.animate([{transform:'none'},{transform:`translateX(${-n*passo()}px)`}],{duration:n>1?620:460,easing:E}).finished;for(let k=0;k<n;k++)f.append(f.firstElementChild)};
const carrega=n=>{const i=new Image;i.src=`img/rostos/${n}-cor.webp`;return i.decode().then(()=>i.src,()=>null)};
const roda=async()=>{const p=(at+2)%7,s=await carrega(ordem[p]);if(!s)return;await some(false);
  await anda(0,1);await espera(160);await anda(1,2);await espera(420);await anda(2,1);await espera(420);await anda(0,1);await espera(260);await anda(2,1);
  at=p;cor.src=s;await cor.decode().catch(()=>{});nome.forEach(n=>n.style.transform='');await some(true)};
const ciclo=async()=>{for(;;){await espera(2100);if(visivel&&!document.hidden)await roda()}};
if(!calmo){const w=passo();nome.forEach((n,i)=>n.animate([{transform:`translateX(${i%2?-1.1:1.1}em)`,opacity:0},{transform:'none',opacity:1}],{duration:850,delay:80+i*70,easing:'cubic-bezier(.16,.84,.32,1)',fill:'backwards'}));
  cor.style.opacity=0;Promise.all([...filas.map((f,i)=>f.animate([{transform:`translateX(${(i%2?-1:1)*w*2}px)`},{transform:'none'}],{duration:1000,delay:i*110,easing:'cubic-bezier(.16,.84,.32,1)',fill:'backwards'}).finished),cor.decode().catch(()=>{})]).then(()=>some(true)).then(ciclo)}}
/* imagens abaixo da dobra entram logo depois da abertura */
const solta=()=>{$$('[data-src]').forEach(e=>{e.src=e.dataset.src;e.removeAttribute('data-src')})};
addEventListener('load',()=>setTimeout(solta,1500));['pointerdown','scroll','keydown'].forEach(e=>addEventListener(e,solta,{once:true,passive:true}));
const nav=$('.nav');addEventListener('scroll',()=>{nav.classList.toggle('desceu',scrollY>30);nav.classList.toggle('passou',scrollY>innerHeight*.75)},{passive:true});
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

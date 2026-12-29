/* TG: избор на изложение (по семинари / по теми), достъпност, печат, таблици, допълнения за формулите.
   Зарежда се след site.js и ползва мястото на екрана от него (window.TG). */
(()=>{'use strict';
const $$=(s,e=document)=>[...e.querySelectorAll(s)],q1=(s,e=document)=>e.querySelector(s),B=document.body,id=x=>document.getElementById(x),M=window.TG,EN=document.documentElement.lang==='en';
const LS={g(k){try{return localStorage.getItem('tg.'+k)}catch(_){return null}},s(k,v){try{localStorage.setItem('tg.'+k,v)}catch(_){}}};
const lec=B.dataset.lec,part=B.dataset.them,here=lec?'lec':part?'them':null,hs=()=>/^#(ch|part)-/.test(location.hash);
/* страницата на семинар е изложение по семинари, страницата на част – по теми; другаде важи последният избор */
let ex=here||(LS.g('expo')==='them'?'them':'lec');if(here)LS.s('expo',here);
function apply(){B.classList.toggle('them',ex==='them');$$('[data-expo]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.expo===ex)));M.points();M.where()}
function set(v){ex=v;LS.s('expo',v);apply()}
/* същото място в другото изложение: блокът под лентата (абзац или формула), иначе разделът, в който сме -> [страница, място] */
function other(o=M.spot()){const T=window.TG_TMAP,home=['index'];if(!T)return home;const c=[],top=o.y!==undefined;
 if(!top){const x=id(o.i);if(x)for(let e=x;e;e=e.parentElement&&e.parentElement.closest('section[id^="sec-"]'))c.push([e.id,e===x?o:{d:4}])}
 let F;if(lec){const m=T[lec]||{};F=k=>m[k]&&['t'+m[k][0],m[k][1]]}
 else{const R={};for(const l in T)for(const k in T[l]){const v=T[l][k];if(String(v[0])===part&&!(v[1] in R))R[v[1]]=[l,k]}F=k=>R[k]}
 if(top){const f=$$('main section[id^="sec-"],main p[id]').map(x=>F(x.id)).find(Boolean);if(!f)return home;if(!lec)return[f[0]];
  /* от началото на семинар: главата, с която започва материалът му; без място, ако с нея започва и частта */
  const n=x=>+(/^(?:sec-|p)(\d+)/.exec(x)||[0,0])[1],a=n(f[1]),t=+f[0].slice(1);let z=a;for(const l in T)for(const k in T[l]){const v=T[l][k],q=n(v[1]);if(v[0]===t&&q&&q<z)z=q}return a>z?[f[0],{i:'sec-'+a,d:4}]:[f[0]]}
 for(const[k,p]of c){const f=F(k);if(f)return[f[0],{...p,i:f[1]}]}return home}
/* отвореното меню за търсене се отваря и в другото изложение, със същата дума */
function go(v){const[p,o]=other(),s=M.sps(1),a=o||s.sp?{...(o||{y:0}),...s}:null;LS.s('expo',v);const ok=a&&M.pass(p,a);location.href=p+'.html'+(o&&!ok?'#'+o.i:'')}
document.addEventListener('click',e=>{const t=e.target.closest('[data-expo]');if(!t)return;M.shut();const v=t.dataset.expo;if(v===ex)return;
 if(here){go(v);return}
 const a=id('tf')&&M.spot();set(v);M.again();if(id('q')){location.reload();return}if(a){M.put(a);return}   // понятия: остава същото понятие
 const m=$$('main').find(x=>x.offsetParent),d=m?m.getBoundingClientRect().top-M.line():0;if(d<0)scrollBy(0,d-6)});
addEventListener('hashchange',()=>{if(hs()&&!here&&ex!=='them'){set('them');M.hold({i:location.hash.slice(1),d:4})}});
if(!here&&hs()&&ex!=='them')set('them');else apply();
/* връщане от друга страница (кеш на браузъра): изложението е това на страницата */
addEventListener('pageshow',()=>{if(here&&LS.g('expo')!==here){LS.s('expo',here)}else if(!here){const v=LS.g('expo')==='them'?'them':'lec';if(v!==ex){ex=v;apply();M.again()}}});

/* ---- достъпност ---- */
const lab=(x,t)=>x&&x.setAttribute('aria-label',t);lab(q1('nav.pn'),EN?'Previous and next':'Предишен и следващ');
/* бележка под линия: фокусът влиза в нея и се връща на номера */
let fnr=null;document.addEventListener('click',e=>{const t=e.target.closest('.fn a,.fnp .x');if(!t)return;if(t.matches('.x')){if(fnr)fnr.focus({preventScroll:true});return}fnr=t;const x=q1('.fnp .x');if(x)x.focus({preventScroll:true})});
document.addEventListener('keydown',e=>{const a=document.activeElement;if(e.key==='Escape'&&a&&a.closest('.fnp')&&fnr)fnr.focus({preventScroll:true})});
/* чекмеджето със съдържанието е диалог: останалата страница не приема фокус, докато е отворено */
{const d=id('toc'),b=q1('.mb[data-toc]');if(d&&b){d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');const rest=[...d.parentNode.children].filter(x=>x!==d&&!x.classList.contains('dim'));let was=false,link=false;d.addEventListener('click',e=>{link=!!e.target.closest('a');if(link){/* полето за търсене приема фокус веднага */rest.forEach(x=>{x.inert=false});setTimeout(()=>{if(!d.hidden)rest.forEach(x=>{x.inert=true})})}},true);
 new MutationObserver(()=>{const o=!d.hidden;if(o===was)return;was=o;rest.forEach(x=>{x.inert=o});if(o)link=false;else if(!link)b.focus({preventScroll:true})}).observe(d,{attributes:true,attributeFilter:['hidden']})}}
/* първа спирка с Tab: направо към текста */
{const m=q1('main.card');if(m&&!id('q')&&!id('tf')){const k=document.createElement('a');k.className='skip';k.href='#';k.textContent=EN?'Skip to the text':'Към текста';k.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const t=q1('section.s1',m)||m;t.tabIndex=-1;t.scrollIntoView();t.focus({preventScroll:true})});B.prepend(k)}}
/* раздел на английски в българското издание (body data-en) */
(B.dataset.en||'').split(' ').forEach(i=>{const x=i&&id(i);if(x)x.lang='en'});
/* адрес, записан с кодове (%C3%A0), се показва с буквите си */
$$('main a[href^="http"]').forEach(a=>{if(!a.children.length&&/%[0-9a-f]{2}/i.test(a.textContent))try{a.textContent=decodeURI(a.textContent)}catch(_){}});
/* намалено движение: без плавно превъртане */
if(matchMedia('(prefers-reduced-motion:reduce)').matches)for(const o of[window,Element.prototype]){const f=o.scrollBy;o.scrollBy=function(a,...r){return f.call(this,a&&a.behavior?{...a,behavior:'auto'}:a,...r)}}
/* печат: при “по точки” се печата целият текст */
{let o=false;addEventListener('beforeprint',()=>{o=B.classList.contains('outline');B.classList.remove('outline')});addEventListener('afterprint',()=>{if(o)B.classList.add('outline')})}
/* широка таблица: сянка в края, докато има още, и превъртане с клавиатура */
function tabs(){$$('.tw').forEach(t=>{const w=t.scrollWidth>t.clientWidth+1;t.classList.toggle('ov',w);if(w){t.tabIndex=0;t.setAttribute('role','group');lab(t,EN?'Table; scrolls sideways':'Таблица; плъзга се настрани');t.onscroll=()=>t.classList.toggle('end',t.scrollLeft+t.clientWidth>t.scrollWidth-3);t.onscroll()}else['tabindex','role','aria-label'].forEach(k=>t.removeAttribute(k))})}
tabs();addEventListener('resize',()=>{clearTimeout(tabs.t);tabs.t=setTimeout(tabs,250)});document.addEventListener('click',e=>{if(e.target.closest('[data-fs],[data-set],[data-all],.pm,main h2,main h3'))setTimeout(tabs,60)});

/* ---- формули (допълнение към site.js) ---- */
if(M.IT){const IT=M.IT,S=IT.set.bind(IT);
 /* редове със скоба отдясно (… } ⇒ …) не се разделят: скобата трябва да ги обхваща; запетая между две равенства е граница между формули */
 const seq=r=>{if(r.some(x=>x.c===3&&!x.D&&('⟺⟹⟸⇔⇒'.includes(x.t||' ')||!x.t&&x.w>1.4)))return;const eq=(a,b)=>{for(let k=a;k<b;k++)if(r[k].c===3&&!r[k].D&&r[k].t==='=')return 1;return 0},Z=[0];r.forEach((x,i)=>{if(i&&r[i-1].c===6&&r[i-1].t===','&&!x.D)Z.push(i)});Z.push(r.length);for(let k=1;k<Z.length-1;k++){const x=r[Z[k]];if(x.sp>.2&&x.sp<.9&&eq(Z[k-1],Z[k])&&eq(Z[k],Z[k+1]))x.sp=.9}};
 IT.set=(k,v)=>{if(v&&v.rows){if(v.rows.some((r,n)=>n&&r[0]&&r[0].c===5)){v.rows=null;v.tb=1}else if(k.getAttribute('display')==='true')v.rows.forEach(seq)}return S(k,v)};
 /* препинателен знак в отбелязване (<ins>; тогава</ins>) остава на реда на формулата преди него */
 const punct=c=>{const o=IT.get(c);if(!o||!o.g||o.b||o.pz||c.closest('.eqs'))return;o.pz=1;let t=c;while(!t.nextSibling&&/^(INS|EM|STRONG|B|I)$/.test(t.parentElement.tagName))t=t.parentElement;t=t.nextSibling;if(!t||t.nodeType!==1||!/^(INS|SMALL)$/.test(t.tagName))return;
  const f=t.firstChild,m=f&&f.nodeType===3&&/^[,.;:!?)\]”’…]+/.exec(f.data);if(!m)return;f.data=f.data.slice(m[0].length);const s=t.cloneNode(false);s.textContent=m[0];o.b=s;const l=[...c.children].filter(x=>x.localName!=='mjx-assistive-mml').pop();if(!l)return;if(l.matches('.nb'))l.append(s);else{const w=document.createElement('span');w.className='nb';l.replaceWith(w);w.append(l,s)}};
 new MutationObserver(R=>{for(const r of R){const c=r.target;if(c.localName==='mjx-container')punct(c);
  else for(const n of r.addedNodes)if(n.className==='sld'){const m=q1('mjx-container',c),o=m&&IT.get(m),v=m&&q1('svg',m);if(o&&o.tb&&v){const k=.88*q1('.eqs',c).clientWidth/v.getBoundingClientRect().width;if(k>=.58){n.remove();m.style.fontSize='calc(var(--ms,1)*'+(k*99).toFixed(1)+'%)'}}}}}).observe(B,{childList:true,subtree:true})}
})();

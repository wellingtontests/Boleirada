// Menu "Mais" (hambúrguer com Bananal e Mascote) e a página do Mamaco, o mascote
(()=>{
const mi=(svg)=>`<span class=mi>${svg}</span>`,
 IC_RANK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-9"/><path d="M15 6h6v6"/></svg>',
 IC_MK=LOGO.replace('class="mk"','class="mkh"');
let mm=null;
const close=()=>{if(mm){mm.remove();mm=null}const b=document.getElementById('more');if(b)b.setAttribute('aria-expanded','false')},
 open=()=>{
  const b=document.getElementById('more'),r=b.getBoundingClientRect(),cur=(location.hash.split('/')[1]||'').split('?')[0];
  mm=document.createElement('div');mm.id='mm';mm.setAttribute('role','menu');
  mm.innerHTML=`<a href="#/ranking" role="menuitem" class="${cur==='ranking'?'on':''}">${mi(IC_RANK)}<div>Bananal<small>Ranking de bananas do mês</small></div></a><a href="#/mascote" role="menuitem" class="${cur==='mascote'?'on':''}">${mi(IC_MK)}<div>Mascote<small>Conheça o Mamaco</small></div></a>`;
  document.body.append(mm);
  const w=mm.offsetWidth,right=Math.max(12,innerWidth-r.right-4);
  mm.style.right=right+'px';
  if(innerWidth>=900){mm.style.top=(r.bottom+8)+'px';mm.style.transformOrigin='100% 0'}else mm.style.bottom=(innerHeight-r.top+10)+'px';
  b.setAttribute('aria-expanded','true');
 };
window.navMore=k=>{const b=document.getElementById('more');if(!b)return;const on=k==='ranking'||k==='mascote';b.classList.toggle('on',on);b.querySelector('span').textContent=on?(k==='ranking'?'Bananal':'Mascote'):'Mais'};
document.getElementById('more').onclick=e=>{e.preventDefault();e.stopPropagation();mm?close():open()};
document.addEventListener('click',e=>{if(mm&&!e.target.closest('#mm'))close();else if(mm&&e.target.closest('#mm a'))close()});
window.addEventListener('hashchange',close);document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});

// Mamaco sem a bola e com a perna direita separada (pra chutar)
const MAMACO=()=>{
 let s=MONKEY.replace('class="mk"','class="mm-body"').replace(/<use href="#ball"[^>]*\/>/,'');
 const m=s.match(/<!--rl-->([\s\S]*?)<!--\/rl-->/);
 s=s.replace(m[0],'');
 return s.replace('<!--ll-->',`<g class="kl">${m[1]}</g><!--ll-->`);
};
const MIL={5:'Aquecendo...',10:'Tá fácil! 😎',25:'Olha o controle de bola!',50:'CINQUENTA! Chama a seleção! 🇧🇷',100:'CEM! Sou o rei da embaixadinha! 👑',200:'Duzentas! Cadê o Neymar?',300:'Trezentas e nem suei. 🍌',500:'QUINHENTAS! Lenda do bananal!',1000:'MIL! Pode me dar a camisa 10!'},
 CHAT=['Mamaco não deixa a bola cair!','Ooh ooh, olha o domínio! 🍌','Isso aqui é arte, não é macaquice.','Já viu bagre fazendo isso? Eu também não.','Pé esquerdo, pé direito... e a banana de sobremesa.','Meu nome é Mamaco, tá? Com M mesmo.'],
 TAP=['Cabeceio do Mamaco! 🤯','Gostou? Eu treino todo dia.','Opa, me atrapalhou! Brincadeira.','Bora, mais uma!','Toca aí que eu devolvo! ⚽','Mamaco aprova esse toque!'],
 pk=a=>a[Math.floor(Math.random()*a.length)];
R.mascote=()=>{
 let rec=0;try{rec=+localStorage.getItem('mamaco_rec')||0}catch{}
 view(`<div class=ph><h1>Mascote</h1><p>Esse é o <b>Mamaco</b>, o mascote oficial da Boleirada. Ele treina embaixadinha o dia inteiro. Toque nele pra dar uma força.</p></div>
 <div class="card mmst"><div class=mmcnt><div><small>Embaixadinhas</small><b id=mmn>0</b></div><div class=r><small>Recorde</small><b id=mmr>${rec}</b></div></div>
 <div class=mmsay id=mmsay></div>
 <div class=mmfield id=mmf><div class=mmshadow id=mms></div>${MAMACO()}<div class=mmball id=mmb>${BALLI}</div></div></div>
 <div class="card fic"><h3>Ficha do Mamaco</h3>
 <div class=row><b>Nome</b><span>Mamaco</span></div><div class=row><b>Cargo</b><span>Mascote oficial da Boleirada</span></div><div class=row><b>Posição</b><span>Meia-atacante de banana</span></div><div class=row><b>Especialidade</b><span>Embaixadinha e fofoca de vestiário</span></div><div class=row><b>Maior medo</b><span>Ficar sem banana</span></div><div class=row><b>Lema</b><span>Craque é craque, bagre é bagre.</span></div></div>`);
 const f=document.getElementById('mmf'),bl=document.getElementById('mmb'),sh=document.getElementById('mms'),nEl=document.getElementById('mmn'),rEl=document.getElementById('mmr'),say=document.getElementById('mmsay'),
  leg=f.querySelector('.kl'),hd=f.querySelector('.hd'),B0=52,H=190;
 let n=0,ph=0,boost=0,rot=0,kicked=false,last=performance.now(),tm;
 const talk=t=>{say.innerHTML='<span></span>';say.firstChild.innerHTML=ball(t);clearTimeout(tm);tm=setTimeout(()=>{say.innerHTML=''},2600)},
  anim=(el,c)=>{if(!el)return;el.classList.remove(c);void el.getBoundingClientRect();el.classList.add(c)},
  touch=()=>{n++;nEl.textContent=n;anim(hd,'nod');boost=Math.max(0,boost-1);
   if(n>rec){rec=n;rEl.textContent=rec;try{localStorage.setItem('mamaco_rec',rec)}catch{}}
   if(MIL[n]){talk(MIL[n]);if(n>=50&&window.mkRain)window.mkRain()}else if(n%19===0)talk(pk(CHAT))};
 f.onclick=()=>{boost=2;anim(hd,'spin');talk(pk(TAP))};
 const frame=now=>{
  if(!document.getElementById('mmb'))return;
  const dt=Math.min(now-last,50),cyc=Math.max(520,820-n*1.6);last=now;ph+=dt/cyc;rot+=dt*.22;
  if(ph>.86&&!kicked){kicked=true;anim(leg,'k')}
  if(ph>=1){ph-=1;kicked=false;touch()}
  const h=4*ph*(1-ph)*(H+boost*55),x=34+Math.sin(now/900)*7;
  bl.style.transform=`translate(${x}px,${-(B0+h)}px) rotate(${rot}deg)`;
  sh.style.transform=`translateX(${x*.6}px) scale(${Math.max(.35,1-h/330)})`;sh.style.opacity=Math.max(.12,.38-h/700);
  requestAnimationFrame(frame)};
 requestAnimationFrame(t=>{last=t;frame(t)});
 setTimeout(()=>talk('Fala! Eu sou o Mamaco. Olha minhas embaixadinhas! ⚽'),500);
};
})();

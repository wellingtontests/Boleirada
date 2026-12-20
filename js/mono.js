// Reações do macaco: um mascote flutuante que comenta o que a pessoa faz no app
(()=>{
const R={
rsvpYes:["Confirmou! Agora não vale furar. 🍌","Mais um pra conta. Quem não vem é bagre!","Presença confirmada. Já separei a chuteira!","Anotado! Chega cedo, que quem atrasa paga a água.","Boa! Mas confirmar é fácil, quero ver aparecer. 👀","Vai jogar bola ou só aquecer o banco?"],
rsvpNo:["Amarelou, é? Vai ficar sem banana. 🍌","Não vai?! Vou lembrar disso na votação... 👀","Tá certo, perna pesada precisa descansar.","Furou! Bagre antecipado. 🐟","Vou inventar a desculpa por você: 'a avó adoeceu'. Colou?"],
vote:["Votos salvos! Agora é torcer pra não ser o bagre. 🐟","Voto dado, fofoca guardada. 🤫","Democracia boleira funcionando! 🗳️","Se eu fosse você, não contava em quem votou..."],
voteSelf:["Votou em você mesmo? Humildade zero! 😂","Auto-voto de craque? Confiança de camisa 10! 🔟","Craque de si mesmo. Gostei da ousadia!"],
comment:["Eita, comentário quente! 🔥","Mandou a letra! Agora aguenta a resposta.","Registrado. A resenha agradece. 🎤","Isso vai dar o que falar no grupo..."],
result:["Placar salvo! Quem ganhou paga o churrasco. 🍖","Resultado oficial. O VAR da pelada aprova. ✅","Fim de papo! Agora vem a votação. 🗳️"],
teams:["Times salvos! Que vença o menos bagre. ⚽","Times prontos. Quem reclamar vai pro gol! 🧤"],
removed:["Partida removida. Sumiu mais rápido que o bagre depois do jogo. 💨","Apaguei a pelada. Só eu vi, e eu não conto."],
profile:["Perfil novo, craque novo! Caprichou na foto? 📸","Salvo! Agora sim parece jogador de verdade."],
pos:["Só duas posições, craque. Quer jogar em campo todo? 😅"],
dup:["Já registrou isso, ansioso!"],
welcome:["Aqui é o Mamaco! Fala, {n}, chegou cedo hoje, hein?","Fala, {n}! Chegou cedo hoje, hein?","Opa, {n}! Já aqueci o bananal pra você. 🍌","{n} no vestiário! Bora ver quem tá amassando?","Voltou, {n}! Saudade da resenha."],
rank1:["Olha quem tá no topo: VOCÊ! Craque do mês, até agora. 👑","Líder do bananal! Não se acostuma, hein... 😏"],
rank3:["No pódio! Já pode pedir autógrafo... dele mesmo. 🥉","Pódio garantido, mas tem gente vindo atrás!"],
rankMid:["Meio da tabela: nem craque, nem bagre. Vida de volante. 😅","Tá no bananal, mas ainda dá pra subir!"],
rankLast:["Lanterna do bananal... bora virar esse jogo, bagre! 🐟","Último? A única direção é pra cima!"],
rankNone:["Ainda sem bananas esse mês. Aparece pra jogar! 🍌"]
};
const last={},pick=k=>{const a=R[k];let i,t=0;do{i=Math.floor(Math.random()*a.length)}while(a.length>1&&i===last[k]&&++t<5);last[k]=i;return a[i]};
let el,tm,tm2;
function say(txt,o={}){
 clearTimeout(tm);clearTimeout(tm2);
 if(!el){el=document.createElement('div');el.className='mkr';el.setAttribute('aria-live','polite');el.innerHTML='<div class=mkf></div><div class=mkb></div>';document.body.append(el)}
 el.classList.remove('on');
 tm2=setTimeout(()=>{
  el.firstChild.innerHTML=LOGO.replace('class="mk"','class="mkh"');
  el.lastChild.innerHTML=ball(txt);
  void el.offsetWidth;el.classList.add('on');
  if(o.rain&&window.mkRain)window.mkRain();
  tm=setTimeout(()=>el.classList.remove('on'),2600+txt.length*40);
 },o.delay??450);
}
const once=(k)=>{try{if(sessionStorage.getItem(k))return false;sessionStorage.setItem(k,1)}catch(e){}return true};
window.mkSay=say;
window.mkRsvp=r=>say(pick(r==='yes'?'rsvpYes':'rsvpNo'));
window.mkVote=rs=>say(pick(rs.some(x=>x.category==='craque'&&x.candidate_id===me.id)?'voteSelf':'vote'));
window.mkWelcome=()=>{if(window.me&&once('mk_w'))say(pick('welcome').replace('{n}',me.nickname),{delay:900})};
window.mkRank=(tab,cur,ids,uid)=>{
 if(tab!=='pts'||!cur||!ids.length)return;
 const i=ids.indexOf(uid),k=i<0?'rankNone':i===0?'rank1':i<3?'rank3':i===ids.length-1&&ids.length>3?'rankLast':'rankMid';
 if(once('mk_r_'+k+i))say(pick(k),{rain:k==='rank1',delay:900});
};
// reage às mensagens (toast) que o app já mostra
const T={'Comentário enviado.':'comment','Resultado salvo.':'result','Times salvos.':'teams','Partida removida.':'removed','Perfil salvo.':'profile','Escolha até 2 posições.':'pos','Já registrado.':'dup'};
window.mkToast=m=>{const k=T[m];if(k)say(pick(k))};
})();

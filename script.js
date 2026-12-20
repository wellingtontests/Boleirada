document.querySelector('.brand').innerHTML=LOGO+'BOLEIRADA';
// Ponto de entrada: eventos globais e início do app
document.getElementById('adm').onclick=()=>{location.hash='#/admins'};
document.getElementById('me').onclick=()=>{location.hash='#/jogador/'+me.id};
document.getElementById('logout').onclick=async()=>{await sb.auth.signOut();me=null;location.hash='#/auth';go()};
window.addEventListener('hashchange',go);loadMe().then(()=>{go();window.mkWelcome&&mkWelcome()});

// Interação com o macaco: toque nele
(()=>{const F=["Ooh ooh aah aah! 🍌", "Hoje o bagre é você? 🐟", "Bora pra pelada!", "Craque é craque, bagre é bagre.", "Eu vi aquele passe errado...", "Cadê a minha banana?", "Chuta que é macumba! ⚽", "Quem amassou hoje?", "Vota direito, hein!", "Já aqueci. Só falta o time inteiro aparecer.", "Confirmou e sumiu? Bagre automático. 🐟", "Banana de ouro só pra quem corre de verdade.", "Meu passe é igual o seu: vai pra qualquer lugar, menos pro companheiro.", "O VAR da pelada sou eu, e eu vi tudo. 👀", "Pelada boa é a que termina em churrasco. 🍖", "Quem chega atrasado paga a água.", "Não foi falta, foi jogo viril!", "Lateral que não volta vira turista.", "Tá achando que é Copa do Mundo? É pior: é a nossa pelada!", "Dizem que a perna pesa, mas a língua do bando é mais rápida.", "Só zoa depois do apito final, combinado?", "Eu sou macaco, mas pelo menos sei fazer o passe.", "Meu nome é Mamaco, tá? Com M mesmo.", "Macaco? Aqui é MAMACO! 🍌", "Mamaco na área!", "Já conhece o Mamaco? Sou o mascote oficial da pelada.", "Quando o Mamaco chuta, a rede balança... às vezes.", "Vai no menu Mais e vê minhas embaixadinhas! ⚽", "Mamaco aprova esse bando.", "Alguém chamou o Mamaco?"],S={"home": ["Bem-vindo ao vestiário! 🚪", "Olha quem apareceu. Chegou cedo!", "Confirmou presença? Então não vale furar."], "partidas": ["Tem pelada marcada? Eu já peguei as chuteiras!", "Lista de espera: o purgatório do boleiro.", "Toca na data pra ver quem vai e quem amarelou."], "partida": ["Depois do jogo tem resenha. Guarda o elogio e a zoeira!", "Confirmou? Então não vale furar.", "Quem vai ser o craque? Eu voto em mim."], "ranking": ["Esse bananal zera todo mês. Corre atrás! 🍌", "Subiu no ranking? Já pode se achar. Por 5 minutos.", "Quem tá lá embaixo vai ter que explicar."], "elenco": ["Cada craque aqui já foi bagre um dia.", "Esse bando é bom de resenha, ruim de passe.", "Cadê a foto de perfil? Quero ver essa cara!"], "jogador": ["Esse joga bola ou só joga conversa fora?", "Dá uma olhada nas conquistas. 🏅"], "times": ["Escudo bonito não ganha jogo, mas ajuda.", "Time forte é time que chega no horário."]},E=['Chega, o Mamaco tá cansado!','Para de me cutucar 🙈','Já deu banana por hoje!'],pick=()=>{const r=(location.hash.split('/')[1]||'home').split('?')[0],s=S[r],p=s&&Math.random()<.5?s:F;let x;for(let k=0;k<4;k++){x=p[Math.floor(Math.random()*p.length)];if(x!==pick.l)break}return pick.l=x};let n=0,t;
document.addEventListener('click',e=>{const k=e.target.closest('.mk');if(!k||k.closest('.brand,nav,.ld'))return;n++;
 k.classList.remove('jump');void k.getBoundingClientRect();k.classList.add('jump');k.addEventListener('animationend',()=>k.classList.remove('jump'),{once:true});
 const r=k.getBoundingClientRect(),b=document.querySelector('.bubble')||document.body.appendChild(Object.assign(document.createElement('div'),{className:'bubble'}));
 b.classList.remove('on','below');b.innerHTML=ball(n%7===0?E[(n/7-1)%E.length]:pick());
 // mede o balão já com o texto (largura própria, sem ficar espremido na borda da tela)
 b.style.left='0px';b.style.top='0px';
 const vw=document.documentElement.clientWidth,vh=window.innerHeight,m=10,w=b.offsetWidth,h=b.offsetHeight,
  sat=(()=>{let p=document.querySelector('.sat-probe');if(!p){p=document.body.appendChild(Object.assign(document.createElement('div'),{className:'sat-probe'}))}return p.offsetHeight})(),
  minTop=sat+m,cx=r.left+r.width/2,left=Math.min(vw-w-m,Math.max(m,cx-w/2)),anchor=r.top+r.height*.12;
 let top=anchor-h-8;
 if(top<minTop){b.classList.add('below');top=Math.min(r.bottom+8,vh-h-96);top=Math.max(minTop,top)}
 b.style.left=left+'px';b.style.top=top+'px';b.style.setProperty('--ax',Math.min(w-20,Math.max(20,cx-left))+'px');
 void b.offsetWidth;b.classList.add('on');clearTimeout(t);t=setTimeout(()=>b.classList.remove('on'),1800+b.textContent.length*35);
 if(n%10===0)rain()});
function rain(){for(let i=0;i<14;i++){const s=document.createElement('span');s.className='nana';s.textContent='🍌';s.style.cssText=`left:${Math.random()*100}vw;animation-delay:${Math.random()*.8}s;font-size:${18+Math.random()*18}px`;document.body.append(s);setTimeout(()=>s.remove(),3000)}}window.mkRain=rain})();

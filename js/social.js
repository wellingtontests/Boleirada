const EM=['🔥','😂','👏'];
async function chatBox(matchId,sel){const box=document.querySelector(sel);if(!box)return;
 let rep=null,edit=null,by={},busy=false,again=false,tt=0,seen=null;const typers={};
 const men=t=>esc(t).replace(/@([\p{L}\d_]+)/gu,'<span class=men>@$1</span>'),
  hm=d=>new Date(d).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}),
  sd=(a,b)=>new Date(a).toDateString()===new Date(b).toDateString(),
  day=d=>sd(d,Date.now())?'Hoje':sd(d,Date.now()-864e5)?'Ontem':new Date(d).toLocaleDateString('pt-BR',{day:'2-digit',month:'long'}),
  hue=n=>[...String(n)].reduce((a,c)=>a+c.charCodeAt(0),0)*47%360;
 box.innerHTML=`<div class=card><div class=live><span class=lv-dot id=ld></span><span id=on>conectando…</span></div><div class=chat id=cl></div><button type=button class="btn ghost sm" id=nm hidden>Novas mensagens ↓</button><div class=typing id=ty></div><div id=rp></div><form id=cf><input name=body maxlength=500 placeholder="Mensagem (use @apelido para marcar)" required autocomplete=off><button class=btn>Enviar</button></form></div>`;
 const $=id=>document.getElementById(id),alive=()=>!!$('cl'),nm=$('nm'),cl=$('cl'),inp=()=>document.querySelector('#cf input');
 const drawRep=()=>{$('rp').innerHTML=edit&&by[edit]?`<small class=rpb>✏️ Editando mensagem <a href="javascript:void 0" id=nr>cancelar</a></small>`:rep&&by[rep]?`<small class=rpb>↩️ Respondendo a <b>${esc(by[rep].profiles.nickname)}</b> <a href="javascript:void 0" id=nr>cancelar</a></small>`:'';const n=$('nr');if(n)n.onclick=cancel};
 const cancel=()=>{if(edit)inp().value='';rep=null;edit=null;drawRep()};
 const msgHtml=(m,i,ms,fresh)=>{const pv=ms[i-1],mine=m.sender_id===me.id,newDay=!pv||!sd(pv.created_at,m.created_at),head=newDay||pv.sender_id!==m.sender_id||new Date(m.created_at)-new Date(pv.created_at)>3e5,
   rx=EM.map(e=>{const n=m.message_reactions.filter(r=>r.emoji===e).length,my=m.message_reactions.some(r=>r.emoji===e&&r.user_id===me.id);return n?`<a href="javascript:void 0" class="rx ${my?'my':''}" data-re="${m.id}:${e}">${e} ${n}</a>`:''}).join(''),
   qt=m.reply_to&&by[m.reply_to]?`<div class=wq><b>${esc(by[m.reply_to].profiles.nickname)}</b>${esc(by[m.reply_to].body).slice(0,80)}</div>`:'';
  return(newDay?`<div class=wday><span>${day(m.created_at)}</span></div>`:'')+`<div class="wr ${mine?'me':''} ${head?'':'cont'} ${fresh?'new':''}">${head?av(m.profiles,34):'<span class=wsp></span>'}<div class=wb><button type=button class=wc data-mn="${m.id}" aria-label="Opções da mensagem"><svg viewBox="0 0 24 24" width=18 height=18 fill=none stroke=currentColor stroke-width=2.4 stroke-linecap=round stroke-linejoin=round><path d="M6 9l6 6 6-6"/></svg></button>${head?`<b class=wn style="color:hsl(${hue(m.profiles.nickname)} 75% 72%)">${esc(m.profiles.nickname)}${m.profiles.is_admin?' <span class=adbadge>ADMIN</span>':''}</b>`:''}${qt}<span class=wt>${men(m.body)}</span><span class=wm>${m.edited?'editada · ':''}${hm(m.created_at)}</span>${rx?`<div class=rxs>${rx}</div>`:''}</div></div>`};
 const draw=async()=>{if(busy){again=true;return}busy=true;
  try{let s=sb.from('messages').select('*,profiles!sender_id(nickname,photo_url,is_admin),message_reactions(emoji,user_id)').order('created_at',{ascending:false}).limit(60);s=matchId?s.eq('match_id',matchId):s.is('match_id',null);
   const ms=(await q(s)).reverse();if(!alive())return;by=Object.fromEntries(ms.map(m=>[m.id,m]));
   const first=seen===null,fresh=ms.filter(m=>seen&&!seen.has(m.id)),near=cl.scrollHeight-cl.scrollTop-cl.clientHeight<80,mineNew=fresh.some(m=>m.sender_id===me.id),top=cl.scrollTop;
   cl.innerHTML=ms.map((m,i)=>msgHtml(m,i,ms,fresh.includes(m))).join('')||'<p class=empty>Ninguém falou nada ainda. Comece a resenha.</p>';
   seen=new Set(ms.map(m=>m.id));
   if(first||near||mineNew){cl.scrollTop=cl.scrollHeight;nm.hidden=true}else{cl.scrollTop=top;if(fresh.length)nm.hidden=false}
   if(fresh.some(m=>m.sender_id!==me.id)){const k=document.querySelector('#app .mk');if(k&&!k.closest('.brand,.ld')){k.classList.remove('jump');void k.getBoundingClientRect();k.classList.add('jump');k.addEventListener('animationend',()=>k.classList.remove('jump'),{once:true})}}
   drawRep()}
  catch(e){console.error(e)}finally{busy=false;if(again){again=false;draw()}}};
 const react=async(id,em)=>{try{const has=by[id].message_reactions.find(r=>r.user_id===me.id);if(has&&has.emoji===em)await q(sb.from('message_reactions').delete().eq('message_id',id).eq('user_id',me.id));else await q(sb.from('message_reactions').upsert({message_id:id,user_id:me.id,emoji:em}));draw()}catch(x){console.error(x)}};
 const act=async(id,a)=>{try{const m=by[id];if(!m)return;
  if(a==='rp'){edit=null;rep=id;drawRep();inp().focus()}
  else if(a==='ed'){rep=null;edit=id;inp().value=m.body;drawRep();inp().focus()}
  else if(a==='dl'){if(!confirm('Apagar mensagem?'))return;await q(sb.from('messages').delete().eq('id',id));if(edit===id||rep===id)cancel();draw()}
  else if(a.startsWith('re:'))await react(id,a.slice(3))}catch(x){console.error(x)}};
 const closeMn=()=>{const m=$('mn');if(m)m.remove();document.removeEventListener('click',offMn,true);document.removeEventListener('keydown',escMn);window.removeEventListener('hashchange',closeMn)},
  offMn=e=>{const m=$('mn');if(m&&!m.contains(e.target))closeMn()},escMn=e=>{if(e.key==='Escape')closeMn()};
 const openMn=(btn,id)=>{closeMn();const m=by[id];if(!m)return;const mine=m.sender_id===me.id,mr=m.message_reactions.find(r=>r.user_id===me.id),el=document.createElement('div');el.id='mn';
  el.innerHTML=`<div class=mre>${EM.map(e=>`<a href="javascript:void 0" class="${mr&&mr.emoji===e?'my':''}" data-a="re:${e}">${e}</a>`).join('')}</div><a href="javascript:void 0" data-a="rp">↩️ Responder</a>${mine?'<a href="javascript:void 0" data-a="ed">✏️ Editar</a>':''}${mine||me.is_admin?'<a href="javascript:void 0" class=dng data-a="dl">🗑️ Apagar</a>':''}`;
  document.body.append(el);const r=btn.getBoundingClientRect(),w=el.offsetWidth,h=el.offsetHeight;el.style.left=Math.max(8,Math.min(innerWidth-w-8,r.right-w))+'px';el.style.top=(r.bottom+h+8>innerHeight?Math.max(8,r.top-h-4):r.bottom+4)+'px';
  el.onclick=e=>{const a=e.target.closest('[data-a]');if(!a)return;closeMn();act(id,a.dataset.a)};
  document.addEventListener('click',offMn,true);document.addEventListener('keydown',escMn);window.addEventListener('hashchange',closeMn)};
 nm.onclick=()=>{cl.scrollTop=cl.scrollHeight;nm.hidden=true};
 cl.onscroll=()=>{closeMn();if(cl.scrollHeight-cl.scrollTop-cl.clientHeight<80)nm.hidden=true};
 cl.onclick=e=>{const b=e.target.closest('[data-mn]');if(b){openMn(b,b.dataset.mn);return}const a=e.target.closest('a[data-re]');if(a){const[i,em]=a.dataset.re.split(':');react(i,em)}};
 inp().onkeydown=e=>{if(e.key==='Escape'&&(rep||edit))cancel()};
 on('cf',async(v,f)=>{const b=f.querySelector('button'),txt=v.body.trim();if(!txt)return;b.disabled=true;
  try{if(edit){await q(sb.from('messages').update({body:txt,edited:true}).eq('id',edit));edit=null}else{await q(sb.from('messages').insert({sender_id:me.id,match_id:matchId||null,body:txt,reply_to:rep}));rep=null}f.reset();drawRep();await draw()}finally{b.disabled=false;inp().focus()}});
 const ty=()=>{const n=Object.values(typers).map(x=>x.n);$('ty').textContent=!n.length?'':n.length===1?n[0]+' está digitando…':n.length===2?n[0]+' e '+n[1]+' estão digitando…':'Vários estão digitando…'};
 inp().oninput=()=>{if(!edit&&Date.now()-tt>2000){tt=Date.now();ch.send({type:'broadcast',event:'typing',payload:{id:me.id,n:me.nickname}})}};
 await draw();if(!alive())return;
 const rl=()=>draw();
 const ch=sb.channel('c'+(matchId||'geral'),{config:{presence:{key:me.id}}})
  .on('presence',{event:'sync'},()=>{if(!alive())return;const ns=[...new Set(Object.values(ch.presenceState()).flat().map(x=>x.n))];$('on').textContent=ns.length+' online: '+ns.join(', ')})
  .on('broadcast',{event:'typing'},({payload})=>{if(!alive()||payload.id===me.id)return;clearTimeout(typers[payload.id]?.t);typers[payload.id]={n:payload.n,t:setTimeout(()=>{delete typers[payload.id];ty()},3000)};ty()})
  .on('postgres_changes',{event:'*',schema:'public',table:'messages'},rl)
  .on('postgres_changes',{event:'*',schema:'public',table:'message_reactions'},rl)
  .subscribe(async st=>{if(!alive())return;const ok=st==='SUBSCRIBED';$('ld').classList.toggle('on',ok);if(ok){await ch.track({n:me.nickname});draw()}else if(st==='CHANNEL_ERROR'||st==='TIMED_OUT')$('on').textContent='reconectando…'});
 chan=ch;
 const iv=setInterval(()=>{if(!alive()){clearInterval(iv);closeMn();return}if(!document.hidden)draw()},15000)}
function roundBlock(c,rs,rz,pm){const T=c==='craque'?'🏆 Craque do jogo':'🐟 Bagre do jogo',fm=n=>(n>0?'+':'')+n+' 🍌',pt=i=>PTS[c][i]||0;
 if(!rs.length)return`<div class=card><h3>${T}</h3><p class=empty>Sem votos neste jogo.</p></div>`;
 const tot=rs.reduce((s,r)=>s+Number(r.votes),0),why=r=>rz.filter(x=>x.category===c&&x.candidate_id===r.candidate_id).map(x=>`<span class=bub2>${esc(x.reason)}</span>`).join(''),w=rs[0],pw=pm[w.candidate_id]||{nickname:'?'};
 return`<div class="card win"><h3>${T}</h3><div class=top><div><h2>${esc(pw.nickname)}</h2><small>${w.votes} de ${tot} votos</small><br><span class=chip>${fm(pt(0))} no ranking</span></div>${av(pw,84)}</div>${why(w)?`<small>Por que votaram</small><div class=why>${why(w)}</div>`:''}</div>`+
 (rs.length>1?`<div class=card>${rs.slice(1).map((r,i)=>{const p=pm[r.candidate_id]||{nickname:'?'};return`<div class=rr><div class=rh><b>${i+2}</b>${av(p,40)}<span class=g>${esc(p.nickname)}</span><small>${r.votes} ${r.votes==1?'voto':'votos'} · ${fm(pt(i+1))}</small></div><div class=bar><i style="width:${Math.round(100*r.votes/w.votes)}%"></i></div><div class=why>${why(r)}</div></div>`}).join('')}</div>`:'')}
R.ranking=async()=>{const u=new URLSearchParams(location.hash.split('?')[1]||''),tab=u.get('t')||'pts',now=new Date(),mk=d=>d.getFullYear()+'-'+d.getMonth(),M=[0,1].map(i=>new Date(now.getFullYear(),now.getMonth()-i,1)),per=u.get('m')||mk(M[0]);
 const rm=(await q(sb.from('matches').select('id,played_at,voting_override').eq('status','finished').order('played_at',{ascending:false}))).filter(m=>!VO(m)&&mk(new Date(m.played_at))===per).slice(0,8),cur=rm.find(m=>m.id===u.get('j'))?.id||rm[0]?.id,{rows}=await allStats(),pd=await q(sb.rpc('podiums')),P=await q(sb.from('profiles').select('id,nickname,photo_url')),pm=Object.fromEntries(P.map(x=>[x.id,x])),D={},S={},g=i=>S[i]||(S[i]={pts:0,craque:0,bagre:0,j:0,nc:0,m:{}});
 rows.forEach(r=>D[r.matches.id]=r.matches.played_at);const inM=id=>D[id]&&mk(new Date(D[id]))===per,last=Object.keys(D).filter(id=>inM(id)).sort((a,b)=>new Date(D[b])-new Date(D[a]))[0];
 rows.forEach(r=>{if(inM(r.matches.id)){const x=g(r.user_id);x.j++;x.pts+=PTS.presenca;x.m[r.matches.id]=(x.m[r.matches.id]||0)+PTS.presenca}});
 pd.forEach(w=>{if(!inM(w.match_id))return;const x=g(w.candidate_id),v=PTS[w.category][w.pos-1]||0;x.pts+=v;x[w.category]+=v;x.m[w.match_id]=(x.m[w.match_id]||0)+v;if(w.category==='craque'&&w.pos===1)x.nc++});
 const T={pts:['Bananas','pts'],craque:['Craques','craque'],bagre:['Bagres','bagre'],j:['Presença','j']},k=T[tab][1],
 f=n=>k==='j'?n+(n===1?' jogo':' jogos'):(n>0&&k!=='pts'?'+':'')+n+' 🍌',
 L=Object.entries(S).filter(e=>pm[e[0]]&&(k==='bagre'?e[1][k]<0:e[1][k]!==0)).sort((a,b)=>k==='bagre'?a[1][k]-b[1][k]:b[1][k]-a[1][k]),
 sub={pts:'Bananas do mês',craque:'No pódio de craque',bagre:'No pódio de bagre',j:'Presença no mês'},
 ph=(e,i)=>e?`<a class="p${i}" href="#/jogador/${e[0]}">${av(pm[e[0]],i===1?84:64)}<small>${i}º</small><b>${esc(pm[e[0]].nickname)}</b><span class=v>${f(e[1][k])}</span></a>`:'',
 ml=d=>d.toLocaleString('pt-BR',{month:'long'}).replace(/^./,c=>c.toUpperCase());
 window.mkRank&&mkRank(tab,per===mk(M[0]),L.map(e=>e[0]),me.id);
 view(`<div class=top><div><h1>Bananal</h1><p class=mut>Todo mês o bananal zera. Quem for craque da pelada ganha bananas, quem for o bagre perde. Bora ver quem tá no topo!</p></div>${MONKEY}</div>
 <div class=pills>${M.map(d=>`<a class="pill ${mk(d)===per?'on':''}" href="#/ranking?m=${mk(d)}&t=${tab}">${ml(d)}</a>`).join('')}</div>
 <div class=tabs>${Object.entries(T).map(e=>`<a class="${e[0]===tab?'on':''}" href="#/ranking?m=${per}&t=${e[0]}">${e[1][0]}</a>`).join('')}</div>
 ${L.length?`<div class=pod>${ph(L[1],2)}${ph(L[0],1)}${ph(L[2],3)}</div>`+L.slice(3).map((e,i)=>`<a class=rk href="#/jogador/${e[0]}"><b>${i+4}</b>${av(pm[e[0]],40)}<span class=g><b>${esc(pm[e[0]].nickname)}</b><br><small>${tab==='pts'?`${e[1].nc}x craque, ${e[1].j} ${e[1].j==1?'jogo':'jogos'} no mês`:sub[tab]}</small></span><span class=rt><b class="v ${e[1][k]<0?'neg':''}">${f(e[1][k])}</b>${tab==='pts'&&e[1].m[last]?`<em class="dl ${e[1].m[last]<0?'dn':''}">${e[1].m[last]<0?'▼':'▲'} ${Math.abs(e[1].m[last])}</em>`:''}</span></a>`).join(''):'<p class=empty>Sem dados neste mês ainda. Os pontos saem das partidas encerradas e votadas.</p>'}
 <h2 style="margin-top:28px">Resenha da rodada</h2><p class=mut>Só depois da pelada: quem jogou vota no craque e no bagre e deixa o motivo, seja elogio, crítica ou zoeira.</p>${rm.length?`<div class=pills>${rm.map(m=>`<a class="pill ${m.id===cur?'on':''}" href="#/ranking?m=${per}&t=${tab}&j=${m.id}">${new Date(m.played_at).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})}</a>`).join('')}</div>`:'<p class=empty>Nenhuma rodada com votação encerrada neste mês.</p>'}<div id=rt></div>`);if(cur)roundTabs('#rt',cur)};

async function roundTabs(sel,mid){const box=document.querySelector(sel);if(!box)return;
 const[m,mp,P,res,rz,prog]=await Promise.all([q(sb.from('matches').select('status,voting_override,played_at,max_players').eq('id',mid).single()),q(sb.from('match_players').select('user_id,rsvp,created_at').eq('match_id',mid)),q(sb.from('profiles').select('id,nickname,photo_url,position,position2')),q(sb.rpc('vote_results',{p_match:mid})),q(sb.rpc('vote_reasons',{p_match:mid})),sb.rpc('vote_progress',{p_match:mid}).then(r=>r.error?null:(r.data&&r.data[0])||null)]);
 if(!box.isConnected)return;
 const pm=Object.fromEntries(P.map(p=>[p.id,p])),conf=mp.filter(x=>x.rsvp==='yes').sort((a,b)=>a.created_at<b.created_at?-1:1).slice(0,m.max_players),
  by=c=>res.filter(r=>r.category===c).sort((a,b)=>b.votes-a.votes||(a.candidate_id<b.candidate_id?-1:1)),sc={},fm=n=>(n>0?'+':'')+n+' 🍌';
 conf.forEach(x=>sc[x.user_id]=PTS.presenca);
 if(!VO(m))['craque','bagre'].forEach(c=>by(c).slice(0,3).forEach((r,i)=>{if(r.candidate_id in sc)sc[r.candidate_id]+=PTS[c][i]}));
 let cm=null,tab='craque';
 const loadC=async()=>{const r=await sb.from('player_comments').select('id,player_id,author_id,kind,body,created_at').eq('match_id',mid).order('created_at');cm=r.error?null:r.data};
 const paint=()=>{const canC=cm!==null&&conf.some(x=>x.user_id===me.id),tb=[['craque','🏆 Craque'],['bagre','🐟 Bagre'],['jogadores','👥 Jogadores']];let body;
  if(tab==='jogadores'){const L=conf.filter(x=>pm[x.user_id]).sort((a,b)=>sc[b.user_id]-sc[a.user_id]||pm[a.user_id].nickname.localeCompare(pm[b.user_id].nickname)),mx=Math.max(1,...L.map(x=>sc[x.user_id]));
   body=(cm===null&&me.is_admin?'<p class=mut>Para liberar os comentários por jogador, rode o arquivo supabase/comentarios.sql no Supabase.</p>':'<p class=mut>Quem jogou pode elogiar ou zoar a atuação dos amigos.</p>')+(L.map((x,i)=>{const p=pm[x.user_id],cs=(cm||[]).filter(c=>c.player_id===p.id),pt=sc[p.id];
    return`<div class="card pj"><div class=rh><b>${i+1}</b>${av(p,56)}<span class=g>${esc(p.nickname)}<small class=mut>${POSB(p)}</small></span><small class="${pt<0?'neg':''}">${fm(pt)}</small></div><div class=bar><i style="width:${Math.round(100*Math.max(pt,0)/mx)}%"></i></div><div class=why>${cs.map(c=>`<div class="cmt ${c.kind}"><span class=cmh>${av(pm[c.author_id]||{},18)}<b>${esc(pm[c.author_id]?.nickname||'?')}</b><em>${c.kind==='elogio'?'👏 elogio':'😂 zoeira'}</em>${c.author_id===me.id||me.is_admin?`<a data-dc="${c.id}">apagar</a>`:''}</span>${esc(c.body)}</div>`).join('')||'<small class=mut>Ninguém comentou ainda.</small>'}</div>${canC&&p.id!==me.id?`<form class=cmf data-pl="${p.id}"><select name=kind><option value=elogio>👏 Elogio</option><option value=zoeira>😂 Zoeira</option></select><input name=body maxlength=140 placeholder="Fale da atuação de ${esc(p.nickname)}" required autocomplete=off><button class="btn sm">Enviar</button></form>`:''}</div>`}).join('')||'<p class=empty>Ninguém jogou esta partida.</p>')}
  else body=VO(m)?'<div class=card><p class=mut>A votação está aberta. O resultado e os motivos aparecem quando ela encerrar.</p></div>':roundBlock(tab,by(tab),rz,pm);
  const tiles=tab!=='jogadores'&&prog?`<div class=vtl><div class=card><b>${prog.voted}</b><span>votaram</span></div><div class=card><b>${Math.max(0,prog.total-prog.voted)}</b><span>faltam votar</span></div></div>`:'';
  box.innerHTML=`<div class=tabs>${tb.map(t=>`<a class="${t[0]===tab?'on':''}" data-t="${t[0]}">${t[1]}</a>`).join('')}</div>${body}${tiles}`;
  box.querySelectorAll('[data-t]').forEach(a=>a.onclick=()=>{tab=a.dataset.t;paint()});
  box.querySelectorAll('.cmf').forEach(f=>f.onsubmit=async e=>{e.preventDefault();const v=fd(f),b=f.querySelector('button');b.disabled=true;const r=await sb.from('player_comments').insert({match_id:mid,author_id:me.id,player_id:f.dataset.pl,kind:v.kind,body:v.body.trim()});b.disabled=false;if(r.error)return toast(r.error.message);toast('Comentário enviado.');await loadC();paint()});
  box.querySelectorAll('[data-dc]').forEach(a=>a.onclick=async()=>{if(!confirm('Apagar comentário?'))return;await sb.from('player_comments').delete().eq('id',a.dataset.dc);await loadC();paint()})};
 await loadC();paint()}

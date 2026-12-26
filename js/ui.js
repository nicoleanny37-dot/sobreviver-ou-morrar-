(function(){
const $=s=>document.querySelector(s),R=Math.round,clone=o=>JSON.parse(JSON.stringify(o));
const art=id=>`img/scenes/${id}.webp`;G.art=art;
let S=null,advance=null,fxState={};
const ui=G.ui={get S(){return S},set S(v){S=v}};
const view=(html)=>{advance=null;$('#text').innerHTML='';$('#choices').innerHTML=html;$('#panel').scrollTop=0};
function btn(label,fn,info,cls){const b=document.createElement('button');b.className='opt '+(cls||'');b.innerHTML=`<span>${label}</span>${info?`<small>${info}</small>`:''}`;b.onclick=()=>{G.audio.unlock();fn()};$('#choices').appendChild(b);return b}
ui.btn=btn;
ui.caption=t=>{const c=$('#cap');c.textContent=t;c.classList.add('on');clearTimeout(c.t);c.t=setTimeout(()=>c.classList.remove('on'),2600)};
ui.toast=list=>{if(!list.length)return;const t=$('#toast');t.textContent=list.slice(0,6).join(' · ');t.classList.add('on');clearTimeout(t.t);t.t=setTimeout(()=>t.classList.remove('on'),4200)};
ui.settings=()=>{const s=G.meta().set,d=document.documentElement;d.style.fontSize=s.font+'%';d.classList.toggle('still',!s.motion);d.classList.toggle('noflicker',!s.flicker||!s.motion);G.audio.vol()};

function scene(img,fx={},who){if(ui.clearFx)ui.clearFx();if(S&&S.f&&S.f.abandonou)img={ato10_casa:'ato10_amanhecer',ato10_horta:'ato10_amanhecer',v_c10_b:'ato10_amanhecer'}[img]||img;const i=$('#img');if(i.dataset.id!==img){i.dataset.id=img;i.classList.remove('in');i.src=art(img);let b=$('#back');if(!b){b=document.createElement('div');b.id='back';i.before(b)}b.style.backgroundImage=`url("${art(img)}")`;i.style.objectFit='';i.style.objectPosition='';void i.offsetWidth;i.classList.add('in')}
 const sc=$('#scene');setTimeout(enquadra,0);sc.className=Object.keys(fx).filter(k=>['flicker','shake','red','fog'].includes(k)).join(' ');
 const day=S&&S.ch===3?Math.min(.35,S.day/90):0;i.style.filter=`brightness(${1-day-(fx.dark||0)*.5}) saturate(${1-day})`;
 fxState=fx}
ui.scene=scene;
/* altura do recorte: centraliza o assunto de cada imagem abaixo das barras */
const VIEW={ext_lia_aceno:.56,ext_ligacao:.75,ext_lia_panela:.63,ext_contando_latas:.58,ext_lia_obrigada:.46,ext_varanda_caderno:.66,ext_busca_batidas:.58,ext_busca_barricada:.56,ext_busca_chave:.64,ext_busca_porta:.55,ext_busca_entrada:.66,ext_busca_cozinha:.66,ext_busca_golpe:.68,ext_busca_senhora:.64,ext_busca_tiro:.62,ext_busca_horda:.66,ext_geladeira_vazia:.6,ext_corredor_vazio:.55,ext_saindo_barricada:.45,ext_banheiro_baldes:.85,ext_sala_empurra:.5,ext_sala_conversa:.66,ext_rua_multidao:.62,ext_beco:.6,ext_sala_mansao:.56,ext_sala_porta:.5,ext_sala_armario:.47,ext_dia30_acorda:.5,ext_dia30_escondidos:.62,ext_dia30_vigia:.5,ext_dia30_corredor:.58,ext_varanda_chuva:.8,ext_geladeira:.55,ext_quarto_revirado:.58,ext_varanda_choro:.68,ext_agua_garrafa:.52,ext_agua_balde:.52,ext_banho_kael:.52,ext_saida_luta:.57,ext_cafe_manha:.53,ext_apto_ataque:.56,ext_apto_queda:.59,ext_estrada:.42,ext_cabine:.6,ato06_prisao_externa:.62,ext_anotando:.65,ext_saida:.68,ext_roupa:.52,ext_rua_corrida:.6,ato08_o_primeiro:.58,ato07_porta:.48,ato09_resgate_padre:.48,ato03_sem_agua:.5,ato06_enfermaria:.58,ext_davi:.52,ato04_horda_cidade:.6,ext_vagao_freia:.66,ext_vagao_caida:.68,ext_vagao_corre:.66};
function enquadra(){const i=$('#img');if(!i.naturalWidth)return;const v=i.clientHeight/(i.clientWidth*i.naturalHeight/i.naturalWidth),f=VIEW[i.dataset.id]||(i.dataset.id.startsWith('v_')?.45:.55);
 const p=v<1?Math.max(0,Math.min(1,(f-.65*v)/(1-v))):.5;i.style.setProperty('--py',(p*100).toFixed(1)+'%')}
$('#img').addEventListener('load',enquadra);addEventListener('resize',enquadra);
/* chuva e partículas */
(function loop(){const c=$('#fx');if(!c)return;const x=c.getContext('2d');const P=Array.from({length:110},()=>({x:Math.random(),y:Math.random(),v:.008+Math.random()*.012}));
 (function f(){const w=c.width=c.clientWidth,h=c.height=c.clientHeight;x.clearRect(0,0,w,h);const still=document.documentElement.classList.contains('still');
  P.forEach((p,i)=>{if(!still){p.y+=fxState.rain?p.v*2:p.v*.08;p.x+=fxState.rain?-.001:Math.sin(p.y*9+i)*.0006;if(p.y>1){p.y=0;p.x=Math.random()}}
   if(fxState.rain){x.strokeStyle='#b9c9d655';x.beginPath();x.moveTo(p.x*w,p.y*h);x.lineTo(p.x*w-3,p.y*h+14);x.stroke()}else if(i<40){x.fillStyle='#d8cbb033';x.fillRect(p.x*w,p.y*h,2,2)}});
  requestAnimationFrame(f)})()})();

function hud(){const h=$('#hud');if(!S){h.hidden=true;return}h.hidden=false;
 const a=[['saude','Saúde','✚'],['hidr','Hidratação','💧'],['alim','Alimentação','🍞'],['energia','Energia','⚡'],['sanidade','Sanidade','◉'],['infeccao','Infecção','☣']];
 $('#bars').innerHTML=a.map(([k,n,ic])=>{const v=R(S[k]),bad=k==='infeccao'?v>40:v<35;return`<div class="bar${bad?' bad':''}" title="${n}"><b>${ic} ${n.slice(0,5)}. ${v}${bad?' !':''}</b><i style="--v:${v}%"></i></div>`}).join('');
 $('#clock').textContent=`Dia ${S.day} · ${String(Math.floor(S.hour)).padStart(2,'0')}h · Cap. ${S.ch}`;
 $('#img').classList.toggle('mad',S.sanidade<30)}
ui.hud=hud;

/* texto: efeito de digitação; um toque completa, outro avança */
function talk(lines,done){let i=0,timer,full=true,cur='';const box=$('#text');$('#choices').innerHTML='';
 const show=()=>{const raw=lines[i],m=/^([A-Z]):(.*)$/.exec(raw),c=m&&G.CHARS[m[1]];cur=m?m[2]:raw;
  const face=c?(c.face?`img/chars/${c.face}.webp`:`img/chars/${c.img}.webp`):'';
  box.innerHTML=`<div class="line${c?' say':''}">${c?`<img src="${face}" alt="" class="${c.face?'':'body'}">`:''}<div>${c?`<h3>${c.n}</h3>`:''}<p id="typ" aria-hidden="true"></p><p class="sr" aria-live="polite">${cur}</p></div></div>`;
  let n=0;full=false;clearInterval(timer);const p=$('#typ');
  if(document.documentElement.classList.contains('still')){p.textContent=cur;full=true;return}
  timer=setInterval(()=>{p.textContent=cur.slice(0,n+=2);if(n>=cur.length){full=true;clearInterval(timer)}},22)};
 const next=()=>{if(!full){clearInterval(timer);$('#typ').textContent=cur;full=true;return}
  if(++i<lines.length){show();if(i===lines.length-1)last()}else{advance=null;if(!done.shown){done.shown=1;done()}}};
 const last=()=>{advance=null;$('#choices').innerHTML='';done()};
 show();if(lines.length===1){done()}else{advance=next;btn('Continuar ▸',next,'','next')}}
/* quando chega na última linha, as escolhas aparecem */
ui.talk=(lines,done)=>talk(lines,done);ui.fx=e=>fx(e);ui.after=id=>after(id);

const dead=()=>S.saude<=0||S.infeccao>=100;
function fx(e){const m=G.apply(S,e);hud();ui.toast(m)}
function go(id){S.node=id;S.entered=null;G.save(S);enter(id)}
function after(id){if(dead())return gameover();go(id)}
function resolveGo(g){return Array.isArray(g)?g.find(x=>!x[0]||x[0](S))[1]:g}

function enter(id){const s=S;if(id==='fim')return ending();const n=G.D.nodes[id];
 const chi=G.D.ch.findIndex(c=>c.start===id);
 if(chi>=0&&s.entered!==id&&s.card!==id){s.ch=chi+1;s.card=id;G.snapshot(s);const m=G.meta();m.unlocked=Math.max(m.unlocked,s.ch);m.snaps[s.ch]=clone(s);G.setMeta(m);G.save(s);
  const c=G.D.ch[chi];scene(n.img,{dark:.5});hud();view('');$('#text').innerHTML=`<div class="chapter"><small>Capítulo ${chi+1}</small><h2>${c.name}</h2><p>${c.place}</p></div>`;btn('Começar',()=>enter(id),'','next');return}
 if(s.entered!==id){s.entered=id;s.node=id;if(n.do)G.apply(s,n.do);G.save(s)}
 scene(n.img,n.fx,n.who);hud();if(dead())return gameover();
 $('#who').textContent=n.who?'Você controla: Anny':'Você controla: Kael';if(n.tr)$('#who').textContent+=' · '+n.tr;
 $('#title').textContent=n.title||(n.hub&&n.title)||'';
 G.audio.amb(n.amb);if(n.mus){G.audio.mus(n.mus);G.audio.musCh=S.ch}else if(S.ch!==G.audio.musCh)G.audio.mus();if(n.snd)G.audio.play(n.snd);if(s.saude<30||s.sanidade<30)G.audio.play('heart');
 if(n.steam)$('#scene').classList.add('steam');
 view('');if(n.custom)return G.custom[n.custom](id,n);talk(typeof n.t==='function'?n.t(S):n.t,()=>act(id,n))}

function choose(n,c,after_){
 const rec=(extra)=>{S.choices.push({ch:S.ch,day:S.day,t:c.t+(extra||''),imp:!!(c.do&&c.do.f)||!!c.risk})};
 if(c.risk){const r=G.roll(S,c.t,c.risk),res=r.ok?c.ok:c.no;rec(r.ok?' (deu certo)':' (deu errado)');fx(res.do);const next=resolveGo(res.go);S.node=next;S.entered=null;G.save(S);
  G.audio.play(r.ok?'ok':'bad');view('');$('#text').innerHTML=`<div class="roll ${r.ok?'ok':'no'}"><h2>${r.ok?'Deu certo':'Deu errado'}</h2><p>Probabilidade prevista: <b>${R(r.p)}%</b><br>Sorteio: ${R(r.n)} (sucesso se menor que ${R(r.p)})</p></div>`;
  btn('Continuar ▸',()=>after(next),'','next');return}
 rec();if(c.do)fx(c.do);after_()}

function act(id,n){$('#choices').innerHTML='';
 if(n.chal)return challenge(n);
 if(n.ration)return ration(n);
 if(n.loot)return loot(n);
 if(n.hub)return hub(id,n);
 if(n.ch){n.ch.filter(c=>!c.if||c.if(S)).forEach(c=>{let info=c.info||'';if(c.risk)info=(info?info+' · ':'')+`chance estimada ${R(G.prob(S,c.risk).p)}%`;
   btn(c.t,()=>choose(n,c,()=>after(resolveGo(c.go))),info)});return}
 btn('Continuar ▸',()=>after(resolveGo(n.go)),'','next')}

function hub(id,n){const h=n.hub;if(S.hubId!==h.id){S.hubId=h.id;S.points=h.points;G.save(S)}
 $('#choices').innerHTML=`<p class="points">Ações restantes: <b>${S.points}</b></p>`;
 const done=S.hubDone[h.id]||(S.hubDone[h.id]=[]);
 if(S.points>0)n.ch.forEach(c=>{if((c.once&&done.includes(c.t))||(c.if&&!c.if(S)))return;
  btn(c.t,()=>{S.points--;done.push(c.t);S.choices.push({ch:S.ch,day:S.day,t:c.t,imp:!!c.once});G.apply(S,{min:45});fx(c.do);G.save(S);
   if(dead())return gameover();scene(c.img||n.img,n.fx);view('');talk([].concat(c.say||'Feito.'),()=>{btn('Continuar ▸',()=>{scene(n.img,n.fx);view('');talk([n.t[0]],()=>hub(id,n))},'','next')})})});
 btn(h.label+' ▸',()=>{S.hubId=null;S.points=null;after(h.next)},S.points?'Encerrar agora':'','next')}

function ration(n){const r=n.ration,need=r.days;
 const hist=S.hist.concat([{day:S.day,food:G.food(S),water:G.water(S)}]).slice(-9);
 $('#choices').innerHTML=`<p class="points">Estoque: <b>${G.food(S)}</b> porções de comida · <b>${G.water(S)}</b> de água · próximos ${need} dias</p>`+G.chart.line({title:'Recursos ao longo dos dias (unidades abstratas)',x:hist.map(h=>'D'+h.day),xl:'Dia',yl:'Unidades',series:[['Comida',hist.map(h=>h.food)],['Água',hist.map(h=>h.water)]]});
 [['farto','Comer bem',1.4],['normal','Porção normal',1],['pouco','Racionar forte',.6]].forEach(([k,l,m])=>btn(l,()=>{const msg=G.passDays(S,need,k);S.choices.push({ch:S.ch,day:S.day,t:l,imp:false});G.snapshot(S);S.node=r.go;S.entered=null;G.save(S);hud();view('');talk([msg],()=>btn('Continuar ▸',()=>after(r.go),'','next'))},`≈ ${Math.round(need*.9*m)} de comida e ${Math.round(need*m)} de água`))}

function loot(n){const L=n.loot;
 L.strategies.forEach(st=>{const risk=G.clamp(st.risk+(G.night(S)?10:0)+(S.perigo-20)*.2-(S.f.conhece_reacao?6:0)-(S.sanidade>60?0:-6),0,100);
  const gets=Object.entries(st.get).map(([k,v])=>`+${v} ${G.ITEMS[k][0].toLowerCase()}`).join(', ');
  btn(st.n,()=>{const x=Math.random()*100,met=x<risk;S.rolls.push({label:L.place+': '+st.n,p:100-risk,ok:!met,ch:S.ch,n:R(x)});S.explored++;if(met)S.encounters++;S.xp++;
   S.choices.push({ch:S.ch,day:S.day,t:st.n+' ('+L.place+')',imp:false});fx({inv:st.get,min:st.min,energia:-R(st.min/5),perigo:met?6:0});
   const next=met?L.encounter:L.next;S.node=next;S.entered=null;G.save(S);view('');
   $('#text').innerHTML=`<div class="roll ${met?'no':'ok'}"><h2>${met?'Você não está só':'Ninguém apareceu'}</h2><p>Risco calculado: <b>${R(risk)}%</b> · sorteio ${R(x)}<br>Tempo gasto: ${st.min} min</p></div>`;
   btn('Continuar ▸',()=>after(next),'','next')},`${st.min} min · risco ${R(risk)}% · ${gets}`)})}

function challenge(n){const c=G.D.chal[n.chal],q=c.make(S);let pick=null;
 $('#choices').innerHTML=`<div class="chal"><h3>${c.name}</h3><details ${S.chal.some(x=>x.id===n.chal)?'':'open'}><summary>${c.concept}</summary><p>${c.why}</p><p class="formula">${c.formula}</p></details>${G.chart.data(q.data)}<p class="q">${q.q}</p><details class="hint"><summary>Preciso de uma dica</summary><p>${q.hint}</p></details></div>`;
 let okb;const bs=q.o.map(o=>{const b=btn(o,()=>{pick=o;bs.forEach(x=>x.classList.toggle('sel',x===b));bs.forEach(x=>x.setAttribute('aria-pressed',x===b));okb.disabled=false});return b});
 okb=btn('Confirmar resposta',()=>{const ok=pick===q.a;const antes=G.nivel(S);S.chal.push({id:n.chal,ok,q:q.q,a:q.a,ex:q.ex,ch:S.ch});fx(ok?c.ok:c.no);if(G.nivel(S)>antes){const m=G.apply(S,{percepcao:3,sanidade:4,confAnny:2,diary:'Anny subiu para o nível '+G.nivel(S)+'.'});hud();ui.toast(['Anny subiu para o nível '+G.nivel(S)].concat(m))}const next=resolveGo(n.go);S.node=next;S.entered=null;G.save(S);G.audio.play(ok?'ok':'bad');
  view('');const why=ok?'':`<h3>Onde a conta se perdeu</h3><p>Você marcou <b>${pick}</b>. ${(q.err&&q.err[pick])||q.errDef||''}</p>`;
  $('#text').innerHTML=`<div class="roll ${ok?'ok':'no'} corr"><h2>${ok?'Leitura correta':'Leitura errada'}</h2><p>Resposta: <b>${q.a}</b></p>${why}<h3>Fórmula</h3><p class="formula">${c.formula}</p><h3>Substituição e cálculo</h3><p>${q.sub}</p><h3>O que isso significa</h3><p>${q.interp}</p></div>`;btn('Continuar ▸',()=>after(next),'','next')},'','next');okb.disabled=true}
function gameover(){const inf=S.infeccao>=100;scene('ato04_acostamento',{red:1,dark:.4});G.audio.mus();hud();view('');
 $('#text').innerHTML=`<div class="chapter"><h2>${inf?'A infecção venceu':'Não resistiram'}</h2><p>${inf?'O nível de infecção chegou a 100.':'A saúde chegou a zero.'} O capítulo pode ser jogado de novo, com outras escolhas.</p></div>`;
 G.store.del('morar_save');btn('Reiniciar capítulo',()=>ui.load(S.ch),'','next');btn('Voltar ao início',()=>G.title())}

function ending(){const s=S,e=G.ending(s),E=G.ENDS[e.id];s.node='fim';s.end=e.id;G.snapshot(s);G.save(s);const m=G.meta();if(!m.endings.includes(e.id))m.endings.push(e.id);G.setMeta(m);
 scene(E.img,{fog:1});G.audio.mus(E.mus);hud();view('');$('#title').textContent='Final: '+E.n;
 talk([...E.t,'“Sobreviver foi apenas o começo. Agora, eles precisavam aprender a morar em um mundo que já não existia.”'],()=>{$('#choices').innerHTML='';btn('Ver relatório estatístico ▸',()=>G.panels.open('relatorio'),'','next');btn('Voltar ao início',()=>G.title())})}

ui.start=()=>{S=G.fresh();G.save(S);$('#title-screen').hidden=true;enter(S.node)};
ui.resume=()=>{const v=G.store.get('morar_save');if(!v)return;S=v;S.hubDone=S.hubDone||{};$('#title-screen').hidden=true;enter(S.node)};
ui.load=ch=>{const m=G.meta(),snap=m.snaps[ch];S=snap?clone(snap):G.fresh();S.entered=null;S.card=null;if(snap)S.hist.pop();S.node=G.D.ch[S.ch-1].start;G.save(S);$('#title-screen').hidden=true;G.panels.close();enter(S.node)};
ui.refresh=()=>{hud()};

G.title=()=>{G.panels.close();S=null;hud();$('#title-screen').hidden=false;fxState={rain:1};
 const m=$('#menu');m.innerHTML='';const has=G.store.get('morar_save'),meta=G.meta();
 const add=(t,fn,dis)=>{const b=document.createElement('button');b.textContent=t;b.disabled=!!dis;b.onclick=()=>{G.audio.unlock();G.audio.amb("chuva");G.audio.mus();fn()};m.appendChild(b)};
 add('Novo jogo',()=>{const q=$('#intro');q.hidden=false;q.onclick=()=>{q.hidden=true;q.onclick=null;ui.start()}});
 add('Continuar jornada',ui.resume,!has);add('Capítulos',()=>G.panels.open('capitulos'));add('Caderno de Anny',()=>G.panels.open('caderno'));add('Configurações',()=>G.panels.open('config'));add('Créditos',()=>G.panels.open('creditos'));
 $('#found').textContent=meta.endings.length?`Finais descobertos: ${meta.endings.length} de 5`:''};
document.addEventListener('keydown',e=>{if(e.target.closest('input,select,summary'))return;
 if(!$('#intro').hidden&&(e.key==='Enter'||e.key===' ')){e.preventDefault();return $('#intro').onclick()}
 if(!$('#overlay').hidden){if(e.key==='Escape')G.panels.close();return}
 const b=[...document.querySelectorAll('#choices button')];if(/^[1-9]$/.test(e.key)&&b[+e.key-1])b[+e.key-1].click();
 else if((e.key==='Enter'||e.key===' ')&&!e.target.closest('button')){e.preventDefault();if(advance)advance();else if(b.length===1)b[0].click()}});
document.addEventListener('click',e=>{if(advance&&e.target.closest('#text'))advance()});
})();

document.getElementById('scene').addEventListener('click',e=>{if(!e.target.closest('button,#hud,.glass')&&!/explore|mirror/.test(e.currentTarget.className))document.getElementById('scene').classList.toggle('full')});

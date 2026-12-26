(function(){const $=s=>document.querySelector(s),R=Math.round,pc=v=>R(v)+'%';
const S=()=>G.ui.S||G.store.get('morar_save');
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0,f1=v=>v.toFixed(1).replace('.',',');
const tabs=[['inventario','Inventário'],['mapa','Mapa'],['personagens','Personagens'],['diario','Diário'],['documentos','Documentos'],['dados','Dados'],['analise','Análise Estatística'],['caderno','Caderno'],['config','Configurações']];
function evolution(s){const h=s.hist.concat([{day:s.day,saude:s.saude,sanidade:s.sanidade,conf:s.confAnny,food:G.food(s),water:G.water(s)}]);const x=h.map(a=>'D'+a.day);
 return G.chart.line({title:'Saúde, sanidade e confiança',x,xl:'Dia',yl:'0 a 100',series:[['Saúde',h.map(a=>a.saude)],['Sanidade',h.map(a=>a.sanidade)],['Confiança K–A',h.map(a=>a.conf)]]})+
 G.chart.line({title:'Recursos',x,xl:'Dia',yl:'Unidades',series:[['Comida',h.map(a=>a.food)],['Água',h.map(a=>a.water)]]})}
function rolls(s){const n=s.rolls.length;if(!n)return'<p>Nenhuma ação de risco ainda.</p>';
 const p=avg(s.rolls.map(r=>r.p)),obs=s.rolls.filter(r=>r.ok).length/n*100;
 const h=[0,0,0,0,0];s.rolls.forEach(r=>h[Math.min(4,Math.floor(r.p/20))]++);
 return`<dl class="stats"><dt>Probabilidade média prevista</dt><dd>${pc(p)}</dd><dt>Frequência observada de sucesso</dt><dd>${pc(obs)} (${s.rolls.filter(r=>r.ok).length} de ${n})</dd></dl><p class="muted">São medidas diferentes. Em amostras pequenas, o observado pode ficar longe do previsto só por acaso.</p>`+
 G.chart.bar({title:'Histograma das probabilidades das ações',x:['0–19','20–39','40–59','60–79','80–100'],v:h,xl:'Probabilidade (%)',yl:'Ações'},true)+
 G.chart.table({title:'Ações de risco',head:['Cap.','Ação','Prevista','Resultado'],rows:s.rolls.slice(-15).map(r=>[r.ch,r.label,pc(r.p),r.ok?'✓ sucesso':'✗ falha'])})}
const P={
caderno(){return G.caderno()},
inventario(s){const cats={};for(const k in s.inv){const it=G.ITEMS[k];(cats[it[1]]=cats[it[1]]||[]).push(k)}
 return Object.entries(cats).map(([c,l])=>`<h3>${c}</h3>`+l.map(k=>{const it=G.ITEMS[k];return`<div class="item"><div><b>${it[0]}</b> × ${s.inv[k]} <small>limite ${it[4]}</small><p>${it[2]}</p></div><div>${it[3]?`<button data-use="${k}">Usar</button>`:''}${s.ch>=6&&it[3]?`<button data-share="${k}">Compartilhar</button>`:''}<button data-drop="${k}">Descartar</button></div></div>`}).join('')).join('')||'<p>Mochila vazia.</p>'},
mapa(s){return'<img class="mapimg" src="img/scenes/ato04_mapa_cidade.webp" alt="Mapa da cidade: zonas de risco e estação de trem"><ol class="map">'+G.D.ch.map((c,i)=>`<li class="${i+1===s.ch?'now':i+1<s.ch?'done':'lock'}"><b>${i+1<=s.ch?c.place:'Desconhecido'}</b><span>${i+1<=s.ch?c.name:'—'}</span>${i+1===s.ch?'<em>Você está aqui</em>':''}</li>`).join('')+'</ol>'},
personagens(s){return'<div class="cast">'+s.met.map(k=>{const c=G.CHARS[k];if(!c)return'';const rel={H:s.confHelena,U:s.confAugusto,D:s.confDavi,A:s.confAnny,K:s.confAnny}[k];return`<article><img src="img/chars/${c.img}.webp" alt=""><h3>${c.n}</h3><p>${c.desc}</p>${rel!=null&&k!=='K'?`<small>Confiança: ${R(rel)}/100</small>`:''}</article>`}).join('')+'</div>'+
 `<dl class="stats"><dt>Confiança nos aliados</dt><dd>${R(s.confAliados)}</dd><dt>Reputação</dt><dd>${R(s.reputacao)}</dd><dt>Percepção de Anny</dt><dd>${R(s.percepcao??40)}</dd><dt>Moral do grupo</dt><dd>${R(s.moral)}</dd><dt>Segurança</dt><dd>${R(s.seguranca)}</dd><dt>Perigo da região</dt><dd>${R(s.perigo)}</dd><dt>Sobreviventes no grupo</dt><dd>${s.sob}</dd></dl>`},
diario(s){const q=[['O que causou o colapso?','falha'],['Quem continuou os experimentos?','voss'],['O que é O Primeiro?','primeiro'],['Existe cura?','supressor'],['Onde fica o laboratório central?','coordenadas']];
 return G.D.ch.slice(0,s.ch).map((c,i)=>{const d=s.diary.filter(x=>x.ch===i+1),ch=s.choices.filter(x=>x.ch===i+1&&x.imp);return`<h3>Capítulo ${i+1} · ${c.name}</h3>${d.map(x=>`<p><small>Dia ${x.day}</small> ${x.t}</p>`).join('')}${ch.length?'<ul>'+ch.map(x=>`<li>${x.t}</li>`).join('')+'</ul>':''}`}).join('')+
 '<h3>Perguntas sem resposta</h3><ul>'+q.filter(x=>!s.docs.includes(x[1])).map(x=>`<li>${x[0]}</li>`).join('')+'</ul>'},
documentos(s){const has=d=>s.docs.includes(d);
 const links=[['ficha','memorando','Os pacientes adoeceram depois de um projeto para torná-los “resistentes”.'],['memorando','falha','O experimento fugiu do controle, e alguém pediu para encerrar.'],['falha','voss','O relatório foi ignorado: Voss continuou por conta própria.'],['receita','primeiro','A energia extra mantém a câmara do Primeiro.'],['suspeita','ficha','O alerta veio antes do grito, e havia pacientes onze dias antes dele. O colapso não começou no trem.'],['supressor','coordenadas','O composto que falta está no laboratório central.'],['agenda','ficha','Duas semanas e onze dias antes do alerta: dois registros diferentes já descreviam os doentes.']];
 return'<h3>Coletados</h3>'+(s.docs.map(d=>`<div class="doc"><b>${G.DOCS[d][0]}</b><p>${G.DOCS[d][1]}</p></div>`).join('')||'<p>Nada ainda.</p>')+
 '<h3>Painel de investigação</h3>'+links.map(([a,b,t])=>has(a)&&has(b)?`<div class="link on"><span>${G.DOCS[a][0]}</span><i>⟷</i><span>${G.DOCS[b][0]}</span><p>${t}</p></div>`:`<div class="link">🔒 Conexão não descoberta</div>`).join('')},
dados(s){return evolution(s)+rolls(s)},
analise(s){const test=G.prob(s,{base:60});
 const seen=s.chal.map(c=>c.id);
 return`<h3>Conceitos da jornada</h3>`+Object.entries(G.D.chal).map(([k,c])=>seen.includes(k)?`<details><summary>${c.concept}</summary><p>${c.why}</p><p class="formula">${c.formula}</p>${s.chal.filter(x=>x.id===k).map(x=>`<p><b>${x.ok?'✓':'✗'} ${x.q}</b><br>${x.ex}</p>`).join('')}</details>`:`<p class="muted">🔒 ${c.concept}</p>`).join('')+
 `<h3>Fórmula de probabilidade</h3><p class="formula">P = base + bônus − penalidades, limitada a 0–100%</p>`+G.chart.table({title:'Exemplo com o seu estado agora (base 60)',head:['Fator','Pontos'],rows:test.parts.map(p=>[p[0],(p[1]>0?'+':'')+p[1]]).concat([['Resultado',R(test.p)+'%']])})+
 `<h3>Variáveis, população e amostra</h3><p><b>Variáveis quantitativas:</b> porções, galões, pontos de saúde, horas. <b>Qualitativas:</b> escolha feita, resultado (sucesso ou falha), período do dia.</p><p><b>População:</b> todas as partidas possíveis deste jogo. <b>Amostra:</b> a sua partida, com ${s.rolls.length} sorteios. Por isso a frequência observada é apenas uma estimativa.</p>`+rolls(s)},
relatorio(s){const e=G.ENDS[s.end],why=G.ending(s).why,n=s.chal.length,ok=s.chal.filter(c=>c.ok).length;
 return`<h2>Final: ${e.n}</h2><p>${why.join(' ')}</p><dl class="stats">`+[['Dias de sobrevivência',s.day],['Escolhas realizadas',s.choices.length],['Desafios concluídos',n],['Taxa de acertos',n?pc(ok/n*100):'—'],['Comida e água coletadas',`${s.got.food} e ${s.got.water}`],['Média coletada por capítulo',`${f1(s.got.food/s.ch)} comida · ${f1(s.got.water/s.ch)} água`],['Consumo médio diário (isolamento)',`${f1(avg(s.used.map(u=>u.eat)))} comida · ${f1(avg(s.used.map(u=>u.drink)))} água`],['Sobreviventes salvos',s.sob],['Documentos',`${s.docs.length} de ${Object.keys(G.DOCS).length}`],['Encontros em explorações',s.explored?`${s.encounters} de ${s.explored} (${pc(s.encounters/s.explored*100)})`:'—']].map(a=>`<dt>${a[0]}</dt><dd>${a[1]}</dd>`).join('')+'</dl>'+
 evolution(s)+rolls(s)+'<h3>Decisões que pesaram no final</h3><ul>'+s.choices.filter(c=>c.imp).map(c=>`<li>Cap. ${c.ch}: ${c.t}</li>`).join('')+'</ul>'},
config(){const c=G.meta().set,chk=(k,l)=>`<label><input type="checkbox" data-set="${k}" ${c[k]?'checked':''}> ${l}</label>`;
 return chk('sound','Sons')+`<label>Volume <input type="range" min="0" max="100" value="${c.vol}" data-set="vol"></label><label>Tamanho do texto <select data-set="font">${[90,100,115,130].map(v=>`<option value="${v}" ${v===c.font?'selected':''}>${v}%</option>`).join('')}</select></label>`+chk('motion','Animações')+chk('flicker','Luzes piscando')+chk('cap','Legendas dos sons')+chk('acad','Modo acadêmico (abre a Análise no botão do topo)')+(G.ui.S?'<button data-restart>Reiniciar capítulo</button><button data-home>Voltar ao início</button>':'')},
capitulos(){const m=G.meta();return'<p>Cada capítulo recomeça com o estado em que você chegou nele.</p>'+G.D.ch.map((c,i)=>`<button class="opt" data-ch="${i+1}" ${i+1>m.unlocked?'disabled':''}><span>${i+1}. ${i+1>m.unlocked?'Bloqueado':c.name}</span></button>`).join('')+'<h3>Finais</h3><ul>'+Object.entries(G.ENDS).map(([k,e])=>`<li>${m.endings.includes(k)?e.n:'???'}</li>`).join('')+'</ul>'},
creditos(){return'<p><b>Sobreviver ou Morar — O Colapso</b></p><p>Criação, personagens e artes: Anny Nicole.<br>Programação e roteiro desenvolvidos com Claude.<br>Sons sintetizados pelo próprio jogo.</p><p>Projeto acadêmico de Estatística.</p>'}};
let cur='';
G.panels={open(id){cur=id;const s=S(),o=$('#overlay');o.hidden=false;const inGame=!!G.ui.S&&tabs.some(t=>t[0]===id);
 $('#tabs').innerHTML=inGame?tabs.map(t=>`<button data-tab="${t[0]}" class="${t[0]===id?'on':''}">${t[1]}</button>`).join(''):'';
 $('#ptitle').textContent=(tabs.find(t=>t[0]===id)||[,{capitulos:'Capítulos',creditos:'Créditos',relatorio:'Relatório da partida'}[id]])[1];
 $('#pbody').innerHTML=P[id](s);$('#pbody').scrollTop=0},close(){$('#overlay').hidden=true}};
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset,s=G.ui.S;
 if(t.id==='menu-btn')return G.panels.open(G.meta().set.acad?'analise':'inventario');if(t.id==='close')return G.panels.close();
 if(d.tab)G.panels.open(d.tab);
 if(d.use){G.ui.toast(G.use(s,d.use));G.save(s);G.ui.refresh();G.panels.open('inventario')}
 if(d.drop){G.addItem(s,d.drop,-1);G.save(s);G.panels.open('inventario')}
 if(d.share){G.addItem(s,d.share,-1);G.ui.toast(G.apply(s,{confAliados:2,moral:2,reputacao:1}));G.save(s);G.panels.open('inventario')}
 if(d.ch)G.ui.load(+d.ch);
 if('restart'in d)G.ui.load(s.ch);if('home'in d)G.title()});
document.addEventListener('input',e=>{const k=e.target.dataset.set;if(!k)return;const m=G.meta();m.set[k]=e.target.type==='checkbox'?e.target.checked:+e.target.value;G.setMeta(m);G.ui.settings()});
})();

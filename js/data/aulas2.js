/* Variáveis aleatórias, modelos, distribuições, inserção na história e o Caderno de Anny */
(function(){const E=G.ex,D=G.D.nodes,N=G.add;
const table=(title,head,rows)=>({type:'table',title,head,rows});

/* ── Aulas 8 e 9 ── */
E('funcao','Quantas portas emperram','Variável aleatória discreta e função de probabilidade','Os valores possíveis formam o suporte. Cada p(x) ≥ 0 e a soma de todos é 1.','X = número de portas emperradas no andar.',({R,pc,pick})=>{const a=R(1,2)/10,b=R(3,4)/10,c=R(2,3)/10,d=1-a-b-c;
 return{data:table('Função de probabilidade de X',['x','0','1','2','3'],[['p(x)',pc(a),pc(b),'?',pc(Math.round(d*10)/10)]]),q:'Quanto vale p(2)?',a:pc(c),
 w:[[pc(1-c),'Essa é a soma dos outros três valores.'],[pc(b),'Esse é p(1).'],['25%','Não divida por igual: a soma precisa dar 100%.'],[pc(c+.1),'Confira a soma: deve ser exatamente 100%.']],
 hint:'O suporte é {0, 1, 2, 3}. Quanto falta para completar 100%?',sub:`p(2) = 100% − (${pc(a)} + ${pc(b)} + ${pc(1-a-b-c)}) = ${pc(c)}.`,interp:'Uma função de probabilidade sempre distribui 100% entre os valores possíveis.'}});
E('esperanca','Latas por armário','Esperança, variância e desvio padrão','E(X) = Σ x·p(x) · Var(X) = E(X²) − E(X)² · dp = √Var','Quantas latas esperar de cada armário, e quanto isso pode variar.',({R,f})=>{const x=[0,2,4],p=R(2,3)/10,q=.3,r=1-p-q,P=[p,q,r],m=x.reduce((s,v,i)=>s+v*P[i],0),e2=x.reduce((s,v,i)=>s+v*v*P[i],0),va=e2-m*m;
 return{data:table('Latas encontradas (X)',['x','0','2','4'],[['p(x)',f(p),f(q),f(r)]]),q:'Qual é o número esperado de latas, E(X)?',a:f(m),
 w:[['2','Essa é a média simples dos valores, sem os pesos.'],[f(e2),'Esse é E(X²).'],[f(va),'Essa é a variância.'],[f(m/3),'Não divida de novo: as probabilidades já são os pesos.']],
 hint:'Multiplique cada valor pela sua probabilidade e some.',sub:`E(X) = 0×${f(p)} + 2×${f(q)} + 4×${f(r)} = ${f(m)}. E(X²) = ${f(e2)}. Var = ${f(e2)} − ${f(m)}² = ${f(va)}. dp = ${f(Math.sqrt(va))}.`,interp:`Em média ${f(m)} latas por armário, mas um armário só pode vir vazio.`}});
E('linear','Rações por lata','Transformação linear','Se Y = aX + b: E(Y) = a·E(X) + b · Var(Y) = a²·Var(X)','Cada lata vira porções, e Kael já leva algumas na mochila.',({R})=>{const m=R(3,5),v=R(1,3),a=R(2,3),b=R(4,6);
 return{data:table('X = latas encontradas · Y = porções totais',['Informação','Valor'],[['E(X)',m],['Var(X)',v],['Regra',`Y = ${a}X + ${b}`]]),q:'Qual é a variância de Y?',a:String(a*a*v),
 w:[[String(a*v+b),'A constante não muda a variância e o fator entra ao quadrado.'],[String(a*v),'O fator precisa ser elevado ao quadrado.'],[String(a*a*v+b),'Somar uma constante não espalha os dados.'],[String(a*m+b),'Essa é a esperança de Y.']],
 hint:'A mochila fixa desloca tudo. Deslocar muda o quanto varia?',sub:`Var(Y) = ${a}² × ${v} = ${a*a*v}. E(Y) = ${a} × ${m} + ${b} = ${a*m+b}.`,interp:'As porções fixas aumentam o estoque, não a incerteza.'}});
E('fda','Até quantas criaturas','Função de distribuição acumulada','F(x) = P(X ≤ x) · P(a < X ≤ b) = F(b) − F(a)','Kael quer saber a chance de encontrar poucas.',({R,pc})=>{const F0=R(1,2)/10,F1=F0+.3,F2=F1+.3;
 return{data:table('F(x) de X = criaturas no corredor',['x','0','1','2','3'],[['F(x)',pc(F0),pc(F1),pc(F2),'100%']]),q:'Qual é a chance de haver mais de 1 e no máximo 3 criaturas?',a:pc(1-F1),
 w:[[pc(1-F0),'Isso inclui o caso de exatamente 1.'],['100%','F(3) conta também 0 e 1.'],[pc(F2-F1),'Isso é só p(2). Falta p(3).'],[pc(F1),'Essa é a chance de no máximo 1.']],
 hint:'Tire de F(3) tudo o que vai até 1.',sub:`P(1 < X ≤ 3) = F(3) − F(1) = 100% − ${pc(F1)} = ${pc(1-F1)}.`,interp:'A acumulada responde perguntas de “até quanto” com uma subtração.'}});
E('uniformed','Qual cela','Distribuição uniforme discreta','Valores 1 a k, todos com p = 1/k · E(X) = (k + 1) ÷ 2','Sem nenhuma pista, todas as celas têm a mesma chance.',({R,f,pc,pick})=>{const k=pick([6,8,10,12]),m=R(2,3);
 return{data:table('Celas sem registro',['Informação','Valor'],[['Celas possíveis',`1 a ${k}`],['Chance de cada uma','igual']]),q:`Qual é a chance de a pessoa estar em uma das celas de 1 a ${m}?`,a:pc(m/k),
 w:[[pc(1/k),'Essa é a chance de uma cela só.'],[pc((k-m)/k),'Essa é a chance de estar nas outras.'],['50%','Só seria metade se o grupo tivesse metade das celas.'],[pc(m/(k-m)),'Divida pelo total de celas.']],
 hint:'Quantas celas servem, de quantas possíveis?',sub:`P = ${m} × 1/${k} = ${pc(m/k)}. Cela esperada: (${k} + 1) ÷ 2 = ${f((k+1)/2)}.`,interp:'Sem informação, procure em ordem. Cada pista muda essas chances.'}});
/* ── Bernoulli ── */
E('bernoulli','A trava','Distribuição de Bernoulli','X = 1 (sucesso) com prob. p, 0 com 1 − p · E(X) = p · Var(X) = p(1 − p)','Uma única tentativa: abre ou não abre.',({R,f,pc,pick})=>{const p=pick([.2,.3,.6,.7]);
 return{data:table('Tentativa na trava',['Resultado','X','Probabilidade'],[['Abre',1,pc(p)],['Não abre',0,pc(1-p)]]),q:'Qual é a variância de X?',a:f(p*(1-p)),
 w:[[f(p),'Essa é a esperança.'],[f(1-p),'Essa é a chance de falha.'],[f(Math.sqrt(p*(1-p))),'Esse é o desvio padrão.'],['0,50','Calcule p vezes (1 − p).']],
 hint:'Sucesso vezes fracasso.',sub:`Var = ${f(p)} × ${f(1-p)} = ${f(p*(1-p))}. E(X) = ${f(p)}.`,interp:'Várias tentativas independentes como essa formam a distribuição binomial.'}});
/* ── Aula 11 ── */
E('pontual','Exatamente agora','Variável contínua: P(X = a) = 0','Em variável contínua, probabilidade é área sob a densidade. Um ponto tem área zero.','Davi pergunta a chance de o gerador falhar aos 10,000… minutos exatos.',({R})=>{const t=R(8,14);
 return{data:table('Tempo até o gerador falhar (contínuo, em minutos)',['Intervalo','Probabilidade'],[[`Entre ${t-1} e ${t+1}`,'20%'],[`Entre ${t-.5} e ${t+.5}`,'10%']]),q:`Qual é P(X = ${t}), o instante exato?`,a:'0',
 w:[['10%','Essa é a chance de um intervalo de um minuto, não de um instante.'],['20%','Essa é a chance de um intervalo de dois minutos.'],['5%','Quanto menor o intervalo, menor a chance, até zero no ponto.'],['100%','Nenhum instante isolado é certo.']],
 hint:'Estreite o intervalo cada vez mais. Para onde vai a probabilidade?',sub:`P(X = ${t}) é a área de uma faixa de largura zero, logo 0.`,interp:'Por isso se pergunta sempre por intervalos: “entre 9 e 11 minutos”.'}});
E('densidade','Onde a criatura está','Densidade, esperança e variância como integrais, FDA','f(x) = 2x em [0, 1] · F(x) = x² · E(X) = ∫x·f(x)dx = 2/3 · Var = ∫x²f(x)dx − E² = 1/18','X é a posição no corredor: 0 é a escada, 1 é a porta. Ela tende a ficar perto da porta.',({R,pc,pick})=>{const a=pick([.3,.4,.5,.6,.7]),F=a*a;
 return{data:table('Densidade f(x) = 2x, para x entre 0 e 1',['Função','Expressão'],[['Densidade','f(x) = 2x'],['Acumulada','F(x) = x²']]),q:`Qual é a chance de a criatura estar além de ${String(a).replace('.',',')}?`,a:pc(1-F),
 w:[[pc(F),'Essa é a chance de estar antes desse ponto.'],[pc(1-a),'Isso valeria para uma densidade uniforme.'],[pc(a),'A posição não é a probabilidade.'],[pc(Math.min(.99,2*a*(1-a))),'f(x) é densidade, não probabilidade: use a área, pela acumulada.']],
 hint:'Calcule o que fica antes e tire de 1.',sub:`P(X > ${String(a).replace('.',',')}) = 1 − F = 1 − ${String(a).replace('.',',')}² = ${pc(1-F)}. E(X) = ∫₀¹ 2x² dx = 2/3. Var = 1/2 − 4/9 = 1/18.`,interp:'Ela está mais provavelmente perto da porta do que da escada.'}});
E('uniformec','A ronda','Distribuição uniforme contínua','Em [a, b]: P(c < X < d) = (d − c) ÷ (b − a) · E = (a + b) ÷ 2 · Var = (b − a)² ÷ 12','O guarda pode passar a qualquer momento de um intervalo, sem preferência.',({R,f,pc})=>{const a=R(2,5),b=a+R(10,14),d=a+R(3,6),p=(d-a)/(b-a);
 return{data:table('Chegada do guarda, em minutos',['Informação','Valor'],[['Distribuição','Uniforme contínua'],['Intervalo',`${a} a ${b}`]]),q:`Qual é a chance de ele chegar antes de ${d} minutos?`,a:pc(p),
 w:[[pc(d/b),'O intervalo começa em '+a+', não em zero.'],[pc(1-p),'Essa é a chance de chegar depois.'],[pc(1/(b-a)),'Essa é a altura da densidade, não a área.'],[pc((d-a)/b),'Divida pela largura do intervalo.']],
 hint:'Que pedaço do intervalo fica antes desse minuto?',sub:`(${d} − ${a}) ÷ (${b} − ${a}) = ${pc(p)}. E(X) = ${f((a+b)/2,1)} min. Var = ${f((b-a)**2/12)}.`,interp:`Em média, ${f((a+b)/2,1)} minutos. Não conte com a média para sair.`}});
/* ── Normal ── */
const Z=[[.5,.6915],[1,.8413],[1.5,.9332],[2,.9772]];
E('normal','O tempo da horda','Distribuição Normal, normal padrão (Z) e tabela','Z = (x − μ) ÷ σ · a tabela dá Φ(z) = P(Z ≤ z)','O tempo entre hordas é aproximadamente normal.',({R,f,pc,pick})=>{const mu=R(30,40),sd=pick([4,6,8]),[z,phi]=pick(Z),x=mu+z*sd;
 return{data:table(`Tempo entre hordas: média ${mu} min, desvio ${sd} min`,['z','0,5','1,0','1,5','2,0'],[['Φ(z)','0,6915','0,8413','0,9332','0,9772']]),q:`Qual é a chance de o intervalo passar de ${f(x)} minutos?`,a:pc(1-phi),
 w:[[pc(phi),'A tabela dá a chance de ficar abaixo. A pergunta é acima.'],[pc(phi-.5),'Essa é a área entre a média e o valor.'],[pc(2*(1-phi)),'Só um dos lados interessa.'],[pc(.5),'50% é a chance de passar da média.']],
 hint:'Padronize o valor e lembre que a tabela acumula à esquerda.',sub:`Z = (${f(x)} − ${mu}) ÷ ${sd} = ${f(z,1)}. P(Z > ${f(z,1)}) = 1 − ${f(phi,4)} = ${pc(1-phi)}.`,interp:'Esperar um intervalo longo é apostar numa cauda pequena.'}});
/* ── Aula 13 ── */
const T={4:'2,776',5:'2,571',9:'2,262',14:'2,145'},X2={1:'3,841',2:'5,991',3:'7,815',4:'9,488',6:'12,592'};
E('tstudent','Poucos pacientes','Graus de liberdade e t de Student','Para uma média com n observações e desvio desconhecido: gl = n − 1','Os relatórios de Voss têm poucos pacientes. Com amostra pequena, a incerteza é maior.',({R,pick})=>{const n=pick([5,6,10,15]),g=n-1;
 return{data:table('t de Student: quantil 97,5%',['gl','4','5','9','14'],[['t',T[4],T[5],T[9],T[14]]]),q:`Voss mediu ${n} pacientes. Que valor de t usar num intervalo de 95% para a média?`,a:T[g],
 w:Object.entries(T).filter(([k])=>+k!==g).map(([k,v])=>[v,`Esse é o valor para ${k} graus de liberdade.`]).concat([['1,960','1,96 é da normal, para amostras grandes ou desvio conhecido.']]),
 hint:'Os graus de liberdade são um a menos que as observações.',sub:`gl = ${n} − 1 = ${g}. Na tabela, t = ${T[g]}.`,interp:'Quanto menor a amostra, maior o t e mais largo o intervalo. Voss tirou certezas de muito pouco.'}});
E('glqui','A tabela dos sintomas','Qui-quadrado: graus de liberdade e quantis','gl = (linhas − 1) × (colunas − 1) · há relação se χ² passar do quantil','Comparar o χ² calculado com o quantil da tabela decide se há relação.',({R,pick,f})=>{const [l,c]=pick([[2,2],[2,3],[2,4],[3,3],[2,5]]),g=(l-1)*(c-1);
 return{data:table('Qui-quadrado: quantil 95%',['gl','1','2','3','4','6'],[['χ²',X2[1],X2[2],X2[3],X2[4],X2[6]]]),q:`Numa tabela de ${l} linhas e ${c} colunas, qual é o quantil de 95%?`,a:X2[g]||'9,488',
 w:Object.entries(X2).filter(([k])=>+k!==g).map(([k,v])=>[v,`Esse é o quantil para ${k} grau(s) de liberdade.`]),
 hint:'Multiplique (linhas − 1) por (colunas − 1).',sub:`gl = (${l} − 1) × (${c} − 1) = ${g}. Quantil = ${X2[g]}.`,interp:'Um χ² acima desse valor seria raro se não houvesse relação.'}});
E('fsnedecor','Três laboratórios','F de Snedecor: graus de liberdade','Comparando k grupos com N observações: gl = (k − 1; N − k)','Voss comparou grupos de cobaias. A distribuição F compara variâncias.',({R,pick})=>{const [k,n,v]=pick([[3,15,'3,89'],[3,18,'3,68'],[4,20,'3,24'],[3,12,'4,26']]);
 return{data:table('F de Snedecor: quantil 95%',['gl','(2; 9)','(2; 12)','(2; 15)','(3; 16)'],[['F','4,26','3,89','3,68','3,24']]),q:`Há ${k} grupos e ${n} pacientes no total. Qual é o quantil F de 95%?`,a:v,
 w:['4,26','3,89','3,68','3,24'].filter(x=>x!==v).map(x=>[x,'Confira os dois graus de liberdade: grupos menos um, e total menos grupos.']),
 hint:'São dois números de graus de liberdade.',sub:`gl = (${k} − 1; ${n} − ${k}) = (${k-1}; ${n-k}). F = ${v}.`,interp:'Se a razão das variâncias passar desse valor, os grupos diferem.'}});

/* ───── Na história: cada assunto aparece uma vez no caminho ───── */
const beat=(id,chal,img,text,go,who)=>N(id,{img,chal,t:[text],go,who});
beat('c3_pizza','pizza','ato02_cozinha','A:Desenha o estoque. Se eu vejo as fatias, entendo o que acaba primeiro.','c3_d4');D.c3_d1r.ration.go='c3_pizza';
beat('c3_va','funcao','ato02_corredor','Anny encosta o ouvido na porta e faz uma tabela do que pode haver no andar.','c3_d23');D.c3_d18r.ration.go='c3_va';
beat('c5_box','quartis','ato05_abrigo_estrada','No acostamento, Anny passa a limpo as contagens de cada parada da estrada.','c5_fim');D.c5_sob.ch.forEach(c=>c.go='c5_box');
beat('c6_fichas','tipos','ato06_patio','N:Todo mundo que entra vira uma linha neste registro. Ouvi dizer que você estuda isso. Está certo do jeito que anotamos?','c6_hub');D.c6_b.ch.forEach(c=>c.go='c6_fichas');
beat('c6_amostra','amostra','ato06_enfermaria','H:Não tenho exames para todos. O que posso afirmar com os que fiz?','c6_inf');D.c6_acol.go='c6_amostra';
beat('c6_bayes','bayes','ato06_enfermaria','H:O teste deu positivo numa criança. Augusto quer isolar agora.','c6_noite');D.c6_cond.go='c6_bayes';
beat('c7_corr','correlacao','ato06_patio','D:Cruzei as horas do gerador com os ruídos que o pessoal ouviu. Olha isso.','c7_hel','A');D.c7_ger.go='c7_corr';
beat('c7_ronda','uniformec','ato07_porta','Antes de tocar na porta, Anny lembra que um guarda faz a ronda deste lado.','c7_trava','A');D.c7_info.go='c7_ronda';D.c7_porta.ch[0].go='c7_ronda';
beat('c8_t','tstudent','ato07_voss_observando','Na mesa que Voss abandonou, um relatório afirma cura com uma dúzia de linhas.','c8_bin');D.c8_voss.go='c8_t';
beat('c9_norm','normal','ato05_mapa','K:As hordas passam pelo portão em intervalos. Quanto tempo a gente tem?','c9_plan','A');D.c9_davi.go='c9_norm';

/* os demais assuntos também viram cena; depois() entra entre uma cena e a seguinte */
const depois=(origem,id,chal,img,text,who)=>{const o=D[origem];
 if(o.ch){const lados=o.ch.flatMap(c=>c.risk?[c.ok,c.no]:[c]);beat(id,chal,img,text,lados[0].go,who);lados.forEach(c=>c.go=id)}
 else if(o.ration){beat(id,chal,img,text,o.ration.go,who);o.ration.go=id}
 else{beat(id,chal,img,text,o.go,who);o.go=id}};
depois('c3_d4l','c3_amostral','amostral','ato02_corredor','Três portas no corredor. Anny desenha todas as formas como elas podem estar.');
depois('c3_reg','c3_hist','histograma','ato02_varanda','A:Juntei os gritos da noite em faixas de tempo. Fica mais fácil de ver.');
depois('c3_cri2','c3_pontos','pontos','ato03_porta_pressionada','Há dez noites Anny marca um ponto a cada batida na porta.');
depois('c3_roupa_k','c3_cv','cv','ato02_varanda','A:Dois baldes, dois lugares. Antes do banho quero saber em qual confiar.','A');
depois('c4_horda','c4_assim','assimetria','ato04_interior_carro','K:Algumas quadras a gente passa num minuto. Outras levam meia hora.');
depois('c5_inv','c5_esp','esperanca','ato05_deposito','A:Anotei quantas latas tinha cada armário que a gente abriu até hoje.','A');
depois('c5_pos','c5_lin','linear','ato05_posto','K:Cada lata dá mais de uma porção, e ainda tem o que está na mochila.');
depois('c6_bayes','c6_r2','r2','ato06_enfermaria','H:A febre está pior numa ala do que na outra. Quero saber quanto a ala explica.');
depois('c6_r2','c6_qui','quiquad','ato06_enfermaria','H:Agora cruze febre com infecção. Quero saber se uma coisa tem a ver com a outra.');
depois('c7_corr','c7_pont','pontual','ato06_patio','D:Quero a chance de ele falhar no minuto exato. Exato mesmo.','A');
depois('c7_ronda','c7_dm','demorgan','ato07_porta','Atrás da porta pode haver um guarda, uma criatura, os dois ou nenhum.','A');
depois('c7_trava','c7_bern','bernoulli','ato07_porta','Falta a tranca de baixo. Uma única tentativa.','A');
depois('c7_lab','c7_uni','uniformed','ato06_cela','Uma fileira de celas sem nome. Uma pessoa desaparecida está em alguma.','A');
depois('c7_fim','c7_f','fsnedecor','ato07_camaras','No duto, Anny lê a última folha que arrancou da mesa: três grupos de cobaias.','A');
depois('c8_t','c8_gl','glqui','ato07_voss_observando','A segunda folha cruza sintomas e resultados. Augusto pergunta se aquilo prova alguma coisa.');
depois('c9_hel','c9_fda','fda','ato08_barricada','Antes de abrir o último corredor, Kael pede a tabela das contagens.','A');
depois('c9_norm','c9_dens','densidade','ato08_criaturas','Uma delas ronda o corredor da saída. Anny já mapeou onde ela costuma parar.','A');

/* ───── Caderno de Anny: todas as aulas, com resumo e treino livre ───── */
G.AULAS=[
['Aula 1 · Apresentação','Estatística: coletar, resumir e interpretar dados para decidir sob incerteza. O curso vai da descrição dos dados à probabilidade e aos modelos. Base: Bussab e Morettin, Estatística Básica.',[]],
['Aula 2 · Resumo dos dados I','População e amostra; inferência dedutiva e indutiva; análise exploratória; variáveis qualitativas (nominal, ordinal) e quantitativas (discreta, contínua); distribuição de frequências.',['tipos','amostra','vagao','freq']],
['Aula 3 · Resumo dos dados II','Gráficos de barras e de setores, dispersão unidimensional, pontos empilhados e histograma.',['pizza','histograma','pontos']],
['Aula 4 · Medidas resumo I','Posição: média, mediana, moda. Dispersão: amplitude, desvio médio, variância, desvio padrão, coeficiente de variação.',['racao','mercado','registros','remedio','acolher','gerador','cv']],
['Aula 5 · Medidas resumo II','Quantis, quartis, distância interquartil, box-plot, valores atípicos, simetria e assimetria.',['quartis','assimetria']],
['Aula 6 · Análise bidimensional','Tabelas de contingência e proporções, qui-quadrado de Pearson, dispersão, covariância, correlação e R².',['quiquad','correlacao','r2']],
['Probabilidade I','Espaço amostral, eventos, condicional, independência, De Morgan e Bayes.',['amostral','cond','indep','demorgan','bayes','rota']],
['Aula 8 · V.a. discretas I','Do experimento à função de probabilidade; variável aleatória discreta e suporte.',['funcao']],
['Aula 9 · V.a. discretas II','Esperança, variância, desvio padrão, transformação linear, acumulada e uniforme discreta.',['esperanca','linear','fda','uniformed','fuga']],
['Modelos discretos','Bernoulli e Binomial.',['bernoulli','binom']],
['Aula 11 · V.a. contínuas I','Densidade, P(X = a) = 0, esperança e variância como integrais, acumulada e uniforme contínua.',['pontual','densidade','uniformec']],
['Modelo Normal','Normal, padronização Z e leitura da tabela.',['normal']],
['Aula 13 · Contínuas III e IV','Graus de liberdade, Qui-quadrado, t de Student, F de Snedecor e quantis em tabela.',['glqui','tstudent','fsnedecor']]];
G.acertos=s=>new Set((s&&s.chal||[]).filter(c=>c.ok).map(c=>c.id)).size;
G.nivel=s=>1+Math.floor(G.acertos(s)/4);
G.caderno=()=>{const s=G.ui&&G.ui.S||G.store&&G.store.get('morar_save'),a=G.acertos(s),tot=Object.keys(G.D.chal).length;
return`<div class="nivel"><b>Anny · nível ${G.nivel(s)}</b><span>${a} de ${tot} desafios dominados</span><progress max="${tot}" value="${a}" aria-label="Desafios dominados"></progress></div><p>Todas as aulas. O treino daqui não muda a história e pode ser repetido.</p>`+G.AULAS.map(([t,r,l])=>`<details class="aula"><summary>${t}${l.length?` · ${l.filter(k=>(s&&s.chal||[]).some(c=>c.id===k&&c.ok)).length}/${l.length}`:''}</summary><p>${r}</p>${l.map(k=>`<button class="opt" data-ex="${k}"><span>${G.D.chal[k].name}</span><small>${G.D.chal[k].concept}</small></button>`).join('')}</details>`).join('')};
if(typeof document==='undefined')return;
let q=null,c=null,key='',sel=null;
const box=()=>document.querySelector('#pbody');
const show=k=>{key=k;c=G.D.chal[k];q=c.make(G.ui.S||G.fresh());sel=null;
 box().innerHTML=`<button data-volta>◂ Voltar ao caderno</button><div class="chal"><h3>${c.name}</h3><details open><summary>${c.concept}</summary><p>${c.why}</p><p class="formula">${c.formula}</p></details>${G.chart.data(q.data)}<p class="q">${q.q}</p><details class="hint"><summary>Preciso de uma dica</summary><p>${q.hint}</p></details>${q.o.map((o,i)=>`<button class="opt" data-op="${i}"><span>${o}</span></button>`).join('')}<button class="opt next" data-conf disabled>Confirmar resposta</button></div>`;box().scrollTop=0};
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.ex)return show(d.ex);
 if('volta'in d){box().innerHTML=G.caderno();return}
 if(d.op!=null){sel=q.o[+d.op];box().querySelectorAll('[data-op]').forEach(b=>b.classList.toggle('sel',b===t));box().querySelector('[data-conf]').disabled=false;return}
 if('conf'in d){const ok=sel===q.a;box().innerHTML=`<button data-volta>◂ Voltar ao caderno</button><div class="roll ${ok?'ok':'no'} corr"><h2>${ok?'Leitura correta':'Leitura errada'}</h2><p>${q.q}</p><p>Resposta: <b>${q.a}</b></p>${ok?'':`<h3>Onde a conta se perdeu</h3><p>Você marcou <b>${sel}</b>. ${q.err&&q.err[sel]||q.errDef||''}</p>`}<h3>Fórmula</h3><p class="formula">${c.formula}</p><h3>Substituição e cálculo</h3><p>${q.sub}</p><h3>O que isso significa</h3><p>${q.interp}</p></div><button class="opt next" data-ex="${key}">Outro exercício igual, com novos números</button>`;box().scrollTop=0}});
})();

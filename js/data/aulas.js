/* Exercícios do curso: descritiva (aulas 2 a 6) e probabilidade */
(function(){const C=G.D.chal;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)],f=(n,d=2)=>Number(n.toFixed(d)).toString().replace('.',','),pc=v=>f(v*100,1)+'%';
const sum=a=>a.reduce((x,y)=>x+y,0),mean=a=>sum(a)/a.length,shuffle=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
/* E(id, nome, conceito, fórmula, porquê, gerador). O gerador devolve {data,q,a,w:[[alternativa errada, por que está errada]],hint,sub,interp} */
G.ex=(id,name,concept,formula,why,gen)=>{C[id]={name,concept,formula,why,ok:{xp:2,percepcao:4,confAnny:2},no:{sanidade:-3},
 make(){const q=gen({R,pick,f,pc,sum,mean,shuffle});const err={},o=[q.a];for(const [l,w] of q.w)if(!o.includes(l)&&o.length<4){o.push(l);err[l]=w}
  return{data:q.data,q:q.q,a:q.a,o:shuffle(o),hint:q.hint,sub:q.sub,interp:q.interp,err,ex:q.sub+' '+q.interp}}}};
const E=G.ex;
const table=(title,head,rows)=>({type:'table',title,head,rows});

/* ── Aula 2 ── */
E('tipos','Os campos do registro','Tipos de variáveis','Qualitativa: nominal (sem ordem) ou ordinal (com ordem). Quantitativa: discreta (contagem) ou contínua (medida).','O tipo da variável decide que conta e que gráfico fazem sentido.',({pick})=>{
 const V=[['Tipo sanguíneo','Qualitativa nominal'],['Gravidade do ferimento (leve, médio, grave)','Qualitativa ordinal'],['Número de pessoas na família','Quantitativa discreta'],['Temperatura do corpo (°C)','Quantitativa contínua']],v=pick(V);
 return{data:table('Registro de entrada da prisão',['Campo','Exemplo'],[['Tipo sanguíneo','O+'],['Gravidade do ferimento (leve, médio, grave)','médio'],['Número de pessoas na família','3'],['Temperatura do corpo (°C)','37,8']]),
 q:`Que tipo de variável é “${v[0]}”?`,a:v[1],w:V.filter(x=>x!==v).map(x=>[x[1],`Esse é o tipo de “${x[0]}”. Pergunte: é categoria ou número? Há ordem? Conta-se ou mede-se?`]),
 hint:'Primeiro: é uma palavra ou um número? Depois: tem ordem, ou é contado ou medido?',sub:`“${v[0]}” é ${v[1].toLowerCase()}.`,interp:'Média de tipo sanguíneo não existe. Saber o tipo evita contas sem sentido.'}});
E('amostra','Quarenta de trezentos','População, amostra e inferência','Amostra = parte observada da população. Inferência indutiva: da amostra para a população (com incerteza). Dedutiva: da população conhecida para a amostra.','Helena não consegue examinar todos. O que dá para concluir de uma parte?',({R})=>{const N=R(28,34)*10,n=R(4,5)*10,k=R(8,12),p=Math.round(k/n*100);
 return{data:table('Exames da Dra. Helena',['Grupo','Pessoas'],[['Moradores da prisão',N],['Examinados',n],['Examinados com febre',k]]),
 q:'Qual frase é uma inferência indutiva bem feita?',a:`Estima-se que cerca de ${p}% dos moradores tenham febre, com margem de erro`,
 w:[[`Exatamente ${p}% dos ${N} moradores têm febre`,'A amostra não garante o valor exato da população.'],[`${k} dos ${n} examinados têm febre`,'Isso só descreve a amostra. Não conclui nada sobre a população.'],[`Ninguém fora dos ${n} examinados tem febre`,'Não ter examinado não é o mesmo que não ter.']],
 hint:'Procure a frase que vai além dos examinados sem fingir certeza.',sub:`População: ${N}. Amostra: ${n}. Proporção na amostra: ${k} ÷ ${n} = ${p}%.`,interp:'Indução leva da parte para o todo, sempre com incerteza.'}});

/* ── Aula 3 ── */
E('pizza','O estoque em fatias','Gráfico de setores','ângulo do setor = (frequência ÷ total) × 360°','Um gráfico de setores mostra quanto cada categoria pesa no todo.',({R})=>{const v=[R(5,8)*2,R(3,6)*2,R(2,4)*2],t=v[0]+v[1]+v[2],p=v[0]/t;
 return{data:{type:'pie',title:'Estoque do apartamento (unidades)',x:['Enlatados','Água','Remédios'],v},q:'Qual é o ângulo do setor dos enlatados?',a:f(p*360,1)+'°',
 w:[[f(p*100,1)+'°','Essa é a porcentagem. O círculo inteiro tem 360°, não 100°.'],[v[0]+'°','Esse é o número de unidades, não o ângulo.'],[f(v[0]/(v[1]+v[2])*360,1)+'°','Divida pelo total, incluindo os próprios enlatados.'],[f(p*180,1)+'°','O círculo completo tem 360°.']],
 hint:'Que fração do total são os enlatados? O círculo todo vale 360°.',sub:`Total = ${t}. ${v[0]} ÷ ${t} = ${pc(p)}. ${pc(p)} de 360° = ${f(p*360,1)}°.`,interp:'A maior fatia é o que sustenta o grupo, e o que mais fará falta.'}});
E('histograma','Quanto tempo entre os gritos','Histograma','frequência relativa de um conjunto de classes = soma das frequências ÷ total','O histograma agrupa medidas contínuas em classes vizinhas.',({R})=>{const v=[R(3,6),R(8,12),R(6,9),R(2,4)],x=['0–5','5–10','10–15','15–20'],t=v.reduce((a,b)=>a+b),k=v[0]+v[1];
 return{data:{type:'hist',title:'Minutos entre gritos ouvidos na rua',x,v,xl:'Minutos',yl:'Vezes'},q:'Que proporção dos intervalos foi menor que 10 minutos?',a:pc(k/t),
 w:[[pc(v[1]/t),'Faltou somar a classe de 0 a 5.'],[pc(v[0]/t),'Faltou somar a classe de 5 a 10.'],[pc((t-k)/t),'Essa é a proporção de 10 minutos ou mais.']],
 hint:'Quais barras ficam antes do 10?',sub:`(${v[0]} + ${v[1]}) ÷ ${t} = ${k} ÷ ${t} = ${pc(k/t)}.`,interp:'Na maior parte das vezes o silêncio dura pouco.'}});
E('pontos','Portas que bateram','Pontos empilhados (dispersão unidimensional)','Cada ponto é uma observação. A coluna mais alta é a moda.','Com poucos dados, empilhar pontos mostra tudo sem resumir demais.',({R,shuffle})=>{const m=R(3,6),v=shuffle([m,m,m,m,m-2,m-1,m-1,m+1,m+2,m+2]);
 return{data:{type:'dots',title:'Batidas na porta por noite (10 noites)',v,xl:'Batidas'},q:'Qual é a moda das batidas por noite?',a:String(m),
 w:[[String(m+2),'É um valor alto e frequente, mas não o que mais aparece.'],[String(m-1),'Aparece duas vezes. Há uma coluna mais alta.'],['4 noites','Isso é a frequência da moda, e a moda é o valor.'],[String(m-2),'É o menor valor observado.']],
 hint:'Olhe a coluna mais alta e leia o número embaixo dela.',sub:`O valor ${m} aparece 4 vezes, mais que qualquer outro.`,interp:`A noite comum tem ${m} batidas. Uma noite muito acima disso é sinal de mudança.`}});

/* ── Aula 4 ── */
E('cv','A água da chuva','Desvio médio e coeficiente de variação','desvio médio = Σ|x − média| ÷ n · CV = desvio padrão ÷ média × 100%','Para comparar variação entre coisas de tamanhos diferentes, o desvio sozinho engana.',({R,pick})=>{const a=R(18,24),b=R(4,6),sa=R(3,4),sb=2,cva=sa/a,cvb=sb/b,A='Telhado',B='Varanda';
 const da=[a-sa,a+sa,a-sa,a+sa],dm=sa;
 return{data:table('Galões recolhidos por chuva',['Local','Média','Desvio padrão'],[[A,a,sa],[B,b,sb]]),q:'Qual local é relativamente mais irregular?',a:B,
 w:[[A,`O desvio do Telhado é maior em galões (${sa}), mas pequeno diante da média: ${pc(cva)}.`],['Os dois variam igual','Os coeficientes de variação são diferentes.'],['Não dá para comparar','Dá: o coeficiente de variação existe para isso.']],
 hint:'Divida cada desvio pela própria média.',sub:`CV Telhado = ${sa} ÷ ${a} = ${pc(cva)}. CV Varanda = ${sb} ÷ ${b} = ${pc(cvb)}. Exemplo de desvio médio do Telhado em quatro chuvas (${da.join(', ')}): Σ|x − ${a}| ÷ 4 = ${dm}.`,interp:'A varanda é menos confiável: não dá para contar com ela.'}});

/* ── Aula 5 ── */
function quart(R){const base=R(3,6),v=[base,base+1,base+2,base+3,base+4,base+4,base+5,base+6,base+7,base+R(24,30)],q1=v[2],md=(v[4]+v[5])/2,q3=v[7],iq=q3-q1;return{v,q1,md,q3,iq,out:v[9],lim:q3+1.5*iq}}
E('quartis','Distância das hordas','Quartis, distância interquartil e outliers','DI = Q3 − Q1 · limite superior = Q3 + 1,5·DI · acima dele, o valor é atípico','Um valor muito distante pode ser erro de anotação ou um aviso.',({R,f,pick})=>{const s=quart(R);
 return{data:{type:'box',title:'Box-plot: criaturas vistas por parada (10 paradas)',five:[s.v[0],s.q1,s.md,s.q3,s.v[8]],out:[s.out],xl:'Criaturas'},q:`Com Q1 = ${s.q1} e Q3 = ${s.q3}, a partir de que valor uma parada é considerada atípica?`,a:'Acima de '+f(s.lim),
 w:[['Acima de '+s.q3,'Q3 ainda é um valor comum: 25% das paradas passam dele.'],['Acima de '+f(s.q3+s.iq),'O critério usa 1,5 vez a distância interquartil.'],['Acima de '+f(1.5*s.iq),'É preciso somar ao Q3.'],['Acima de '+f(s.q3*1.5),'Multiplique a distância interquartil, não o Q3.']],
 hint:'Calcule primeiro a distância entre os quartis.',sub:`Dados: ${s.v.join(', ')}. Mediana = ${f(s.md)}. DI = ${s.q3} − ${s.q1} = ${s.iq}. Limite = ${s.q3} + 1,5 × ${s.iq} = ${f(s.lim)}. O valor ${s.out} passa do limite.`,interp:`A parada com ${s.out} criaturas é um outlier. Alguma coisa as juntou ali.`}});
E('assimetria','O desenho dos tempos','Forma da distribuição: simetria e assimetria','Cauda longa à direita: média > mediana. Cauda à esquerda: média < mediana. Simétrica: média ≈ mediana.','A forma diz de que lado estão as surpresas.',({R,f,mean})=>{const s=quart(R),m=mean(s.v);
 return{data:{type:'dots',title:'Minutos de cada travessia',v:s.v,xl:'Minutos'},q:`A mediana é ${f(s.md)} e a média é ${f(m)}. Como é a distribuição?`,a:'Assimétrica à direita',
 w:[['Assimétrica à esquerda','A cauda longa aponta para os valores grandes, à direita.'],['Simétrica','Média e mediana estão distantes e há um valor isolado de um só lado.'],['Uniforme','Os valores não se espalham por igual: quase todos ficam juntos.']],
 hint:'De que lado está o ponto isolado?',sub:`Média ${f(m)} > mediana ${f(s.md)}, com cauda até ${s.out}.`,interp:'O normal é rápido, mas às vezes demora muito. Planeje com folga.'}});

/* ── Aula 6 ── */
E('quiquad','Febre e infecção','Tabela de dupla entrada e qui-quadrado','esperado = total da linha × total da coluna ÷ total geral · χ² = Σ (observado − esperado)² ÷ esperado','O qui-quadrado mede o quanto a tabela foge do que se veria se as variáveis não tivessem relação.',({R,f,pc})=>{const k=R(4,8),n=25,a=n/2+0,A=R(16,19),B=25-A,c=R(6,9),d=25-c;
 const col1=A+c,col2=B+d,e1=col1/2,e2=col2/2,x=(A-e1)**2/e1+(B-e2)**2/e2+(c-e1)**2/e1+(d-e2)**2/e2;
 return{data:table('Registros cruzados',['','Infectado','Saudável','Total'],[['Com febre',A,B,25],['Sem febre',c,d,25],['Total',col1,col2,50]]),q:'Qual é a contagem esperada de “com febre e infectado” se febre e infecção não tivessem relação?',a:f(e1,1),
 w:[[String(A),'Esse é o valor observado.'],[f(25*col1/100,1),'Divida pelo total geral, que é 50.'],[f(col1,1),'Esse é o total da coluna.'],['12,5','Metade da linha só valeria se metade de todos fosse infectada.']],
 hint:'Total da linha vezes total da coluna, dividido pelo total geral.',sub:`Esperado = 25 × ${col1} ÷ 50 = ${f(e1,1)}. Entre os com febre, ${pc(A/25)} estão infectados; entre os sem febre, ${pc(c/25)}. χ² = ${f(x)}.`,interp:`Como χ² = ${f(x)} ${x>3.84?'passa de 3,84 (1 grau de liberdade, 5%), há evidência de relação':'não passa de 3,84 (1 grau de liberdade, 5%), a evidência é fraca'} entre febre e infecção.`}});
E('correlacao','O gerador e os ruídos','Dispersão, covariância e correlação linear','cov = Σ(x − x̄)(y − ȳ) ÷ n · r = cov ÷ (dp de x × dp de y), entre −1 e 1','Se duas coisas sobem juntas, talvez venham do mesmo lugar. Mas correlação não prova causa.',({R,f,mean,sum})=>{const k=R(2,3),x=[1,2,3,4,5],y=[k,2*k-1,3*k+1,4*k,5*k],mx=mean(x),my=mean(y),cov=sum(x.map((v,i)=>(v-mx)*(y[i]-my)))/5,sx=Math.sqrt(sum(x.map(v=>(v-mx)**2))/5),sy=Math.sqrt(sum(y.map(v=>(v-my)**2))/5),r=cov/sx/sy;
 return{data:{type:'scatter',title:'Horas de gerador × ruídos no subsolo',px:x,py:y,xl:'Horas',yl:'Ruídos'},q:`A covariância é ${f(cov)}, o desvio de x é ${f(sx)} e o de y é ${f(sy)}. Quanto vale r?`,a:f(r),
 w:[[f(cov),'Essa é a covariância, que depende das unidades.'],[f(cov/sx),'Faltou dividir também pelo desvio de y.'],[f(-r),'Os dois sobem juntos: o sinal é positivo.'],['0,10','Os pontos formam quase uma reta: a relação é forte.']],
 hint:'Divida a covariância pelos dois desvios.',sub:`r = ${f(cov)} ÷ (${f(sx)} × ${f(sy)}) = ${f(r)}.`,interp:'Relação linear forte: quando o gerador liga, algo se mexe lá embaixo. Ainda não prova que um causa o outro.'}});
E('r2','Duas alas','Comparação de grupos e R²','R² = 1 − (variância média dentro dos grupos ÷ variância total)','Quanto da diferença entre as pessoas é explicada pelo grupo a que pertencem?',({R,pc})=>{const d=R(4,8),v2=(4+6*(d/2)**2*1)/6,w=2/3,tot=w+(d/2)**2,r=1-w/tot;
 return{data:table('Febre alta: casos por dia',['Ala','Dia 1','Dia 2','Dia 3','Média'],[['Norte',2,3,4,3],['Sul',2+d,3+d,4+d,3+d]]),q:`A variância dentro das alas é 0,67 e a variância total é ${(tot).toFixed(2).replace('.',',')}. Quanto vale R²?`,a:pc(r),
 w:[[pc(w/tot),'Essa é a parte não explicada. R² é o que falta para 100%.'],[pc(w),'Faltou dividir pela variância total.'],[pc(1-tot/100),'A conta é 1 menos dentro ÷ total.'],['50%','Calcule a razão entre as variâncias.']],
 hint:'Que fração da variação sobra dentro das alas?',sub:`R² = 1 − 0,67 ÷ ${tot.toFixed(2).replace('.',',')} = ${pc(r)}.`,interp:'A ala explica quase toda a diferença. Algo na ala Sul está fazendo mal.'}});

/* ── Probabilidade ── */
E('amostral','Três portas','Espaço amostral e eventos','P(A) = casos favoráveis ÷ casos possíveis (resultados igualmente prováveis)','Listar todos os resultados evita esquecer o que pode dar errado.',({R,pick})=>{const k=pick([1,2]);
 return{data:table('Cada porta: aberta (A) ou trancada (T), com chances iguais',['Resultados possíveis'],[['AAA, AAT, ATA, TAA'],['ATT, TAT, TTA, TTT']]),q:`Qual é a chance de exatamente ${k} porta(s) aberta(s)?`,a:'3/8',
 w:[['1/8','Há três arranjos que servem, não um.'],['1/3','São 8 resultados possíveis, não 3.'],['4/8','Conte somente os que têm exatamente a quantidade pedida.'],['7/8','Essa é a chance de pelo menos uma.']],
 hint:'Conte na lista os resultados que servem.',sub:`Resultados com ${k} aberta(s): ${k===1?'ATT, TAT, TTA':'AAT, ATA, TAA'}. 3 de 8 = 37,5%.`,interp:'Antes de escolher uma porta, vale saber o que o corredor inteiro pode ser.'}});
E('demorgan','Nem um, nem outro','Leis de De Morgan','“nem A nem B” = complemento de (A ou B) · P = 1 − [P(A) + P(B) − P(A e B)]','Para passar, não pode haver guarda nem criatura.',({R,pc})=>{const a=R(3,5)/10,b=R(2,4)/10,i=.1,u=a+b-i;
 return{data:table('Chances no corredor',['Evento','Probabilidade'],[['A: há um guarda',pc(a)],['B: há uma criatura',pc(b)],['A e B juntos',pc(i)]]),q:'Qual é a chance de o corredor não ter nem guarda nem criatura?',a:pc(1-u),
 w:[[pc(1-a-b),'Os casos com os dois foram descontados duas vezes.'],[pc(1-i),'Essa é a chance de não haver os dois ao mesmo tempo.'],[pc(u),'Essa é a chance de haver pelo menos um.'],[pc((1-a)*(1-b)),'Multiplicar só vale se os eventos forem independentes.']],
 hint:'Primeiro ache a chance de haver pelo menos um dos dois.',sub:`P(A ou B) = ${pc(a)} + ${pc(b)} − ${pc(i)} = ${pc(u)}. Nem um nem outro = 100% − ${pc(u)} = ${pc(1-u)}.`,interp:'De Morgan: negar “um ou outro” é exigir que os dois faltem.'}});
E('bayes','O teste da Dra. Helena','Teorema de Bayes','P(I | +) = P(+ | I)·P(I) ÷ [P(+ | I)·P(I) + P(+ | não I)·P(não I)]','Um teste positivo não é uma sentença. Depende de quão rara é a infecção.',({R,pc,pick})=>{const p=pick([.05,.1,.2]),s=pick([.9,.95]),fp=pick([.1,.2]),tp=s*p,fpp=fp*(1-p),r=tp/(tp+fpp);
 return{data:table('Teste rápido da enfermaria',['Informação','Valor'],[['Infectados na prisão',pc(p)],['Positivo quando está infectado',pc(s)],['Positivo quando está saudável',pc(fp)]]),q:'O teste deu positivo. Qual é a chance de a pessoa estar infectada?',a:pc(r),
 w:[[pc(s),'Isso é P(positivo | infectado), o contrário do que se pergunta.'],[pc(tp),'Essa é a chance de estar infectado e dar positivo, sem dividir pelos positivos.'],[pc(1-fp),'O falso positivo sozinho não responde.'],[pc(p),'O teste positivo muda a chance inicial.']],
 hint:'Imagine todos os positivos: quantos deles estão de fato infectados?',sub:`(${pc(s)} × ${pc(p)}) ÷ (${pc(s)} × ${pc(p)} + ${pc(fp)} × ${pc(1-p)}) = ${pc(r)}.`,interp:'Isolar só por um positivo pode condenar muita gente saudável. Repita o teste.'}});
})();

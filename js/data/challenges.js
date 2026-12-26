/* Desafios estatísticos: cada um gera dados, pergunta, opções e a conta */
(function(){
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),f=(n,d=1)=>Number(n.toFixed(d)).toString().replace('.',',');
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
const opts=(right,wrong)=>{const o=[right,...wrong.filter((w,i,a)=>w!==right&&a.indexOf(w)===i)].slice(0,4);return o.sort(()=>Math.random()-.5)};
const C=G.D.chal;
const med=a=>{const v=a.slice().sort((x,y)=>x-y),n=v.length;return n%2?v[(n-1)/2]:(v[n/2-1]+v[n/2])/2};

C.vagao={name:'O caderno do trem',concept:'Frequência relativa e probabilidade simples',formula:'f relativa = casos ÷ total observado',
why:'Vagões têm tamanhos diferentes. Contar só os casos engana: é preciso comparar com quantas pessoas há em cada um.',
make(){const t=[R(38,42),R(23,26),R(12,14)],c=[5,4,5],nm=['Vagão 1','Vagão 2','Vagão 3 (último)'],p=c.map((x,i)=>x/t[i]*100);
return{data:{type:'table',title:'Anotações de Anny antes do alerta',head:['Vagão','Passageiros','Passando mal'],rows:nm.map((n,i)=>[n,t[i],c[i]])},
q:'Escolhendo uma pessoa ao acaso dentro de cada vagão, onde é maior a chance de ela estar passando mal?',a:nm[2],o:nm,
hint:'Dois vagões têm o mesmo número de casos. O que mais muda entre eles?',
sub:nm.map((n,i)=>`${n}: ${c[i]} ÷ ${t[i]} = ${f(p[i])}%`).join(' · '),
interp:`A maior proporção está no último vagão, o mesmo de onde veio o grito. Ter o mesmo número de casos que o Vagão 1 não significa o mesmo risco.`,
err:{[nm[0]]:`O Vagão 1 tem ${c[0]} casos, mas entre muito mais gente: ${f(p[0])}%.`,[nm[1]]:`O Vagão 2 fica no meio: ${c[1]} ÷ ${t[1]} = ${f(p[1])}%.`}}},
ok:{xp:2,percepcao:5,confAnny:3,f:'leu_vagao'},no:{sanidade:-3}};
C.registros={name:'Os intervalos da rua',concept:'Mediana, moda e amplitude',formula:'mediana = valor central em ordem · moda = valor que mais aparece · amplitude = maior − menor',
why:'Para atravessar a rua entre uma criatura e outra, Anny precisa do intervalo típico, não de uma noite fora do comum.',
make(){const m=R(12,15),out=m+R(24,30),v=[m-2,m,m+1,m-1,out,m,m+2,m,m-1],m_=mean(v),o=v.slice().sort((a,b)=>a-b);
const A=m+' minutos',B=f(m_)+' minutos',D=out+' minutos',E=(out-(m-2))+' minutos';
return{data:{type:'line',title:'Minutos entre uma criatura e outra, por noite',x:v.map((_,i)=>String(i+1)),xl:'Noite',yl:'Minutos',series:[['Intervalo',v]]},
q:'Qual valor representa melhor o intervalo típico entre as passagens?',a:A,o:opts(A,[B,D,E]),
hint:'Coloque os nove valores em ordem. Uma das noites é muito diferente: que medida não se deixa puxar por ela?',
sub:`Em ordem: ${o.join(', ')}. Mediana (5º valor) = ${m}. Moda = ${m}. Amplitude = ${out} − ${m-2} = ${out-(m-2)}. Média = ${f(m_)}.`,
interp:`O intervalo típico é de ${m} minutos. A noite de ${out} minutos foi a do alarme distante: elas se afastaram atrás do som. A média subiu por causa de uma única noite.`,
err:{[B]:'Essa é a média. A noite do alarme a puxa para cima, e contar com esse tempo deixaria vocês na rua quando a próxima chegasse.',[D]:'Esse é o maior valor, uma exceção que aconteceu uma vez.',[E]:'Essa é a amplitude: mede o quanto os intervalos variam, não quanto duram normalmente.'}}},
ok:{xp:2,percepcao:6,perigo:-6,f:'sabe_intervalo',diary:'Anotei nove noites. O alarme puxa as criaturas para longe.'},no:{sanidade:-4,perigo:4}};
C.mercado={name:'O que há em cada caixa',concept:'Média, mediana e moda',formula:'média = soma ÷ quantidade · mediana = valor central em ordem',
why:'Kael quer estimar quantas latas uma caixa costuma ter antes de decidir quantas carregar.',
make(){const k=R(3,5),big=k+R(18,22),v=[k-1,k,big,k,k+1,k,k-1],o=v.slice().sort((a,b)=>a-b),sum=v.reduce((a,b)=>a+b),m=sum/7;
const A=k+' latas',B=f(m)+' latas',D=big+' latas',E=(k+2)+' latas';
return{data:{type:'bar',title:'Latas encontradas em sete caixas',x:['C1','C2','C3','C4','C5','C6','C7'],xl:'Caixa',yl:'Latas',v},
q:'Quantas latas é razoável esperar de uma próxima caixa parecida?',a:A,o:opts(A,[B,D,E]),
hint:'Olhe o gráfico: uma barra foge das outras. Ela descreve a caixa comum?',
sub:`Em ordem: ${o.join(', ')}. Mediana (4º valor) = ${k}. Moda = ${k}. Média = ${sum} ÷ 7 = ${f(m)}.`,
interp:`A caixa típica tem ${k} latas. A de ${big} parece um estoque que alguém juntou e largou para trás. Alguém esteve aqui e pretendia voltar.`,
err:{[B]:'A média é puxada pela única caixa cheia. Quase nenhuma caixa chega a esse número.',[D]:'Esse é o valor máximo, encontrado uma única vez.',[E]:'Esse valor não é nem a mediana nem a moda. Coloque os dados em ordem e procure o do meio.'}}},
ok:{xp:2,percepcao:4,inv:{enlatados:2},confAnny:3},no:{inv:{enlatados:-1}}};
C.acolher={name:'Quantas pessoas cabem',concept:'Frequência acumulada e média a partir de tabela',formula:'acumulada = soma até a linha · pessoas = Σ(tamanho × famílias) · dias = porções ÷ (pessoas × consumo diário)',
why:'Na prisão, cada família nova muda a conta. Acolher sem calcular é prometer o que talvez não exista.',
make(){const fam=[R(3,4),R(4,6),R(3,4),R(2,3)],tam=[1,2,3,4],gente=fam.reduce((a,x,i)=>a+x*tam[i],0),dias=R(9,13),est=gente*dias*2+R(1,gente),n=fam.reduce((a,b)=>a+b);let ac=0;
const rows=tam.map((x,i)=>[x,fam[i],ac+=fam[i]]);
const A=dias+' dias',B=Math.floor(est/n/2)+' dias',D=Math.floor(est/gente)+' dias',E=(dias-3)+' dias';
return{data:{type:'table',title:`Registro de famílias · estoque: ${est} porções · 2 porções por pessoa ao dia`,head:['Pessoas na família','Famílias','Famílias (acumulado)'],rows},
q:'Por quantos dias completos o estoque alimenta todos?',a:A,o:opts(A,[B,D,E]),
hint:'A tabela conta famílias. A comida é consumida por pessoas.',
sub:`Pessoas = ${tam.map((x,i)=>`${x}×${fam[i]}`).join(' + ')} = ${gente}. Famílias = ${n}; média = ${f(gente/n,2)} pessoas. Consumo = ${gente} × 2 = ${gente*2} por dia. Dias = ${est} ÷ ${gente*2} = ${f(est/(gente*2),2)}, ou seja, ${dias} dias completos.`,
interp:`Há comida para ${dias} dias. ${rows[1][2]} das ${n} famílias têm até duas pessoas, mas as maiores pesam mais na conta.`,
err:{[B]:'A conta usou o número de famílias no lugar do número de pessoas.',[D]:'Faltou considerar que cada pessoa come 2 porções por dia.',[E]:'Confira a multiplicação de cada linha: tamanho da família × número de famílias.'}}},
ok:{xp:2,percepcao:4,confAliados:8,confAugusto:8,moral:5,f:'calculou_capacidade'},no:{confAliados:-4,moral:-3}};
C.racao={name:'Racionamento',concept:'Média aritmética',formula:'média = soma dos valores ÷ quantidade de valores',
why:'Se você sabe quanto consomem por dia, sabe quantos dias ainda restam antes de ter que sair.',
make(s){const c=[R(2,4),R(1,3),R(2,4),R(1,3),R(2,4)];const sum=c.reduce((a,b)=>a+b),m=sum/5,stock=Math.max(8,G.food(s)+G.water(s)),d=Math.floor(stock/m);
return{data:{type:'line',title:'Consumo nos últimos 5 dias',x:['D1','D2','D3','D4','D5'],xl:'Dia',yl:'Porções',series:[['Porções consumidas',c]]},
q:`Há ${stock} porções guardadas. Mantendo o consumo médio, por quantos dias completos elas duram?`,a:d+' dias',o:opts(d+' dias',[(d+3)+' dias',Math.max(1,d-2)+' dias',Math.floor(stock/Math.max(...c))+' dias',(d+1)+' dias']),
ex:`Soma = ${sum}. Média = ${sum} ÷ 5 = ${f(m)} por dia. ${stock} ÷ ${f(m)} = ${f(stock/m,2)}, ou seja, ${d} dias completos.`}},
ok:{xp:2,sanidade:6,confAnny:4,f:'planejou_racao'},no:{sanidade:-6,confAnny:-3}};
C.rota={name:'Escolha da rota',concept:'Frequência relativa e valor esperado',formula:'f relativa = ocorrências ÷ total · perda esperada = probabilidade × perda',
why:'A estrada mais curta nem sempre custa menos. O valor esperado pesa a chance pelo tamanho do estrago.',
make(){const rows=[['Ponte Norte',R(14,18),40,3],['Vale',R(5,7),40,4],['Anel viário',R(9,11),40,6]].map(r=>[r[0],r[1],r[2],r[3],r[1]/r[2]*r[3]]);
const best=rows.slice().sort((a,b)=>a[4]-b[4])[0][0];
return{data:{type:'table',title:'Registros de viagens ouvidos no rádio',head:['Rota','Ataques','Viagens','Perda por ataque (itens)'],rows:rows.map(r=>[r[0],r[1],r[2],r[3]])},
q:'Qual rota tem a menor perda esperada de suprimentos?',a:best,o:rows.map(r=>r[0]),
ex:rows.map(r=>`${r[0]}: ${r[1]}/${r[2]} × ${r[3]} = ${f(r[4],2)} item(ns)`).join(' · ')+`. Menor: ${best}.`}},
ok:{xp:2,perigo:-8,inv:{combustivel:1},f:'rota_segura'},no:{perigo:10,inv:{agua:-2}}};
C.freq={name:'Frequência de criaturas',concept:'Frequência absoluta, relativa, acumulada, mediana e moda',formula:'relativa = absoluta ÷ total · acumulada = soma até a classe · mediana = valor central em ordem',
why:'Os registros mostram em que período as criaturas menos se movem.',
make(){const v=[R(8,11),R(4,6),R(2,3),R(14,18)],t=v.reduce((a,b)=>a+b),n=['Manhã','Tarde','Madrugada','Noite'];let ac=0;
return{data:{type:'table',title:'Avistamentos em 7 dias',head:['Período','Freq. absoluta','Freq. relativa','Freq. acumulada'],rows:n.map((x,i)=>[x,v[i],f(v[i]/t*100)+'%',ac+=v[i]]),bar:{x:n,v,yl:'Avistamentos'}},
q:'Qual período tem menor risco para sair?',a:'Madrugada',o:['Manhã','Tarde','Madrugada','Noite'],
ex:`Madrugada tem a menor frequência relativa: ${v[2]} de ${t} = ${f(v[2]/t*100)}%. A moda dos registros é a Noite.`}},
ok:{xp:2,perigo:-10,f:'saiu_na_hora',diary:'Os registros indicam menos movimento de madrugada.'},no:{perigo:10,energia:-8}};
C.remedio={name:'Distribuição de medicamentos',concept:'Proporção e média ponderada',formula:'média ponderada = Σ(valor × peso) ÷ Σ pesos',
why:'Grupos diferentes precisam de doses diferentes. Tratar todos igual desperdiça e deixa gente sem.',
make(){const n=[R(2,4),R(4,6),R(8,10)],d=[6,3,1],tn=n[0]+n[1]+n[2],s=n.reduce((a,x,i)=>a+x*d[i],0),m=s/tn;
return{data:{type:'table',title:'Necessidade diária (doses fictícias)',head:['Grupo','Pessoas','Doses por pessoa'],rows:[['Graves',n[0],6],['Moderados',n[1],3],['Leves',n[2],1]]},
q:'Qual é a média ponderada de doses por pessoa?',a:f(m,2),o:opts(f(m,2),[f(10/3,2),f(m+.6,2),f(m-.45,2),f(s/3,2)]),
ex:`(${n[0]}×6 + ${n[1]}×3 + ${n[2]}×1) ÷ ${tn} = ${s} ÷ ${tn} = ${f(m,2)}. A média simples (3,33) ignoraria o tamanho de cada grupo. Proporção de graves: ${f(n[0]/tn*100)}%.`}},
ok:{xp:2,moral:10,confHelena:10,confAliados:8,f:'dividiu_remedios'},no:{moral:-10,confAliados:-6}};
C.cond={name:'Investigação da infecção',concept:'Probabilidade condicional',formula:'P(infectado | sintoma) = infectados com o sintoma ÷ todos com o sintoma',
why:'Isolar a pessoa errada destrói a confiança. Deixar passar a certa destrói a comunidade.',
make(){const a=R(16,19),b=R(2,4),c=R(9,12),d=R(28,34),fa=R(12,14),fb=R(20,24);
const p=a/(a+b),q=fa/(fa+fb);
return{data:{type:'table',title:'Registros da Dra. Helena',head:['Sintoma','Com o sintoma e infectados','Com o sintoma e saudáveis'],rows:[['Pupila sem reação',a,b],['Febre',fa,fb],['Cansaço',c,d]]},
q:'Qual sintoma é a melhor evidência de infecção?',a:'Pupila sem reação',o:['Pupila sem reação','Febre','Cansaço','Todos igualmente'],
ex:`P(infectado | pupila) = ${a}/${a+b} = ${f(p*100)}%. P(infectado | febre) = ${fa}/${fa+fb} = ${f(q*100)}%. P(infectado | cansaço) = ${c}/${c+d} = ${f(c/(c+d)*100)}%.`}},
ok:{xp:2,confHelena:10,reputacao:8,f:'sabe_sintoma',diary:'A reação da pupila é o sinal mais confiável.'},no:{reputacao:-8,moral:-6}};
C.gerador={name:'Estabilidade do gerador',concept:'Variância e desvio-padrão',formula:'variância = Σ(x − média)² ÷ n · desvio-padrão = √variância',
why:'Dois períodos com a mesma média podem ser muito diferentes. O que derruba o portão é a oscilação.',
make(){const m=R(48,54),dev=[[-2,1,0,2,-1],[-9,7,-4,10,-4],[-4,3,-2,5,-2]],nm=['Semana A','Semana B','Semana C'].sort(()=>Math.random()-.5);
const rows=dev.map((d,i)=>({n:nm[i],v:d.map(x=>m+x),sd:Math.sqrt(mean(d.map(x=>x*x)))}));const w=rows[1].n;rows.sort((a,b)=>a.n.localeCompare(b.n));
return{data:{type:'line',title:'Carga do gerador (kW)',x:['1','2','3','4','5'],xl:'Dia',yl:'kW',series:rows.map(r=>[r.n,r.v])},
q:'As três semanas têm a mesma média. Qual é a mais instável?',a:w,o:['Semana A','Semana B','Semana C'],
ex:`Média = ${m} kW nas três. Variâncias: `+rows.map(r=>`${r.n} = ${f(r.sd*r.sd,2)}`).join(' · ')+`. Desvios-padrão (√variância): `+rows.map(r=>`${r.n} = ${f(r.sd,2)}`).join(' · ')+`. Maior desvio: ${w}.`}},
ok:{xp:2,seguranca:15,confDavi:12,f:'viu_consumo',diary:'O gerador oscila quando algo grande é ligado no subsolo.'},no:{seguranca:-10,confDavi:-5}};
C.indep={name:'As duas travas',concept:'Eventos independentes e dependentes',formula:'independentes: P(A e B) = P(A)×P(B) · dependentes: P(A e B) = P(A)×P(B|A)',
why:'A porta só abre se as duas travas cederem.',
make(){const a=R(6,9)*10,b=R(4,6)*10,p=a*b/100;
return{data:{type:'table',title:'Painel da porta (travas independentes)',head:['Trava','Chance de ceder'],rows:[['Magnética',a+'%'],['Mecânica',b+'%']]},
q:'Qual é a chance de as duas cederem na mesma tentativa?',a:f(p)+'%',o:opts(f(p)+'%',[f((a+b)/2)+'%',b+'%',f(Math.min(99,a+b))+'%',f(p+10)+'%']),
ex:`Como são independentes: ${a}% × ${b}% = ${f(p)}%. Se a segunda dependesse da primeira, usaríamos P(B|A).`}},
ok:{xp:2,sanidade:5,f:'abriu_limpo'},no:{perigo:8,energia:-8}};
C.binom={name:'Portas de contenção',concept:'Distribuição binomial',formula:'P(X=k) = C(n,k)·p^k·(1−p)^(n−k)',
why:'Há quatro portas entre as criaturas e as famílias. Quantas provavelmente vão falhar?',
make(){const p=[.2,.3][R(0,1)],n=4,c=[1,4,6,4,1],d=c.map((x,k)=>x*p**k*(1-p)**(n-k)),al=1-d[0];
return{data:{type:'bar',title:`Distribuição de portas que falham (n=4, p=${f(p,1)})`,x:['0','1','2','3','4'],xl:'Portas que falham',yl:'Probabilidade (%)',v:d.map(x=>+(x*100).toFixed(1))},
q:'Qual é a chance de pelo menos uma porta falhar?',a:f(al*100)+'%',o:opts(f(al*100)+'%',[f(p*100)+'%',f(d[0]*100)+'%',f(d[1]*100)+'%',f(Math.min(99,p*400))+'%']),
ex:`P(pelo menos 1) = 1 − P(0) = 1 − ${f(1-p,1)}⁴ = ${f(al*100)}%. Planejar contando que "nada vai falhar" seria um erro.`}},
ok:{xp:2,sob:2,moral:8,f:'barrou_portas'},no:{sob:-1,moral:-8}};
C.fuga={name:'Plano de fuga',concept:'Valor esperado e análise de risco',formula:'E = probabilidade de sucesso × pessoas transportadas',
why:'Escolher o plano mais seguro ou o que leva mais gente? O valor esperado compara os dois.',
make(s){const g=Math.max(6,s.sob),rows=[['Caminhão pelo portão',60,g],['Túnel de serviço',90,Math.ceil(g*.5)],['Muro com cordas',40,g]];
const e=rows.map(r=>r[1]/100*r[2]),best=rows[e.indexOf(Math.max(...e))][0];
return{data:{type:'table',title:'Saídas possíveis',head:['Plano','Chance de sucesso','Pessoas','Combustível'],rows:rows.map((r,i)=>[r[0],r[1]+'%',r[2],i?0:1])},
q:'Qual plano salva mais pessoas em média?',a:best,o:rows.map(r=>r[0]),
ex:rows.map((r,i)=>`${r[0]}: ${f(r[1]/100)} × ${r[2]} = ${f(e[i])}`).join(' · ')+`. Maior valor esperado: ${best}. Ele não é o de maior chance.`}},
ok:{xp:2,sob:1,moral:8,f:'plano_certo'},no:{sob:-2,moral:-6}};

/* dica, interpretação e explicação do erro dos exercícios anteriores */
const X={
racao:['Primeiro descubra quanto se consome, em média, por dia.','O estoque dura esse número de dias somente se o consumo continuar parecido. É o prazo para planejar a saída.','Divida o estoque pela média dos cinco dias, não pelo maior ou menor dia, e conte só dias completos.'],
rota:['Calcule a chance de ataque de cada rota e depois multiplique pelo tamanho do prejuízo.','Rota com menos ataques não é automaticamente a melhor: o que importa é chance multiplicada por perda.','Olhar só o número de ataques, ou só a perda, ignora metade da conta.'],
freq:['Compare a proporção de cada período sobre o total de avistamentos.','Sair no período de menor frequência reduz o risco, mas não o elimina.','Menor risco é a menor frequência relativa. O período mais frequente (a moda) é justamente o pior.'],
remedio:['Os grupos têm tamanhos diferentes. Cada um deve pesar de acordo.','Cada pessoa precisa, em média, dessa quantidade, mas os graves continuam exigindo 6 doses.','Some doses × pessoas em cada grupo e divida pelo total de pessoas, não pelo número de grupos.'],
cond:['Dentro de quem tem o sintoma, que parte está infectada?','Um sintoma comum, como cansaço, aparece em muita gente saudável. Isolar por ele seria injusto.','Contar só infectados não basta: compare com todos que têm o mesmo sintoma.'],
gerador:['A média é igual. Procure a semana cujos valores ficam mais longe dela.','A semana instável indica algo grande ligando e desligando no subsolo.','Desvio-padrão mede o afastamento em relação à média, não o maior valor isolado de um dia.'],
indep:['As duas precisam ceder juntas. A chance conjunta pode ser maior que a de uma só?','Mesmo duas chances boas resultam em uma chance conjunta menor.','Para "A e B" em eventos independentes, multiplica-se. Somar ou tirar a média superestima a chance.'],
binom:['É mais fácil calcular a chance de nenhuma falhar.','O mais provável não é estar tudo bem: é preciso gente preparada atrás das portas.','"Pelo menos uma" inclui 1, 2, 3 ou 4 falhas. Use o complemento de zero falhas.'],
fuga:['Multiplique a chance de sucesso pelo número de pessoas de cada plano.','Valor esperado é uma média de longo prazo. Numa única tentativa, o risco continua existindo.','O plano com maior chance leva menos gente. Compare o produto, não só a porcentagem.']};
for(const k in X){const m=C[k].make;C[k].make=s=>{const q=m(s),[hint,interp,e]=X[k];return Object.assign(q,{hint,interp,sub:q.ex,errDef:e,ex:q.ex+' '+interp})}}
for(const k of ['vagao','registros','mercado','acolher']){const m=C[k].make;C[k].make=s=>{const q=m(s);q.ex=q.sub+' '+q.interp;return q}}
for(const k of ['racao','rota','freq','remedio','cond','gerador','indep','binom','fuga'])C[k].ok.percepcao=4;
})();

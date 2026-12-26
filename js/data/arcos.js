/* Arcos: exercícios ligados à história, o apartamento, o vínculo e as consequências que voltam */
(function(){const N=G.add,D=G.D.nodes;
const goOf=(id,to)=>{D[id].go=to};
/* acrescenta ou reescreve falas de uma cena conforme o que já aconteceu */
const lines=(id,fn)=>{const old=D[id].t;D[id].t=s=>fn(s,(typeof old==='function'?old(s):old).slice())};
const also=(id,fn)=>{const old=D[id].do;D[id].do=s=>{G.apply(s,old);fn(s)}};
const flag=(c,f)=>{c.do.f=[].concat(c.do.f||[],f)};

G.DOCS.agenda=['Caderno de plantão','De uma enfermeira que morava no apartamento. Duas semanas antes do alerta: febre, um paciente que só repetia o nome da filha, e a ordem da central para não comentar.',false];

/* ───── Estatística dentro da história ───── */
N('c1_est',{img:'ato01_alerta',snd:'train',chal:'vagao',t:['Anny passa o dedo pelas anotações. Antes do alerta, ela tinha contado os passageiros de cada vagão e quem parecia passar mal.','A:O grito veio do último. Pode ser coincidência. Quero ver a proporção.'],go:'c1_c'});
goOf('c1_b','c1_est');
N('c3_reg',{img:'ato02_varanda',chal:'registros',tr:'Nove noites de anotações',t:['Da varanda, Anny cronometra o tempo entre uma criatura passar e a outra aparecer.','A:Se um dia a gente precisar atravessar a rua, é disso que vamos precisar.'],go:'c3_d13'});
D.c3_d8r.ration.go='c3_reg';
N('c3_freq',{img:'ato03_mochilas',chal:'freq',tr:'Antes de sair',t:['As malas estão prontas. Falta a hora.','A:Eu anotei cada vez que vi uma delas. Não vou escolher no chute.'],go:'c4_a'});
D.c3_casaco.ch.forEach(c=>c.go='c3_freq');flag(D.c3_casaco.ch[0],'casaco');
N('c5_inv',{img:'ato05_deposito',chal:'mercado',t:['Kael alinha as caixas no chão. Não dá para abrir todas agora.','K:Quantas latas vêm numa dessas, normalmente?','A:Depende do que você chama de normalmente.'],go:'c5_arm'});
goOf('c5_mer2','c5_inv');
N('c6_acol',{img:'ato06_refeitorio',chal:'acolher',t:['Augusto abre o livro de registro sobre a mesa. Chegou mais gente ao portão.','U:Antes de eu dizer sim a alguém, quero saber por quantos dias isso se sustenta.'],go:'c6_inf'});
D.c6_hub.hub.next='c6_acol';

/* ───── O apartamento: roupas limpas e o que a moradora deixou ───── */
N('c3_roupa',{img:'ap_armario',who:'A',custom:'look',max:2,title:'O armário de outra pessoa',tr:'Dia 29',snd:'wind',fx:{rain:1},t:['A caixa d’água está enchendo. Antes do banho, Anny procura o que vestir no armário de alguém que ela nunca vai conhecer.'],
pts:[{x:58,y:56,name:'O armário',obj:'Roupas da moradora',t:['Camisas passadas, um jaleco claro, tudo separado por cor.','No bolso do jaleco há um caderninho de plantão. A última anotação é de duas semanas antes do alerta.','“Terceiro paciente com febre. O do leito 4 só repete o nome da filha. Ordem da central: não comentar.”','A:Ordem da central. O painel da plataforma dizia a mesma coisa.'],eff:{doc:'agenda',percepcao:10,sanidade:-4,f:'leu_agenda'}},
{x:7,y:90,name:'A penteadeira',obj:'Porta-retrato',t:['Uma mulher de uniforme abraçando uma menina. Atrás da foto: “Volto antes do seu aniversário”.','Anny vira a foto de novo para a frente, do jeito que estava.','A:Desculpa pegar suas coisas.'],eff:{sanidade:-3,moral:4}},
{x:54,y:88,name:'As gavetas',obj:'Meias e camisetas',t:['Meias limpas, enroladas em pares. Uma coisa tão pequena que Anny precisa sentar um minuto.'],eff:{sanidade:7}},
{x:93,y:62,name:'A porta da varanda',obj:'A cidade',t:['A chuva bate no vidro. Na rua, ninguém corre para se proteger dela.','A:Eles não sentem a chuva. Ou não se importam.'],eff:{percepcao:4,sanidade:-3}}],
ch:[{t:'Separar uma camiseta e ir para o banho',do:{},go:'c3_roupa_k'}]});
N('c3_roupa_k',{img:'ap_armario',who:'A',fx:{rain:1},t:s=>['Anny entra no banheiro para ver se a água chegou. Quando volta, há uma calça e um moletom dobrados sobre a cama.','Kael deixou as roupas e saiu. Fechou a porta ao passar.'].concat(s.confAnny>=45?['Em cima da roupa, o cinto dele, com um furo novo para servir nela.','A:(Ele reparou que eu emagreci.)']:['A:(Ele escolheu pelo tamanho. Nem olhou para mim.)']),go:'c3_banho'});
D.c3_cri2.ration.go='c3_roupa';

/* A reação de Kael depende da confiança construída */
D.c3_banho_contou.t=s=>{const a=['A:O alerta tocou antes do grito. Antes de tudo. Alguém já sabia.'];
 if(s.confAnny>=55){s.f.kael_acreditou=true;return a.concat(['Kael desliga o rádio. Demora a responder.','K:Meu comando me chamou no trem, antes do alerta.','K:Eu estava de folga. Vi o número e não atendi.','A:Você não tinha como saber.','K:Não. Mas é nisso que eu penso quando fico de vigia.'])}
 if(s.confAnny>=38){s.f.kael_acreditou=true;return a.concat(['Kael para com a mão no botão do rádio. Demora a responder.','K:No quartel, ordem de ficar no lugar vem de alguém que já viu o problema.','K:Isso não prova nada. Mas eu não vou esquecer.'])}
 return a.concat(['K:O alerta pode ter vindo de outra ocorrência.','A:Que outra?','K:Não sei. Você também não.','Ela fecha o caderno. Durante o resto da noite, falam só sobre a água.'])};
['c3_banho_contou','c3_banho_guardou'].forEach(i=>goOf(i,'c3_sofa'));
N('c3_sofa',{img:'ato03_sala_velas',tr:'Perto da meia-noite',fx:{rain:1,dark:.2},t:s=>['Anny adormece no sofá com o caderno no peito.','Kael está acordado há quase vinte horas. A vela do canto já está no fim.'].concat(s.f.guardou_suspeita?['O caderno escorrega aberto: um 1, um 2, um ponto de interrogação. Ele fecha o caderno sem ler o resto.']:[]),ch:[
{t:'Ficar de vigia até amanhecer',info:'Ela descansa; você não',do:{energia:-12,confAnny:4,seguranca:6,f:'vigiou_sofa'},go:'c3_30'},
{t:'Acordá-la e admitir que não aguenta mais',info:'Mostrar um limite',do:{energia:10,confAnny:7,sanidade:3,f:'admitiu_limite',diary:'Disse a ela que eu precisava dormir. Ela só pegou a cadeira.'},go:'c3_30'}]});

/* ───── Continuidade ───── */
D.c1_senhora.t=['Kael ainda segura a mão de Anny quando vê: no meio do corredor, uma senhora caiu, e alguma coisa vem atrás dela. Há tempo para olhar duas coisas antes de agir.'];
D.c3_15.img='ato02_varanda';D.c3_15.tr='Dia 15';
lines('c3_15',(s,t)=>{t[0]='Anny está sentada no chão, junto à porta da varanda, observando a cidade.';return s.f.leu_caderno?['A:Você leu meu caderno. O marcador mudou de página.','K:Li.','A:Da próxima vez, pergunta.','Ele concorda com a cabeça. Ela demora a voltar a falar.'].concat(t):t});
also('c3_15',s=>{if(s.f.leu_caderno)G.apply(s,{confAnny:-4})});
lines('c4_d',(s,t)=>{t[1]='Desde o vagão, Anny não chegava tão perto de uma. No trem não houve tempo de olhar.';return t});
lines('c10_b',(s,t)=>{if(!s.docs.includes('voss'))t[2]='Numa gaveta da cozinha há um mapa da região. Anny marca nele, de memória, cada lugar onde viu gente viva.';return t});

/* ───── Escolhas que voltam ───── */
flag(D.c1_senhora.ch[0],'deixou_senhora');flag(D.c1_senhora.ch[1],'salvou_senhora');flag(D.c1_senhora.ch[2],'deixou_senhora');
lines('c3_banho_agua',(s,t)=>{if(s.f.deixou_senhora)t.push('Ela fecha os olhos e vê a mão estendida no corredor do trem. Não consegue lembrar a cor da blusa da senhora. Isso é o pior.');if(s.f.salvou_senhora)t.push('Ela se lembra da senhora atravessando a porta do trem. Talvez alguém esteja viva por causa daquela porta.');return t});
lines('c3_30',(s,t)=>s.f.ajudou_sobrevivente&&s.f.conhece_lia?t.concat(['Na janela da frente, a vela de Lia apaga e acende duas vezes. O corredor dela está livre.']):t);
also('c3_30',s=>{if(s.f.ajudou_sobrevivente&&s.f.conhece_lia)G.apply(s,{perigo:-6})});
const t2=D.c4_d.ch[2];t2.no.do.f='errou_ajuda';
lines('c4_e',(s,t)=>s.f.errou_ajuda?t.concat(['A:Fui eu que mandei parar.','K:Fui eu que parei.','Por um bom tempo, nenhum dos dois diz de quem é a culpa.']):t);
lines('c5_fe',(s,t)=>t.concat(['A:Ele está chamando alguém. Isso não cabe no que eu anotei. Achei que elas só seguissem o som.','K:Anota depois. A porta, agora.'].concat(s.f.leu_agenda?['A:O leito 4, Kael. O caderno de plantão. Eles repetem nomes.']:[])));
lines('c5_reg',(s,t)=>s.f.leu_agenda?t.concat(['A:O caderno do armário fala em duas semanas. Não é o relato de uma pessoa só. São dois registros dizendo a mesma coisa.']):t);
lines('c5_sob',(s,t)=>{if(s.f.deixou_senhora)t.push('Anny demora a falar. Da última vez que alguém estendeu a mão, ela foi embora.');return t});
lines('c5_mer2',(s,t)=>s.f.casaco?t.concat(['Anny não troca o casaco que ele deu. Separa a jaqueta mais grossa e entrega a Kael sem dizer nada.']):t);
lines('c6_a',(s,t)=>{if(s.f.arma)t.push('Z:E a arma fica comigo. Aqui um tiro traz o que a gente não quer.');if(s.docs.includes('radio'))t.push('A:(O rádio mandou evitar a ala de pesquisa da penitenciária. É atrás desses muros.)');return t});
lines('c6_noite',(s,t)=>{const a=[];if(s.f.casaco)a.push('Anny dorme com o casaco dele por cima do cobertor. Ele finge que não viu.');if(s.f.admitiu_limite)a.push('Desta vez é ela quem arrasta a cadeira para a porta, sem ele pedir.');else if(s.f.vigiou_sofa)a.push('A:Você ficou a noite inteira acordado no apartamento. Hoje o primeiro turno é meu.');t.splice(t.length-1,0,...a);return t});
lines('c7_hel',(s,t)=>{const n=s.chal.length,ok=s.chal.filter(c=>c.ok).length;if(n>=5&&ok/n>=.7)t.splice(2,0,'H:Vi você com os registros. Não é todo mundo que pergunta de onde o número veio. Se for descer, leve isto também.');return t});
also('c7_hel',s=>{const n=s.chal.length,ok=s.chal.filter(c=>c.ok).length;if(n>=5&&ok/n>=.7)G.apply(s,{confHelena:8,inv:{curativos:2}})});
lines('c7_porta',(s,t)=>{if(s.f.contou_suspeita)t.push(...(s.f.kael_acreditou?['A:Alguém sabia antes do nosso trem. Eu te falei.','K:Falou. Se quem sabia está lá embaixo, o risco muda de lado.']:['A:Eu te falei que alguém sabia. Você não acreditou.','K:Eu lembro. Estou ouvindo agora.']));else if(s.f.guardou_suspeita)t.push('A:Semanas atrás eu percebi que o alerta veio antes do grito. Alguém sabia.','K:E você me conta agora?','A:Eu não sabia se podia confiar em você. Agora eu preciso.');return t});
lines('c9_hel',(s,t)=>s.f.deixou_senhora?t.concat(['A:No trem eu passei por uma pessoa caída. Eu ainda passo por ela toda noite.']):s.f.salvou_senhora?t.concat(['K:Igual no trem. Eu seguro, você conta quem passou.']):t);

lines('c3_15r',(s,t)=>(s.f.vulneravel?['K:Eu sei. Eu também.','Ela encosta o ombro no dele. Por um tempo, nenhum dos dois fala.']:s.f.ouviu_anny?['A:Que a gente conta o que tem e decide junto.','K:Então vamos contar.']:['A:Não promete o que você não sabe.','K:Certo. Então eu prometo tentar.']).concat(t));
lines('c9_a',(s,t)=>s.f.abandonou?[t[0],'A:Não olha para o pavilhão. Se a gente parar agora, ninguém sai.']:t);

/* ───── A luta no vagão ───── */
{const rota=[[s=>s.f.ajudou_passageiros,'c1_d2'],[s=>s.f.saida_cabine,'c1_d3'],[null,'c1_d1']];
N('c1_luta',{img:'ato01_luta',who:'A',custom:'look',max:2,snd:'growl',fx:{shake:1},t:['Os vidros estouram e o corredor fecha. Kael se põe entre ela e duas criaturas. Anny alcança a porta do fundo com um pedaço de metal solto na mão. Uma terceira se arrasta por cima dos bancos.'],
pts:[{x:36,y:55,name:'Kael',obj:'Segurando o corredor',t:['Ele não bate para vencer. Empurra, ganha um palmo, empurra de novo.','A:Ele não está olhando para trás. Está contando comigo para olhar.'],eff:{confAnny:3,percepcao:4}},
{x:68,y:55,name:'A terceira criatura',obj:'Por cima dos bancos',t:['Ela não vai na direção de Anny. Vai na direção do barulho da luta.','A:É atrás do som que elas vão.'],eff:{percepcao:8,sanidade:-4,f:'viu_no_trem'}},
{x:49,y:43,name:'A porta do fundo',obj:'Saída',t:['O trinco está torto, mas não travado. Há uma fresta do tamanho do pedaço de metal.'],eff:{percepcao:5}},
{x:8,y:46,name:'As janelas quebradas',obj:'A plataforma',t:['Do outro lado há um poste aceso e nenhum movimento. O vidro em volta é uma fileira de dentes.','K:Pela janela, não.'],eff:{percepcao:4,sanidade:-2}},
{x:82,y:67,name:'A mochila no banco',obj:'De outro passageiro',t:['Alguém saiu sem ela. Ou não saiu.','Anny engole em seco e passa a alça no braço.'],eff:{inv:{agua:1,barras:1},sanidade:-2}}],
ch:[{t:'“Kael, atrás de você!”',info:'Ele se vira a tempo · o grito chama atenção',do:{confAnny:6,perigo:5,f:'salvou_kael'},go:rota},
{t:'Ir até ele e golpear o braço que o alcança',info:'Arriscado · custa fôlego',do:{confAnny:10,saude:-8,energia:-8,sanidade:-5,f:'salvou_kael',diary:'No vagão, voltei por um homem que eu conhecia havia dez minutos.'},go:rota},
{t:'Forçar a porta e abrir caminho',info:'Silencioso e rápido',do:{confAnny:3,energia:-6,min:2,f:'abriu_porta_trem'},go:rota}]});
D.c1_senhora.ch.forEach(c=>c.go='c1_luta');
lines('c4_salva',(s,t)=>s.f.salvou_kael?t.concat(['K:Já é a segunda vez. A primeira foi no trem.','Ela não tinha percebido que ele estava contando.']):t);}

/* a sala da mansão à luz de velas, no lugar da sala pequena */
['c3_d4','c3_d4r','c3_d13','c3_15r','c3_d18r','c3_sofa'].forEach(i=>D[i].img='mansao_velas');

/* ───── Abertura: a estação e o vagão antes de encher ───── */
N('c1_estacao',{img:'ato01_trem_parado',snd:'train',fx:{fog:1},t:['Fim de tarde. A neblina engole os prédios antes da metade.','Na plataforma, poucas pessoas esperam. Um funcionário confere o relógio. O trem encosta com as janelas acesas.','Kael carrega uma mochila e três dias de folga. Não avisou ninguém que estava voltando para casa.'],go:'c1_embarque'});
N('c1_embarque',{img:'ato01_trem_interior',custom:'look',max:2,snd:'train',t:['Kael é o primeiro a entrar no vagão. Antes de sentar, olha em volta.'],
pts:[{x:50,y:45,name:'A porta do fundo',obj:'Ligação entre vagões',t:['Uma porta estreita, com um visor pequeno. Abre para o lado de cá.','K:Se o corredor encher, essa porta não dá conta.'],eff:{percepcao:3,seguranca:3}},
{x:11,y:45,name:'A janela',obj:'A cidade na neblina',t:['Postes acesos cedo demais e nenhum pássaro nos fios.','Ele anota o detalhe sem saber por quê.'],eff:{percepcao:4}},
{x:19,y:27,name:'O bagageiro',obj:'Malas dos passageiros',t:['Malas antigas, bem presas. Gente voltando para casa, gente indo embora.'],eff:{sanidade:3}},
{x:76,y:65,name:'Os bancos',obj:'Onde sentar',t:['O do corredor vê as duas portas. Ele escolhe esse sem pensar.','K:(Folga. Isto é folga.)'],eff:{sanidade:4}}],
ch:[{t:'Sentar e esperar a partida',do:{},go:'c1_a'}]});
G.D.ch[0].start='c1_estacao';

/* ───── A viagem, antes do alerta ───── */
D.c1_a.img='ato01_viagem';
lines('c1_a',(s,t)=>{t[2]='Do outro lado do corredor, uma estudante de moletom e fones rabisca um caderno. A caneta dela rola até a bota dele.';return t});
N('c1_viagem',{img:'ato01_viagem',custom:'look',max:2,snd:'train',t:['O trem segue. Quase todos dormem. A chuva começa a riscar os vidros.'],
pts:[{x:18,y:66,name:'O caderno dela',obj:'Anny estudando',t:['Fórmulas, marca-texto e, na margem, uma contagem: passageiros por vagão.','K:Você está contando gente?','A:Estou fugindo de estudar. Contar gente é mais fácil.'],eff:{confAnny:4,percepcao:3}},
{x:81,y:60,name:'A luz no colete',obj:'O comunicador de Kael',t:['O comunicador pisca. Ele reconhece o número do quartel.','K:(Estou de folga.)','Ele deixa piscar até apagar e vira o rosto para a janela.'],eff:{sanidade:-2,f:'ignorou_chamado'}},
{x:8,y:56,name:'O reflexo na janela',obj:'Atrás de Anny',t:['No vidro, o rosto dela parece dormir, de olhos fechados. No banco, ela está acordada, escrevendo.','Ele pisca. É a chuva. Deve ser a chuva.'],eff:{sanidade:-4,percepcao:5}},
{x:6,y:40,name:'O céu sobre a cidade',obj:'Janela da esquerda',t:['Uma mancha vermelha atrás dos prédios, numa hora em que o céu devia ser só cinza.','Ninguém mais está olhando.'],eff:{percepcao:5}},
{x:34,y:53,name:'Os passageiros',obj:'Gente dormindo',t:['Um homem respira curto, com a testa brilhando. O resto do vagão dorme ou olha o celular.','K:(Febre.)'],eff:{percepcao:4}}],
ch:[{t:'Fechar os olhos um instante',do:{energia:4},go:'c1_b'}]});
goOf('c1_a','c1_viagem');

/* passagens de tempo */
const tr={c1_f:'Vinte minutos depois',c3_d1:'Na manhã seguinte',c3_30:'Naquela madrugada',c4_c:'Uma hora depois',c5_a:'Na manhã seguinte',c5_fim:'Três dias depois',c6_noite:'Dois dias depois',c7_a:'Na terceira noite',c10_a:'Uma semana depois',c10_a2:'Uma semana depois'};
for(const k in tr)D[k].tr=tr[k];
})();

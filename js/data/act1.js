(function(){const N=G.add,C=G.chapter,I=x=>'ato'+x;
C(1,'O último trem','Trem e estação','c1_a');C(2,'O apartamento','Prédio residencial','c2_a');C(3,'Trinta dias','Isolamento','c3_manha');
N('c1_a',{img:'ato01_alerta',snd:'train',t:['Um vagão cheio. Gente dormindo, gente no celular, a paisagem passando depressa.','Kael viaja sozinho. Escolheu o banco de onde vê as duas portas, um hábito do quartel.','No banco ao lado, uma estudante de moletom e fones rabisca um caderno. A caneta dela rola até a bota dele.','P:Desculpa. Pode pegar? Tenho prova e essa é a única que funciona.','Kael pega a caneta antes que ela role para longe.','Q:Ela vai cair de novo. O trem inclina nas curvas.','P:Já caiu três vezes. Eu anotei.','Q:Você anota quantas vezes a caneta cai?','P:Estudo Estatística. Anoto até o que não precisa. Você, por exemplo, olhou para a porta sete vezes desde a última estação.','Q:Hábito. Sou militar.','A:Anny. Só para você saber a quem devolver da próxima vez.','K:Kael.'],do:{diary:'No trem, conheci uma estudante de Estatística. Chama-se Anny. Fala mais do que eu.'},go:'c1_b'});
N('c1_b',{img:'ato01_alerta',snd:'alert',fx:{flicker:1},t:['Poucos minutos depois, todos os celulares apitam ao mesmo tempo.','ALERTA DE EMERGÊNCIA — “Permaneçam em locais seguros. Evitem deslocamentos. Aguardem novas orientações.”','A:Não diz o que é. Alerta de verdade costuma dizer.','As luzes piscam. Os freios gritam. Uma mulher grita no último vagão.','O maquinista tenta falar. A voz vira interferência.'],go:'c1_c'});
N('c1_c',{img:'ato01_silhueta',snd:'knock',fx:{shake:1,dark:.3},t:['O trem para de uma vez e joga Anny entre os bancos. Por alguns segundos, só silêncio.','Então alguma coisa começa a bater contra as portas.','Ela tenta se levantar, desorientada.','K:Anny. Olha para mim. A gente precisa sair deste vagão.','A:O que está acontecendo?','K:Eu não sei. Fica atrás de mim.','A:Eu te conheci há dez minutos.','K:Depois você decide se confia.'],do:{sanidade:-6},
go:'c1_senhora'});
N('c1_senhora',{img:'ato01_senhora',snd:'growl',fx:{shake:1},custom:'look',max:2,t:['De pé outra vez. No meio do corredor, uma senhora caiu, e alguma coisa vem atrás dela. Há tempo para olhar duas coisas antes de agir.'],
pts:[{x:47,y:64,name:'A senhora',obj:'Caída no corredor',t:['Ela estende a mão na direção deles. Não grita o nome de ninguém: viaja sozinha.','A:Ela não consegue levantar sem ajuda.'],eff:{sanidade:-3,percepcao:4}},
{x:48,y:55,name:'A criatura',obj:'Entre os bancos',t:['Parece uma pessoa. Os braços são longos demais para o jeito como se mexe, e os olhos não têm cor.','K:Não chega perto. A gente não sabe o que é isso.'],eff:{sanidade:-5,percepcao:8,perigo:-3}},
{x:50,y:46,name:'A porta do fundo',obj:'Fim do vagão',t:['Fechada. Os passageiros se apertam nos bancos entre ela e a criatura.','K:Se todos correrem para lá ao mesmo tempo, ninguém passa.'],eff:{percepcao:5}},
{x:91,y:46,name:'A janela da direita',obj:'Plataforma',t:['O trem parou ao lado de uma plataforma vazia. O vidro já está trincado.','A:Dá para descer por fora. Se a cabine do maquinista abrir.'],eff:{percepcao:6}},
{x:9,y:46,name:'A janela da esquerda',obj:'A cidade',t:['O céu sobre os prédios está vermelho e há fumaça entre eles.','A:Não é só o nosso vagão.'],eff:{sanidade:-4,percepcao:6}}],
ch:[{t:'Tirar Anny dali imediatamente',info:'Rápido e seguro para os dois',do:{confAnny:6,min:3,f:'protegeu_anny'},go:'c1_d1'},
{t:'Ajudar outros passageiros primeiro',info:'Custa tempo e energia',do:{energia:-15,saude:-8,min:15,confAnny:-3,reputacao:12,sanidade:4,f:'ajudou_passageiros',doc:'alerta'},go:'c1_d2'},
{t:'Procurar uma saída alternativa',info:'Pela cabine do maquinista',do:{energia:-6,min:8,inv:{lanterna:1,pilhas:2},f:'saida_cabine'},go:'c1_d3'}]});
N('c1_d1',{img:'ato01_kael_ajuda_anny',t:['Kael puxa Anny antes que o corredor vire um muro de gente.','A:Aquela senhora... ela estava pedindo ajuda.','K:Se a gente parasse, não saía.'],go:'c1_fuga'});
N('c1_d2',{img:I('01_trem_parado'),t:['Kael puxa a senhora para trás dos bancos e força a porta. Ela passa primeiro, depois mais duas pessoas. O maquinista entrega um bilhete amassado antes de correr.','A:Você salvou aquela gente.','K:Só abri uma porta.','A:Você nem conhecia aquelas pessoas.','K:Também não conhecia você.','Um passageiro agradece e desaparece na névoa.'],go:'c1_fuga'});
N('c1_d3',{img:I('01_trem_parado'),t:['A cabine está vazia e o painel pisca.','A:Cabine de trem costuma ter lanterna de emergência. Olha embaixo do painel.','K:Como você sabe?','A:Passei a viagem lendo os adesivos.','A lanterna está lá.'],go:'c1_fuga'});
N('c1_fuga',{who:'A',snd:'alarm',fx:{rain:1},t:[],
ch:[{t:'Correr sem olhar para trás',info:'Poupa energia e chama menos atenção',do:{energia:-4,perigo:-4,confAnny:2},go:'c1_e'},
{t:'Pegar a mochila caída no chão',info:'Água e comida · custa fôlego',do:{inv:{agua:2,barras:2},energia:-10,saude:-4,min:2},go:'c1_e'}]});
N('c1_e',{img:I('01_cidade_colapso'),snd:'alarm',fx:{rain:1,red:.2},t:['A estação está parcialmente destruída. Carros abandonados, alarmes distantes, nenhuma energia.','Ao longe, uma figura humana anda de um jeito errado: para, inclina a cabeça, anda de novo.','A:Espera. Ela só virou a cabeça quando aquele alarme tocou. Ela segue o som.','K:Como você viu isso?','A:Você olha as portas. Eu olho o que se repete.'],ch:[
{t:'Revistar a lanchonete da estação',info:'Comida e água · pode fazer barulho',risk:{base:75,noise:6},ok:{do:{inv:{biscoitos:3,agua:3,barras:2},min:10},go:'c1_f'},no:{do:{inv:{biscoitos:1,agua:1},saude:-10,sanidade:-6,min:15},go:'c1_f'}},
{t:'Revistar o balcão de informações',info:'Mapa e pilhas',do:{inv:{mapa:1,pilhas:2,agua:1},min:8},go:'c1_f'},
{t:'Seguir direto, sem parar',info:'Poupa energia',do:{energia:4,perigo:-5,confAnny:2},go:'c1_f'}]});
N('c1_f',{img:I('02_predio'),fx:{rain:1,fog:1},t:['Três quadras depois, um prédio residencial com a porta entreaberta.','A:Parece vazio.','K:“Parece” vai ter que servir esta noite.','A:Eu não te conheço, Kael.','K:Nem eu conheço você. Mas a porta tranca por dentro.','A:Só esta noite, então.'],go:'c2_a'});

/* Capítulo 2 */
N('c2_a',{img:I('02_sala'),do:{diary:'Primeiro abrigo: apartamento no terceiro andar.',inv:{enlatados:6,agua:6,curativos:3}},t:['Terceiro andar. Dois quartos, cozinha, banheiro, sala e varanda.','Dois desconhecidos e um teto. Kael fica com o sofá, de frente para a porta.','A:A gente vai ficar aqui até tudo voltar ao normal?','K:Até dar para sair com segurança. Aqui temos um teto, alguma comida e uma porta que fecha.'],go:'c2_hub'});
N('c2_hub',{img:I('02_sala'),hub:{id:'ap',points:4,next:'c2_fim',label:'Escurecer e descansar'},t:['A luz ainda funciona. A água também. O que fazer antes de anoitecer?'],ch:[
{t:'Vasculhar a cozinha',once:1,do:{inv:{enlatados:5,biscoitos:4,pereciveis:3},min:30,energia:-5},say:'Latas no fundo do armário e coisas na geladeira que não vão durar.'},
{t:'Encher garrafas no banheiro',once:1,img:I('02_cozinha'),do:{inv:{agua:10},min:25},say:'Kael enche tudo que tem tampa. A água ainda corre limpa.'},
{t:'Procurar nos quartos',once:1,img:I('02_quarto'),do:{inv:{lanterna:1,pilhas:6,analgesicos:3,antisseptico:2},min:30,energia:-5},say:'Numa gaveta: pilhas, remédios e uma lanterna.'},
{t:'Observar a rua da varanda',once:1,img:I('02_varanda'),do:{sanidade:-4,perigo:-4,f:'observou_rua',diary:'Na rua, pessoas andam sem rumo e viram a cabeça para qualquer barulho.'},say:'A:Eles não se olham. Mas viram todos juntos quando um alarme toca.'},
{t:'Reforçar porta e janelas',once:1,do:{seguranca:30,energia:-15,min:60,f:'reforcou'},say:'Armário contra a porta, lençóis nas janelas.'},
{t:'Mexer no rádio',once:1,img:I('02_radio'),do:{inv:{radio:1},doc:'radio',min:20},say:'Entre chiados: “...evitem a ala de pesquisa da penitenciária...”'}]});
N('c2_fim',{img:'ato02_jantar',who:'A',title:'O primeiro jantar',do:{hour:18},custom:'look',max:2,t:['Anny liga o fogo enquanto ainda há gás. Kael fica na janela. Dois pratos na bancada: dá para reparar em duas coisas antes de servir.'],
pts:[{x:72,y:27,name:'A geladeira',obj:'Fotos e bilhetes',t:['Uma foto presa por um ímã, um bilhete com a lista da semana.','A:Alguém pretendia voltar para casa hoje.'],eff:{sanidade:-4,percepcao:5}},
{x:19,y:25,name:'Kael na janela',obj:'Vigiando a rua',t:['Ele encosta dois dedos no vidro e conta alguma coisa em silêncio.','A:Está contando as luzes. Eu também contaria.'],eff:{confAnny:4,percepcao:3}},
{x:33,y:56,name:'A lata aberta',obj:'Na bancada',t:['Uma lata para duas pessoas. Anny olha o armário e faz a conta.','A:Se for assim todo dia, a comida acaba antes do mês. A média engana se a gente só olhar o primeiro jantar.'],eff:{percepcao:7}},
{x:90,y:28,name:'A luz vermelha',obj:'No micro-ondas',t:['O visor pisca em vermelho desde que a energia oscilou. O relógio dele voltou para zero.','A:A luz já falhou uma vez. Vai falhar de novo.'],eff:{percepcao:4}},
{x:41,y:87,name:'A sacola de compras',obj:'No chão',t:['As compras ficaram na sacola, sem tempo de serem guardadas.','Anny acha mais duas coisas que ainda servem.'],eff:{inv:{enlatados:2},sanidade:-2}}],
ch:[{t:'Dividir em partes iguais',info:'Os dois comem bem',do:{alim:8,energia:30,confAnny:3},go:'c2_fim2'},
{t:'Servir a porção maior para Kael',info:'Ele vai ficar acordado',do:{alim:4,energia:28,confAnny:6},go:'c2_fim2'},
{t:'Guardar metade para amanhã',info:'Pensar na média do mês',do:{alim:2,energia:20,inv:{enlatados:2},percepcao:4},go:'c2_fim2'}]});
N('c2_fim2',{img:'ato02_mesa',who:'A',t:['Kael puxa a cadeira. Anny serve o prato dele antes do dela.','K:Fazia tempo que alguém não cozinhava para mim.','A:É lata esquentada. Não se emociona.','Por um minuto, parece uma noite comum. Depois os dois olham para a janela ao mesmo tempo.','A:Então. A gente não se conhece. Sobre o que se fala?'],ch:[
{t:'Perguntar sobre o quartel',do:{confAnny:4,percepcao:2},go:'c2_q'},
{t:'Contar sobre a faculdade',do:{confAnny:4,sanidade:4},go:'c2_fac'},
{t:'Comer em silêncio',info:'Cada um com os próprios pensamentos',do:{energia:4},go:'c2_sil'}]});
N('c2_q',{img:'ato02_mesa',who:'A',t:['A:No quartel te ensinaram a ficar calmo assim?','K:Ensinaram a parecer. É diferente.','A:Bom saber que não sou só eu.','Depois de um tempo, os dois olham para a rua vazia.','A:Se amanhã passar um ônibus, cada um volta para a sua casa.','K:Combinado.','Desde que chegaram, não passou nenhum.'],go:'c2_noite'});
N('c2_fac',{img:'ato02_mesa',who:'A',t:['A:Estatística. Antes que pergunte: não, eu não sei o número da loteria.','K:E o que você sabe?','A:Que um dia estranho não faz uma tendência. Preciso ver o de amanhã.','Depois de um tempo, os dois olham para a rua vazia.','A:Se amanhã passar um ônibus, cada um volta para a sua casa.','K:Combinado.','Desde que chegaram, não passou nenhum.'],go:'c2_noite'});
N('c2_sil',{img:'ato02_mesa',who:'A',t:['Só o barulho das colheres. Nenhum dos dois sabe se o silêncio é estranho ou confortável.','Depois de um tempo, os dois olham para a rua vazia.','A:Se amanhã passar um ônibus, cada um volta para a sua casa.','K:Combinado.','Desde que chegaram, não passou nenhum.'],go:'c2_noite'});
N('c2_noite',{img:'ato02_primeira_noite',snd:'wind',title:'A primeira noite',do:{hour:22},custom:'look',max:2,t:['Anny apaga antes de tirar o moletom. Kael puxa a poltrona para onde vê a cama e a varanda. Uma noite inteira cabe em poucas coisas: escolha duas para olhar.'],
pts:[{x:40,y:56,name:'Anny dormindo',obj:'Na cama',t:['Ela dorme encolhida, com a mão perto do rosto. De vez em quando franze a testa.','K:Doze horas atrás eu não sabia que ela existia.'],eff:{confAnny:4,sanidade:4}},
{x:74,y:33,name:'A varanda',obj:'A cidade à noite',t:['A porta não fecha direito. Lá embaixo há focos de incêndio, e menos janelas acesas a cada hora.','K:Ninguém está apagando.'],eff:{percepcao:6,sanidade:-3}},
{x:9,y:18,name:'O relógio',obj:'Na parede',t:['O ponteiro anda. Nenhuma sirene passa há muito tempo.','K:No quartel, silêncio desse tamanho era sinal de que alguma coisa tinha dado errado.'],eff:{percepcao:5,seguranca:4}},
{x:31,y:65,name:'Os fones',obj:'Na mesinha',t:['Ao lado dos fones, o chá esfriou sem ninguém tocar.','K:Ela fez chá para os dois. Esqueceu o dela.'],eff:{sanidade:5,confAnny:2}},
{x:46,y:68,name:'O caderno',obj:'Fechado, na mesinha',t:['O elástico está no lugar. Na capa, a marca de quem abre muitas vezes por dia.','Kael não precisa abrir para saber que ela anota o que os outros deixam passar.'],eff:{percepcao:4}}],
ch:[{t:'Ficar de vigia a noite toda',info:'Mais segurança, menos energia',do:{energia:-14,seguranca:10,diary:'Primeira noite. Fiquei de vigia.'},go:'c3_d1'},
{t:'Acordar Anny para revezar',info:'Dividir o peso',do:{energia:6,confAnny:5,sanidade:-2,diary:'Primeira noite. Dividimos a vigia.'},go:'c3_d1'},
{t:'Abrir o caderno dela',info:'Ela pode notar',do:{percepcao:8,confAnny:-7,f:'leu_caderno'},go:'c3_d1'}]});

/* Capítulo 3: um mês */
const acts=[
{t:'Organizar o inventário e procurar sobras',do:{inv:{biscoitos:2,enlatados:1},energia:-6},say:'Atrás de gavetas e prateleiras altas ainda havia alguma coisa.'},
{t:'Descansar',do:{energia:22,sanidade:4},say:'Uma hora de olhos fechados, um de cada vez.'},
{t:'Conversar com Anny',do:{confAnny:8,sanidade:7},say:'A:Conta alguma coisa de antes. Eu só sei o seu nome e que você dorme pouco.'},
{t:'Cuidar dos ferimentos',if:s=>s.saude<95&&s.inv.curativos,do:{inv:{curativos:-1},saude:14},say:'Curativo trocado, sem pressa.'},
{t:'Reforçar a porta',if:s=>s.seguranca<85,do:{seguranca:14,energia:-10},say:'Mais uma tábua.'},
{t:'Recolher água da chuva na varanda',img:'ato02_varanda',do:{inv:{agua:4},energia:-7},say:'Baldes na varanda. A chuva ajuda, por enquanto.'}];
const papo={
c3_d1:['A:Eu só sei o seu nome e que você dorme pouco. Conta mais alguma coisa.','K:Eu estava de folga. Ia para casa sem avisar ninguém.','A:Eu ia chegar para o jantar.'],
c3_d4:['A:Você tem medo do escuro?','K:Do escuro, não. De não ouvir o que vem nele.','A:Então eu fico de ouvido enquanto você descansa.'],
c3_d8:['A:Se você pudesse comer qualquer coisa agora, o que seria?','K:Pão quente.','A:Só isso?','K:Com manteiga.'],
c3_d13:['A:Desculpa por ontem. A briga não era pela lata.','K:Eu sei.','A:Então da próxima vez me pergunta antes de decidir.','K:Pergunto.'],
c3_d18:['A:O que você faz quando isso acabar?','K:Volto para casa e aviso que estou chegando.','A:Isso é bem específico.','K:Eu não avisei.'],
c3_d23:['A:(Baixo) Se ela entrar, qual é o plano?','K:Você sai primeiro.','A:Plano ruim. Saímos os dois.','K:Os dois.']};
const hub=(id,img,title,text,next,extra,fx)=>N(id,{img,fx,title,hub:{id,points:2,next,label:'Avançar o tempo'},t:text,ch:[...(extra||[]),...acts.map(c=>c.t==='Conversar com Anny'?{...c,say:papo[id]}:c)]});
hub('c3_d1','ato02_sala','Dias 1 a 3',['O celular não tem sinal. O rádio transmite alertas pela metade.','K:Primeiro a gente conta o que tem. Depois a gente decide.'],'c3_d1r',[{t:'Sintonizar o rádio',once:1,do:{sanidade:-2,doc:'radio'},say:'“...não há previsão de resgate...”'}]);
N('c3_d1r',{img:'ato02_cozinha',ration:{days:3,go:'c3_d4'},t:['Quanto comer e beber nos próximos três dias?']});
hub('c3_d4','ato03_sala_velas','Dias 4 a 7',['A energia acaba e não volta. As ruas ficam quietas. À noite, gritos distantes.','A:Quantas pilhas a gente tem? Fala a verdade.','K:Menos do que eu queria. A gente só acende quando precisar.'],'c3_d4l',[],{flicker:1,dark:.15});
N('c3_d4l',{img:'ato03_corredor_escuro',snd:'steps',t:['Algo cai no corredor do prédio. Depois, passos arrastados.'],ch:[
{t:'Acender a lanterna e olhar',info:'Gasta 2 pilhas',if:s=>s.inv.lanterna&&(s.inv.pilhas||0)>=2,do:{inv:{pilhas:-2},sanidade:-4,perigo:-5},go:'c3_d4r'},
{t:'Ficar no escuro, sem um som',do:{sanidade:-9,confAnny:2},go:'c3_d4r'}]});
N('c3_d4r',{img:'ato03_sala_velas',ration:{days:4,go:'c3_c1'},t:['Velas acesas. Como racionar até o dia 8?']});
N('c3_c1',{img:'ato02_radio',chal:'racao',t:['A:Chega de chute. Perdi a prova, não perdi a matéria. Anotei tudo o que a gente comeu. Faz a conta comigo.'],go:'c3_d8'});
hub('c3_d8','ato02_varanda','Dias 8 a 12',['A comida começa a sumir depressa. Anny passa horas olhando a rua.','A:Não são só pessoas perdidas, Kael. Eles estão mudando.','K:Mudando como?','A:No começo, todos viravam para o alarme. Agora alguns olham para as janelas.'],'c3_viz',[],{fog:1});
N('c3_viz',{img:'ato02_varanda',t:['Na janela do prédio vizinho, uma moça ruiva levanta um caderno escrito: “ÁGUA?”','L:Meu nome é Lia. Eu anoto os horários deles. Por favor.'],do:{meet:'L'},ch:[
{t:'Passar água por uma corda',if:s=>(s.inv.agua||0)>=2,do:{inv:{agua:-2},confAnny:5,reputacao:10,sanidade:6,f:['ajudou_sobrevivente','conhece_lia']},go:'c3_viz_s'},
{t:'Responder, sem dar nada',do:{f:'conhece_lia',confAnny:-2},go:'c3_viz_q'},
{t:'Ficar escondido',do:{sanidade:-7,confAnny:-6},go:'c3_viz_n'}]});
N('c3_viz_s',{img:'ato02_varanda',t:['L:Eles andam menos de madrugada. Anotei doze noites.','Ela copia a tabela numa folha e manda pela corda.'],go:'c3_d8r'});
N('c3_viz_q',{img:'ato02_varanda',t:['L:Tudo bem. Também não sei se confiaria.'],go:'c3_d8r'});
N('c3_viz_n',{img:'ato02_sala',t:['A moça espera com o caderno erguido até escurecer.','A:A gente fingiu que não viu.'],go:'c3_d8r'});
N('c3_d8r',{img:'ato02_cozinha',ration:{days:5,go:'c3_d13'},t:['Como racionar até o dia 13?']});
hub('c3_d13','ato03_sala_velas','Dias 13 a 17',['Pesadelos. Discussões por uma lata. O mesmo cômodo, os mesmos ruídos.','A:Você não pode decidir tudo sozinho.','K:Alguém tem que decidir.','A:Então decidimos os dois.'],'c3_15',[],{dark:.25});
N('c3_15',{img:'ato02_quarto',fx:{dark:.3},title:'Dia 15',t:['Anny está sentada no chão, observando a cidade pela janela.','A:Você acha que ainda existe algum lugar normal?','K:Deve existir.','A:Você fala isso porque acredita ou porque não quer que eu tenha medo?','Kael fica em silêncio.','K:Talvez pelos dois motivos.'],ch:[
{t:'“Eu também tenho medo.”',do:{confAnny:10,sanidade:6,f:'vulneravel'},go:'c3_15r'},
{t:'“Vai dar certo. Deixa comigo.”',do:{confAnny:-5,sanidade:2},go:'c3_15r'},
{t:'“O que você acha que a gente deve fazer?”',do:{confAnny:8,f:'ouviu_anny'},go:'c3_15r'}]});
N('c3_15r',{img:'ato03_sala_velas',ration:{days:5,go:'c3_d18'},t:['Como racionar até o dia 18?']});
hub('c3_d18','ato02_cozinha','Dias 18 a 22',['A torneira tosse, solta ar e para. Agora só existe a água guardada.','O rádio repete: há uma comunidade de sobreviventes ao norte, com muros e luz.'],'c3_d18r',[{t:'Anotar a transmissão',once:1,do:{f:'ouviu_comunidade',diary:'Rádio fala em uma comunidade com muros e luz.'},say:'A:Muros e luz. Ou uma armadilha bem iluminada.'}],{dark:.3});
N('c3_d18r',{img:'ato03_sala_velas',ration:{days:5,go:'c3_d23'},t:['Sem água na torneira. Como racionar até o dia 23?']});
hub('c3_d23','ato02_corredor','Dias 23 a 27',['Uma das criaturas entrou no prédio. Passos no corredor, porta por porta.','A:Ela está experimentando as maçanetas.'],'c3_cri',[],{red:.15,dark:.3});
N('c3_cri',{img:'ato03_corredor_escuro',snd:'growl',t:['Os passos param no andar.'],ch:[
{t:'Permanecer escondido',do:{sanidade:-8},go:'c3_cri2'},
{t:'Investigar o corredor',info:'Há uma porta aberta no fim',risk:{base:65,dark:1,use:[['reforcou',5,'Porta reforçada']]},ok:{do:{inv:{enlatados:4,agua:4,ferramentas:1},confAnny:3},go:'c3_cri2'},no:{do:{saude:-18,sanidade:-10,infeccao:8},go:'c3_cri2'}},
{t:'Preparar a saída',do:{energia:-8,f:'preparou_saida',inv:{mochila:1}},go:'c3_cri2'}]});
N('c3_cri2',{img:'ato02_sala',ration:{days:5,go:'c3_banho'},t:['Últimos dias. Quanto consumir?']});
N('c3_30',{img:'ato03_porta_pressionada',snd:'knock',fx:{dark:.45,shake:1},title:'Dia 30',do:{hour:3,day:30,diary:'Dia 30. O apartamento deixou de ser seguro.'},t:['Madrugada. Passos no corredor.','Algo arrasta as unhas pela porta. A maçaneta começa a se mover.','A:Kael... isso não é uma pessoa.','Kael junta as mochilas e o que restou. Os dois esperam o silêncio.'],go:'c3_30b'});
N('c3_30b',{img:'ato03_mochilas',t:['No quarto, Kael dobra o que cabe na mala e deixa o resto. Ele faz isso como quem já fez muitas vezes.','A:Você treinou para isso?','K:Para fazer mala depressa. Para isto, não.'],do:{confAnny:4},go:'c3_casaco'});
N('c3_casaco',{img:'ato03_casaco',who:'A',title:'O que levar',custom:'look',max:2,t:['Anny separa uma blusa. Kael estende um casaco que achou no armário. “Lá fora faz frio.” Antes de fechar a mala, dá para olhar duas coisas pela última vez.'],
pts:[{x:56,y:62,name:'O casaco',obj:'Na mão de Kael',t:['É grande demais para ela. Ele segura pela gola e espera, sem empurrar.','A:Há um mês ele só dizia para eu ficar atrás dele. Agora pergunta se eu vou passar frio.'],eff:{confAnny:5,sanidade:3}},
{x:9,y:18,name:'O relógio',obj:'Na parede',t:['O relógio continua funcionando para uma casa que vai ficar vazia.','A:Trinta dias. Cheguei achando que era uma noite.'],eff:{sanidade:-3,percepcao:4}},
{x:73,y:31,name:'A varanda',obj:'A cidade',t:['Os focos de incêndio agora estão mais perto. Quase nenhuma janela acesa.','A:Na primeira noite eram muitas. Dá para ver a tendência sem precisar contar.'],eff:{percepcao:7,sanidade:-3}},
{x:59,y:76,name:'O copo d’água',obj:'Sobre as roupas',t:['Meio copo. Anny divide em dois goles e oferece o primeiro a ele.','K:Bebe você.','A:Metade cada um.'],eff:{hidr:4,confAnny:3}},
{x:76,y:91,name:'O livro aberto',obj:'No chão',t:['Não é dela. Alguém parou no meio de um capítulo.','A:Pesa demais para levar. Marco a página mesmo assim.'],eff:{sanidade:6}}],
ch:[{t:'Aceitar o casaco',info:'Protege do frio',do:{confAnny:6,saude:5,diary:'Saí do apartamento com o casaco que Kael achou.'},go:'c4_a'},
{t:'“Fica com você. Você vai na frente.”',info:'Cuidar dele também',do:{confAnny:4,sanidade:4},go:'c4_a'},
{t:'Cortar uma camisa em ataduras',info:'Pensar nos ferimentos',do:{inv:{curativos:2},energia:-5,percepcao:3},go:'c4_a'}]});
})();

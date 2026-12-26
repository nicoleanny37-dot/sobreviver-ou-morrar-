(function(){const N=G.add,C=G.chapter;
C(4,'A estrada dos esquecidos','Cidade e rodovia','c4_a');C(5,'A busca','Farmácia e supermercado','c5_a');
N('c4_a',{img:'ato01_cidade_colapso',fx:{rain:1,fog:1},do:{hour:4},t:['Eles descem sem acender nada. Na rua, um sedã ainda com combustível.'],ch:[
{t:'Procurar as chaves na portaria',info:'Silencioso, demora',risk:{base:80,dark:1,time:20},ok:{do:{inv:{chaves:1,combustivel:2},min:20},go:'c4_b'},no:{do:{inv:{chaves:1,combustivel:1},saude:-10,perigo:8,min:40},go:'c4_b'}},
{t:'Revistar o carro do lado primeiro',info:'Mais suprimentos, mais barulho',risk:{base:65,noise:10},ok:{do:{inv:{chaves:1,combustivel:2,agua:3,enlatados:2}},go:'c4_b'},no:{do:{inv:{chaves:1,combustivel:1},saude:-14,sanidade:-8},go:'c4_b'}}]});
N('c4_b',{img:'ato04_mapa_cidade',chal:'rota',t:['O motor pega. No rádio, motoristas trocam relatos das três saídas da cidade.','A:Antes de acelerar, olha os números.'],go:'c4_horda'});
N('c4_horda',{img:'ato04_horda_cidade',snd:'growl',fx:{rain:1,shake:1},t:['Três ruas adiante, elas saem da névoa. Dezenas, correndo, e uma muito maior atrás.','A:Não para. Se parar, elas cercam.','Kael joga o carro entre os veículos abandonados até a última luz da cidade sumir no retrovisor.'],go:'c4_c'});
N('c4_c',{img:'ato04_carro_noite',snd:'train',fx:{rain:1},t:['Estrada escura. Uma pessoa caída no acostamento. Kael reduz.','A:Para o carro. Tem alguém ali.','K:A gente não sabe se essa pessoa está viva.','A:E se estiver?'],go:'c4_d'});
N('c4_d',{img:'ato04_primeiro_encontro',snd:'growl',fx:{red:.2},do:{sanidade:-10,meet:[]},t:['Anny se aproxima. O corpo se move aos trancos, como se aprendesse a usar os braços.','É o primeiro encontro de perto com uma criatura.'],ch:[
{t:'Puxar Anny de volta ao carro',risk:{base:80},ok:{do:{confAnny:2},go:'c4_salva'},no:{do:{saude:-16,infeccao:10,energia:-10},go:'c4_salva'}},
{t:'Observar antes de agir',risk:{base:65,use:[['observou_rua',12,'Você já observou o comportamento delas']]},ok:{do:{f:'conhece_reacao',perigo:-8,diary:'A criatura localiza pelo som. Parada e em silêncio, Anny passou despercebida.'},go:'c4_salva'},no:{do:{saude:-18,infeccao:14,sanidade:-6},go:'c4_salva'}},
{t:'Tentar ajudar a pessoa',risk:{base:35},ok:{do:{confAnny:6,sanidade:-4,doc:'bilhete',f:'tentou_ajudar'},go:'c4_salva'},no:{do:{saude:-24,infeccao:22,confAnny:-4},go:'c4_salva'}},
{t:'Desviar por outra rota',info:'Gasta combustível',do:{inv:{combustivel:-1},confAnny:-5,min:40},go:'c4_salva'}]});
N('c4_salva',{img:'ato04_rua_carros',snd:'alarm',fx:{red:.3,shake:1},do:{confAnny:10},t:['Outra criatura sai de trás do caminhão e agarra a mochila de Kael. Ele não a viu chegar.','Anny não tem como lutar. Tem o que anotou: elas seguem o som.','Ela atravessa o braço pela janela de um carro e afunda a mão na buzina, três fileiras adiante. A criatura solta Kael e vai.','K:Você me tirou de lá.','A:Surpreso?','K:Um pouco. Obrigado.'],go:'c4_e'});
N('c4_e',{img:'ato04_carro_noite',fx:{rain:1,fog:1},t:['Pelo retrovisor, outras surgem na névoa.','K:Não é só a nossa cidade.','A:Então não tem pra onde voltar.','K:Tem pra onde ir. A gente descobre onde.'],do:{diary:'O colapso não está limitado à cidade.'},go:'c5_a'});

/* Capítulo 5 */
N('c5_a',{img:'ato05_farmacia_fachada',do:{hour:9,days:1},t:['A comida está no fim, e o combustível também. Na próxima cidade há uma farmácia.'],go:'c5_far'});
N('c5_far',{img:'ato05_farmacia_interior',snd:'wind',t:['A farmácia está meio saqueada. Do depósito vem uma respiração estranha.','Quanto tempo ficar?'],loot:{place:'farmácia',next:'c5_reg',encounter:'c5_fe',strategies:[
{n:'Busca rápida',min:10,risk:15,get:{curativos:3,antisseptico:1,analgesicos:1}},
{n:'Busca moderada',min:25,risk:35,get:{curativos:5,antisseptico:2,analgesicos:3,kit:1}},
{n:'Exploração completa',min:45,risk:65,get:{curativos:8,antisseptico:4,analgesicos:5,kit:2,mochila:1}}]}});
N('c5_fe',{img:'ato05_farmacia_interior',snd:'growl',fx:{red:.3},t:['A porta do depósito abre. Um homem de jaleco, olhos opacos, repete um nome.'],ch:[
{t:'Trancar a porta do depósito',risk:{base:70,use:[['ferramentas',12]]},ok:{do:{},go:'c5_reg'},no:{do:{saude:-14,infeccao:12},go:'c5_reg'}},
{t:'Sair derrubando prateleiras',do:{energia:-14,perigo:6,inv:{curativos:-2}},go:'c5_reg'}]});
N('c5_reg',{img:'ato05_farmacia_interior',do:{doc:'ficha',inv:{agua:2}},t:s=>['Atrás do balcão, fichas de pacientes com sintomas desconhecidos, datadas de antes do colapso.'].concat(s.f.suspeita?['A:Onze dias antes do alerta. Então era isso que o espelho estava me dizendo.'].concat(s.f.contou_suspeita?['K:Você tinha razão. Começou muito antes do trem.']:['A:(Eu devia contar ao Kael. Ainda não.)']):['A:Onze dias antes do alerta. Alguém sabia.']),go:'c5_mer'});
N('c5_mer',{img:'ato05_mercado_alimentos',t:['O supermercado. Prateleiras vazias, pegadas recentes. Alguém passou por aqui.','Três jeitos de procurar. Cada um com seu tempo e seu risco.'],loot:{place:'supermercado',next:'c5_mer2',encounter:'c5_me',strategies:[
{n:'Busca rápida',min:10,risk:15,get:{enlatados:3,agua:2}},
{n:'Busca moderada',min:25,risk:35,get:{enlatados:4,biscoitos:2,agua:4,pilhas:2}},
{n:'Exploração completa',min:45,risk:65,get:{enlatados:6,biscoitos:2,barras:2,agua:7,pilhas:4,lanterna:1}}]}});
N('c5_me',{img:'ato05_mercado_saqueado',snd:'steps',fx:{red:.2},t:['Passos entre as gôndolas. Um rapaz com um estilingue aponta para Kael.','D:Calma! Eu sou gente. Mais ou menos inteiro, mas gente.','D:Davi. Conserto qualquer coisa com motor.'],do:{meet:'D'},ch:[
{t:'Dividir a comida com ele',do:{inv:{enlatados:-2},confDavi:30,reputacao:8,f:'conheceu_davi'},go:'c5_mer2'},
{t:'Pedir que ajude com o carro',do:{confDavi:12,inv:{pecas:2},f:'conheceu_davi'},go:'c5_mer2'},
{t:'Mandar ele se afastar',do:{confDavi:-20,confAnny:-4},go:'c5_mer2'}]});
N('c5_mer2',{img:'ato05_deposito',t:['No fundo, o depósito revirado. Entre as caixas, duas jaquetas e roupas limpas. O moletom rasgado e o uniforme ficam para trás.','É hora de sair antes que o barulho junte companhia.'],go:'c5_arm'});
N('c5_arm',{img:'ato05_loja_armas',snd:'steps',t:['Ao lado, uma loja de caça arrombada. Kael para na porta e conta saídas, vidro no chão e marcas recentes.','K:Um disparo chama tudo num raio de quarteirões.','A:Então o risco não é só ficar sem defesa. É o que vem depois de usar.'],ch:[
{t:'Levar só ferramentas e pilhas',info:'Sem barulho',do:{inv:{ferramentas:1,pilhas:4},confAnny:4},go:'c5_pos'},
{t:'Kael recolhe uma arma, para emergência',info:'Mais segurança, mais tensão',do:{seguranca:10,perigo:6,f:'arma'},go:'c5_pos'},
{t:'Não entrar',do:{perigo:-4},go:'c5_pos'}]});
N('c5_pos',{img:'ato05_posto',fx:{fog:1},t:['Um posto de combustível. Um bilhete preso na bomba fala de uma comunidade numa antiga penitenciária.','No rádio do caixa, uma voz calma repete as coordenadas do presídio.'],do:{doc:'bilhete',f:'ouviu_comunidade'},ch:[
{t:'Abastecer com calma',risk:{base:75,noise:6},ok:{do:{inv:{combustivel:3}},go:'c5_sob'},no:{do:{inv:{combustivel:1},saude:-12},go:'c5_sob'}},
{t:'Pegar um galão e sair',do:{inv:{combustivel:1}},go:'c5_sob'}]});
N('c5_sob',{img:'ato05_abrigo_estrada',fx:{rain:1},t:['Na estrada, uma mulher de gorro faz sinal. Atrás dela, um homem mais velho, ferido no braço.','“Tem abrigo no complexo penitenciário. Eu sei o caminho”, diz o homem.','A:Ele olha demais para as nossas mochilas. Ou só está com fome.'],ch:[
{t:'Dar uma carona',do:{inv:{combustivel:-1},sob:1,f:['ajudou_sobrevivente','carona'],reputacao:8},go:'c5_fim'},
{t:'Compartilhar suprimentos',do:{inv:{enlatados:-2,agua:-2},reputacao:12,f:'ajudou_sobrevivente'},go:'c5_fim'},
{t:'Só perguntar o caminho',do:{inv:{mapa:1}},go:'c5_fim'},
{t:'Seguir sem parar',do:{confAnny:-6,sanidade:-5},go:'c5_fim'}]});
N('c5_fim',{img:'ato05_cabana',fx:{fog:1},t:['Três dias de estrada entre árvores e neblina, desviando de grupos cada vez maiores. À noite, uma cabana com as janelas pregadas.','A:No trem eu não te daria nem meu número.','K:E agora?','A:Agora eu deixo você ficar com o primeiro turno.'],do:{days:3,confAnny:5,alim:-8,hidr:-8,energia:-6},go:'c6_a'});
})();

/* Capítulo 3 · A última água: banho, lembranças, espelho e conversa */
(function(){const N=G.add;
G.DOCS.suspeita=['Linha do tempo de Anny','No trem, o alerta chegou antes do primeiro grito. Alguém sabia que algo tinha começado e não disse o que era.',false];

N('c3_banho',{img:'ato02_sala',who:'A',title:'A última água',snd:'wind',fx:{rain:1},do:{hour:20,diary:'Choveu forte. O chuveiro voltou por alguns minutos.'},t:[
'Chove como não chovia desde o trem. A caixa d’água do telhado enche e os canos voltam a bater dentro da parede.',
'K:Não vai durar. Vai você primeiro.','A:E você?','K:Eu fico do lado de cá. Se ouvir qualquer coisa, eu chamo.','Anny tranca a porta do banheiro. Pela primeira vez em semanas, ninguém está olhando.'],go:'c3_banho_agua'});

N('c3_banho_agua',{img:'banho_chuveiro',who:'A',fx:{rain:1},steam:1,t:[
'A água sai fria, depois morna. O vapor apaga o vidro, a janela e, aos poucos, a cidade.',
'A:Eu reclamava do chuveiro de casa. Reclamava do horário da primeira aula. Do ônibus.',
'Com o barulho da água, não dá para ouvir os passos no corredor. Então ela ouve o resto.'],go:'c3_banho_mem'});

N('c3_banho_mem',{img:'ato03_sem_agua',who:'A',custom:'explore',t:['O que ficou espalhado pelo banheiro puxa lembranças. Escolha três.'],go:'c3_banho_esp'});
N('c3_banho_esp',{img:'ato03_sem_agua',who:'A',custom:'mirror',t:['O espelho está todo embaçado. Passe o dedo para limpar.'],go:'c3_banho_sai'});

N('c3_banho_sai',{img:'ato02_cozinha',who:'A',title:'Do outro lado da porta',snd:'steps',t:[
'Anny sai com o cabelo ainda pingando. Na cozinha, Kael abriu uma das últimas latas e dividiu em dois pratos.',
'Ele olha para ela um segundo a mais do que o normal. Não pergunta de imediato.','K:Guardei a sua parte. Está tudo bem?'],ch:[
{t:'“Não. Mas vou comer.”',do:{confAnny:4,alim:6,sanidade:4},go:'c3_banho_conf'},
{t:'Sentar ao lado dele sem responder',info:'Kael respeita o silêncio',do:{confAnny:3,sanidade:7},go:'c3_banho_conf'},
{t:'“Estou bem.”',info:'Ele percebe que não é verdade',do:{confAnny:-2,sanidade:1},go:'c3_banho_conf'}]});

N('c3_banho_conf',{img:'ato02_radio',who:'A',t:['Na sala, Kael mexe no rádio sem pressa, de costas para ela. Anny ainda pensa na ordem das coisas: o alerta veio antes do grito.','A:(Se eu disser em voz alta, vira verdade.)'],ch:[
{t:'Contar o que percebeu',info:'Confiar antes de ter certeza',do:{confAnny:8,f:['contou_suspeita','suspeita'],diary:'Contei ao Kael que o alerta chegou antes do primeiro grito.'},go:'c3_banho_contou'},
{t:'Guardar a suspeita por enquanto',info:'Juntar mais pistas sozinha',do:{percepcao:6,sanidade:-3,f:['guardou_suspeita','suspeita'],diary:'Não contei ao Kael. Ainda não.'},go:'c3_banho_guardou'}]});
N('c3_banho_contou',{img:'ato02_radio',who:'A',t:['A:O alerta tocou antes do grito. Antes de tudo.','Kael para com a mão no botão do rádio. Demora a responder.','K:No quartel, ordem de ficar no lugar vem de alguém que já viu o problema.','K:Isso não prova nada. Mas eu não vou esquecer.'],go:'c3_30'});
N('c3_banho_guardou',{img:'ato02_radio',who:'A',t:['K:Você está quieta.','A:Só estou cansada.','K:Então dorme primeiro.','Embaixo do cobertor, ela abre o caderno e escreve: 1, alerta. 2, grito. Depois, um ponto de interrogação.'],go:'c3_30'});

/* lembranças: x,y = posição do objeto na arte (%) */
G.MEM=[
{id:'frasco',x:80,y:59,obj:'Vidro de perfume',name:'Lembrar de casa',img:null,t:['O cheiro não é o mesmo, mas chega perto.','A:Minha mãe deixava um vidro assim na pia. Mandava eu não usar. Eu usava.','A:Eu não mandei mensagem quando o trem saiu. Achei que ia chegar antes do jantar.'],
 ch:[['Deixar a saudade vir',{sanidade:6},'A:Dói. Mas é a prova de que aquilo existiu.'],['Empurrar o pensamento para longe',{sanidade:-4,percepcao:2},'A:Agora não. Se eu começar, não levanto.']]},
{id:'fones',x:39,y:89,obj:'Fones de ouvido',name:'Lembrar da faculdade',img:'ato01_alerta',t:['Sem bateria há semanas. Ela ainda coloca no pescoço por hábito.','No trem, a maior preocupação do mundo era uma prova de Estatística.','A:Eu ia entregar um trabalho. Eu tinha um grupo. Eu tinha quinta-feira.'],
 ch:[['Aceitar que aquela vida talvez não volte',{sanidade:-3,percepcao:6},'A:Talvez não volte. O que eu aprendi lá, voltou comigo.'],['Prometer que vai terminar o curso',{sanidade:7},'A:Alguém ainda vai corrigir essa prova.']]},
{id:'chuveiro',x:74,y:20,obj:'Chuveiro',name:'Controlar a ansiedade',img:'ato02_corredor',t:['A água bate na nuca. De repente o som vira unhas na porta, maçaneta, passos.','A:A criatura no corredor experimentava as maçanetas. Uma por uma.'],
 ch:[['Respirar contando as gotas',{sanidade:10},'Quatro para puxar o ar. Quatro para soltar. O corredor vai embora devagar.'],['Fechar o registro e escutar',{sanidade:-5,percepcao:8},'A:Ela não estava batendo. Estava tentando abrir. Como gente abre.']]},
{id:'mochila',x:76,y:86,obj:'Mochila e caderno',name:'Investigar uma contradição',img:'ato01_alerta',t:['O caderno está dentro da mochila. Anny não precisa abrir: lembra a ordem em que anotou.','“Permaneçam em locais seguros. Aguardem novas orientações.”','A:Um alerta que não diz o perigo. E as orientações nunca vieram.'],
 ch:[['Refazer a ordem dos acontecimentos',{percepcao:12,sanidade:-3},'A:Alerta. Luzes. Freios. Grito. O grito é a quarta coisa, não a primeira.'],['Deixar para depois',{sanidade:3},'A:Depois. Hoje eu só quero ser uma pessoa tomando banho.']]},
{id:'janela',x:47,y:15,obj:'Janela pequena',name:'Olhar a cidade',img:'ato02_varanda',t:['Pelo vidro: fumaça, um alarme longe, nenhuma luz de apartamento.','A:Na estação, a mulher só virou a cabeça quando o alarme tocou.','A:Elas seguem o som. Mas seguir não é a mesma coisa que procurar.'],
 ch:[['Imaginar as pessoas que moravam ali',{sanidade:-4,percepcao:4},'A:Cada janela apagada era um jantar.'],['Desviar o olhar',{sanidade:4},'Ela vira de costas e deixa o vapor cobrir o vidro.']]},
{id:'moletom',x:25,y:83,obj:'Moletom no chão',name:'Pensar em Kael',img:'ato01_vagao_normal',t:['A manga rasgou no vagão, quando um estranho a puxou do chão.','A:Eu te conheci há dez minutos. Foi o que eu disse.','Desde então ele dorme no sofá, de frente para a porta.'],
 ch:[['Admitir que começou a confiar',{confAnny:8,sanidade:3},'A:Não sei tudo sobre ele. Sei onde ele fica quando tem barulho.'],['Lembrar que ele ainda é um desconhecido',{confAnny:-2,percepcao:4},'A:Confiar rápido também é um risco.']]}];
})();

(function(){const N=G.add,C=G.chapter;
C(6,'A prisão','Complexo penitenciário','c6_a');C(7,'O segredo subterrâneo','Laboratório','c7_a');
N('c6_a',{img:'ato06_prisao_externa',t:['Muros, torres de vigia, floresta fechada. E, diferente de todo o resto, luzes acesas.','Z:Parados. De onde vieram e o que carregam?','M:Mochilas no chão.'],do:{hour:18,meet:['Z','M']},ch:[
{t:'Dizer a verdade sobre tudo',do:{reputacao:10,confAliados:10},go:'c6_b'},
{t:'Esconder parte dos remédios',do:{reputacao:-6,f:'escondeu',confAnny:-2},go:'c6_b'},
{t:'Deixar Anny falar',do:{confAnny:6,confAliados:8,f:'ouviu_anny'},go:'c6_b'}]});
N('c6_b',{img:'ato06_patio',do:{meet:['U','H','N','B','R'],sob:7,diary:'Chegamos à prisão. Famílias, ex-detentos, médicos, mecânicos.'},t:['No pátio, uma fogueira, crianças, gente consertando caixas.','U:Aqui vive quem cumpre as regras. Ninguém sai sem autorização. Todos contribuem.','U:O setor subterrâneo é proibido. Depois do toque de recolher, ninguém anda sozinho. Infectado é isolado.','K:(Eles trocaram uma prisão por outra.)'],ch:[
{t:'Aceitar as regras',do:{confAugusto:20,seguranca:10},go:'c6_hub'},
{t:'Questionar Augusto',do:{confAugusto:-15,f:'conflito_augusto',confAnny:4,moral:4},go:'c6_hub'}]});
N('c6_hub',{img:'ato06_pavilhao',hub:{id:'pri',points:5,next:'c6_inf',label:'Ir para a enfermaria'},t:['Celas viraram dormitórios. Há tempo para conhecer a comunidade antes do fim do dia.'],ch:[
{t:'Conversar com a Dra. Helena',once:1,img:'ato06_enfermaria',do:s=>G.apply(s,{confHelena:s.f.ajudou_passageiros?20:12}),say:'H:Os primeiros casos pareciam só febre. Depois eles começaram a reconhecer vozes. (Ela para antes de dizer onde.)'},
{t:'Conversar com Augusto',once:1,img:'ato06_patio',do:s=>G.apply(s,{confAugusto:s.f.conflito_augusto?5:14}),say:'U:Regra é o que separa gente de bando. Se eu afrouxar uma, caem todas.'},
{t:'Conversar com Davi',once:1,img:'ato06_refeitorio',do:s=>G.apply(s,{meet:'D',confDavi:s.f.conheceu_davi?15:18}),say:'D:Esse gerador bebe combustível como se alimentasse uma fábrica. E aqui só tem lâmpada.'},
{t:'Conversar com o Dr. Voss',once:1,img:'ato06_enfermaria',do:{meet:'V',confAliados:2},say:'V:Estou perto de uma cura. Só preciso de tempo, e de quem não faça perguntas cedo demais.'},
{t:'Dividir recursos com o estoque coletivo',once:1,if:s=>G.food(s)>=3,do:{inv:{enlatados:-2,biscoitos:-1},moral:12,reputacao:12,confAliados:14},say:'B:Isso alimenta duas famílias hoje. Obrigada.'},
{t:'Trabalhar no portão com Zaia',once:1,img:'ato06_patio_portao',do:{energia:-12,seguranca:14,confAliados:12,inv:{agua:3,enlatados:3}},say:'Z:Quem segura o portão come primeiro. Regra minha.'},
{t:'Perguntar pelos desaparecidos',once:1,img:'ato06_cela',do:{sanidade:-4,f:'investigou_cedo',diary:'Três celas vazias sem explicação.'},say:'N:O moço da cela nove não voltou. O urso dele ficou.'}]});
N('c6_inf',{img:'ato06_enfermaria',chal:'remedio',t:['H:Tenho remédio para um dia e gente demais. Me ajuda a calcular antes de separar.'],go:'c6_cond'});
N('c6_cond',{img:'ato06_enfermaria',chal:'cond',t:['H:Augusto quer isolar qualquer um com febre. Olhe os registros e me diga qual sinal realmente importa.'],go:'c6_noite'});
N('c6_noite',{img:'ato06_dormitorio',do:{days:2,confAnny:5,energia:35,alim:12,hidr:12,sanidade:6},t:['Dois dias de rotina. Dormir numa cama quase parece morar.','K:No quartel me ensinaram a proteger um perímetro. Aqui eu não sei onde ele termina.','A:Então para de vigiar sozinho.','Na terceira noite, mais uma cela amanhece vazia.'],go:'c7_a'});

/* Capítulo 7: controlando Anny */
N('c7_a',{img:'ato06_pavilhao',who:'A',fx:{dark:.3},do:{hour:1},t:['Agora você é Anny.','Os desaparecimentos, o gerador, os ruídos embaixo do chão. Ninguém vai olhar isso por ela.'],go:'c7_ger'});
N('c7_ger',{img:'ato06_patio',who:'A',chal:'gerador',t:['D:Peguei os registros do gerador das últimas três semanas. Qual delas te preocupa?'],go:'c7_hel'});
N('c7_hel',{img:'ato06_enfermaria',who:'A',t:['A:O que tem embaixo da gente, Helena?','Helena olha para a porta antes de responder.','H:Um laboratório. Construído antes do colapso. Isto nunca foi só uma penitenciária.','Entre os pertences de um desaparecido, Anny encontra um cartão de acesso.'],do:{inv:{cartao:1},doc:'receita'},go:'c7_porta'});
N('c7_porta',{img:'ato06_cela',who:'A',t:['Anny encontra Kael no corredor das celas e mostra o cartão.','A:Tem alguma coisa aqui embaixo. Eles estão escondendo isso de todo mundo.','K:A gente acabou de encontrar um lugar seguro. Você quer arriscar tudo?','A:E se esse lugar nunca foi seguro?'],ch:[
{t:'Descer agora, com quem quiser ir',do:{f:'desceu_ja',perigo:8},go:'c7_trava'},
{t:'Juntar mais informações antes',info:'Gasta uma noite',do:{days:1,f:'preparou_descida'},go:'c7_info'},
{t:'Desistir: não vale o risco',do:{confAnny:-6,sanidade:-8,f:'ignorou_porao'},go:'c8_a'}]});
N('c7_info',{img:'ato06_refeitorio',who:'A',t:['Anny conversa em voz baixa no refeitório. Quem confia nela ajuda.'],do:s=>{if(s.confDavi>=55){G.apply(s,{f:'davi_ajuda',inv:{ferramentas:1,pilhas:3,lanterna:1}})}if(s.confHelena>=50){G.apply(s,{f:'helena_ajuda',inv:{kit:1,soro:1}})}},go:'c7_trava'});
N('c7_trava',{img:'ato07_porta',who:'A',chal:'indep',t:['A porta proibida tem duas travas. O painel mostra a chance de cada uma ceder.'],go:'c7_lab'});
N('c7_lab',{img:'ato07_escadaria',who:'A',snd:'hum',fx:{dark:.25,flicker:1},do:{doc:'memorando',f:'descobriu_porao'},t:['Ela desce sozinha a escada molhada. No meio do caminho, passos atrás: Kael.','K:Se esse lugar nunca foi seguro, você não vai descobrir sozinha.','Corredores escuros. Na parede:','PROJETO ECLIPSE — NÍVEL DE CONTENÇÃO: CRÍTICO','O que investigar antes que alguém perceba?'],go:'c7_hub'});
N('c7_hub',{img:'ato07_camaras',who:'A',hub:{id:'lab',points:3,next:'c7_fim',label:'Subir com o que tem'},t:['Há tempo para três buscas, talvez.'],ch:[
{t:'Computadores antigos',once:1,do:{doc:'falha',f:'descobriu_projeto_eclipse',sanidade:-5},say:'O relatório recomenda encerrar tudo. A assinatura começa com H.'},
{t:'Sala de observação',once:1,img:'ato07_voss_observando',do:{doc:'voss',meet:'V',f:['descobriu_projeto_eclipse','sabe_voss']},say:'O diário de Voss está aberto na mesa, como se ele quisesse ser lido.'},
{t:'Câmeras de segurança',once:1,img:'ato08_criaturas',do:{doc:'primeiro',f:'conhece_primeiro',sanidade:-8},say:'Na câmara zero, uma sombra enorme observa o teclado. Depois olha para a câmera.'},
{t:'Arquivo de pacientes',once:1,img:'ato06_enfermaria',do:{doc:'supressor',f:'conhece_origem_infeccao',inv:{soro:1}},say:'Há um supressor. E uma ampola esquecida.'},
{t:'Cofre do pesquisador',once:1,if:s=>s.f.davi_ajuda||s.inv.ferramentas,img:'ato07_porta',do:{doc:'coordenadas',f:'encontrou_coordenadas'},say:'As ferramentas abrem o cofre. Dentro: coordenadas de um laboratório central.'}]});
N('c7_fim',{img:'ato07_porta',who:'A',snd:'steps',t:['Passos na escada.','V:Curiosa. Isso é uma vantagem evolutiva, sabia?','Anny corre pelo duto de serviço antes que ele acenda a luz.'],go:'c8_a'});
})();

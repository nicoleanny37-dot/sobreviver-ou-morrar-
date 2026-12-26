(function(){const N=G.add,C=G.chapter;
C(8,'Eclipse','Libertação das criaturas','c8_a');C(9,'A fuga','Prisão e floresta','c9_a');C(10,'Sobreviver ou Morar','Comunidade rural','c10_a');
N('c8_a',{img:'ato08_criaturas',snd:'alarm',fx:{red:.5,flicker:1,shake:1},do:{meet:'V',perigo:25,hour:23},t:['As luzes ficam vermelhas. As portas eletrônicas se abrem uma a uma.','O alarme não para. Alguma coisa enorme sai da câmara zero.'],go:'c8_voss'});
N('c8_voss',{img:'ato07_voss_observando',fx:{red:.4},t:['U:Os meus próprios homens abriram o bloco C. Trabalhavam para ele.','V:Vocês ainda acreditam que estão tentando salvar a humanidade. A humanidade que conheciam já acabou. Eu só apressei o que vem depois.','A:Você não tem o direito de decidir isso.','V:O direito pertence àqueles que sobrevivem.','Voss desaparece pelos túneis.'],go:'c8_bin'});
N('c8_bin',{img:'ato08_invasao',chal:'binom',fx:{red:.3},t:['Z:Quatro portas entre aquilo e as famílias. Elas são velhas. Quantas podem falhar?'],go:'c8_esc'});
N('c8_esc',{img:'ato08_invasao',fx:{red:.3},t:['K:A saída dos fundos está livre. Agora.','A:As famílias estão no pavilhão.'],ch:[
{t:'Ficar e ajudar os sobreviventes',info:'Perigoso, salva vidas',risk:{base:60},ok:{do:{sob:5,moral:15,confAliados:20,confAnny:8,f:'salvou_sobreviventes'},go:'c9_a'},no:{do:{sob:2,saude:-22,infeccao:12,moral:5,confAliados:10,f:'salvou_sobreviventes'},go:'c9_a'}},
{t:'Escapar imediatamente',info:'Mais seguro para vocês',do:{sob:-5,moral:-20,confAliados:-20,confAnny:-12,f:'abandonou'},go:'c9_a'}]});

N('c9_a',{img:'ato08_barricada',who:'A',fx:{red:.35,shake:1},snd:'growl',t:['Você é Anny. Corredores tomados, gente gritando em três direções.','A:Todo mundo que consegue andar, comigo. Quem não consegue vai no meio.'],go:'c9_hel'});
N('c9_hel',{img:'ato09_resgate_padre',who:'A',fx:{red:.2},t:['Um grupo ficou preso na ala médica.'],ch:[
{t:'Helena atende os feridos enquanto Anny cobre',if:s=>s.confHelena>=45,do:{sob:2,moral:8},go:'c9_davi'},
{t:'Anny volta sozinha para buscá-los',risk:{base:55},ok:{do:{sob:2,confAnny:8,confAliados:10},go:'c9_davi'},no:{do:{saude:-18,infeccao:14,sob:1},go:'c9_davi'}},
{t:'Fechar a ala e seguir',do:{sob:-1,moral:-10,sanidade:-10},go:'c9_davi'}]});
N('c9_davi',{img:'ato09_davi_veiculo',who:'A',t:['O portão principal range. Augusto grita ordens que ninguém ouve.','Nos fundos, Davi já está com a cabeça dentro do motor de um caminhão velho.'],do:s=>{if(s.confDavi>=55){G.apply(s,{inv:{combustivel:1},f:'davi_veiculo'})}if(s.confAugusto>=50){G.apply(s,{sob:2,seguranca:10,f:'augusto_confia'})}else G.apply(s,{sob:-1,f:'augusto_saiu'})},go:'c9_plan'});
N('c9_plan',{img:'ato05_mapa',who:'A',chal:'fuga',t:['A:Três saídas. Uma chance. Vamos olhar os números antes do medo escolher.'],go:'c9_primeiro'});
N('c9_primeiro',{img:'ato08_o_primeiro',fx:{red:.4,shake:1},snd:'growl',t:['O Primeiro aparece no caminho. Ele já viu este grupo fugir antes, e se posiciona na porta certa.'],ch:[
{t:'Mudar o padrão: ir por onde ele não espera',risk:{base:55,use:[['conhece_primeiro',20,'Você sabe que ele aprende padrões']]},ok:{do:{f:'enganou_primeiro',moral:8},go:[[x=>!x.f.abandonou,'c9_fim'],[null,'c9_fim2']]},no:{do:{sob:-2,saude:-15,infeccao:10},go:[[x=>!x.f.abandonou,'c9_fim'],[null,'c9_fim2']]}},
{t:'Fazer barulho e atraí-lo para longe',risk:{base:45,use:[['plano_certo',10,'Plano bem escolhido']]},ok:{do:{f:'enganou_primeiro',confAnny:6},go:[[x=>!x.f.abandonou,'c9_fim'],[null,'c9_fim2']]},no:{do:{saude:-24,infeccao:16},go:[[x=>!x.f.abandonou,'c9_fim'],[null,'c9_fim2']]}},
{t:'Augusto fica para segurar o portão',if:s=>s.f.augusto_confia,do:{sob:-1,moral:-6,sanidade:-6,f:'sacrificio',diary:'Augusto ficou para fechar o portão.'},go:[[x=>!x.f.abandonou,'c9_fim'],[null,'c9_fim2']]}]});
N('c9_fim',{img:'ato09_fuga_floresta',who:'A',snd:'wind',fx:{fog:1},do:{hour:5,days:1,diary:'Saímos da prisão de madrugada.'},t:['A floresta engole o grupo. Atrás, a prisão continua acesa pelas chamas e pelos alarmes.','Davi vem junto, ainda sujo de graxa. Pela primeira vez, sem nenhuma piada.','K:Eu não consegui segurar todos.','A:Não era para você segurar sozinho.','À frente, só uma estrada desconhecida.'],go:'c10_a'});

N('c9_fim2',{img:'ato09_prisao_ao_longe',who:'A',snd:'wind',fx:{fog:1},do:{hour:5,days:1,diary:'Saímos da prisão de madrugada.'},t:['A floresta engole o grupo. Atrás, a prisão continua acesa pelas chamas e pelos alarmes.','K:Eu não consegui segurar todos.','A:A gente escolheu não tentar.','À frente, só uma estrada desconhecida.'],go:'c10_a2'});

N('c10_a2',{img:'ato05_cabana',do:{days:6,alim:-10,hidr:-8},t:['Vários dias de caminhada em silêncio, racionando e revezando vigias.','Numa noite, uma cabana vazia serve de teto.'],go:'c10_b'});
N('c10_a',{img:'ato10_cabana_chuva',do:{days:6,confAnny:5,alim:-10,hidr:-8,sanidade:4},t:['Vários dias de caminhada. Racionando, revezando vigias, carregando quem cansa.','Numa noite de chuva, Anny, Kael e Davi acham uma cabana. Kael entra primeiro, mas agora espera o sinal de Anny.'],go:'c10_b'});
N('c10_b',{img:'ato10_casa',snd:'wind',t:['Uma propriedade rural: água, terra, uma casa vazia, ferramentas, espaço para construir.','Pela primeira vez desde o colapso, dá para imaginar mais do que sobreviver.','Entre os papéis de Voss, Anny encontra um mapa marcado.','A:A gente passou tanto tempo tentando sobreviver que eu nem lembro mais como era viver.','K:Então vamos tentar lembrar.','A:E se existir uma maneira de acabar com isso?'],ch:[
{t:'Ficar e construir um lar',do:{f:'escolheu_ficar'},go:'c10_f'},
{t:'Continuar a jornada',do:{f:'escolheu_seguir'},go:'c10_f'},
{t:'Buscar o laboratório central',info:'Exige provas, aliados e recursos',if:s=>G.secret(s),do:{f:'escolheu_central'},go:'c10_f'}]});
N('c10_f',{img:'ato10_amanhecer',t:['A decisão está tomada.'],go:'fim'});
G.secret=s=>!!s.f.encontrou_coordenadas&&s.docs.length>=7&&s.confAliados>=60&&G.food(s)+G.water(s)>=8&&(s.inv.combustivel||0)>=1;
G.ENDS={morar:{n:'Morar',img:'ato10_horta',t:['Meses depois há horta, turnos, uma mesa comprida e nomes riscados na parede para não serem esquecidos.','A ameaça continua lá fora. Aqui dentro, alguém está plantando para a próxima estação.','K:Isso é morar?','A:É o começo.']},
sobreviver:{n:'Sobreviver',img:'ato10_amanhecer',t:['Kael e Anny voltam para a estrada. Outro abrigo de uma noite só.','A:Um dia a gente para?','K:Um dia.','Ela guarda no bolso uma semente que achou na casa.']},
eclipse:{n:'Eclipse',img:'ato08_horda',t:['Sem as provas, ninguém entendeu o que Voss fazia a tempo de impedi-lo.','As criaturas aprendem. Depois ensinam. O rádio se cala região por região.']},
preco:{n:'O preço das escolhas',img:'ato04_acostamento',t:['Conflitos, pouca confiança e mochilas vazias quebram o grupo numa encruzilhada.','Cada um toma um lado da estrada. Nenhum dos dois promete voltar, porque não sabe se consegue cumprir.']},
recomeco:{n:'Recomeço',img:'ato07_hospital_corredor',t:['O laboratório central ainda tem energia. Com as provas reunidas e gente disposta a confiar, Anny completa o composto.','O supressor segue de comunidade em comunidade. Não desfaz o que se perdeu. Impede que continue.','A:Agora dá para reconstruir.']}};
G.ending=s=>{const res=G.food(s)+G.water(s),why=[];let id;
 const evid=['memorando','falha','voss','primeiro','supressor','coordenadas'].filter(d=>s.docs.includes(d)).length;
 if(s.f.escolheu_central&&G.secret(s)){id='recomeco';why.push('Coordenadas, '+s.docs.length+' documentos, aliados confiantes e recursos preservados.')}
 else if(evid<3){id='eclipse';why.push('Só '+evid+' evidências do Projeto Eclipse foram reunidas (mínimo 3).')}
 else if(s.confAnny<45||s.moral<35||res<=2){id='preco';why.push(`Confiança Kael–Anny ${Math.round(s.confAnny)}, moral ${Math.round(s.moral)}, recursos ${res}.`)}
 else if(s.f.escolheu_ficar&&res>=8&&s.confAnny>=60&&s.moral>=55&&s.sob>=6){id='morar';why.push(`Ficaram: recursos ${res}, confiança ${Math.round(s.confAnny)}, moral ${Math.round(s.moral)}, ${s.sob} sobreviventes.`)}
 else{id='sobreviver';why.push(s.f.escolheu_ficar?`Faltou base para uma comunidade: recursos ${res} (mín. 8), confiança ${Math.round(s.confAnny)} (60), moral ${Math.round(s.moral)} (55), sobreviventes ${s.sob} (6).`:'Vocês escolheram continuar na estrada.')}
 return{id,why}};
})();

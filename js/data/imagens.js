// Uma imagem própria para cada cena (enquadramentos da arte original).
(()=>{
'c1_a c1_d2 c2_hub c3_d1 c3_cri2 c3_banho c2_q c2_fac c2_sil c3_d8r c3_d18 c3_pizza c3_d4r c3_15r c3_d18r c3_cri c3_banho_contou c3_banho_guardou c3_c1 c3_15 c3_reg c3_cv c3_va c3_amostral c3_pontos c3_freq c9_plan c9_norm c5_reg c5_arm c5_inv c5_esp c5_lin c5_box c10_a2 c7_ger c6_fichas c7_corr c7_pont c7_a c6_cond c7_hel c6_amostra c6_bayes c6_r2 c6_qui c7_uni c6_acol c7_fim c7_ronda c7_dm c7_bern c7_f c9_dens c8_t c8_gl c8_esc c10_b c3_banho_esp c3_roupa_k c4_e c9_fda'.split(' ').forEach(id=>G.D.nodes[id].img='v_'+id);
G.D.nodes.c3_d1.ch[6]={...G.D.nodes.c3_d1.ch[6],img:'v_c3_d1_6'};
G.D.nodes.c3_d4.ch[5]={...G.D.nodes.c3_d4.ch[5],img:'v_c3_d4_5'};
G.D.nodes.c3_d8.ch[5]={...G.D.nodes.c3_d8.ch[5],img:'v_c3_d8_5'};
G.D.nodes.c3_d13.ch[5]={...G.D.nodes.c3_d13.ch[5],img:'v_c3_d13_5'};
G.D.nodes.c3_d18.ch[6]={...G.D.nodes.c3_d18.ch[6],img:'v_c3_d18_6'};
G.D.nodes.c3_d23.ch[5]={...G.D.nodes.c3_d23.ch[5],img:'v_c3_d23_5'};
G.D.nodes.c2_hub.ch[1]={...G.D.nodes.c2_hub.ch[1],img:'v_c2_hub_1'};
G.D.nodes.c2_hub.ch[2]={...G.D.nodes.c2_hub.ch[2],img:'v_c2_hub_2'};
G.D.nodes.c2_hub.ch[3]={...G.D.nodes.c2_hub.ch[3],img:'v_c2_hub_3'};
G.D.nodes.c2_hub.ch[5]={...G.D.nodes.c2_hub.ch[5],img:'v_c2_hub_5'};
G.D.nodes.c6_hub.ch[0]={...G.D.nodes.c6_hub.ch[0],img:'v_c6_hub_0'};
G.D.nodes.c6_hub.ch[1]={...G.D.nodes.c6_hub.ch[1],img:'v_c6_hub_1'};
G.D.nodes.c6_hub.ch[2]={...G.D.nodes.c6_hub.ch[2],img:'v_c6_hub_2'};
G.D.nodes.c6_hub.ch[3]={...G.D.nodes.c6_hub.ch[3],img:'v_c6_hub_3'};
G.D.nodes.c6_hub.ch[6]={...G.D.nodes.c6_hub.ch[6],img:'v_c6_hub_6'};
G.D.nodes.c7_hub.ch[1]={...G.D.nodes.c7_hub.ch[1],img:'v_c7_hub_1'};
G.D.nodes.c7_hub.ch[2]={...G.D.nodes.c7_hub.ch[2],img:'v_c7_hub_2'};
G.D.nodes.c7_hub.ch[3]={...G.D.nodes.c7_hub.ch[3],img:'v_c7_hub_3'};
G.D.nodes.c7_hub.ch[4]={...G.D.nodes.c7_hub.ch[4],img:'v_c7_hub_4'};
G.ENDS.sobreviver.img='v_fim_sobreviver';
G.D.nodes.c3_d1.ch[6].img='ext_baldes';
G.D.nodes.c3_sofa.img='ext_vigilia';
G.D.nodes.c3_banho_sai.img='ext_cozinha';
G.D.nodes.c3_d13.img='ext_consolo';
G.D.nodes.c3_hist.img='ext_anotando';
G.ENDS.preco.img='ext_encruzilhada';
G.ENDS.recomeco.img='ext_laboratorio';
G.D.nodes.c3_d13.t.push('Mais tarde, no sofá, ela põe a mão no ombro dele. Kael demora a erguer os olhos, mas não se afasta.');
Object.assign(G.FOCUS,{ext_vigilia:.49,ext_cozinha:.48,ext_baldes:.6,ext_consolo:.57,ext_anotando:.63,ext_encruzilhada:.5,ext_laboratorio:.43});
G.add('c2_corredor',{img:'ato02_corredor',t:['O corredor do terceiro andar está revirado: malas abertas, sapatos, um vaso quebrado.','No fundo, duas figuras paradas contra a janela. Um barulho na rua, e elas somem pela escada de serviço.','K:Primeira porta. Sem barulho.','A:(Alguém saiu daqui com tanta pressa que deixou os sapatos.)'],go:'c2_a'});
G.add('c3_saida',{img:'ato03_corredor_escuro',tr:'Saindo do apartamento',t:['O corredor do primeiro dia agora está escuro. Só o alarme vermelho e a fresta de luz da porta que eles deixam.','Dois corpos no tapete. Kael não espera para saber se ainda se mexem.','A:Era para ser só uma noite.','K:Anda. Perto de mim.'],go:'c4_a'});
G.D.nodes.c1_f.go='c2_corredor';G.D.nodes.c3_freq.go='c3_saida';G.D.ch[1].start='c2_corredor';
G.D.nodes.c3_d23.img='v_c3_d23';G.D.nodes.c3_d4l.img='v_c3_d4l';
Object.assign(G.FOCUS,{ato02_corredor:.5,ato03_corredor_escuro:.56});
G.D.nodes.c5_me.img='ext_davi';
G.D.nodes.c3_viz.img='ext_lia';
G.D.nodes.c4_salva.img='ext_ataque';
G.D.nodes.c5_fe.img='ext_farmacia';
G.D.nodes.c1_d3.img='ext_cabine';
G.D.nodes.c4_a.img='ext_saida';
G.D.nodes.c5_sob.img='ext_estrada';
G.D.nodes.c3_viz_s.img='v_c3_viz_s';
G.D.nodes.c3_viz_q.img='v_c3_viz_q';
G.D.nodes.c3_viz_n.img='v_c3_viz_n';
Object.assign(G.FOCUS,{ext_davi:.52,ext_lia:.42,ext_ataque:.55,ext_farmacia:.56,ext_cabine:.52,ext_saida:.65,ext_estrada:.33});
G.D.nodes.c3_viz.ch[2].do.f='ignorou_lia';
{const n=G.D.nodes.c5_sob,old=n.t;n.t=s=>{const t=[].concat(typeof old==='function'?old(s):old).slice();
if(s.f.conhece_lia)t.splice(1,0,'É a Lia, da janela em frente. Ela reconhece Anny antes de baixar a mão.','A:Você ainda está com o caderno.');
else if(s.f.ignorou_lia)t.splice(1,0,'A:(É a moça da janela. A gente fingiu que não viu.)');return t}}
G.D.nodes.c5_mer2.t=(old=>s=>{const t=[].concat(typeof old==='function'?old(s):old).slice();t[0]='No fundo, o depósito revirado. Entre as caixas, duas jaquetas secas e roupas limpas. O que está rasgado ou encharcado fica para trás.';return t})(G.D.nodes.c5_mer2.t);
G.add('c3_banho_roupa',{img:'ext_roupa',who:'A',title:'Roupa seca',fx:{rain:1},t:['Enrolada na toalha, Anny volta para o quarto. A porta do banheiro fica aberta atrás dela, ainda soltando vapor.','A calça e o moletom continuam dobrados sobre a cama, do jeito que Kael deixou.','A:(Roupa seca. Há um mês eu nem pensaria nisso.)'],go:'c3_banho_sai'});
G.D.nodes.c3_banho_esp.go='c3_banho_roupa';
Object.assign(G.FOCUS,{ext_roupa:.47});
{const c=G.D.nodes.c6_hub.ch[2],base=c.say,old=c.do;c.do=S=>{c.say=(!S.f.conheceu_davi&&S.met.includes('D'))?['D:Você me mandou sumir lá no mercado. Cheguei aqui do mesmo jeito.','D:Sem ressentimento. Mas esse gerador gasta combustível demais para um lugar que só acende lâmpada.']:base;old(S)}}
G.add('c1_saida_vagao',{img:'ext_corredor_trem',title:'Entre os bancos vazios',snd:'steps',t:s=>[s.f.saida_cabine?'Da cabine, os dois voltam pelo vagão vizinho até a porta. Está vazio.':'O vagão vizinho está vazio. Os dois atravessam devagar até a porta.','Lá fora, chove sobre a plataforma.','K:Fica do meu lado. Se eu parar, você para.','A:E se for eu que parar?','K:Aí eu paro também.'],go:'c1_desce'});
G.add('c1_desce',{img:'ext_desembarque',title:'A plataforma em chamas',snd:'alarm',fx:{rain:1},t:['Anny desce o último degrau ainda segurando a barra da porta.','A plataforma que parecia vazia agora está cheia. Gente corre, há fogo no fim da estação e nenhuma ambulância parada para ajudar.','A:Para onde eles estão indo?','K:Para longe. É o que a gente vai fazer.'],go:'c1_fuga'});
['c1_d1','c1_d2','c1_d3'].forEach(i=>G.D.nodes[i].go='c1_saida_vagao');
const sub={c1_estacao:'Fim de tarde na estação',c1_a:'A caneta que rola',c1_viagem:'Antes do alerta',c1_b:'O alerta',c1_c:'Batidas nas portas',c1_senhora:'A mão estendida',c1_luta:'Luta no vagão',c1_d1:'Sem olhar para trás',c1_d2:'Uma porta aberta',c1_d3:'A cabine do maquinista',c1_fuga:'Fuga pela plataforma',c1_e:'Cidade sem energia',c1_f:'Uma porta entreaberta',c2_corredor:'O terceiro andar',c2_a:'Um teto para dois',c3_30:'Unhas na porta',c3_30b:'Fazer as malas',c3_saida:'A última olhada',c4_a:'A rua apagada',c4_c:'Alguém no acostamento',c4_salva:'A buzina',c5_a:'A farmácia da estrada',c5_me:'O rapaz do estilingue',c5_sob:'Um sinal na chuva',c6_a:'Luzes atrás dos muros',c6_b:'As regras da prisão',c7_porta:'A porta proibida',c7_lab:'Projeto Eclipse',c8_a:'As portas se abrem',c8_voss:'Voss',c9_a:'Ninguém fica para trás',c9_primeiro:'O Primeiro',c9_fim:'A floresta',c10_b:'Uma casa vazia'};
for(const [i,t] of Object.entries(sub)){const n=G.D.nodes[i];if(n&&!n.title)n.title=t}
{const N=G.D.nodes,amb=(k,ids)=>ids.split(' ').forEach(i=>{if(N[i])N[i].amb=k});
const pre={c2:'casa',c3:'casa',c5:'loja',c6:'prisao',c7:'prisao',c8:'tensao',c9:'tensao'};
for(const i in N){const k=i.split('_')[0];N[i].amb=pre[k]||'vento'}
amb('estacao','c1_estacao');amb('trem','c1_embarque c1_a c1_viagem c1_b c1_est');amb('parado','c1_c c1_senhora c1_luta c1_d1 c1_d2 c1_d3 c1_saida_vagao');amb('caos','c1_desce c1_fuga');amb('cidade','c1_e c4_a c2_corredor');amb('chuva','c1_f c3_banho c3_roupa c3_roupa_k c3_cv c3_banho_roupa');
amb('casachuva','c3_banho_sai c3_banho_conf c3_banho_contou c3_banho_guardou');amb('chuveiro','c3_banho_agua c3_banho_mem c3_banho_esp');
amb('velas','c3_d4 c3_d4r c3_d13 c3_15r c3_d18r c3_sofa');amb('noite','c2_noite c3_d8 c3_viz c3_viz_s c3_viz_q c3_viz_n c3_d8r c3_reg c3_hist c3_15');
amb('cerco','c3_d4l c3_amostral c3_d23 c3_cri c3_pontos c3_30 c3_30b c3_casaco c3_freq c3_saida');
amb('carro','c4_b c4_horda c4_assim c4_c c4_e');amb('cidade','c4_d c4_salva');amb('vento','c5_a c5_pos c5_lin c5_sob c5_box c5_fim');amb('tensao','c5_fe');
amb('lab','c7_lab c7_hub c7_uni c7_fim c7_f c7_bern c7_dm c7_trava');amb('floresta','c9_fim c9_fim2 c10_a2');amb('chuva','c10_a');amb('campo','c10_b c10_f');
const fx={c1_b:['alert','brake'],c1_c:'knock',c1_senhora:'growl',c1_luta:['glass','growl'],c1_d2:'door',c1_d3:'door',c1_saida_vagao:'steps',c1_desce:['door','alarm'],c1_fuga:'alarm',c1_e:'alarm',c1_f:'door',c2_a:'door',c2_corredor:'steps',c3_d1:'radio',c3_d4l:['steps'],c3_cri:['steps','growl'],c3_30:['knock','scratch'],c3_saida:'door',c4_b:'engine',c4_horda:'growl',c4_d:'growl',c4_salva:['horn','growl'],c5_far:'door',c5_fe:['door','growl'],c5_me:'steps',c5_arm:'glass',c5_pos:'radio',c6_a:'door',c7_lab:'hum',c7_fim:'steps',c8_a:['alarm','growl'],c9_a:'growl',c9_davi:'engine',c9_primeiro:'growl',c3_banho_conf:'radio',c3_banho:null};
for(const i in N){if(N[i].snd==='train'||N[i].snd==='wind')delete N[i].snd;if(i in fx){if(fx[i])N[i].snd=fx[i];else delete N[i].snd}}
if(N.c2_hub.ch[5])N.c2_hub.ch[5].snd='radio';}
{const b=G.D.nodes.c1_b,e=G.D.nodes.c1_est;b.img='ext_alerta_mochila';e.img='ext_alerta_caderno';e.title='As anotações dela';
const old=b.t;b.t=s=>{const t=[].concat(typeof old==='function'?old(s):old).slice();t.splice(2,0,'Anny guarda o celular na mochila. Kael não tira os olhos da tela.');return t};
const o2=e.t;e.t=s=>{const t=[].concat(typeof o2==='function'?o2(s):o2).slice();t[0]='Anny tira o caderno da mochila e passa o dedo pelas anotações. Antes do alerta, ela tinha contado os passageiros de cada vagão e quem parecia passar mal.';return t}}
{const N=G.D.nodes;
G.add('c1_rua_saida',{img:'ext_rua_saida',title:'Do lado de fora da estação',amb:'caos',fx:{rain:1},t:['Os dois atravessam o saguão e saem para a rua. Acima da estação sobe uma coluna de fumaça preta.','Gente corre em todas as direções. As viaturas estão com as luzes acesas e as portas abertas.','A:Os carros estão aí, mas cadê os policiais?','K:Não para para procurar. Anda no meu passo e olha para os lados.'],go:'c1_rua_corrida'});
G.add('c1_rua_corrida',{img:'ext_rua_corrida',title:'Corre!',amb:'caos',snd:['growl','steps'],fx:{rain:1,shake:1},t:['Um grito vem da porta da estação. Atrás da multidão surgem eles: pele cinza, olhos sem cor, braços estendidos.','A:Kael! Atrás da gente!','K:Não olha mais. Corre.','Os dois correm lado a lado pela rua molhada, com as botas escorregando nas poças.'],do:{energia:-5,sanidade:-4},go:'c1_e'});
N.c1_fuga.ch.forEach(c=>c.go='c1_rua_saida');
{const old=N.c1_e.t;N.c1_e.t=s=>{const t=[].concat(typeof old==='function'?old(s):old).slice();t[0]='Só param quando os passos atrás somem. Daqui, a estação aparece parcialmente destruída. Há carros abandonados, alarmes distantes e nenhuma energia.';return t}}
G.add('c3_tv',{img:'ext_sala_tv',title:'O último telejornal',tr:'Terceira noite',amb:'casachuva',snd:'radio',fx:{rain:1},t:['Chove forte. A luz oscila, e os dois deixam as velas acesas por garantia. A TV ainda pega um canal.','O apresentador repete: “Permaneçam em locais seguros. Aguardem novas orientações.”','A:É a mesma frase do celular, Kael. Três dias, e eles não têm nada novo.','Ela segura a mão dele sem perceber. Ele não solta.','K:Então a gente não espera por eles. Faz o nosso plano.','A:Promete que o plano é para os dois?','K:É para os dois.','A imagem vira chiado. Depois, a tela apaga.'],do:{confAnny:3},go:'c3_d4'});
N.c3_pizza.go='c3_tv';}
{const N=G.D.nodes,m=(k,ids)=>ids.split(' ').forEach(i=>{if(N[i])N[i].mus=k});
for(const i in N){if(i.startsWith('c7_'))N[i].mus='conspira';if(i.startsWith('c9_'))N[i].mus='vidro'}
m('vidro','c1_rua_saida c1_rua_corrida c8_a c8_bin c8_esc');m('conspira','c8_voss c8_t c8_gl');
m('wicked','c3_tv c3_banho_sai c3_banho_conf c3_banho_contou c3_banho_guardou c3_sofa c3_casaco c10_f');
m('civil','c3_d13 c3_15 c3_15r c4_c c5_fim c10_a c10_a2 c10_b');
const E=G.ENDS;E.morar.mus='wicked';E.recomeco.mus='wicked';E.sobreviver.mus='civil';E.preco.mus='civil';E.eclipse.mus='conspira';}
{const N=G.D.nodes,troca=(de,para)=>{for(const i in N){const n=N[i];if(n.go===de)n.go=para;if(n.ration&&n.ration.go===de)n.ration=Object.assign({},n.ration,{go:para});if(n.ch)n.ch=n.ch.map(c=>c.go===de?Object.assign({},c,{go:para}):c)}};
troca('c3_d1','c3_manha');troca('c3_banho_agua','c3_banho_entra');
G.add('c3_manha',{img:'ext_kael_dentes',title:'Primeira manhã',amb:'casa',go:'c3_d1',t:['Anny acorda e segue o barulho de água. No banheiro, Kael escova os dentes diante do espelho rachado, abrindo a torneira só o necessário.','A:Você está escovando os dentes? Com tudo isso lá fora?','K:Principalmente com tudo isso lá fora. Rotina segura a cabeça no lugar.','A:E a torneira fechada faz parte da rotina?','K:Faz. A gente não sabe até quando tem água.']});
G.add('c3_banho_entra',{img:'ext_banheiro',title:'O banheiro',amb:'chuva',go:'c3_banho_agua',t:['Anny fecha a porta. O mármore, o box de vidro e a banheira continuam ali, como se os donos fossem voltar a qualquer momento.','No espelho, a rachadura atravessa o vidro de um lado ao outro.','A:Só alguns minutos. Depois é a vez dele.']});}
{const N=G.D.nodes,f=N.c1_fuga,d=N.c1_desce;d.ch=f.ch.map(c=>Object.assign({},c,{go:'c1_rua_saida'}));delete d.go;N.c1_rua_saida.who='A';delete N.c1_fuga;
Object.defineProperty(N,'c1_fuga',{value:d,configurable:true});/* jogos salvos nessa tela continuam no desembarque */}
{const n=G.D.nodes.c1_e;n.title='A rua do supermercado';
n.t=['Só param quando os passos atrás somem. A rua está tomada por carros batidos e malas largadas. No fim dela, um supermercado com a porta estourada e um alarme vermelho piscando.','Ao lado dos carrinhos tombados, vultos andam de um jeito errado: param, inclinam a cabeça, andam de novo.','A:Espera. Eles só viram a cabeça quando o alarme toca. Seguem o som.','K:Como você viu isso?','A:Você olha as portas. Eu olho o que se repete.'];
const nomes=[['Revistar a entrada do supermercado','Comida e água · pode fazer barulho'],['Revistar as mochilas caídas na calçada','Mapa e pilhas'],['Passar direto pela rua','Poupa energia']];
n.ch=n.ch.map((c,i)=>Object.assign({},c,{t:nomes[i][0],info:nomes[i][1]}));}
{const N=G.D.nodes;N.c3_c1.img='ext_cozinha_conta';N.c4_c.img='ext_caido_carro';N.c4_c.amb='carro';N.c4_d.img='ext_caido_anny';N.c4_d.amb='chuva';N.c4_d.fx={red:.2,rain:1};
const a=N.c4_assim;a.img='ext_carro_dois';a.t=['K:Alguns trechos a gente passa num minuto. Outros levam meia hora.'];}
{const N=G.D.nodes,troca=(de,para)=>{for(const i in N){const n=N[i];if(n.go===de)n.go=para;if(n.ch)n.ch=n.ch.map(c=>c.go===de?Object.assign({},c,{go:para}):c)}};
troca('c1_c','c1_freia');
G.add('c1_freia',{img:'ext_vagao_freia',title:'A freada',amb:'parado',snd:['brake','glass'],fx:{shake:1},go:'c1_c',t:['O trem freia de uma vez. Os vidros estouram, malas voam dos bagageiros e Anny se agarra no banco da frente.','K:Segura firme!']});
const c=N.c1_c;c.img='ext_vagao_caida';c.title='No chão do vagão';c.t=['Anny é jogada no chão do corredor e bate a cabeça. Por alguns segundos, só silêncio.'].concat(c.t.slice(1));
const h=N.c1_senhora;h.img='ext_vagao_senhora';h.t=['Kael segura a mão de Anny quando os dois veem: na porta do fundo, uma senhora grita, e alguma coisa vem atrás dela. Há tempo para olhar duas coisas antes de agir.'];
const pt=(i,x,y,o)=>Object.assign(h.pts[i],{x,y},o||{});
pt(0,50,53,{obj:'Na porta do fundo',t:['Ela estende a mão na direção deles. Não grita o nome de ninguém: viaja sozinha.','A:Ela não vai conseguir passar pelo corredor sem ajuda.']});
pt(1,50,43,{name:'A luz vermelha',obj:'Atrás da senhora',t:['Na fumaça atrás dela, alguma coisa se mexe. Os braços parecem longos demais.','K:Não chega perto. A gente não sabe o que é isso.']});
pt(2,33,55,{name:'Os passageiros',obj:'Encolhidos nos bancos',t:['Ninguém levanta. Todos esperam que outra pessoa se mexa primeiro.','K:Se todos correrem ao mesmo tempo, ninguém passa.']});
pt(3,92,48,{obj:'Plataforma',t:['O vidro estourou. Do lado de fora há uma plataforma e fogo.','A:Dá para descer por fora. Se a cabine do maquinista abrir.']});
pt(4,8,47);
troca('c1_luta','c1_corre');
G.add('c1_corre',{img:'ext_vagao_corre',title:'Ele atravessou a porta',amb:'parado',snd:['growl','steps'],fx:{shake:1},go:'c1_luta',t:['A coisa atravessa a porta. Kael puxa Anny pela mão, a senhora vem logo atrás, e o vagão inteiro tenta fugir ao mesmo tempo.','A:Kael, ela está atrás da gente!','K:Não solta a minha mão.']});}
{/* sem a cena de luta no vagão */const N=G.D.nodes,L=N.c1_luta;const R=N.c1_corre;R.go=L.ch[0].go;R.who='A';
delete N.c1_luta;Object.defineProperty(N,'c1_luta',{value:R,enumerable:false,configurable:true});}
{/* chegada ao apartamento: a luta no corredor de luxo */const N=G.D.nodes,C=N.c2_corredor;
C.t=C.t.slice();C.t[1]='No fundo, duas figuras paradas contra a janela. Uma tábua range sob o pé de Anny, e as duas se viram.';
C.go='c2_ataque';
G.add('c2_ataque',{img:'ext_apto_ataque',title:'O corredor não está vazio',amb:'cidade',snd:['growl','steps'],fx:{shake:1,red:.12},t:['A primeira vem rápido demais. Kael a intercepta no meio do tapete, faca na mão, enquanto a outra ainda tenta se levantar do chão.','K:Fica colada na porta.','A:Kael, a outra está levantando!'],go:'c2_ataque2'});
G.add('c2_ataque2',{img:'ext_apto_queda',title:'Antes que ela levante',amb:'cidade',snd:['growl','door'],fx:{shake:1},t:['A primeira desaba sobre uma mala. Kael gira e acerta a segunda antes que ela fique de pé. Depois, só o alarme piscando.','A:Elas... eram moradores?','K:Eram. Primeira porta que abrir, a gente entra.'],go:'c2_a'});}
{/* conversa na cozinha, na primeira manhã */G.D.nodes.c3_manha.go='c3_cafe';
G.add('c3_cafe',{img:'ext_cafe_manha',title:'Café na cozinha',amb:'casa',go:'c3_d1',t:['Ovos, pão e café na ilha da cozinha. Antes que estrague, o que é da geladeira vai primeiro.','A:Será que alguém da minha casa conseguiu chegar em algum lugar seguro?','Kael demora a responder. As mãos dele continuam fechadas sobre o balcão.','K:Não sei. E não vou inventar uma resposta para você.','A:Obrigada. Acho.','K:O que eu sei é que hoje a gente tem comida, água e uma porta trancada.','A:Então começa por aí. Quantos dias isso dura?','K:Depende do quanto a gente comer. Come. Depois a gente conta.']});}
G.D.nodes.c3_c1.img='v_c3_c1';/* a imagem da cozinha passou para a conversa da primeira manhã */
{/* sem a cena do Kael escovando os dentes: o capítulo 3 começa no café */const N=G.D.nodes;
for(const n of Object.values(N)){if(n.go==='c3_manha')n.go='c3_cafe';if(n.ch)n.ch=n.ch.map(c=>c.go==='c3_manha'?Object.assign({},c,{go:'c3_cafe'}):c)}
G.D.ch[2].start='c3_cafe';delete N.c3_manha;Object.defineProperty(N,'c3_manha',{value:N.c3_cafe,enumerable:false,configurable:true});}
{/* saída do apartamento: o último ataque no corredor */const N=G.D.nodes,C=N.c3_saida;
C.t=C.t.slice();C.t[1]='Dois corpos no tapete. Na ponta do corredor, alguma coisa raspa na parede.';
C.go='c3_saida_luta';
G.add('c3_saida_luta',{img:'ext_saida_luta',title:'A última porta',amb:'cidade',snd:['growl','steps'],fx:{shake:1},go:'c4_a',t:['A coisa vem da sombra. Kael avança e a faca a encontra antes que ela alcance a porta. Anny segura o cano de metal com as duas mãos e vigia o outro lado.','A:Atrás está limpo. Vai!','K:Você ficou.','A:Alguém tinha que olhar as suas costas.','K:Anda. Perto de mim.']});C.t.pop();}
{/* segunda leva de músicas */const N=G.D.nodes,m=(k,ids)=>ids.split(' ').forEach(i=>{if(!N[i])throw new Error('sem nó '+i);N[i].mus=k});
m('const_','c2_fim c2_fim2 c2_q c2_fac c2_sil');m('ninar','c2_noite');m('nobody','c3_d13 c3_15');
m('found','c3_banho_sai c3_banho_conf c3_banho_contou c3_banho_guardou');m('estrada','c4_a c4_b c4_assim');
m('belle','c6_a c6_b c6_noite');m('sinner','c8_a c8_voss');m('camisa','c10_a c10_a2');G.ENDS.preco.mus='camisa';}
{const N=G.D.nodes,m=(k,ids)=>ids.split(' ').forEach(i=>{if(!N[i])throw new Error('sem nó '+i);N[i].mus=k});
m('naked','c3_sofa c3_hist');m('plains','c5_fim c10_b');}
{/* seis imagens novas: chegada, dia 15, vizinha e banho */const N=G.D.nodes;
const antes=(alvo,id)=>{for(const n of Object.values(N)){if(n.go===alvo)n.go=id;if(n.ch)n.ch=n.ch.map(c=>c.go===alvo?Object.assign({},c,{go:id}):c);if(n.ration&&n.ration.go===alvo)n.ration=Object.assign({},n.ration,{go:id})}};
N.c2_a.go='c2_geladeira';
G.add('c2_geladeira',{img:'ext_geladeira',title:'A geladeira',amb:'chuva',snd:'door',go:'c2_quarto',t:['Ainda há luz. Anny abre a geladeira enquanto Kael fica atrás dela, faca na mão, de ouvido no resto do apartamento.','A:Água, potes, fruta, ovos. Isso aqui era a semana de alguém.','K:Come primeiro o que estraga. As latas ficam para depois.','A:Você vai guardar essa faca em algum momento?','K:Depois que eu olhar os quartos.']});
G.add('c2_quarto',{img:'ext_quarto_revirado',title:'O quarto de alguém',amb:'casa',go:'c2_hub',t:['Gavetas abertas, mala pela metade em cima da cama, um relógio que ainda anda. Ninguém.','A:Eles começaram a fazer as malas e não terminaram.','K:Ou saíram antes de terminar.','A porta da varanda está aberta. Kael fecha e passa a tranca.']});
antes('c3_15','c3_choro');
G.add('c3_choro',{img:'ext_varanda_choro',title:'Sozinha na varanda',who:'A',amb:'noite',mus:'nobody',go:'c3_15',t:['Quinze dias. Anny escreve à luz da lanterna o que viu lá embaixo, até as letras começarem a borrar.','A:Se eu parar de anotar, os dias viram um só.','Ela enxuga o rosto com as costas da mão. A porta da varanda se abre atrás dela.']});
const v=N.c3_viz_s,fim=v.go;v.img='ext_agua_garrafa';v.who='A';v.title='Falta um palmo';v.go='c3_viz_corda';
G.add('c3_viz_corda',{img:'ext_agua_balde',title:'O balde na corda',who:'A',amb:'noite',go:fim,t:['Anny amarra a corda num balde e coloca três garrafas. Lia segura do outro lado antes que ele bata na parede.'].concat(v.t)});
v.t=['Anny se estica por cima da grade com uma garrafa. Os dedos de Lia quase alcançam.','A:Não vai dar assim. Espera, tem uma corda lá dentro.'];
N.c3_banho.go='c3_banho_kael';
G.add('c3_banho_kael',{img:'ext_banho_kael',title:'Antes de ela entrar',amb:'chuva',go:'c3_banho_entra',t:['Kael entra primeiro. Testa a porta do box, confere a janela pequena e deixa uma toalha limpa e o último frasco de sabonete.','K:Janela fechada. A água está limpa.','A:E a sua vez?','K:Depois. Vai antes que ela acabe.']});}
{const N=G.D.nodes,m=(k,ids)=>ids.split(' ').forEach(i=>{if(!N[i])throw new Error('sem nó '+i);N[i].mus=k});
for(const n of Object.values(N))if(n.hub&&n.hub.next==='c3_15')n.hub=Object.assign({},n.hub,{next:'c3_choro'});
m('montanhas','c9_fim c9_fim2');m('prece','c9_hel');m('calor','c5_a c5_far');}
{const N=G.D.nodes;['c3_viz','c3_viz_s','c3_viz_corda'].forEach(i=>N[i].mus='vizinha');
N.c3_d8.ch=N.c3_d8.ch.map(c=>c.img==='v_c3_d8_5'?Object.assign({},c,{img:'ext_varanda_chuva'}):c);}
G.D.nodes.c3_30.img='ext_dia30_corredor';
G.D.nodes.c3_30.fx={shake:1};/* a imagem nova já é escura */
{/* sequência do dia 30, depois do corredor */const N=G.D.nodes,C=N.c3_30,fim=C.go;
C.t=['Madrugada. Passos no corredor.','Pela fresta, mais de uma sombra se move entre as portas. Uma delas para bem diante da de vocês.'];
C.go='c3_30_acorda';
G.add('c3_30_acorda',{img:'ext_dia30_acorda',title:'O barulho na porta',who:'A',amb:'velas',snd:'knock',fx:{shake:1},go:'c3_30_silencio',t:['Anny acorda de uma vez, o lençol preso entre os dedos. Algo arrasta as unhas pela porta da entrada.','A:Kael? Isso não é uma pessoa.']});
G.add('c3_30_silencio',{img:'ext_dia30_escondidos',title:'Sem fazer barulho',who:'A',amb:'velas',snd:'steps',go:'c3_30_vigia',t:['Os móveis estão empilhados contra a entrada. Os dois se abaixam atrás do sofá.','Kael leva um dedo aos lábios. A maçaneta se mexe uma vez. Duas.','Anny prende a respiração até os passos se afastarem.']});
G.add('c3_30_vigia',{img:'ext_dia30_vigia',title:'A última vigia',amb:'velas',go:fim,t:['Kael puxa a poltrona para de frente à barricada e não tira os olhos dela.','K:Eles voltam. Quando o dia clarear, a gente sai.','A:E se não der para esperar?','K:Então a gente sai antes. Junta o que der para carregar.']});}
{/* sem a tela "Sem olhar para trás" */const N=G.D.nodes,d=N.c1_d1,S2=N.c1_saida_vagao,antigo=S2.t,fim=d.go;
S2.t=s=>{const t=antigo(s);return s.f.ajudou_passageiros||s.f.saida_cabine?t:['Kael puxa Anny antes que o corredor vire um muro de gente.','A:Aquela senhora... ela estava pedindo ajuda.','K:Se a gente parasse, não saía.'].concat(t)};
for(const n of Object.values(N)){if(Array.isArray(n.go))n.go=n.go.map(a=>a[1]==='c1_d1'?[a[0],fim]:a);if(n.go==='c1_d1')n.go=fim}
delete N.c1_d1;Object.defineProperty(N,'c1_d1',{value:S2,enumerable:false,configurable:true});}
{/* sala da mansão no lugar da sala antiga */const N=G.D.nodes;
N.c2_a.img='ext_sala_porta';
N.c2_hub.img='ext_sala_mansao';
N.c2_hub.ch[4]={...N.c2_hub.ch[4],img:'ext_sala_armario'};}
{/* por que Kael salvou a Anny */const N=G.D.nodes;
const porque=s=>['A:Posso perguntar uma coisa? O vagão estava cheio. Por que você me puxou, e não outra pessoa?']
.concat(s.f.ajudou_passageiros?['K:Eu tirei outras pessoas.','A:Depois. O primeiro nome que você chamou foi o meu.']:['A:Aquela senhora pediu ajuda. A gente passou por ela.','K:Passou. Eu não vou esquecer.'])
.concat(['K:Você estava do meu lado. Caiu e, em vez de gritar, tentou levantar.','K:Quando tudo para, muita gente congela. Você perguntou o que estava acontecendo. Quem pergunta ainda consegue andar.','A:Então foi cálculo.','Kael demora para responder.','K:No primeiro segundo, foi.','K:No segundo, foi porque eu já sabia o seu nome.','Anny olha para o prato. Dessa vez, não faz piada.']);
for(const k of ['c2_q','c2_fac','c2_sil']){const n=N[k],antigo=n.t;n.t=s=>{const t=[].concat(typeof antigo==='function'?antigo(s):antigo),i=t.findIndex(x=>x.startsWith('Depois de um tempo'));return t.slice(0,i).concat(porque(s),t.slice(i))}}}
{/* o quarto aparece só na escolha "Procurar nos quartos" */const N=G.D.nodes,Q=N.c2_quarto,H=N.c2_hub;
H.ch[2]={...H.ch[2],img:Q.img,say:[...Q.t,'Numa gaveta: pilhas, remédios e uma lanterna.']};
N.c2_geladeira.go='c2_hub';
delete N.c2_quarto;Object.defineProperty(N,'c2_quarto',{value:H,enumerable:false,configurable:true});}
{/* fuga: esquina com a multidão e beco */const N=G.D.nodes;
N.c1_rua_corrida.go='c1_rua_multidao';
G.add('c1_rua_multidao',{img:'ext_rua_multidao',title:'A esquina',amb:'caos',snd:'steps',fx:{shake:1},go:'c1_beco',t:['Na esquina, todo mundo corre para um lado diferente. Atrás deles, a estação queima.','A:São muitos. Para onde a gente vai?','K:Para onde tiver menos barulho. Pelo beco.']});
G.add('c1_beco',{img:'ext_beco',title:'O beco',amb:'cidade',snd:'growl',go:'c1_e',t:['O beco parece vazio. Então um deles sai da chuva, no meio do caminho.','A cabeça se inclina antes de o corpo virar.','A:Ele viu a gente?','K:Ainda não. Volta devagar e não encosta em nada.','Anny recua sem pisar nas latas. Os dois contornam pela rua de trás.']});}
{/* sem a rua do supermercado: o beco leva direto ao prédio */const N=G.D.nodes,B=N.c1_beco;
B.go='c1_f';B.do={inv:{mapa:1,pilhas:2,agua:2,barras:2}};
B.t=['O beco parece vazio. Então um deles sai da chuva, no meio do caminho.','A:Ele viu a gente?','Um alarme toca na rua de trás. Só então ele vira a cabeça.','A:Espera. Ele segue o som.','K:Como você viu isso?','A:Você olha as portas. Eu olho o que se repete.','Os dois recuam sem pisar nas latas. Na saída, Anny puxa uma mochila caída: água, barras, pilhas e um mapa.'];
delete N.c1_e;Object.defineProperty(N,'c1_e',{value:N.c1_f,enumerable:false,configurable:true});}
{/* armário no Dia 30 e conversa no sofá */const N=G.D.nodes;
N.c3_30_acorda.go='c3_30_empurra';
G.add('c3_30_empurra',{img:'ext_sala_empurra',title:'O armário',who:'A',amb:'velas',snd:'door',fx:{shake:1},go:'c3_30_silencio',t:['A porta estala. Não há tempo para pensar.','K:O armário. Empurra comigo, agora.','A:Está travando no tapete!','K:Mais uma vez. No três.','O armário bate contra a porta. Do outro lado, o arranhar para por um instante.']});
/* a pergunta sai do jantar e vira uma cena no sofá */
const porque=s=>['Depois do jantar, os dois se sentam no sofá. A mochila ainda está molhada no chão.','A:Posso perguntar uma coisa? O vagão estava cheio. Por que você me puxou, e não outra pessoa?']
.concat(s.f.ajudou_passageiros?['K:Eu tirei outras pessoas.','A:Depois. O primeiro nome que você chamou foi o meu.']:['A:Aquela senhora pediu ajuda. A gente passou por ela.','K:Passou. Eu não vou esquecer.'])
.concat(['K:Você estava do meu lado. Caiu e, em vez de gritar, tentou levantar.','K:Quando tudo para, muita gente congela. Você perguntou o que estava acontecendo. Quem pergunta ainda consegue andar.','A:Então foi cálculo.','Kael demora para responder.','K:No primeiro segundo, foi.','K:No segundo, foi porque eu já sabia o seu nome.']);
for(const k of ['c2_q','c2_fac','c2_sil']){const n=N[k],atual=n.t;n.t=s=>{const t=atual(s),i=t.findIndex(x=>x.startsWith('A:Posso perguntar')),j=t.findIndex(x=>x.startsWith('Depois de um tempo'));return t.slice(0,i).concat(t.slice(j))};n.go='c2_porque'}
G.add('c2_porque',{img:'ext_sala_conversa',title:'Por que eu?',who:'A',amb:'chuva',go:'c2_noite',t:porque});}
{/* banheiro com baldes e a primeira noite */const N=G.D.nodes;
N.c2_hub.ch[1]={...N.c2_hub.ch[1],img:'ext_banheiro_baldes'};
}
{/* desmontando a barricada para ir embora */const N=G.D.nodes;
for(const n of Object.values(N)){if(Array.isArray(n.go))n.go=n.go.map(a=>a[1]==='c3_saida'?[a[0],'c3_barricada']:a);if(n.go==='c3_saida')n.go='c3_barricada'}
G.add('c3_barricada',{img:'ext_saindo_barricada',title:'Hora de ir',amb:'velas',snd:'door',go:'c3_saida',t:['Cadeira por cadeira, caixa por caixa, os dois desmontam a barricada que seguraram a porta.','A:Um mês montando isso. Cinco minutos para desfazer.','K:Devagar. Se algo cair, o corredor inteiro escuta.','Anny ajusta a mochila nas costas e olha a sala uma última vez.','A:Deixei uma vela acesa.','K:Deixa. Quem chegar depois vai precisar.']});}
{/* corredor vazio na chegada e geladeira quase vazia */const N=G.D.nodes;
const antes=(alvo,novo)=>{const v=x=>{if(!x||typeof x!=='object')return;for(const k of Object.keys(x)){if(k==='go'&&x[k]===alvo)x[k]=novo;else if(k==='go'&&Array.isArray(x[k]))x[k]=x[k].map(a=>a[1]===alvo?[a[0],novo]:a);else v(x[k])}};for(const n of Object.values(N))v(n)};
antes('c2_corredor','c2_corredor_vazio');
G.add('c2_corredor_vazio',{img:'ext_corredor_vazio',title:'Silêncio no andar',amb:'casa',snd:'steps',go:'c2_corredor',t:['A escada termina num corredor largo, de tapete vermelho. A luz de emergência pisca.','Malas abertas, um vaso caído, um par de sapatos. Quem saiu daqui não teve tempo de voltar para buscar.','A:Está quieto demais.','K:Anda pela beirada. O tapete abafa o passo, o deles também.']});
antes('c3_cri2','c3_geladeira_vazia');
G.add('c3_geladeira_vazia',{img:'ext_geladeira_vazia',title:'O que sobrou',amb:'velas',snd:'door',go:'c3_cri2',t:['Anny abre a geladeira. Kael ilumina por cima do ombro dela: uma garrafa de água, um pote e um pacote.','A:Há um mês, isso aqui estava cheio.','K:Quanto dá?','A:Depende. Se a gente dividir hoje, chega ao fim. Se comer com fome, não chega.','K:Então faz a conta antes.']});}
{/* busca de comida no apartamento ao lado */const N=G.D.nodes;
N.c3_geladeira_vazia.go='c3_busca1';
G.add('c3_busca1',{img:'ext_busca_porta',title:'A porta ao lado',amb:'casa',snd:'knock',go:'c3_busca2',t:['K:O apartamento ao lado. Faz dias que não se ouve nada lá dentro.','Kael confere a pistola que achou no fundo de um armário. Duas balas.','K:Só se não tiver outro jeito. Um tiro chama o prédio inteiro.','Ele força a fechadura com o pé de cabra. Anny ilumina o corredor e vigia as costas dele.','A:Rápido. A luz vermelha voltou a piscar.']});
G.add('c3_busca2',{img:'ext_busca_entrada',title:'Lá dentro',amb:'casa',snd:'door',go:'c3_busca3',t:['A porta cede. Os dois entram devagar, com as lanternas baixas.','K:Fica a um passo de mim.','A:Cozinha primeiro. A gente pega o que der e sai.']});
G.add('c3_busca3',{img:'ext_busca_cozinha',title:'Uma despensa inteira',who:'A',amb:'chuva',go:'c3_busca4',do:{inv:{enlatados:8,biscoitos:4,agua:4},min:20},t:['A geladeira ainda está cheia. Anny enche a mochila com latas e potes.','A:Primeiro as latas. O que estraga, a gente come hoje.','K:Escutou isso?','Alguma coisa se arrasta no quarto ao lado.']});
G.add('c3_busca4',{img:'ext_busca_golpe',title:'Ele estava lá dentro',who:'A',amb:'tensao',snd:'growl',fx:{shake:1,red:.12},go:'c3_busca5',do:{energia:-8},t:['O antigo morador avança pelo escuro. Kael não tem ângulo.','Anny pega o pé de cabra e bate com as duas mãos. Ele cai contra a porta.','K:Você está bem?','A:Não. Vamos embora.']});
G.add('c3_busca5',{img:'ext_busca_senhora',title:'Na porta',amb:'tensao',snd:'growl',fx:{shake:1},go:'c3_busca6',t:['Na saída, uma mulher bloqueia a passagem. Ela ouviu a luta.','A:Kael, não tem outro caminho.']});
G.add('c3_busca6',{img:'ext_busca_tiro',title:'Uma bala',amb:'tensao',snd:'glass',fx:{shake:1,red:.2},go:'c3_busca7',do:{sanidade:-8,perigo:12,diary:'Buscamos comida no apartamento ao lado. Kael precisou atirar.'},t:['Kael dispara uma vez. O estrondo sobe pelo poço da escada.','A:O prédio inteiro ouviu.','K:Então corre.']});
G.add('c3_busca7',{img:'ext_busca_horda',title:'Eles ouviram',amb:'cerco',snd:['growl','steps'],fx:{shake:1,red:.15},go:'c3_cri2',t:['No andar de baixo, as cabeças se viram para cima. Um deles já sobe os degraus.','Os dois voltam para o apartamento, trancam a porta e não fazem nenhum som.','A:A gente trouxe comida. E trouxe eles.','K:Então agora a gente faz a conta, e faz direito.']});}
{/* a volta para o apartamento com a chave */const N=G.D.nodes;
N.c3_busca7.go='c3_busca8';
N.c3_busca7.t=['No andar de baixo, as cabeças se viram para cima. Um deles já sobe os degraus.','A:Eles estão vindo.','K:Para o nosso apartamento. Não olha para trás.'];
G.add('c3_busca8',{img:'ext_busca_chave',title:'A chave certa',who:'A',amb:'cerco',snd:['steps','growl'],fx:{shake:1,red:.15},go:'c3_cri2',t:['Anny enfia uma chave na fechadura. Não é essa. A lanterna treme junto com o molho.','K:Anny. Agora.','Ele atira a última bala no primeiro que chega perto.','A fechadura gira. Os dois entram, trancam a porta e não fazem nenhum som.','A:A gente trouxe comida. E trouxe eles.','K:Então agora a gente faz a conta, e faz direito.']});}
{/* batidas na porta e barricada */const N=G.D.nodes;
N.c3_busca8.go='c3_busca9';
N.c3_busca8.t=['Anny enfia uma chave na fechadura. Não é essa. A lanterna treme junto com o molho.','K:Anny. Agora.','Ele atira a última bala no primeiro que chega perto.','A fechadura gira. Os dois se jogam para dentro e batem a porta.'];
G.add('c3_busca9',{img:'ext_busca_batidas',title:'Do outro lado',who:'A',amb:'cerco',snd:['knock','scratch'],fx:{shake:1},go:'c3_busca10',t:['Algo bate na madeira. Uma vez, depois muitas.','A:A tranca não vai aguentar.','K:Segura. Eu puxo o armário.']});
G.add('c3_busca10',{img:'ext_busca_barricada',title:'Segura a porta',who:'A',amb:'cerco',snd:['knock','door'],fx:{shake:1},go:'c3_cri2',do:{energia:-10,seguranca:10},t:['Armário, cadeiras, caixas. Os dois empurram até a porta parar de tremer.','As batidas continuam por muito tempo. Depois, vão embora.','A:A gente trouxe comida. E trouxe eles.','K:Então agora a gente faz a conta, e faz direito.']});}
{/* Lia ajuda depois da busca */const N=G.D.nodes;
N.c3_busca10.go='c3_lia_panela';
N.c3_busca10.t=['Armário, cadeiras, caixas. Os dois empurram até a porta travar.','As batidas não param. A madeira estala a cada golpe.','A:Por quanto tempo isso aguenta?','K:Não o bastante.'];
G.add('c3_lia_panela',{img:'ext_lia_panela',title:'Do outro lado da rua',amb:'cerco',snd:['glass','growl'],fx:{shake:1},go:'c3_latas',t:s=>['Na chuva, a janela da frente se abre. A moça ruiva se debruça e solta uma panela grande no vazio.',s.f.ajudou_sobrevivente?'L:Aqui, seus surdos! Aqui embaixo!':'L:Não é por vocês dois. É que eu sei como é ouvir isso na porta.','O metal estoura na calçada. Os passos no corredor descem atrás do barulho, um por um.','A:É a Lia. Ela puxou eles para a rua.']});
G.add('c3_latas',{img:'ext_contando_latas',title:'A conta da noite',who:'A',amb:'velas',go:'c3_lia_obrigada',t:['Com a porta em silêncio, Anny tira as latas da mochila e põe uma por uma na mesa.','K:O pente está vazio. Agora esta arma só faz peso.','A:A gente trouxe comida. E trouxe eles.','K:Então agora a gente faz a conta, e faz direito.','A:Faço. Mas antes eu preciso agradecer alguém.']});
G.add('c3_lia_obrigada',{img:'ext_lia_obrigada',title:'Obrigada pela ajuda',who:'A',amb:'noite',mus:'flor',go:'c3_lia_caderno',t:s=>['A chuva para. Anny escreve em letras grandes e levanta o caderno na varanda.','Lia responde da janela: DE NADA!',s.f.ajudou_sobrevivente?'A:A gente dividiu água. Ela devolveu a nossa vida.':s.f.ignorou_lia?'A:A gente fingiu que não viu essa moça. E ela ajudou mesmo assim.':'A:A gente não deu nada para ela. E ela ajudou mesmo assim.']});
G.add('c3_lia_caderno',{img:'ext_varanda_caderno',title:'O que não cabe na conta',who:'A',amb:'noite',go:'c3_cri2',t:['Mais tarde, a janela de Lia está fechada. Anny fica na varanda com o caderno aberto.','Ela anota latas, água e dias. Depois para, com o lápis no ar.','A:Latas eu consigo contar. O que ela arriscou, não.','A:Se ela precisar, a gente vai.']});}
{/* a ligação */const N=G.D.nodes;
N.c3_lia_caderno.go='c3_ligacao';
G.add('c3_ligacao',{img:'ext_ligacao',title:'Um risco de sinal',amb:'velas',go:'c3_cri2',do:{diary:'O celular de Kael pegou sinal por um minuto. Uma gravação do quartel mandou não esperar resgate.'},t:['O celular de Kael, desligado desde o apagão para poupar bateria, acende com um risco de sinal. Ele liga para o quartel.','A espingarda que acharam na casa fica na poltrona. Sem cartucho, só serve para assustar.','Uma gravação atende: “Não retornem à base. Não esperem resgate. Sigam para o norte.” Depois, chiado.','A:O que disseram?','K:Que ninguém vem buscar a gente.','A:Então a saída é por nossa conta.','K:É. E precisa ser antes da comida acabar.']});}
{/* boa noite, Lia */const N=G.D.nodes;
N.c3_ligacao.go='c3_lia_aceno';
G.add('c3_lia_aceno',{img:'ext_lia_aceno',title:'Boa noite, Lia',who:'A',amb:'noite',mus:'flor',go:'c3_cri2',t:['De volta à varanda, Anny vê a janela da frente se abrir. Lia acena. Anny levanta a mão devagar.','A:Ela não sabe que a gente está falando em ir embora.','A:Ainda não consigo contar. Hoje, só boa noite.','Lia espera um segundo a mais antes de fechar a janela.']});}
})();

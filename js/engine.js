(function(){
const clamp=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));
const ATT=['saude','hidr','alim','energia','sanidade','infeccao'],REL=['confAnny','confAliados','reputacao','moral','confHelena','confDavi','confAugusto','seguranca','perigo','percepcao'];
G.clamp=clamp;
let mem={};
G.store={get(k){try{const v=localStorage.getItem(k);return v?JSON.parse(v):mem[k]||null}catch(e){return mem[k]||null}},
set(k,v){mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){delete mem[k];try{localStorage.removeItem(k)}catch(e){}}};
G.fresh=()=>({v:1,node:'c1_estacao',ch:1,day:1,hour:16,saude:100,hidr:90,alim:85,energia:80,sanidade:90,infeccao:0,
confAnny:20,percepcao:40,confAliados:40,reputacao:50,moral:60,confHelena:30,confDavi:30,confAugusto:30,seguranca:40,perigo:20,sob:2,xp:0,
inv:{barras:2,agua:2,mochila:1},f:{},docs:[],diary:[],met:['K','A'],hist:[],rolls:[],choices:[],chal:[],got:{food:0,water:0},used:[],encounters:0,explored:0,points:null,hubDone:{}});
G.total=(s,ks)=>ks.reduce((t,k)=>t+(s.inv[k]||0),0);
G.food=s=>G.total(s,['enlatados','biscoitos','barras','pereciveis']);
G.water=s=>G.total(s,['agua','bebidas']);
G.addItem=(s,k,n)=>{const lim=G.ITEMS[k][4],old=s.inv[k]||0,v=clamp(old+n,0,lim);s.inv[k]=v;if(!v)delete s.inv[k];
 if(v>old){if(['enlatados','biscoitos','barras','pereciveis'].includes(k))s.got.food+=v-old;if(['agua','bebidas'].includes(k))s.got.water+=v-old}return v-old};
G.apply=(s,e)=>{const msg=[];if(!e)return msg;if(typeof e==='function'){e(s);return msg}
 const names={saude:'Saúde',hidr:'Hidratação',alim:'Alimentação',energia:'Energia',sanidade:'Sanidade',infeccao:'Infecção',confAnny:'Confiança Kael–Anny',confAliados:'Confiança dos aliados',reputacao:'Reputação',moral:'Moral',confHelena:'Helena',confDavi:'Davi',confAugusto:'Augusto',seguranca:'Segurança',perigo:'Perigo',percepcao:'Percepção'};
 for(const k of [...ATT,...REL])if(e[k]){s[k]=clamp((s[k]??40)+e[k]);msg.push(names[k]+(e[k]>0?' +':' −')+Math.abs(e[k]))}
 if(e.inv)for(const k in e.inv){const d=G.addItem(s,k,e.inv[k]);const n=e.inv[k]>0?d:e.inv[k];if(n)msg.push(G.ITEMS[k][0]+(n>0?' +':' −')+Math.abs(n))}
 if(e.f)[].concat(e.f).forEach(x=>s.f[x]=true);
 if(e.doc)[].concat(e.doc).forEach(d=>{if(!s.docs.includes(d)){s.docs.push(d);msg.push('Documento: '+G.DOCS[d][0])}});
 if(e.meet)[].concat(e.meet).forEach(m=>{if(!s.met.includes(m))s.met.push(m)});
 if(e.sob){s.sob=Math.max(2,s.sob+e.sob);msg.push('Sobreviventes '+(e.sob>0?'+':'−')+Math.abs(e.sob))}
 if(e.xp)s.xp+=e.xp;
 if(e.diary)s.diary.push({ch:s.ch,day:s.day,t:e.diary});
 if(e.min){s.hour+=e.min/60;while(s.hour>=24){s.hour-=24;s.day++}}
 if(e.hour!=null)s.hour=e.hour;
 if(e.days)s.day+=e.days;if(e.day!=null)s.day=e.day;
 return msg};
/* Probabilidade: base + bônus − penalidades, limitada a 0–100 */
G.prob=(s,r)=>{const p=[['Base da ação',r.base]];const add=(n,v)=>{v=Math.round(v);if(v)p.push([n,v])};
 add('Experiência',Math.min(10,s.xp*.8));
 if((r.dark||G.night(s))&&s.inv.lanterna&&s.inv.pilhas)add('Lanterna com pilhas',8);
 (r.use||[]).forEach(([k,v,n])=>{if(k in G.ITEMS?s.inv[k]:s.f[k])add(n||G.ITEMS[k][0],v)});
 if(s.percepcao>50)add('Percepção de Anny',Math.min(6,(s.percepcao-40)*.2));
 add('Informações coletadas',Math.min(8,s.docs.length));
 if(s.energia<60)add('Energia baixa',-(60-s.energia)*.35);
 if(s.saude<60)add('Ferimentos',-(60-s.saude)*.3);
 if(s.sanidade<55)add('Sanidade baixa',-(55-s.sanidade)*.25);
 if(s.hidr<40)add('Sede',-(40-s.hidr)*.2);
 if(G.night(s))add('Noite',-6);
 add('Criaturas na região',-s.perigo*.12);
 if(r.noise)add('Barulho',-r.noise);
 if(r.time)add('Tempo de exposição',-r.time*.2);
 return{p:clamp(p.reduce((a,x)=>a+x[1],0)),parts:p}};
G.night=s=>s.hour<6||s.hour>=19;
G.roll=(s,label,r)=>{const {p}=G.prob(s,r),n=Math.random()*100,ok=n<p;s.rolls.push({label,p,ok,ch:s.ch,n:Math.round(n)});s.xp+=1;return{p,ok,n}};
/* Passagem de dias: consumo conforme o racionamento escolhido */
G.passDays=(s,days,mode)=>{const k={farto:1.4,normal:1,pouco:.6}[mode];let eat=0,drink=0;const need=Math.max(1,Math.round(days*.9*k)),needW=Math.max(1,Math.round(days*1.0*k));
 ['pereciveis','biscoitos','barras','enlatados'].forEach(i=>{while(s.inv[i]&&eat<need){G.addItem(s,i,-1);eat++}});
 ['agua','bebidas'].forEach(i=>{while(s.inv[i]&&drink<needW){G.addItem(s,i,-1);drink++}});
 s.used.push({day:s.day,eat:eat/days,drink:drink/days});
 const dA={farto:6,normal:-3,pouco:-14}[mode]-(need-eat)*9,dH={farto:5,normal:-3,pouco:-13}[mode]-(needW-drink)*11;
 s.alim=clamp(s.alim+dA);s.hidr=clamp(s.hidr+dH);
 if(s.alim<35)s.saude=clamp(s.saude-7);if(s.hidr<35)s.saude=clamp(s.saude-10);
 s.sanidade=clamp(s.sanidade-(mode==='pouco'?8:4));s.energia=clamp(s.energia+(mode==='pouco'?0:8));
 s.day+=days;s.points=null;
 return`${days} dia(s) se passaram. Consumo: ${eat} porção(ões) de comida e ${drink} de água.`+(eat<need||drink<needW?' Faltou recurso.':'')};
G.snapshot=s=>s.hist.push({day:s.day,ch:s.ch,saude:s.saude,sanidade:s.sanidade,conf:s.confAnny,food:G.food(s),water:G.water(s)});
G.use=(s,k)=>{const it=G.ITEMS[k];if(!it[3]||!s.inv[k])return[];G.addItem(s,k,-1);return G.apply(s,it[3])};
G.save=s=>G.store.set('morar_save',s);
G.meta=()=>G.store.get('morar_meta')||{unlocked:1,endings:[],snaps:{},set:{sound:true,vol:40,font:100,motion:true,flicker:true,acad:false,cap:true}};
G.setMeta=m=>G.store.set('morar_meta',m);
/* registro da história */
G.add=(id,n)=>{if(G.D.nodes[id])throw new Error('nó repetido '+id);G.D.nodes[id]=n};
G.chapter=(n,name,place,start)=>G.D.ch[n-1]={name,place,start};
})();

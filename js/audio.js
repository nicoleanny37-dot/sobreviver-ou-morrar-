/* Sons originais sintetizados em tempo real (WebAudio). Só começam após um toque.
   Ambiente = som contínuo do lugar (G.audio.amb). Efeito = som de um momento (G.audio.play). */
(function(){const tracks={};let mcur='',ctx,master,bus=null,timers=[],cur='',want='',white,brown;
const cap={train:'[trem sobre os trilhos]',alert:'[alerta de emergência nos celulares]',knock:'[batidas na porta]',alarm:'[sirene]',steps:'[passos]',growl:'[rosnado próximo]',hum:'[zumbido de gerador]',horn:'[buzina]',glass:'[vidro estourando]',brake:'[freios gritando]',door:'[porta abrindo]',engine:'[motor pegando]',radio:'[chiado de rádio]',scratch:'[unhas na porta]'};
function init(){if(ctx)return;const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ctx=new A();master=ctx.createGain();master.connect(ctx.destination);
 const n=ctx.sampleRate*3;white=ctx.createBuffer(1,n,ctx.sampleRate);brown=ctx.createBuffer(1,n,ctx.sampleRate);let l=0;const w=white.getChannelData(0),b=brown.getChannelData(0);
 for(let i=0;i<n;i++){w[i]=Math.random()*2-1;l=(l+.02*w[i])/1.02;b[i]=l*3.5}vol()}
function vol(){const s=G.meta().set;if(master)master.gain.value=s.sound?s.vol/160:0;for(const n in tracks)if(n===mcur)tracks[n].volume=mvol()}
const gain=(v,to)=>{const g=ctx.createGain();g.gain.value=v;g.connect(to);return g};
function filt(type,f,q,to){const x=ctx.createBiquadFilter();x.type=type;x.frequency.value=f;x.Q.value=q||1;x.connect(to);return x}
/* ruído contínuo, com ondulação opcional (vento, multidão) */
function bed(out,buf,type,f,v,lfo,depth,q){const s=ctx.createBufferSource();s.buffer=buf;s.loop=true;const g=gain(v,out);s.connect(filt(type,f,q,g));s.start(0,Math.random()*2);
 if(lfo){const o=ctx.createOscillator(),d=ctx.createGain();o.frequency.value=lfo;d.gain.value=v*(depth||.5);o.connect(d).connect(g.gain);o.start();out.srcs.push(o)}out.srcs.push(s)}
function drone(out,f,type,v,cut){const o=ctx.createOscillator();o.type=type;o.frequency.value=f;o.connect(filt('lowpass',cut||400,1,gain(v,out)));o.start();out.srcs.push(o)}
/* um golpe curto de ruído ou de tom */
function hit(out,when,dur,type,f,v,q,buf){const t=ctx.currentTime+when,s=ctx.createBufferSource();s.buffer=buf||white;const g=ctx.createGain();g.connect(out);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.005);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(filt(type,f,q,g));s.start(t,Math.random()*2);s.stop(t+dur+.05)}
function tone(out,f,dur,v,type,when,to,att){const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+(when||0);o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(att||.02));g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(out);o.start(t);o.stop(t+dur+.05);return o}
const every=(ms,fn,jit)=>{const run=()=>{const id=setTimeout(()=>{if(ctx.state==='running')fn();run()},ms*(1+(jit||0)*(Math.random()-.5)));timers.push(id);if(timers.length>40)timers.splice(0,20)};run()};

/* ───── Músicas (arquivos em audio/) ───── */
const MUS={flor:['flower_maiden','Flower Maiden · Dzivia'],vizinha:['for_12','For 12 · Other Lives'],montanhas:['mountains','Mountains · Message to Bears'],prece:['for_prayer','For Prayer'],calor:['hot_as_day','Hot as Day'],plains:['plains','Plains'],naked:['naked','Naked · James Arthur'],const_:['constellations','Constellations · Jade LeMac'],ninar:['sing_me_to_sleep','Sing Me to Sleep · Alan Walker'],nobody:['nobody','Nobody · Faith Marie'],found:['i_found','I Found · Amber Run'],estrada:['drag_path','Drag Path · Twenty One Pilots'],belle:['belle','Belle · Notre Dame de Paris'],sinner:['sinner','Sinner · Shaya Zamora'],camisa:['in_this_shirt','In This Shirt · The Irrepressibles'],vidro:['vault_of_glass','Vault of Glass · Ursine Vulpine ft. Will Post'],conspira:['conspirators','Conspirators (Et Tu) · Aaryan Shah'],civil:['civilian','Civilian · RinNoreen (Wye Oak)'],wicked:['wicked_game','Wicked Game · Lara Snow (Chris Isaak)']};
let fader=null;
const mvol=()=>{const s=G.meta().set;return s.sound?Math.min(1,s.vol/100*1.1):0};
const duck=()=>{if(bus){const t=ctx.currentTime;bus.gain.cancelScheduledValues(t);bus.gain.setTargetAtTime(mcur?.22:.8,t,.6)}};
function mus(k){k=k&&MUS[k]?k:'';if(k===mcur){if(k&&tracks[k].paused)tracks[k].play().catch(()=>{});return}
 mcur=k;if(k){if(!tracks[k]){const a=new Audio('audio/'+MUS[k][0]+'.mp3');a.loop=true;a.preload='auto';a.volume=0;tracks[k]=a}tracks[k].play().catch(()=>{});if(G.meta().set.cap&&G.ui)G.ui.caption('♪ '+MUS[k][1])}
 if(ctx)duck();clearInterval(fader);fader=setInterval(()=>{let busy=false;for(const n in tracks){const a=tracks[n],to=n===mcur?mvol():0,d=to-a.volume;
  if(Math.abs(d)>.03){a.volume=Math.max(0,Math.min(1,a.volume+Math.sign(d)*.03));busy=true}else{a.volume=to;if(n!==mcur&&!a.paused)a.pause()}}if(!busy)clearInterval(fader)},80)}

/* peças que se repetem nos ambientes */
const rain=(o,v)=>{bed(o,white,'highpass',2500,.05*v);bed(o,white,'bandpass',900,.07*v,.13,.3,.5);every(130,()=>hit(o,0,.03,'bandpass',1800+Math.random()*2600,.09*v,8),1.6)};
const wind=(o,v)=>{bed(o,brown,'lowpass',420,.3*v,.09,.8);bed(o,white,'bandpass',600,.025*v,.17,.9,4)};
const clock=o=>every(1000,()=>{hit(o,0,.03,'bandpass',2600,.16,12);hit(o,.5,.03,'bandpass',1900,.11,12)});
const rails=o=>every(1250,()=>[0,.14,.55,.69].forEach((w,i)=>{hit(o,w,.09,'lowpass',i%2?500:750,.55,1,brown);tone(o,i%2?70:85,.09,.18,'sine',w)}));
const siren=(o,v)=>every(5200,()=>{const s=tone(o,620,2.8,v,'triangle',0,0,.8),t=ctx.currentTime;for(let i=0;i<4;i++)s.frequency.linearRampToValueAtTime(i%2?620:880,t+.7*(i+1))},.5);
const crowd=o=>{bed(o,brown,'bandpass',500,.35,.7,.7,.8);every(1700,()=>tone(o,260+Math.random()*260,.35,.045,'sawtooth',0,180+Math.random()*200,.08),1.4)};
const drip=o=>every(2300,()=>tone(o,1400+Math.random()*500,.12,.09,'sine',0,700),1.4);
const clank=o=>every(6500,()=>[520,788,1210].forEach(f=>tone(o,f,1.1,.035,'square')),1);
const birds=o=>every(2600,()=>{const f=2200+Math.random()*1400;for(let i=0;i<3;i++)tone(o,f,.08,.05,'sine',i*.11,f*1.25)},1.2);
const crickets=o=>every(850,()=>{for(let i=0;i<4;i++)tone(o,4300,.03,.022,'sine',i*.045)},.3);
const heart=o=>every(1050,()=>{tone(o,62,.16,.6);tone(o,54,.16,.45,'sine',.22)});
const groan=(o,v)=>every(7000,()=>tone(o,110,1.8,v,'sawtooth',0,55,.6),1);

const AMB={
 estacao:o=>{wind(o,.6);rain(o,.3);every(9000,()=>[392,330].forEach((f,i)=>tone(o,f,1.2,.07,'sine',i*.5)),.4)},
 trem:o=>{bed(o,brown,'lowpass',180,.45);rails(o);rain(o,.25)},
 parado:o=>{bed(o,brown,'lowpass',120,.25);rain(o,.5);heart(o)},
 caos:o=>{rain(o,.8);crowd(o);siren(o,.09)},
 cidade:o=>{rain(o,.6);wind(o,.7);siren(o,.035);groan(o,.05)},
 chuva:o=>rain(o,1),
 casa:o=>{bed(o,brown,'lowpass',200,.18);clock(o)},
 casachuva:o=>{rain(o,.35);clock(o)},
 velas:o=>{wind(o,.3);every(260,()=>hit(o,0,.02,'highpass',3000,.07),1.8);clock(o)},
 noite:o=>{wind(o,.5);crickets(o);groan(o,.035)},
 cerco:o=>{bed(o,brown,'lowpass',140,.35);heart(o);groan(o,.09)},
 chuveiro:o=>{bed(o,white,'highpass',1200,.12);bed(o,white,'bandpass',600,.12,.4,.25);every(90,()=>hit(o,0,.03,'bandpass',900+Math.random()*2000,.08,6),1.5)},
 carro:o=>{drone(o,48,'sawtooth',.2,220);drone(o,72,'triangle',.12,300);bed(o,brown,'lowpass',300,.2,6,.15);rain(o,.3)},
 vento:o=>wind(o,1),
 loja:o=>{wind(o,.35);drip(o);drone(o,100,'sine',.025)},
 prisao:o=>{drone(o,55,'sawtooth',.07,200);wind(o,.35);clank(o)},
 lab:o=>{drone(o,55,'sawtooth',.11,260);drone(o,110.7,'sine',.05);drip(o);every(3800,()=>tone(o,1320,.08,.04,'square'))},
 tensao:o=>{bed(o,brown,'lowpass',160,.35,.25,.6);drone(o,73.4,'triangle',.1);heart(o)},
 floresta:o=>{wind(o,.5);birds(o)},
 campo:o=>{wind(o,.35);birds(o);[196,246.9,293.7].forEach(f=>drone(o,f,'sine',.018))}};

const FX={
 alert(o){for(let i=0;i<3;i++){tone(o,853,.45,.12,'square',i*.7);tone(o,960,.45,.12,'square',i*.7)}},
 brake(o){tone(o,2900,1.6,.1,'sawtooth',0,1700,.2);hit(o,0,1.7,'bandpass',3200,.18,14)},
 knock(o){[0,.3,.6,1.25,1.5].forEach(w=>{hit(o,w,.18,'lowpass',240,1.2,1,brown);tone(o,95,.16,.6,'sine',w,50)})},
 scratch(o){[0,.55,1.2].forEach(w=>{for(let i=0;i<9;i++)hit(o,w+i*.045,.04,'bandpass',2200+i*130,.3,9)})},
 alarm(o){const s=tone(o,600,3.2,.13,'sawtooth',0,0,.3),t=ctx.currentTime;for(let i=0;i<6;i++)s.frequency.linearRampToValueAtTime(i%2?600:950,t+.5*(i+1))},
 steps(o){for(let i=0;i<6;i++){hit(o,i*.48,.11,'lowpass',i%2?500:380,.8,1,brown);hit(o,i*.48+.03,.05,'bandpass',2000,.1,3)}},
 growl(o){[0,.02].forEach(d=>{const s=tone(o,88+d*200,1.8,.22,'sawtooth',d,46,.25),m=ctx.createOscillator(),g=ctx.createGain();m.frequency.value=27;g.gain.value=16;m.connect(g).connect(s.frequency);m.start();m.stop(ctx.currentTime+2)});hit(o,0,1.6,'bandpass',420,.35,3)},
 glass(o){hit(o,0,.5,'highpass',3500,.7);for(let i=0;i<14;i++)tone(o,2500+Math.random()*3500,.18,.045,'sine',.05+Math.random()*.6)},
 horn(o){[0,.75].forEach(w=>{tone(o,370,.6,.16,'square',w);tone(o,466,.6,.14,'square',w)})},
 door(o){tone(o,180,.9,.08,'sawtooth',0,320,.15);hit(o,.9,.2,'lowpass',300,.9,1,brown)},
 engine(o){for(let i=0;i<5;i++)hit(o,i*.16,.12,'lowpass',300,.8,1,brown);tone(o,40,1.8,.35,'sawtooth',.8,90,.3)},
 radio(o){hit(o,0,1.6,'bandpass',1700,.2,1.5);for(let i=0;i<6;i++)tone(o,500+Math.random()*900,.12,.06,'square',.15+i*.2)},
 hum(o){tone(o,55,3,.25,'sawtooth',0,0,.6);tone(o,110,3,.1,'sine',0,0,.6)},
 heart(o){tone(o,58,.14,.8);tone(o,52,.14,.6,'sine',.2)},
 ok(o){tone(o,523,.2,.14);tone(o,784,.35,.14,'sine',.12)},
 bad(o){tone(o,150,.5,.2,'sawtooth',0,75)}};

function start(k){if(!ctx||!AMB[k]||k===cur)return;const t=ctx.currentTime;timers.forEach(clearTimeout);timers=[];
 if(bus){const old=bus;old.gain.setValueAtTime(old.gain.value,t);old.gain.linearRampToValueAtTime(0,t+.8);setTimeout(()=>{old.srcs.forEach(s=>s.stop());old.disconnect()},900)}
 bus=gain(0,master);bus.srcs=[];bus.gain.setValueAtTime(0,t);bus.gain.linearRampToValueAtTime(mcur?.22:.8,t+1.2);cur=k;AMB[k](bus)}
G.audio={vol,list:{amb:Object.keys(AMB),fx:Object.keys(FX)},
mus,unlock(){if(mcur&&tracks[mcur].paused)tracks[mcur].play().catch(()=>{});init();if(!ctx)return;if(ctx.state==='suspended')ctx.resume();if(want)start(want)},
_mus(){const a=tracks[mcur];return a?{k:mcur,t:a.currentTime,v:a.volume,paused:a.paused,err:a.error&&a.error.code}:{k:mcur}},
amb(k){if(!k)return;want=k;start(k)},
play(n){if(!n)return;[].concat(n).forEach((k,i)=>{const set=G.meta().set;if(i===0&&set.cap&&cap[k]&&G.ui)G.ui.caption(cap[k]);if(ctx&&FX[k])setTimeout(()=>FX[k](master),i*900)})},
_probe(){const a=ctx.createAnalyser();master.connect(a);const d=new Float32Array(a.fftSize);return()=>{a.getFloatTimeDomainData(d);return Math.max(...d.map(Math.abs))}}};
})();

/* interações da cena do banheiro: pontos na imagem e espelho embaçado */
(function(){const $=s=>document.querySelector(s),ui=G.ui,sc=$('#scene');
const W=768,H=1376;let layer=null,ro=null;
const solta=()=>{Object.assign($('#img').style,{position:'',width:'',height:'',left:'',top:'',padding:''});sc.style.flex='';const a=$('#app');a.classList.remove('alto');a.scrollTop=0};
/* imagem de perto: preenche a largura e sobe/desce para os pontos ficarem visíveis abaixo das barras */
function perto(pts,box){const fit=()=>{const im=$('#img'),iw=im.naturalWidth||W,ih=im.naturalHeight||H,top=($('#hud').offsetHeight||100),pad=26;
  const ys=pts.map(m=>m.y/100),a=Math.min(...ys),b=Math.max(...ys);if(innerWidth<900){sc.style.flex='';$('#app').classList.remove('alto')}const w=sc.clientWidth,h=sc.clientHeight;let k=w/iw;const livre=h-top-2*pad;if((b-a)*ih*k>livre)k=Math.max(livre/((b-a)*ih),Math.min(w/iw,(h-top)/ih));
  const mob=innerWidth<900&&!sc.classList.contains('full');
  if(mob){const app=$('#app');k=Math.max(sc.clientWidth/iw,sc.clientHeight/ih);
   /* a cena sempre preenche a tela; se algum ponto ficar cortado, ela cresce até a imagem inteira */
   const cabe=()=>{const h=sc.clientHeight,Hd=ih*k,f={ext_vagao_senhora:.63}[im.dataset.id]||(a+b)/2,y=Math.max(h-Hd,Math.min(0,top+(h-top)/2-f*Hd));return{y,h,Hd,ok:pts.length<2||(a*Hd+y>=top+8&&b*Hd+y<=h-pad)}};
   /* imagem larga: a cena encurta para a altura dela, sem cortar os lados */
   const alt=ih*sc.clientWidth/iw;if(pts.length>1&&alt<sc.clientHeight-1){sc.style.flex='0 0 '+Math.floor(alt)+'px';k=sc.clientWidth/iw}
   let r=cabe();if(!r.ok&&ih*sc.clientWidth/iw>sc.clientHeight+1){app.classList.add('alto');sc.style.flex='0 0 '+Math.round(ih*sc.clientWidth/iw)+'px';k=Math.max(sc.clientWidth/iw,sc.clientHeight/ih);r=cabe();}
   var Wd=iw*k,Hd=r.Hd,x=(sc.clientWidth-Wd)/2,yy=r.y;
  }else{var Wd=iw*k,Hd=ih*k,x=(w-Wd)/2,yy=Math.max(Math.min(0,h-Hd),Math.min(Math.max(0,h-Hd,top+pad-a*Hd),top+(h-top)/2-(a+b)/2*Hd));}
  const css={width:Wd+'px',height:Hd+'px',left:x+'px',top:yy+'px'};Object.assign(im.style,css,{position:'absolute',padding:'0'});if(box)Object.assign(box.style,css)};
 if(ro)ro.disconnect();ro=new ResizeObserver(fit);ro.observe(sc);$('#img').addEventListener('load',fit,{once:true});fit()}
function clear(){solta();if(ro){ro.disconnect();ro=null}if(layer){layer.remove();layer=null}sc.classList.remove('explore','mirror','flash','steam')}
function mk(cls){layer=document.createElement('div');layer.className=cls;sc.appendChild(layer);return layer}
ui.clearFx=clear;
const C=G.custom={};
C.explore=function(id,n){const S=ui.S;S.mem=S.mem||[];
 const draw=()=>{clear();ui.scene(n.img,{});sc.classList.add('explore');
  const left=3-S.mem.length;$('#text').innerHTML=`<div class="line"><div><p>${left>0?n.t[0]:'O vapor está baixando. Falta o espelho.'}</p></div></div>`;
  const ch=$('#choices');ch.innerHTML='';if(left<=0){ui.btn('Encarar o espelho ▸',()=>{clear();ui.after(n.go)},'','next');return}
  ch.innerHTML=`<p class="points">Lembranças restantes: <b>${left}</b> · toque nos pontos da imagem ou escolha abaixo</p>`;
  const box=mk('hots');G.MEM.forEach(m=>{if(S.mem.includes(m.id))return;
   const b=document.createElement('button');b.className='hot';b.style.left=m.x+'%';b.style.top=m.y+'%';b.setAttribute('aria-label',m.name+': '+m.obj);b.onclick=()=>memory(m);box.appendChild(b);
   ui.btn(m.name,()=>memory(m),m.obj)});
  perto(G.MEM,box)};
 const memory=m=>{G.audio.unlock();clear();ui.scene(m.img||'banho_chuveiro',{fog:1});sc.classList.add('flash');$('#title').textContent=m.name;
  ui.talk(m.t,()=>{$('#choices').innerHTML='';m.ch.forEach(([label,eff,reply])=>ui.btn(label,()=>{S.mem.push(m.id);S.choices.push({ch:S.ch,day:S.day,t:m.name+': '+label,imp:false});ui.fx(eff);G.save(S);
    $('#choices').innerHTML='';ui.talk([reply],()=>{$('#choices').innerHTML='';ui.btn('Voltar ao banheiro ▸',()=>{$('#title').textContent=n.title||'';draw()},'','next')})}))})};
 draw()};

C.look=function(id,n){const S=ui.S;S.seen=S.seen||{};const seen=S.seen[id]||(S.seen[id]=[]);
 const draw=()=>{clear();ui.scene(n.img,n.fx);sc.classList.add('explore');$('#title').textContent=n.title||'';
  $('#text').innerHTML=`<div class="line"><div><p>${n.t[0]}</p></div></div>`;const ch=$('#choices');ch.innerHTML='';
  const left=n.max-seen.length;
  if(left>0){ch.innerHTML=`<p class="points">Olhar em volta: <b>${left}</b> · toque nos pontos da imagem</p>`;const box=mk('hots');
   n.pts.forEach((m,k)=>{if(seen.includes(k))return;const b=document.createElement('button');b.className='hot';b.style.left=m.x+'%';b.style.top=m.y+'%';b.setAttribute('aria-label',m.name+': '+m.obj);
    b.onclick=()=>{clear();ui.scene(n.img,n.fx);sc.classList.add('explore');perto([m]);$('#title').textContent=m.name;ui.talk(m.t,()=>{seen.push(k);ui.fx(m.eff);G.save(S);$('#choices').innerHTML='';ui.btn('Voltar ▸',draw,'','next')})};box.appendChild(b)});
   perto(n.pts,box)}
  n.ch.forEach(c=>ui.btn(c.t,()=>{clear();S.choices.push({ch:S.ch,day:S.day,t:c.t,imp:!!(c.do&&c.do.f)});ui.fx(c.do);ui.after(Array.isArray(c.go)?c.go.find(a=>!a[0]||a[0](S))[1]:c.go)},c.info))};
 draw()};
C.mirror=function(id,n){const S=ui.S;clear();ui.scene(n.img,{});sc.classList.add('mirror');
 const box=mk('glass');box.innerHTML='<img src="img/scenes/banho_reflexo.webp" alt="Reflexo de Anny no espelho"><p class="finger">1 · ALERTA<br>2 · GRITO</p><canvas aria-hidden="true"></canvas>';
 const c=box.querySelector('canvas');let x,done=false,down=false;
 const paint=()=>{const r=box.getBoundingClientRect();c.width=r.width||260;c.height=r.height||320;x=c.getContext('2d');
  x.fillStyle='#b9c4c8';x.fillRect(0,0,c.width,c.height);for(let i=0;i<500;i++){x.fillStyle=Math.random()<.5?'#ffffff14':'#8d9aa018';x.beginPath();x.arc(Math.random()*c.width,Math.random()*c.height,1+Math.random()*9,0,7);x.fill()}};
 requestAnimationFrame(paint);
 const cleared=()=>{const d=x.getImageData(0,0,c.width,c.height).data;let z=0,t=0;for(let i=3;i<d.length;i+=64){t++;if(d[i]<40)z++}return z/t};
 const wipe=e=>{if(!down||done)return;const r=c.getBoundingClientRect();x.globalCompositeOperation='destination-out';x.fillStyle='#000';x.beginPath();x.arc(e.clientX-r.left,e.clientY-r.top,30,0,7);x.fill();if(cleared()>.38)reveal()};
 c.onpointerdown=e=>{down=true;c.setPointerCapture(e.pointerId);wipe(e)};c.onpointermove=wipe;c.onpointerup=c.onpointercancel=()=>down=false;
 const reveal=()=>{if(done)return;done=true;c.classList.add('gone');box.classList.add('lit');G.audio.play('alert');
  const inv=S.mem.includes('mochila');
  const lines=['O próprio rosto aparece em pedaços. Mais magro. Os olhos de quem dorme com um ouvido aberto.',
   'No vidro, onde o dedo passou, ela escreve sem pensar: 1, alerta. 2, grito.',
   inv?'A:Eu já tinha visto a ordem. Só não tinha perguntado o que ela quer dizer.':'A:Espera. O celular apitou antes. A mulher gritou depois.',
   'A:Um aviso não responde a uma coisa que ainda não aconteceu. Causa não vem depois do efeito.',
   'A:Então já tinha começado antes do nosso vagão. Alguém sabia. E escolheu não dizer o que era.'];
  if(S.docs.includes('radio'))lines.push('A:E o rádio mandou evitar a ala de pesquisa da penitenciária. Por que uma penitenciária teria uma ala de pesquisa?');
  lines.push('A:Se alguém avisou, alguém estava olhando.');
  ui.fx({doc:'suspeita',percepcao:8,sanidade:-4});S.diary.push({ch:S.ch,day:S.day,t:'No espelho: o alerta chegou antes do primeiro grito.'});G.save(S);
  $('#choices').innerHTML='';ui.talk(lines,()=>{$('#choices').innerHTML='';ui.btn('Sair do banheiro ▸',()=>{clear();ui.after(n.go)},'','next')})};
 $('#text').innerHTML=`<div class="line"><div><p>${n.t[0]}</p></div></div>`;$('#choices').innerHTML='';ui.btn('Limpar o espelho',reveal,'ou passe o dedo no vidro')};
})();

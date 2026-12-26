/* Gráficos em SVG: linhas, barras, histograma e tabelas, sempre com título, eixos e legenda */
(function(){const COL=['#e8e4de','#d0414b','#9db5a0','#d9a85b'];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function frame(d,max,body){const W=320,H=190;let g='';for(let i=0;i<=4;i++){const y=150-i*32.5,v=max*i/4;g+=`<line x1="36" x2="312" y1="${y}" y2="${y}" stroke="#ffffff1c"/><text x="32" y="${y+3}" text-anchor="end">${+v.toFixed(v<10?1:0)}</text>`}
 return`<figure class="chart"><figcaption>${esc(d.title)}</figcaption><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(d.title)}">${g}${body}<text x="174" y="186" text-anchor="middle">${esc(d.xl||'')}</text><text x="10" y="90" transform="rotate(-90 10 90)" text-anchor="middle">${esc(d.yl||'')}</text></svg>`+
 (d.series?`<p class="legend">${d.series.map((s,i)=>`<span><i style="background:${COL[i]}"></i>${esc(s[0])}</span>`).join('')}</p>`:'')+`<output class="pt">Toque num ponto para ver o valor.</output></figure>`}
G.chart={line(d){const max=Math.max(1,...d.series.flatMap(s=>s[1]))*1.1,n=d.x.length,X=i=>48+(n>1?i*252/(n-1):126),Y=v=>150-v/max*130;let b='';
 d.series.forEach((s,k)=>{b+=`<polyline fill="none" stroke="${COL[k]}" stroke-width="2" ${k?`stroke-dasharray="${k*4} 3"`:''} points="${s[1].map((v,i)=>X(i)+','+Y(v)).join(' ')}"/>`;
  s[1].forEach((v,i)=>b+=`<circle cx="${X(i)}" cy="${Y(v)}" r="5" fill="${COL[k]}" tabindex="0" data-v="${esc(s[0]+' · '+d.x[i]+': '+Math.round(v*10)/10)}"/>`)});
 d.x.forEach((x,i)=>{if(n<10||i%Math.ceil(n/8)===0)b+=`<text x="${X(i)}" y="166" text-anchor="middle">${esc(x)}</text>`});return frame(d,max,b)},
bar(d,hist){const max=Math.max(1,...d.v)*1.15,w=264/d.v.length;let b='';d.v.forEach((v,i)=>{const h=v/max*130,x=42+i*w;b+=`<rect x="${x+(hist?0:w*.15)}" y="${150-h}" width="${w*(hist?.98:.7)}" height="${h}" fill="#8d2234" tabindex="0" data-v="${esc(d.x[i]+': '+v)}"/><text x="${x+w/2}" y="${145-h}" text-anchor="middle">${v}</text><text x="${x+w/2}" y="166" text-anchor="middle">${esc(d.x[i])}</text>`});return frame(d,max,b)},
hist(d){return this.bar(d,true)},
dots(d){const c={};d.v.forEach(v=>c[v]=(c[v]||0)+1);const lo=Math.min(...d.v),hi=Math.max(...d.v),X=v=>48+(hi>lo?(v-lo)*252/(hi-lo):126);let b='';
 for(let v=lo;v<=hi;v++){for(let i=0;i<(c[v]||0);i++)b+=`<circle cx="${X(v)}" cy="${142-i*12}" r="5" fill="#d9a85b" tabindex="0" data-v="${v}: ${c[v]} vez(es)"/>`;b+=`<text x="${X(v)}" y="166" text-anchor="middle">${v}</text>`}
 return this.wrap(d,`<line x1="36" x2="312" y1="150" y2="150" stroke="#ffffff40"/>${b}`)},
pie(d){const t=d.v.reduce((a,b)=>a+b),C=['#8d2234','#d9a85b','#9db5a0','#5c6b8a','#e8e4de'];let a=-Math.PI/2,b='';
 d.v.forEach((v,i)=>{const e=a+v/t*2*Math.PI,pt=r=>(110+78*Math.cos(r))+' '+(92+78*Math.sin(r));b+=`<path d="M110 92L${pt(a)}A78 78 0 ${v/t>.5?1:0} 1 ${pt(e)}Z" fill="${C[i%5]}" tabindex="0" data-v="${esc(d.x[i]+': '+v)}"/><rect x="206" y="${44+i*20}" width="9" height="9" fill="${C[i%5]}"/><text x="220" y="${52+i*20}">${esc(d.x[i]+': '+v)}</text>`;a=e});return this.wrap(d,b)},
box(d){const [min,q1,md,q3,max]=d.five,out=d.out||[],hi=Math.max(max,...out),lo=min,X=v=>30+(v-lo)/(hi-lo||1)*270;
 let b=`<line x1="${X(min)}" x2="${X(q1)}" y1="90" y2="90" stroke="#e8e4de"/><line x1="${X(q3)}" x2="${X(max)}" y1="90" y2="90" stroke="#e8e4de"/><rect x="${X(q1)}" y="64" width="${X(q3)-X(q1)}" height="52" fill="#8d2234" stroke="#e8e4de"/><line x1="${X(md)}" x2="${X(md)}" y1="64" y2="116" stroke="#fff" stroke-width="2"/>`;
 [min,max].forEach(v=>b+=`<line x1="${X(v)}" x2="${X(v)}" y1="76" y2="104" stroke="#e8e4de"/>`);out.forEach(v=>b+=`<circle cx="${X(v)}" cy="90" r="4" fill="#d9a85b"/>`);
 [[min,138],[q1,152],[md,138],[q3,152],[max,138]].concat(out.map(v=>[v,152])).forEach(([v,y])=>b+=`<text x="${X(v)}" y="${y}" text-anchor="middle">${v}</text>`);return this.wrap(d,b)},
scatter(d){const mx=Math.max(...d.px),my=Math.max(...d.py),X=v=>44+v/mx*256,Y=v=>150-v/my*128;let b='<line x1="36" x2="312" y1="150" y2="150" stroke="#ffffff40"/><line x1="36" x2="36" y1="14" y2="150" stroke="#ffffff40"/>';
 d.px.forEach((x,i)=>b+=`<circle cx="${X(x)}" cy="${Y(d.py[i])}" r="5" fill="#d9a85b" tabindex="0" data-v="x = ${x}, y = ${d.py[i]}"/>`);
 [0,mx/2,mx].forEach(v=>b+=`<text x="${X(v)}" y="164" text-anchor="middle">${+v.toFixed(1)}</text>`);[my/2,my].forEach(v=>b+=`<text x="32" y="${Y(v)+3}" text-anchor="end">${+v.toFixed(1)}</text>`);return this.wrap(d,b)},
wrap(d,body){return`<figure class="chart"><figcaption>${esc(d.title)}</figcaption><svg viewBox="0 0 320 190" role="img" aria-label="${esc(d.title)}">${body}<text x="174" y="186" text-anchor="middle">${esc(d.xl||'')}</text><text x="10" y="90" transform="rotate(-90 10 90)" text-anchor="middle">${esc(d.yl||'')}</text></svg><output class="pt">Toque num ponto para ver o valor.</output></figure>`},
table(d){return`<figure class="chart"><figcaption>${esc(d.title)}</figcaption><div class="scroll"><table><tr>${d.head.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr>${d.rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div></figure>`},
data(d){if(/^(hist|dots|pie|box|scatter)$/.test(d.type))return this[d.type](d);return d.type==='line'?this.line(d):d.type==='bar'?this.bar(d):this.table(d)+(d.bar?this.bar({title:'Gráfico de barras',x:d.bar.x,v:d.bar.v,xl:'Período',yl:d.bar.yl}):'')}};
document.addEventListener('click',e=>{const v=e.target.dataset&&e.target.dataset.v;if(v)e.target.closest('figure').querySelector('.pt').textContent=v});
})();

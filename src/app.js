const $=id=>document.getElementById(id),M=WifiModel,canvas=$('map'),ctx=canvas.getContext('2d');
const initial={x:2.5,y:2.5,band:5,power:18,walls:true,loss:7};let state={...initial};
function color(v){return v>=-55?'#247a80':v>=-67?'#88c8c1':v>=-80?'#efd39b':'#c98e85'}
function draw(){const u=40;ctx.clearRect(0,0,960,640);for(let y=0;y<16;y+=.5)for(let x=0;x<24;x+=.5){ctx.fillStyle=color(M.signal(state,x+.25,y+.25));ctx.fillRect(x*u,y*u,21,21)}ctx.strokeStyle='rgba(255,255,255,.22)';ctx.lineWidth=1;for(let x=0;x<=24;x+=2){ctx.beginPath();ctx.moveTo(x*u,0);ctx.lineTo(x*u,640);ctx.stroke()}for(let y=0;y<=16;y+=2){ctx.beginPath();ctx.moveTo(0,y*u);ctx.lineTo(960,y*u);ctx.stroke()}
if(state.walls){ctx.strokeStyle='#223a4b';ctx.lineWidth=8;for(const w of M.walls){ctx.beginPath();ctx.moveTo(w.x*u,w.a*u);ctx.lineTo(w.x*u,w.b*u);ctx.stroke()}}
ctx.font='bold 18px Arial';ctx.fillStyle='#142c42';['WORKSPACE','MEETING ROOM','STUDY AREA'].forEach((t,i)=>{ctx.fillStyle='rgba(255,255,255,.88)';ctx.fillRect(i*320+20,600,250,28);ctx.fillStyle='#142c42';ctx.fillText(t,i*320+30,620)});
const rx=state.x*u,ry=state.y*u;ctx.beginPath();ctx.arc(rx,ry,18,0,Math.PI*2);ctx.fillStyle='#142c42';ctx.fill();ctx.strokeStyle='white';ctx.lineWidth=4;ctx.stroke();ctx.fillStyle='white';ctx.font='bold 16px Arial';ctx.textAlign='center';ctx.fillText('R',rx,ry+6);ctx.textAlign='left';
}
function update(message){for(const k of ['band','power','loss','x','y'])$(k).value=state[k];$('walls').checked=state.walls;for(const k of ['power','loss','x','y'])$(k+'out').textContent=state[k]+(k==='power'?' dBm':k==='loss'?' dB':' m');$('loss').disabled=!state.walls;const m=M.stats(state);$('coverage').textContent=m.coverage.toFixed(1)+'%';$('weak').textContent=m.weak.toFixed(1)+'%';$('avg').textContent=m.avg.toFixed(1)+' dBm';canvas.setAttribute('aria-label',`Coverage heatmap: ${m.coverage.toFixed(1)} percent meets target. Router at X ${state.x}, Y ${state.y} metres. Use arrow keys to move.`);const base=M.stats({...state,x:2.5,y:2.5});$('base-value').textContent=base.coverage.toFixed(1)+'%';$('current-value').textContent=m.coverage.toFixed(1)+'%';$('base-bar').style.width=base.coverage+'%';$('current-bar').style.width=m.coverage+'%';if(message)$('result').textContent=message;draw()}
for(const k of ['band','power','loss','x','y','walls'])$(k).addEventListener('input',()=>{state[k]=k==='walls'?$(k).checked:Number($(k).value);update('Settings changed. Try another router position or find a better placement with these settings.');});
canvas.addEventListener('click',e=>{const r=canvas.getBoundingClientRect();state.x=Math.max(.5,Math.min(23.5,Math.floor((e.clientX-r.left)/r.width*24)+.5));state.y=Math.max(.5,Math.min(15.5,Math.floor((e.clientY-r.top)/r.height*16)+.5));update('Router moved. Compare the coverage and weak-signal area below.');});
canvas.addEventListener('keydown',e=>{const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!dir)return;e.preventDefault();state.x=Math.max(.5,Math.min(23.5,state.x+dir[0]));state.y=Math.max(.5,Math.min(15.5,state.y+dir[1]));update('Router moved using the keyboard.');});
$('reset').onclick=()=>{state={...initial};update('Demo reset. Start near the corner, then try a position closer to the rooms you want to cover.');};
$('optimize').onclick=()=>{const before=M.stats(state),r=M.optimize(state);state=r.state;const gain=r.stats.coverage-before.coverage;update(`Search complete: coverage ${before.coverage.toFixed(1)}% → ${r.stats.coverage.toFixed(1)}% (${gain.toFixed(1)} percentage points gained). Router: X ${state.x} m, Y ${state.y} m. Band, power and wall settings stayed the same. ${gain<.01?'Coverage is tied; average signal is used to select the position.':''}`)};update();

function renderExhibits(){
 let cells='';for(let y=0;y<16;y++)for(let x=0;x<24;x++)cells+=`<rect x="${x*20}" y="${y*20}" width="20.5" height="20.5" fill="${color(M.signal(initial,x+.5,y+.5))}"/>`;
 for(const w of M.walls)cells+=`<path d="M${w.x*20} ${w.a*20}V${w.b*20}" stroke="#102941" stroke-width="4"/>`;
 cells+='<circle cx="50" cy="50" r="16" fill="#102941" stroke="white" stroke-width="3"/><text x="50" y="55" text-anchor="middle" fill="white" font-size="14" font-family="Manrope, sans-serif">R</text>';$('hero-map').innerHTML=cells;
 let svg='',X=d=>50+(d-1)/23*525,Y=v=>250-(v+85)/65*220;
 for(let v=-80;v<=-20;v+=20)svg+=`<path d="M50 ${Y(v)}H575" stroke="#cbd9e5"/><text x="40" y="${Y(v)+4}" text-anchor="end">${v}</text>`;
 for(let d of [1,5,10,15,20,24])svg+=`<text x="${X(d)}" y="278" text-anchor="middle">${d}</text>`;
 svg+='<text x="50" y="17">Estimated signal (dBm)</text><text x="315" y="310" text-anchor="middle">Distance from router (m)</text>';
 for(let b of [2.4,5]){let pts=[];for(let d=1;d<=24;d+=.25)pts.push(`${X(d)},${Y(M.signal({...initial,x:0,y:0,band:b,walls:false},d,0))}`);svg+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${b===2.4?'#087f8c':'#4474ed'}" stroke-width="3.5"/>`;}
 svg+=`<path d="M50 ${Y(-67)}H575" stroke="#ad7247" stroke-dasharray="5 5"/><text x="55" y="${Y(-67)-8}" text-anchor="start" fill="#8b5935">Demo target −67 dBm</text>`;
 $('distance-chart').innerHTML=`<g font-family="Manrope, sans-serif" font-size="12" fill="#52677c">${svg}</g>`;
}renderExhibits();

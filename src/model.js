(function(root){
const walls=[{x:8,a:0,b:6},{x:8,a:8,b:16},{x:16,a:0,b:8},{x:16,a:10,b:16}];
function crossings(rx,ry,x,y){let n=0;for(const w of walls){if((rx<w.x&&x>w.x)||(rx>w.x&&x<w.x)){const t=(w.x-rx)/(x-rx),cy=ry+t*(y-ry);if(cy>=w.a&&cy<=w.b)n++;}}return n;}
function signal(s,x,y){const d=Math.max(1,Math.hypot(x-s.x,y-s.y));return s.power-(20*Math.log10(s.band*1000)-27.55+30*Math.log10(d)+(s.walls?crossings(s.x,s.y,x,y)*s.loss:0));}
function stats(s){let good=0,weak=0,sum=0,min=0;for(let y=.5;y<16;y++)for(let x=.5;x<24;x++){const v=signal(s,x,y);good+=v>=-67;weak+=v< -80;sum+=v;min=Math.min(min,v);}return {coverage:good/384*100,weak:weak/384*100,avg:sum/384,min};}
function optimize(s){let best={...s},score=stats(s);for(let y=.5;y<16;y++)for(let x=.5;x<24;x++){const c={...s,x,y},m=stats(c);if(m.coverage>score.coverage||m.coverage===score.coverage&&m.avg>score.avg){best=c;score=m;}}return {state:best,stats:score};}
root.WifiModel={walls,signal,stats,optimize,crossings};if(typeof module!=='undefined')module.exports=root.WifiModel;
})(typeof window==='undefined'?globalThis:window);

const secs=[...document.querySelectorAll('section')],links=document.querySelectorAll('nav a');
let cur=0,lock=0,boost=0;
function go(i){
  i=Math.max(0,Math.min(secs.length-1,i));
  boost=(i-cur)*14||boost;cur=i;
  secs.forEach((s,n)=>{s.classList.toggle('on',n===i);s.inert=n!==i});
  secs[i].scrollTop=0;document.body.dataset.s=secs[i].id;
  links.forEach(a=>a.classList.toggle('on',a.textContent!=='Achievements'&&a.dataset.go===secs[i].id));
  history.replaceState(null,'','#'+secs[i].id);
}
const index=id=>Math.max(0,secs.findIndex(s=>s.id===id));
document.querySelectorAll('[data-go]').forEach(a=>a.onclick=e=>{e.preventDefault();go(index(a.dataset.go))});
// jump only when the current section has no more content in that direction
const edge=d=>{const s=secs[cur];return d>0?s.scrollTop+s.clientHeight>=s.scrollHeight-2:s.scrollTop<=0};
function step(d){if(Date.now()<lock)return;lock=Date.now()+800;go(cur+d)}
addEventListener('wheel',e=>{if(e.ctrlKey)return;boost+=e.deltaY*.02;const d=Math.sign(e.deltaY);
  if(Date.now()<lock){e.preventDefault();lock=Math.max(lock,Date.now()+150);return}
  if(d&&edge(d)){e.preventDefault();step(d)}},{passive:false});
let y0,up,down;
addEventListener('touchstart',e=>{y0=e.touches[0].clientY;up=edge(-1);down=edge(1)});
addEventListener('touchend',e=>{const d=y0-e.changedTouches[0].clientY;if(d>60&&down)step(1);if(d<-60&&up)step(-1)});
addEventListener('keydown',e=>{const d={ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1}[e.key];if(d&&edge(d)){e.preventDefault();step(d)}});
addEventListener('hashchange',()=>go(index(location.hash.slice(1))));

// city skyline
let b='';for(let x=0;x<1600;){const w=30+Math.random()*60,h=60+Math.random()*220;
  b+=`<path d="M${x} 300v${-h}h${w/2}v-18h3v18h${w/2-3}v${h}z" fill="#05251a" stroke="#14f1a2" stroke-opacity=".35"/>`;
  for(let j=300-h+12;j<290;j+=16)for(let k=x+8;k<x+w-8;k+=12)if(Math.random()<.22)b+=`<rect x="${k}" y="${j}" width="4" height="6" fill="#14f1a2"/>`;x+=w+4}
document.getElementById('city').innerHTML=`<svg viewBox="0 0 1600 300" preserveAspectRatio="xMidYMax slice">${b}</svg>`;

// particles
const c=document.getElementById('fx'),g=c.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,P;
function size(){W=c.width=innerWidth;H=c.height=innerHeight;P=Array.from({length:Math.min(130,W/10)},()=>({x:Math.random()*W,y:Math.random()*H,z:.3+Math.random()}))}
function draw(){g.clearRect(0,0,W,H);g.strokeStyle=g.fillStyle='#14f1a2';
  for(const p of P){const v=(.25+boost)*p.z;p.y=((p.y-v)%H+H)%H;g.globalAlpha=p.z*.6;g.lineWidth=p.z*2;g.lineCap='round';
    g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x,p.y+Math.max(-90,Math.min(90,v*4))+.1);g.stroke()}
  boost*=.93;if(!calm)requestAnimationFrame(draw)}
addEventListener('resize',()=>{size();if(calm)draw()});
size();go(index(location.hash.slice(1)));draw();

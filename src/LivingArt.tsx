import React,{useEffect,useRef} from 'react';
import type {Mood} from './Bloom';
export const effects=['Corolle','Encre','Constellation','Rubans','Murmuration','Ondes','Cristallisation','Jardin de spores'] as const;
export default function LivingArt({seed,hue,mode=0,still=false,plant=false,shape=1,age=0,dead=false}:{seed:number;hue:number;mode?:number;still?:boolean;plant?:boolean;shape?:number;age?:number;dead?:boolean}){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{const canvas=ref.current;if(!canvas)return;const ctx=canvas.getContext('2d');if(!ctx)return;
 let w=0,h=0,raf=0,last=0,start=performance.now(),rng=seed>>>0;
 const rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296};
 const pts=Array.from({length:220},()=>({a:rand()*Math.PI*2,r:rand(),s:rand(),z:rand(),k:rand()}));
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function resize(){const rect=canvas!.getBoundingClientRect();const d=Math.min(devicePixelRatio||1,1.5,900/Math.max(rect.width,rect.height,1));w=Math.max(1,rect.width);h=Math.max(1,rect.height);canvas!.width=Math.round(w*d);canvas!.height=Math.round(h*d);ctx!.setTransform(d,0,0,d,0,0);draw(still||reduced?6:(performance.now()-start)/1000)}
 const col=(shift:number,l=65,a=1)=>'hsla('+((hue+shift+720)%360)+',65%,'+l+'%,'+a+')';
 function draw(t:number){const c=ctx!;c.clearRect(0,0,w,h);const x=w/2,y=h*.49,R=Math.min(w,h)*.43,g=1-Math.exp(-t*1.35);
 const bg=c.createRadialGradient(x,y,0,x,y,Math.max(w,h)*.65);bg.addColorStop(0,col(10,12));bg.addColorStop(.5,'#101c22');bg.addColorStop(1,'#080e15');c.fillStyle=bg;c.fillRect(0,0,w,h);
 c.save();c.translate(x,y);c.globalAlpha=dead?.27:1;
 if(plant){
 const size=R*(.75+Math.min(age,30)*.009),base=size*.92,top=-size*.9;const branches=5+shape*2+(seed%3);c.lineCap='round';c.lineJoin='round';
 const bend=Math.sin(t*.6)*size*.025;const stem=c.createLinearGradient(0,base,0,top);stem.addColorStop(0,col(-35,28));stem.addColorStop(1,col(25,75));c.strokeStyle=stem;c.lineWidth=3.5;c.beginPath();c.moveTo(0,base);c.bezierCurveTo(-size*.3,base*.3,size*.24,top*.2,bend,top);c.stroke();
 for(let i=0;i<branches;i++){const p=pts[i],side=i%2?1:-1,bY=base-(i+1)/(branches+1)*(base-top),endX=side*size*(.35+p.r*.45)*(1-i/branches*.35),endY=bY-size*(.23+p.s*.21);c.save();c.translate(0,bY);c.rotate(Math.sin(t*.55+i)*.025);c.strokeStyle=col(i*5,50,.9);c.lineWidth=1.5;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(endX*.45,-size*.08,endX,endY-bY);c.stroke();c.translate(endX,endY-bY);
 for(let j=0;j<3+shape;j++){c.save();c.rotate(j*2.39+p.a);const l=size*(.15+p.s*.12);const grad=c.createLinearGradient(0,0,0,-l);grad.addColorStop(0,col(-30+i*8,28,.8));grad.addColorStop(1,col(20+i*8,70,.85));c.fillStyle=grad;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-l*.6,-l*.35,-l*.32,-l*.95,0,-l);c.bezierCurveTo(l*.48,-l*.75,l*.45,-l*.2,0,0);c.fill();c.strokeStyle=col(40,80,.22);c.lineWidth=.6;c.beginPath();c.moveTo(0,0);c.lineTo(0,-l*.85);c.stroke();c.restore()}
 const petals=4+Math.floor(p.k*5);for(let j=0;j<petals;j++){c.save();c.rotate(j*Math.PI*2/petals+t*.03);const l=size*(.09+p.r*.07);c.fillStyle=col(65+i*15,75,.48);c.beginPath();c.ellipse(0,-l*.65,l*.38,l,0,0,Math.PI*2);c.fill();c.restore()}c.fillStyle=col(80,90);c.beginPath();c.arc(0,0,2.4,0,7);c.fill();c.restore()}
 for(let i=0;i<8;i++){c.strokeStyle=col(-20,40,.35);c.lineWidth=1;c.beginPath();c.moveTo(0,base);c.quadraticCurveTo((i-3.5)*size*.09,base+size*.1,(i-3.5)*size*.15,base+size*.18);c.stroke()}
 }
 else {const m=mode%effects.length;c.globalCompositeOperation='screen';
 if(m===0||m===6){const layers=m===6?6:9;for(let j=layers;j>0;j--){c.beginPath();const r=R*j/layers*g;for(let i=0;i<=300;i++){const a=i/300*Math.PI*2;const k=m===6?Math.cos(6*a)*.28:Math.sin(a*(5+seed%5)+j*.6+t*.15)*.29;const rr=r*(.73+k);const xx=Math.cos(a)*rr,yy=Math.sin(a)*rr;if(i===0)c.moveTo(xx,yy);else c.lineTo(xx,yy)}c.closePath();c.fillStyle=col(j*19,55,.07);c.fill();c.strokeStyle=col(j*16,70,.5);c.lineWidth=.8;c.stroke()}}
 if(m===1||m===3||m===4){for(let j=0;j<65;j++){const p=pts[j];c.beginPath();for(let i=0;i<=80;i++){const u=i/80,a=p.a+u*(m===3?4.5:2)+Math.sin(u*4+t*.25+p.z*6)*.65;const r=R*g*u*(.25+p.r*.9);const xx=Math.cos(a)*r+(m===4?Math.sin(u*8+p.a)*R*.25:0),yy=Math.sin(a)*r*(m===3?.7:1);if(i===0)c.moveTo(xx,yy);else c.lineTo(xx,yy)}c.strokeStyle=col(p.z*100,55,.09+p.s*.28);c.lineWidth=m===1?2+p.s*5:.5+p.s*1.5;c.stroke()}}
 if(m===5){for(let j=0;j<20;j++){c.beginPath();const r=R*g*(j+1)/20;for(let i=0;i<=150;i++){const a=i/150*Math.PI*2,rr=r*(1+.07*Math.sin(a*7+j*.5-t));const xx=Math.cos(a)*rr,yy=Math.sin(a)*rr*.68;if(i===0)c.moveTo(xx,yy);else c.lineTo(xx,yy)}c.strokeStyle=col(j*8,65,.4);c.lineWidth=1.2;c.stroke()}}
 const positions=pts.map(p=>{const a=p.a+t*(.04+p.s*.1),r=R*g*(m===7?Math.sqrt(p.r):p.r);return [Math.cos(a)*r,Math.sin(a)*r]});
 if(m===2){for(let i=0;i<90;i++)for(let j=i+1;j<90;j++){const a=positions[i],b=positions[j],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d<R*.16){c.strokeStyle=col(i*2,70,.25*(1-d/(R*.16)));c.lineWidth=.7;c.beginPath();c.moveTo(...a as [number,number]);c.lineTo(...b as [number,number]);c.stroke()}}}
 positions.forEach(([xx,yy],i)=>{const p=pts[i],r=m===7?2+p.s*7:.6+p.s*2;c.fillStyle=col(p.z*100,75,.15+p.k*.55);c.beginPath();c.arc(xx,yy,r,0,7);c.fill();if(m===7){c.strokeStyle=col(p.z*100,75,.25);c.stroke()}});
 }
 c.globalCompositeOperation='source-over';c.restore();
 if(!dead){for(let i=0;i<26;i++){const p=pts[i+100],a=p.a+t*.09;const xx=x+Math.cos(a)*R*p.r,yy=y+Math.sin(a)*R*p.r;c.fillStyle=col(p.z*70,85,.12+.25*(.5+.5*Math.sin(t+p.a)));c.beginPath();c.arc(xx,yy,.8+p.s*1.2,0,7);c.fill()}}
 }
 function frame(now:number){raf=requestAnimationFrame(frame);if(document.hidden||now-last<40)return;last=now;draw((now-start)/1000)}
 resize();const observer=new ResizeObserver(resize);observer.observe(canvas);if(!still&&!reduced&&!dead)raf=requestAnimationFrame(frame);return()=>{cancelAnimationFrame(raf);observer.disconnect()};
 },[seed,hue,mode,still,plant,shape,age,dead]);
 return <canvas ref={ref} className="living-art" aria-hidden="true"/>;
}

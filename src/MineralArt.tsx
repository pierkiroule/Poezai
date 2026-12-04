import React,{useEffect,useRef} from 'react';
export default function MineralArt({seed,hue,form=0,growth=0,still=false,bloom=false}:{seed:number;hue:number;form?:number;growth?:number;still?:boolean;bloom?:boolean}){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{const canvas=ref.current;if(!canvas)return;const ctx=canvas.getContext('2d');if(!ctx)return;
 let rng=seed>>>0,w=1,h=1,raf=0,last=0;const start=performance.now();const random=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296};
 const grains=Array.from({length:650},()=>[random(),random(),random()]);const tendrils=Array.from({length:50},()=>[random(),random(),random(),random()]);const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const col=(shift:number,l:number,a=1)=>'hsla('+((hue+shift+720)%360)+',36%,'+l+'%,'+a+')';
 function draw(t:number){const c=ctx!;c.clearRect(0,0,w,h);const x=w*.5,y=h*.49,r=Math.min(w,h)*.43;
 const bg=c.createRadialGradient(x,y,0,x,y,Math.max(w,h)*.68);bg.addColorStop(0,'#2c3029');bg.addColorStop(.55,'#1b211f');bg.addColorStop(1,'#111817');c.fillStyle=bg;c.fillRect(0,0,w,h);
 grains.forEach(([a,b,z])=>{c.fillStyle=z>.5?'#e1c39b0c':'#00000022';c.fillRect(a*w,b*h,1+z,1+z)});
 c.save();c.translate(x,y);const k=bloom?1-Math.exp(-t*1.1):.65+Math.min(growth,20)*.012;const drift=Math.sin(t*.23)*.08;
 // Zaï: topographic basin and capillary roots
 c.lineWidth=.65;for(let i=0;i<8;i++){c.beginPath();c.ellipse(0,r*.81,r*(.28+i*.078),r*(.035+i*.012),0,0,Math.PI*2);c.strokeStyle='rgba(193,159,111,'+(.22-i*.02)+')';c.stroke()}
 const mode=form%8;const count=bloom?44:22+Math.min(growth,16);
 for(let j=0;j<count;j++){const [a,b,z,u]=tendrils[j];const theta=a*Math.PI*2+drift;const length=r*k*(.35+b*.66);c.beginPath();
 for(let i=0;i<=70;i++){const f=i/70;let xx=0,yy=0;const sway=Math.sin(f*5+theta+t*.19)*r*.12*f;
 if(mode===0){xx=Math.sin(theta+f*2.7)*length*f;yy=-length*f+Math.cos(theta)*r*.23*f}
 else if(mode===1){xx=Math.sin(theta+f*8)*length*f*.7;yy=-length*f+sway}
 else if(mode===2){xx=Math.cos(theta+f*3)*length*f;yy=Math.sin(theta+f*3)*length*f-r*.13}
 else if(mode===3){xx=Math.sin(theta*2+f*6)*length*f*.6;yy=-length*f+Math.cos(theta)*r*.15*f}
 else if(mode===4){xx=Math.cos(theta)*length*f;yy=-Math.sin(theta)*length*f*.65-r*.25*Math.sin(f*3)}
 else if(mode===5){xx=Math.sin(theta+f*12)*length*f*.58;yy=-length*f}
 else if(mode===6){const angle=Math.round(theta/(Math.PI/3))*Math.PI/3;xx=Math.cos(angle)*length*f;yy=Math.sin(angle)*length*f-r*.18*Math.sin(f*3)}
 else{xx=Math.cos(theta+f*1.3)*length*f;yy=Math.sin(theta+f*1.3)*length*f*.9}
 if(!bloom)yy+=r*.52*(1-f);else{xx*=1.08;yy*=1.08}
 if(i===0)c.moveTo(xx,yy);else c.lineTo(xx,yy)}
 c.strokeStyle=col(z*50-15,62,.13+u*.36);c.lineWidth=.45+z*1.35;c.stroke();
 // Distinct terminal membranes rather than literal leaves
 const angle=theta+drift,px=Math.cos(angle)*length*.52,py=-length*.64+(bloom?Math.sin(angle)*length*.65:r*.12);
 if(j%2===0){c.save();c.translate(px,py);c.rotate(theta+t*.025);const l=r*(.07+b*.14)*k;const grad=c.createLinearGradient(0,-l,0,l);grad.addColorStop(0,col(20,77,.46));grad.addColorStop(1,col(-15,33,.03));c.fillStyle=grad;c.strokeStyle=col(10,72,.25);c.beginPath();c.moveTo(0,l);c.bezierCurveTo(-l*.85,-l*.35,-l*.4,-l,0,-l);c.bezierCurveTo(l*.7,-l,l*.65,l*.15,0,l);c.fill();c.stroke();c.restore()}
 }
 for(let i=0;i<20;i++){const [a,b,z]=tendrils[i];const th=a*6.283+t*.035;const px=Math.cos(th)*r*b,py=Math.sin(th)*r*b;c.fillStyle=col(z*35,78,.12+.17*Math.sin(t*.7+a*6.28)**2);c.beginPath();c.arc(px,py,1+z*1.4,0,6.283);c.fill()}
 c.restore();}
 function resize(){const box=canvas!.getBoundingClientRect();w=Math.max(1,box.width);h=Math.max(1,box.height);const d=Math.min(devicePixelRatio||1,1.5,900/Math.max(w,h));canvas!.width=Math.max(1,Math.round(w*d));canvas!.height=Math.max(1,Math.round(h*d));ctx!.setTransform(d,0,0,d,0,0);draw(still||reduced?8:(performance.now()-start)/1000)}
 function frame(n:number){raf=requestAnimationFrame(frame);if(document.hidden||n-last<50)return;last=n;draw((n-start)/1000)}
 resize();const ob=new ResizeObserver(resize);ob.observe(canvas);if(!still&&!reduced)raf=requestAnimationFrame(frame);return()=>{ob.disconnect();cancelAnimationFrame(raf)};
 },[seed,hue,form,growth,still,bloom]);
 return <canvas ref={ref} className="mineral-art" aria-hidden="true"/>
}

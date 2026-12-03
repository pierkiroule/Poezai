import React,{useEffect,useRef} from 'react';
import * as THREE from 'three';
export type Mood='light'|'silk'|'spark'|'tide';
export const palettes={light:['#f5d399','#91c9ac','#f9f4dc'],silk:['#d9a8b7','#8d9bcf','#f4e0c3'],spark:['#ffbb77','#e27191','#fff0b6'],tide:['#6ed3d0','#8c9ae8','#d4f7ed']};
export default function Bloom({mood,seed,paused=false}:{mood:Mood;seed:number;paused?:boolean}){
const ref=useRef<HTMLDivElement>(null);
useEffect(()=>{
const host=ref.current;if(!host)return;
let renderer:THREE.WebGLRenderer;
try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:false,powerPreference:'low-power'})}catch{return}
const scene=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,.1,10);cam.position.z=3;
const colors=palettes[mood].map(c=>new THREE.Color(c));
const uniforms={uTime:{value:0},uGrow:{value:0},uAspect:{value:1},uSeed:{value:seed%997/97},uMode:{value:['light','silk','spark','tide'].indexOf(mood)},c0:{value:colors[0]},c1:{value:colors[1]},c2:{value:colors[2]}};
const material=new THREE.ShaderMaterial({uniforms,vertexShader:'varying vec2 vUv; void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
precision highp float; varying vec2 vUv; uniform float uTime,uGrow,uAspect,uSeed,uMode; uniform vec3 c0,c1,c2;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,v=0.;for(int i=0;i<5;i++){v+=a*noise(p);p=mat2(.8,-.6,.6,.8)*p*2.04+13.;a*=.5;}return v;}
void main(){vec2 p=(vUv-.5)*vec2(uAspect,1.);float t=uTime*.09;float r=length(p);float a=atan(p.y,p.x);float speed=.7+uMode*.18;
vec2 q=p*4.;float f=fbm(q+vec2(t*speed,uSeed));float g=fbm(q+vec2(f*2.,-t*.6));float h=fbm(q+vec2(g*2.,f*2.));
float twist=a+2.7*f+sin(r*9.-t)*.6;float filament=pow(.5+.5*sin(twist*(7.+uMode*2.)+r*24.+h*10.),15.);
float ring=pow(.5+.5*cos(r*43.+g*9.-t*2.),12.);float cloud=smoothstep(.22,.85,h)*exp(-r*r*5.);
float mask=1.-smoothstep(uGrow*.72-.13,uGrow*.72+.10,r);
float energy=mask*exp(-r*1.65)*(filament*.66+ring*.14+cloud*.55);
vec3 ink=mix(c0,c1,smoothstep(.2,.8,g));ink=mix(ink,c2,filament*.45);
vec3 bg=vec3(.024,.045,.065);vec3 col=bg+ink*energy*.82;
col+=c2*exp(-r*19.)*(.15+.09*sin(t*4.))*uGrow;
col+= (hash(gl_FragCoord.xy)-.5)*.021;gl_FragColor=vec4(col,1.);}
`});
const plane=new THREE.Mesh(new THREE.PlaneGeometry(2,2),material);scene.add(plane);
const count=900,positions=new Float32Array(count*3),orig=new Float32Array(count*3);
let rng=seed>>>0;function rand(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296}
for(let i=0;i<count;i++){const a=rand()*Math.PI*2,r=Math.sqrt(rand())*.85;orig[i*3]=Math.cos(a)*r;orig[i*3+1]=Math.sin(a)*r;orig[i*3+2]=rand()}
const geom=new THREE.BufferGeometry();geom.setAttribute('position',new THREE.BufferAttribute(positions,3));
const pm=new THREE.PointsMaterial({color:colors[2],size:.009,transparent:true,opacity:.65,depthTest:false,blending:THREE.AdditiveBlending});const points=new THREE.Points(geom,pm);points.frustumCulled=false;points.renderOrder=2;scene.add(points);
host.appendChild(renderer.domElement);
function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5,750/Math.max(w,h)));renderer.setSize(w,h,false);cam.left=-w/h;cam.right=w/h;cam.updateProjectionMatrix();uniforms.uAspect.value=w/h;}
resize();const observer=new ResizeObserver(resize);observer.observe(host);
let frame=0,last=0;const start=performance.now(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function render(now:number){frame=requestAnimationFrame(render);if(now-last<33||document.hidden)return;last=now;const t=paused||reduced?6:(now-start)/1000;const grow=1-Math.exp(-t*.85);uniforms.uTime.value=t;uniforms.uGrow.value=grow;
for(let i=0;i<count;i++){const x=orig[i*3],y=orig[i*3+1],a=t*.024+orig[i*3+2]*.7;positions[i*3]=(x*Math.cos(a)-y*Math.sin(a))*grow;positions[i*3+1]=(x*Math.sin(a)+y*Math.cos(a))*grow;positions[i*3+2]=.1;}
geom.attributes.position.needsUpdate=true;renderer.render(scene,cam);if(paused||reduced)cancelAnimationFrame(frame);}
frame=requestAnimationFrame(render);
return()=>{cancelAnimationFrame(frame);observer.disconnect();geom.dispose();pm.dispose();plane.geometry.dispose();material.dispose();renderer.dispose();renderer.domElement.remove();}
},[mood,seed,paused]);
return <div ref={ref} className={'bloom '+mood} aria-hidden="true"/>;
}
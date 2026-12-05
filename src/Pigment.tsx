import React,{useEffect,useRef} from 'react';
const vertex='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const fragment=`
precision mediump float;
uniform vec2 res, touch;
uniform float time, seed, impact;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}
void main(){
vec2 uv=gl_FragCoord.xy/res,p=(gl_FragCoord.xy-.5*res)/min(res.x,res.y);
vec2 q=p;float t=time*.045;float d=length(p-(touch-.5)*res/min(res.x,res.y));
q+=.12*impact*exp(-d*3.)*vec2(sin(d*18.-time*2.),cos(d*15.-time*2.));
q+=vec2(fb(p*3.+vec2(seed,t)),fb(p*3.+vec2(t,seed+7.)))*.32;
float n=fb(q*4.+vec2(seed,t)),m=fb(q*9.+seed);
float shape=length((q-vec2(.13,.12))*vec2(.95,1.15))+.38*n+.08*sin(q.y*13.+n*9.);
float wash=1.-smoothstep(.34,.79,shape);
float edge=exp(-abs(shape-.57)*22.);
float veins=pow(max(0.,1.-abs(sin(n*30.+q.y*8.))),9.);
vec3 paper=vec3(.956,.934,.88),ink=mix(vec3(.16,.29,.34),vec3(.31,.43,.36),.5+.5*sin(seed));
vec3 ochre=vec3(.72,.43,.22);
vec3 col=mix(paper,ink,wash*(.24+.52*m));
col=mix(col,ochre,smoothstep(.48,.76,n)*wash*.58);
col=mix(col,ink,edge*.28+veins*wash*.13);
col+=(hash(gl_FragCoord.xy)-.5)*.045;
gl_FragColor=vec4(col,1.);
}`;
export default function Pigment({seed,pulse}:{seed:string;pulse:number}){
const ref=useRef<HTMLCanvasElement>(null),ctl=useRef({seed:0,hit:0,x:.5,y:.5});
useEffect(()=>{let n=0;for(const c of seed)n=(Math.imul(n,31)+c.charCodeAt(0))>>>0;ctl.current.seed=(n%1000)/81;ctl.current.hit=performance.now()},[seed,pulse]);
useEffect(()=>{const c=ref.current;if(!c)return;const gl=c.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return;
const compile=(type:number,src:string)=>{const s=gl.createShader(type)!;gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);return null}return s};
const vs=compile(gl.VERTEX_SHADER,vertex),fs=compile(gl.FRAGMENT_SHADER,fragment);if(!vs||!fs)return;
const pr=gl.createProgram()!;gl.attachShader(pr,vs);gl.attachShader(pr,fs);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;
gl.useProgram(pr);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
const u=Object.fromEntries(['res','touch','time','seed','impact'].map(n=>[n,gl.getUniformLocation(pr,n)]));
const resize=()=>{const scale=Math.min(1,720/Math.max(c.clientWidth,c.clientHeight,1));c.width=Math.max(1,Math.floor(c.clientWidth*scale));c.height=Math.max(1,Math.floor(c.clientHeight*scale));gl.viewport(0,0,c.width,c.height)};
const ro=new ResizeObserver(resize);ro.observe(c);resize();let frame=0,last=0,painted=false;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const move=(e:PointerEvent)=>{ctl.current.x=e.clientX/innerWidth;ctl.current.y=1-e.clientY/innerHeight;ctl.current.hit=performance.now();painted=false};window.addEventListener('pointerdown',move);
function render(ms:number){frame=requestAnimationFrame(render);if(document.hidden||ms-last<48||(reduced&&painted&&ms-ctl.current.hit>200))return;last=ms;painted=true;gl.uniform2f(u.res,c.width,c.height);gl.uniform2f(u.touch,ctl.current.x,ctl.current.y);gl.uniform1f(u.time,reduced?0:ms*.001);gl.uniform1f(u.seed,ctl.current.seed);gl.uniform1f(u.impact,reduced?0:Math.exp(-Math.max(0,ms-ctl.current.hit)/1300));gl.drawArrays(gl.TRIANGLE_STRIP,0,4);c.style.opacity='1'}
frame=requestAnimationFrame(render);return()=>{cancelAnimationFrame(frame);ro.disconnect();window.removeEventListener('pointerdown',move);gl.deleteBuffer(b);gl.deleteProgram(pr);gl.deleteShader(vs);gl.deleteShader(fs)}},[]);
return <div className="pigment" aria-hidden="true"><canvas ref={ref}/></div>
}

import * as T from 'three';

let pulse=0;
export const surge=v=>{pulse=v};

export function startWave(){
try{
 const r=new T.WebGLRenderer({canvas:document.getElementById('gl'),antialias:true,alpha:true});
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(55,1,.1,100);cam.position.set(0,2.2,9);
 const X=110,Z=50,pos=new Float32Array(X*Z*3),col=new Float32Array(X*Z*3),a=new T.Color('#1f6bff'),b=new T.Color('#ff2d46');
 for(let i=0;i<X;i++)for(let j=0;j<Z;j++){const k=(i*Z+j)*3,c=a.clone().lerp(b,i/X);pos[k]=(i/X-.5)*28;pos[k+2]=(j/Z-.5)*14;col.set([c.r,c.g,c.b],k)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));
 const m=new T.PointsMaterial({size:.045,vertexColors:true,transparent:true,opacity:.75,blending:T.AdditiveBlending,depthWrite:false});scene.add(new T.Points(g,m));
 const size=()=>{r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};
 size();addEventListener('resize',size);
 let mx=0;addEventListener('pointermove',e=>mx=e.clientX/innerWidth-.5);
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;let t=0;
 const draw=()=>{m.blending=document.documentElement.dataset.theme==='light'?T.NormalBlending:T.AdditiveBlending;t+=.012+pulse*.08;pulse*=.97;
  for(let i=0;i<X;i++)for(let j=0;j<Z;j++)pos[(i*Z+j)*3+1]=Math.sin(i*.16+t)*Math.cos(j*.22+t*.8)*(.55+pulse)-2;
  g.attributes.position.needsUpdate=true;cam.position.x+=(mx*1.6-cam.position.x)*.04;cam.lookAt(0,0,0);r.render(scene,cam);if(!still)requestAnimationFrame(draw)};
 draw();
}catch(e){}

}

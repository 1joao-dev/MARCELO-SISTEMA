import React, { useEffect, useRef, useState } from "react";
import * as T from "three";
import { useReducedMotion } from "framer-motion";

// An equirectangular studio with two softboxes, black flags and warm edge lights.
function studio() {
  const w=512, h=256, pixels=new Float32Array(w*h*4);
  for(let y=0;y<h;y++) for(let x=0;x<w;x++){
    const u=x/w, v=y/h;
    const box=(a,b,c,d)=>Math.exp(-(((u-a)/c)**8+((v-b)/d)**8));
    const white=.018+.12*v+3*box(.63,.66,.056,.22)+1.6*box(.87,.51,.018,.29)
      +2*box(.76,.91,.3,.07)+.7*box(.53,.29,.12,.025);
    const gold=4*box(.36,.63,.09,.28)+7*box(.96,.58,.014,.28)+1.5*box(.4,.1,.46,.071);
    pixels.set([white+gold,white+.66*gold,white+.29*gold,1],(y*w+x)*4);
  }
  const texture=new T.DataTexture(pixels,w,h,T.RGBAFormat,T.FloatType);
  texture.mapping=T.EquirectangularReflectionMapping;
  texture.needsUpdate=true;
  return texture;
}

// Surface of revolution with softened square cross sections and four occlusal cusps.
function crownGeometry(){
  const outline=new T.SplineCurve([[0,0],[.52,0],[.67,.04],[.78,.25],[.93,.58],[.96,.92],
    [.91,1.17],[.78,1.33],[.6,1.38],[.36,1.32],[0,1.26]].map(p=>new T.Vector2(...p)));
  const geo=new T.LatheGeometry(outline.getPoints(90),128);
  const pos=geo.attributes.position;
  for(let i=0;i<pos.count;i++){
    let x=pos.getX(i), y=pos.getY(i), z=pos.getZ(i);
    const t=Math.atan2(z,x), r=Math.hypot(x,z);
    const lobes=-Math.cos(4*t+.21);
    const k=1+(.047*lobes+.028*Math.sin(3*t))*Math.min(y*2,1);
    const valley=Math.exp(-32*x*x)+Math.exp(-32*z*z);
    const relief=.114*lobes*Math.min(1,r*1.8)-.07*valley+.07*x-.04*z;
    pos.setXYZ(i,x*k,y+relief*T.MathUtils.smoothstep(y,1,1.36),z*k*.89);
  }
  geo.computeVertexNormals();
  return geo;
}

function build(node,control,still){
  const canvas=document.createElement("canvas");
  const context=canvas.getContext("webgl2",{alpha:true,antialias:true});
  if(!context) return;
  const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));
  renderer.toneMapping=T.ACESFilmicToneMapping;
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(30,1,.1,40);
  camera.position.set(0,1.85,11.8);
  camera.lookAt(0,0,0);
  scene.environment=studio();
  const model=new T.Group(), cap=new T.Group(), post=new T.Group(), screw=new T.Group();
  scene.add(model);
  model.add(cap,post,screw);
  const metal=new T.MeshStandardMaterial({color:0xefaf50,metalness:.96,roughness:.24});
  const satin=new T.MeshStandardMaterial({color:0xbfbcb6,metalness:.94,roughness:.24});
  const enamel=new T.MeshPhysicalMaterial({color:0xfff6e5,roughness:.28,clearcoat:.35,clearcoatRoughness:.18});
  const mesh=(parent,geo,mat)=>{
    const obj=new T.Mesh(geo,mat);
    parent.add(obj);
    return obj;
  };
  const turn=(parent,points,mat=metal)=>mesh(parent,new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),96),mat);
  mesh(cap,crownGeometry(),enamel);
  turn(cap,[[0,-.03],[.52,-.03],[.59,-.01],[.6,.022],[0,.024]]);
  turn(post,[[0,-.62],[.29,-.62],[.31,-.59],[.31,-.35],[.48,-.16],[.49,-.12],[.48,-.09],[.4,-.065],[.35,.28],[.31,.31],[0,.31]]);
  turn(post,[[.315,-.35],[.32,-.33],[.32,-.29],[.315,-.28]],satin);
  turn(screw,[[0,-2.05],[.14,-2.04],[.205,-1.98],[.302,-.4],[.34,-.29],[.35,-.04],[.33,0],[.185,0],[.17,-.04],[.17,-.3],[0,-.3]],satin);
  for(let i=0;i<4;i++){
    const y=-.06-i*.057;
    turn(screw,[[.34,y-.023],[.365,y-.015],[.365,y],[.34,y+.012]]);
  }
  // Helical thread with a tapered triangular profile.
  const verts=[],indices=[];
  for(let i=0;i<=1056;i++){
    const u=i/1056, a=u*22*Math.PI, r=.309-.101*u;
    for(const [dr,dy] of [[-.013,-.06],[.087,-.012],[.087,.005],[-.013,.044]]){
      const radius=r+dr*Math.min(1,20*u,20*(1-u));
      verts.push(radius*Math.cos(a),-.34-1.63*u+dy,radius*Math.sin(a));
    }
    if(i) for(let j=0;j<3;j++){
      const n=i*4+j;
      indices.push(n-4,n-3,n,n,n-3,n+1);
    }
  }
  const thread=new T.BufferGeometry();
  thread.setAttribute("position",new T.Float32BufferAttribute(verts,3));
  thread.setIndex(indices);
  thread.computeVertexNormals();
  mesh(screw,thread,satin);
  const key=new T.DirectionalLight(0xfff6e8,1.72);
  key.position.set(-3,4,4);
  scene.add(key);
  const rim=new T.DirectionalLight(0xffd18c,2.6);
  rim.position.set(2,2,-3);
  scene.add(rim);
  node.append(canvas);
  const resize=new ResizeObserver(()=>{
    const w=node.clientWidth,h=node.clientHeight;
    if(!h||!w)return;
    renderer.setSize(w,h,false);
    camera.aspect=w/h;
    camera.updateProjectionMatrix();
    paint();
  });
  let frame,visible=false,last=0,elapsed=0,open=still?1:0,angle=0;
  function paint(){
    const state=control.current;
    cap.position.y=.26+open*.87;
    post.position.y=.26+open*.21;
    screw.position.y=-.04-open*.69;
    screw.rotation.y=open*5;
    model.rotation.order="YXZ";
    model.rotation.y=angle+.38;
    model.rotation.x=.08+state.tilt;
    model.rotation.z=-.29+open*.035;
    model.position.y=still?0:Math.sin(elapsed*1.45)*.065;
    renderer.render(scene,camera);
  }
  function loop(now){
    if(!visible)return;
    const dt=Math.min((now-last)/1000,.06);
    if(dt<.031){frame=requestAnimationFrame(loop);return}
    last=now;
    const state=control.current;
    if(!still&&!state.paused&&!state.dragging)elapsed+=dt;
    const blend=still?1:1-Math.exp(-dt*6);
    open+=(Number(state.open)-open)*blend;
    angle+=(state.yaw+elapsed*.23-angle)*blend;
    paint();
    if((!still&&!state.paused)||Math.abs(open-Number(state.open))>.001||Math.abs(state.yaw+elapsed*.23-angle)>.001)
      frame=requestAnimationFrame(loop);
  }
  function wake(){cancelAnimationFrame(frame);frame=requestAnimationFrame(loop)}
  control.current.wake=wake;
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()});
  observer.observe(node);
  resize.observe(node);
  return ()=>{
    control.current.wake=null;
    observer.disconnect();
    resize.disconnect();
    cancelAnimationFrame(frame);
    scene.traverse(o=>o.geometry?.dispose());
    for(const item of [metal,satin,enamel,scene.environment,renderer])item.dispose();
    canvas.remove();
  };
}

export default function Sculpture({control,setFallback}){
  const ref=useRef(null), still=useReducedMotion();
  const [fallback,showVector]=useState(false);
  useEffect(()=>{
    let clean;
    try { clean=build(ref.current,control,still); } catch { /* use vector artwork */ }
    setFallback(!clean);
    showVector(!clean);
    return clean;
  },[still,control,setFallback]);
  const c=control.current;
  return <div ref={ref} className="sculpture" aria-hidden="true"
    onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);c.dragging=true;c.x=e.clientX;c.y=e.clientY}}
    onLostPointerCapture={()=>{c.dragging=false;c.wake?.()}}
    onPointerMove={e=>{
      if(!c.dragging)return;
      c.yaw+=(e.clientX-c.x)*.014;
      c.tilt=T.MathUtils.clamp(c.tilt+(e.clientY-c.y)*.009,-.55,.55);
      c.x=e.clientX;c.y=e.clientY;c.wake?.();
    }}>
    {fallback&&<svg viewBox="0 0 220 360" className="etching">
      <g transform="rotate(16 110 180)" stroke="currentColor" strokeWidth="2" fill="none">
        <path fill="#fff3dc" d="M61 112Q3 9 77 18Q103 27 127 16Q207 6 161 112Q114 131 61 112Z"/>
        <path d="M87 147H133L139 171H81ZM86 202H134L123 332Q110 352 97 332Z"/>
        {Array.from({length:12},(_,i)=><path key={i} d={'M'+(79+i)+' '+(215+i*10)+'l'+(62-i*2)+' -8'}/>)}
      </g></svg>}
  </div>
}

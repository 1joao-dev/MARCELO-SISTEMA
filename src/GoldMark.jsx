import React, {useEffect, useRef} from "react";
import * as T from "three";

// Extrude the outline of the clinic's monogram. The reflective bands move
// independently of the viewing angle, like a strip light across brushed gold.
const outline = [[0,0],[217,230],[413,0],[700,0],[648,70],[427,70],[427,141],
  [609,141],[553,211],[427,211],[427,371],[350,371],[350,193],[217,341],
  [77,193],[77,300],[0,371]];

function mount(canvas, state) {
  const context=canvas.getContext("webgl2",{alpha:true,antialias:true});
  if(!context)return;
  const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(30,2,.1,60);
  camera.position.z=9;
  const shape=new T.Shape(outline.map(([x,y])=>new T.Vector2((x-350)/100,(185.5-y)/100)));
  const mesh=new T.ExtrudeGeometry(shape,{depth:.27,bevelSize:.041,bevelThickness:.048,bevelSegments:5});
  mesh.center();
  const material=new T.ShaderMaterial({
    uniforms:{phase:{value:0}},
    vertexShader:`
      varying vec3 n, point;
      void main(){
        n=normalMatrix*normal;
        point=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 n, point;
      uniform float phase;
      void main(){
        vec3 normal=normalize(n);
        float x=point.x*.72-point.y*.55+normal.x*2.8+normal.y*1.6;
        float edge=clamp(normal.z,0.,1.);
        float grain=fract(sin(dot(floor(point.xy*vec2(48.,1200.)),vec2(12.9898,78.233)))*43758.54);
        float foil=.52+.28*cos(x+.55)+.14*cos(x*2.3+.1)+.035*grain;
        vec3 gold=mix(vec3(.43,.20,.045),vec3(1.,.82,.42),foil);
        gold+=vec3(.45,.36,.23)*max(0.,normal.y);
        gold*=.48+.52*edge;
        float sweep=x+4.8*cos(phase);
        gold+=vec3(.5,.48,.42)*exp(-sweep*sweep*4.);
        gold+=vec3(.22,.19,.13)*exp(-sweep*sweep*.58);
        gold+=vec3(.55,.49,.42)*pow(max(0.,dot(normal,normalize(vec3(-.32,.64,.71)))),14.);
        gl_FragColor=vec4(gold,1.);
      }`
  });
  const mark=new T.Mesh(mesh,material);
  scene.add(mark);
  let time=0,last=0,frame;
  function render(){
    const entrance=state.current.still?0:Math.pow(1-Math.min(time/1.4,1),4);
    mark.rotation.y=-1.32*entrance+.21*Math.sin(time*.88);
    mark.rotation.x=.55*entrance+.085*Math.sin(time*1.25);
    mark.rotation.z=-.16*entrance;
    mark.position.y=.065*Math.sin(time*1.57);
    material.uniforms.phase.value=time*1.13;
    renderer.render(scene,camera);
    canvas.classList.add("lit");
  }
  function animate(now){
    if(now-last>=1000/40){
      time+=Math.min((now-last)/1000,.06);
      last=now;
      render();
    }
    if(!state.current.still)frame=requestAnimationFrame(animate);
  }
  const size=new ResizeObserver(()=>{
    const ratio=Math.min(devicePixelRatio,2);
    renderer.setSize(Math.round(canvas.clientWidth*ratio),Math.round(canvas.clientHeight*ratio),false);
    render();
  });
  size.observe(canvas);
  state.current.play=()=>{
    cancelAnimationFrame(frame);
    if(!state.current.still)frame=requestAnimationFrame(animate);
  };
  state.current.play();
  return ()=>{
    size.disconnect();
    cancelAnimationFrame(frame);
    mesh.dispose();material.dispose();renderer.dispose();
    state.current.play=null;
  };
}

export default function GoldMark({still}){
  const ref=useRef(null),state=useRef({still});
  useEffect(()=>{
    const canvas=ref.current;
    function fallback(){canvas.classList.remove("lit")}
    canvas.addEventListener("webglcontextlost",fallback);
    let clear;
    try{clear=mount(canvas,state)}catch{fallback()}
    return ()=>{canvas.removeEventListener("webglcontextlost",fallback);clear?.()};
  },[]);
  useEffect(()=>{state.current.still=still;state.current.play?.()},[still]);
  return <canvas className="gold-model" ref={ref} aria-hidden="true"/>;
}

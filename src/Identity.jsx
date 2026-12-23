import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export function Monogram() {
  return <div className="monogram" aria-hidden="true">
    <div className="metal" />
  </div>;
}

// Signed distance field: four cusps, rounded enamel and two tapered roots.
const fragment = `
precision highp float;
uniform float t;
varying vec2 uv;
float fuse(float a,float b,float k){
  float h=max(0.,k-abs(a-b))/k;
  return min(a,b)-h*h*k*.25;
}
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float tooth(vec3 p){
  p.xy=rot(-.19)*p.xy;
  p.yz=rot(.35)*p.yz;
  p.xz=rot(.32+.48*sin(t))*p.xz;
  vec3 q=abs(p-vec3(0.,.28,0.))-vec3(.30,.09,.23);
  float d=length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.29;
  vec3 c=vec3(abs(p.x)-.30,p.y-.53-.08*p.x,abs(p.z)-.23);
  d=fuse(d,length(c)-.24,.16);
  float h=clamp(-p.y,0.,.87);
  vec3 r=vec3(abs(p.x)-.265-.11*sin(3.*h),p.y+h,p.z*.83-.09*h);
  return fuse(d,length(r)-(.28-.205*h),.23);
}
void main(){
  vec3 p=vec3(uv*1.13,1.2);
  for(int i=0;i<58;i++){
    float d=tooth(p);
    if(d<.001 || p.z < -1.) break;
    p.z-=.75*d;
  }
  if(p.z< -1. || tooth(p)>.003) discard;
  vec2 e=vec2(.003,0.);
  vec3 n=normalize(vec3(tooth(p+e.xyy)-tooth(p-e.xyy),
    tooth(p+e.yxy)-tooth(p-e.yxy),tooth(p+e.yyx)-tooth(p-e.yyx)));
  vec3 v=reflect(vec3(0.,0.,-1.),n);
  float light=max(dot(n,normalize(vec3(-.5,.8,.65))),0.);
  float rim=pow(1.-max(0.,n.z),2.);
  vec3 color=mix(vec3(.48,.32,.15),vec3(1.,.97,.89),.25+.68*light);
  color+=vec3(1.,.68,.23)*(rim+.26*pow(max(v.x,0.),6.));
  color+=.27*pow(max(dot(v,normalize(vec3(-.75,.8,.4))),0.),22.);
  color+=.14*smoothstep(.94,.98,abs(v.x));
  gl_FragColor=vec4(color,1.);
}`;

function renderTooth(canvas, still) {
  const gl = canvas.getContext("webgl", { alpha: true });
  if (!gl) return;
  const program = gl.createProgram();
  function shader(type, code) {
    const s = gl.createShader(type);
    gl.shaderSource(s, code);
    gl.compileShader(s);
    gl.attachShader(program, s);
    gl.deleteShader(s);
  }
  shader(gl.VERTEX_SHADER, `attribute vec2 a; varying vec2 uv;
    void main(){uv=a;gl_Position=vec4(a,0.,1.);}`);
  shader(gl.FRAGMENT_SHADER, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
  const attr = gl.getAttribLocation(program,"a");
  gl.enableVertexAttribArray(attr);
  gl.vertexAttribPointer(attr,2,gl.FLOAT,false,0,0);
  const time = gl.getUniformLocation(program,"t");
  let frame, last = -100;
  function paint(now) {
    if (now-last >= 40) {
      last = now;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(time, now / 2400);
      gl.drawArrays(gl.TRIANGLES,0,3);
    }
    if (!still) frame = requestAnimationFrame(paint);
  }
  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) paint(still ? 0 : performance.now());
  });
  observer.observe(canvas);
  canvas.classList.add("ready");
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    canvas.classList.remove("ready");
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };
}

export function Enamel() {
  const ref = useRef(null);
  const still = useReducedMotion();
  useEffect(() => renderTooth(ref.current, still), [still]);
  return <div className="enamel" aria-hidden="true">
    <div className="halo" />
    <canvas ref={ref} width="352" height="352" />
    <svg viewBox="0 0 120 140" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M60 18C20 1 3 29 19 65S27 125 39 125 47 78 60 78 69 125 81 125 86 98 101 65 100 1 60 18L75 24"/>
    </svg>
    <div className="halo front" />
  </div>;
}

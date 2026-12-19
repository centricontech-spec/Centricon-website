"use client";

import { useEffect, useRef } from "react";
import { shaderScenes, type ShaderScene } from "@/lib/scenes";

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

/*
  Seven small generative scenes in the brand palette (charcoal, steel, amber), one per kind of work.
  u_a / u_b are the outgoing and incoming scene, u_k wipes between them like a film gate.
*/
const FRAG = `
precision highp float;
uniform vec2 u_r;uniform float u_t;uniform float u_a;uniform float u_b;uniform float u_k;
const vec3 AMB=vec3(.961,.647,.141);const vec3 CREAM=vec3(1.,.87,.66);const vec3 STEEL=vec3(.74);const vec3 GND=vec3(.055);
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*ns(p);p=p*2.03+vec2(7.1,3.3);a*=.5;}return v;}

vec3 ripple(vec2 uv){
  vec2 p=vec2(uv.x,(uv.y+.12)*2.3)*.62;float d=length(p);
  float w=sin(d*34.-u_t*3.2)*exp(-d*2.1)+.35*sin(d*61.-u_t*4.6)*exp(-d*3.4);
  float e=.004;vec2 q=p+vec2(e,0.);float dx=sin(length(q)*34.-u_t*3.2)*exp(-length(q)*2.1)-w;
  q=p+vec2(0.,e);float dy=sin(length(q)*34.-u_t*3.2)*exp(-length(q)*2.1)-w;
  vec3 n=normalize(vec3(-dx/e*.02,-dy/e*.02,1.));
  float sp=pow(max(dot(n,normalize(vec3(.25,.75,.6))),0.),26.);
  float soft=smoothstep(1.3,-.2,uv.y+.5*abs(uv.x));
  vec3 c=mix(GND,vec3(.27),soft)+STEEL*sp*1.3+AMB*pow(max(w,0.),1.5)*.8+vec3(.1)*w;
  return c;
}
vec3 silk(vec2 uv){
  vec2 p=uv*1.5;float t=u_t*.12;
  vec2 q=vec2(fbm(p+t),fbm(p+vec2(5.2,1.3)-t));
  vec2 r2=vec2(fbm(p+3.*q+vec2(1.7,9.2)+t*.6),fbm(p+3.*q+vec2(8.3,2.8)));
  float f=fbm(p+3.2*r2);
  float fold=pow(abs(sin(f*9.+q.x*4.)),.6);
  vec3 c=mix(GND,vec3(.24,.14,.04),f);
  c=mix(c,AMB,smoothstep(.45,.95,f*fold));
  c=mix(c,CREAM,smoothstep(.82,1.,f*fold)*.8);
  return c*(.55+.6*fold);
}
vec3 orb(vec2 uv){
  vec3 ro=vec3(0.,.55,-3.2),rd=normalize(vec3(uv.x,uv.y-.08,1.6));
  float a=u_t*.5;vec3 L=normalize(vec3(cos(a)*1.4,1.1,sin(a)*1.4-.4));
  vec3 sc=vec3(0.,.56,0.);float sr=.56;
  vec3 col=mix(vec3(.03),vec3(.13),smoothstep(-.5,.9,uv.y))+AMB*.09*smoothstep(.9,0.,length(uv-vec2(0.,.05)));
  vec3 oc=ro-sc;float b=dot(oc,rd),cc=dot(oc,oc)-sr*sr,hh=b*b-cc;
  float tf=rd.y<0.?-ro.y/rd.y:-1.;
  if(hh>0.){float tt=-b-sqrt(hh);vec3 P=ro+rd*tt,N=normalize(P-sc);
    float dif=max(dot(N,L),0.),rim=pow(1.-max(dot(N,-rd),0.),3.),sp=pow(max(dot(reflect(rd,N),L),0.),48.);
    float band=smoothstep(.02,.0,abs(N.y-.18)-.035);
    col=vec3(.045)+vec3(.2)*dif+AMB*rim*1.25+CREAM*sp*1.1;col=mix(col,AMB*(.35+dif),band);
  }else if(tf>0.){vec3 P=ro+rd*tf;
    vec3 po=P-sc;float pb=dot(po,L),pc=dot(po,po)-sr*sr;float sh=pb*pb-pc>0.&&pb<0.?.35:1.;
    vec3 rr=reflect(rd,vec3(0.,1.,0.));vec3 o2=P-sc;float b2=dot(o2,rr),h2=b2*b2-(dot(o2,o2)-sr*sr);
    float refl=h2>0.&&b2<0.?1.:0.;
    float fall=exp(-length(P.xz)*.55);
    col=vec3(.05)*sh+vec3(.16)*fall*sh+AMB*refl*.38*fall+AMB*.07*fall;
    col+=vec3(.5)*pow(max(dot(rr,L),0.),60.)*.4;
  }
  return col;
}
float rbox(vec2 p,vec2 b,float r){vec2 d=abs(p)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
vec3 feed(vec2 uv){
  vec3 c=vec3(.045);float asp=u_r.x/u_r.y;
  for(int i=0;i<3;i++){float fi=float(i);
    float x=(fi-1.)*.5*min(asp,1.6)/1.6;float sp=(.1+.05*fi)*(mod(fi,2.)<1.?1.:-1.);
    vec2 p=vec2(uv.x-x,uv.y+u_t*sp);float cell=.86;float id=floor(p.y/cell+.5);p.y-=id*cell;
    float d=rbox(p,vec2(.19,.37),.035);float hsh=h1(vec2(fi,id));
    vec3 card=mix(vec3(.11),vec3(.2),p.y+.5);
    float g=fbm(p*3.+hsh*20.+u_t*.15);
    card=mix(card,hsh>.55?AMB*(.45+.6*g):STEEL*(.2+.5*g),.75*smoothstep(.2,.8,g+hsh*.3));
    card=mix(card,vec3(.92),smoothstep(.012,.0,rbox(p-vec2(-.05,-.3),vec2(.1,.012),.01)));
    card=mix(card,AMB,smoothstep(.02,.012,length(p-vec2(-.145,.32))));
    c=mix(c,card,smoothstep(.006,-.006,d));
  }
  return c;
}
vec3 voice(vec2 uv){
  vec3 c=vec3(.05)+vec3(.07)*smoothstep(1.,-.2,length(uv));
  float head=length((uv-vec2(0.,.2))*vec2(1.,.82))-.27;
  float body=length((uv-vec2(0.,-.78))*vec2(.78,1.))-.5;
  float d=min(head,body);
  float scan=.5+.5*sin(uv.y*150.+u_t*5.);
  float wob=ns(vec2(uv.y*14.,u_t*1.4))*.02;
  float inside=smoothstep(.01,-.01,d+wob);
  c=mix(c,mix(vec3(.09),AMB*.9,scan*.55+.2),inside);
  c+=AMB*smoothstep(.03,0.,abs(d+wob))*.7;
  float lev=0.;vec2 p=uv-vec2(0.,-.02);
  float bx=floor(p.x*46.);float amp=(.02+.1*ns(vec2(bx*.37,u_t*4.)))*smoothstep(.2,.0,abs(p.x))*step(abs(p.x),.2);
  lev=step(abs(p.y),amp)*step(.25,fract(p.x*46.));
  c=mix(c,CREAM,lev*inside*.95);
  return c;
}
vec3 spectrum(vec2 uv){
  float r=length(uv),a=atan(uv.y,uv.x);
  float n=64.;float id=floor((a/6.2832+.5)*n);float fa=fract((a/6.2832+.5)*n);
  float amp=.06+.3*pow(ns(vec2(id*.21,u_t*1.6)),2.)+.08*sin(u_t*2.+id*.4);
  float bar=step(.36,r)*step(r,.36+amp)*step(.22,fa)*step(fa,.78);
  vec3 c=vec3(.045)+AMB*.1*smoothstep(.9,.1,r);
  c=mix(c,mix(AMB,CREAM,smoothstep(.36,.36+amp,r)),bar);
  float pulse=.3+.035*sin(u_t*3.2);
  c=mix(c,vec3(.1),smoothstep(pulse+.004,pulse-.004,r));
  c+=STEEL*smoothstep(.006,0.,abs(r-pulse))*.8;
  c+=AMB*smoothstep(.004,0.,abs(r-pulse*.62))*.6;
  c+=STEEL*.5*smoothstep(.004,0.,abs(r-pulse*.3));
  return c;
}
vec3 globe(vec2 uv){
  vec3 c=vec3(.045)+vec3(.05)*smoothstep(1.,0.,length(uv));
  float R=.62;float r=length(uv);
  if(r<R){float z=sqrt(R*R-r*r);vec3 n=vec3(uv,z)/R;
    float lon=atan(n.x,n.z)+u_t*.25,lat=asin(n.y);
    vec2 g=vec2(lon*9.5,lat*9.5);vec2 f=fract(g)-.5;vec2 id=floor(g);
    float land=step(.47,fbm(id*.33+3.));
    float dot_=smoothstep(.2,.1,length(f));
    float lit=.35+.65*max(dot(n,normalize(vec3(-.5,.5,.8))),0.);
    c=mix(c,vec3(.09),.9);
    c+=mix(STEEL*.3,AMB,land)*dot_*lit*(.4+.6*land);
    float hop=fract(u_t*.18+h1(id)*7.);c+=CREAM*dot_*land*smoothstep(.06,0.,abs(hop-.5))*1.2;
  }
  c+=AMB*smoothstep(.012,0.,abs(r-R))*.75;
  c+=AMB*.14*smoothstep(.22,0.,abs(r-R))*step(R,r);
  return c;
}
vec3 scene(float s,vec2 uv){
  if(s<.5)return ripple(uv);if(s<1.5)return silk(uv);if(s<2.5)return orb(uv);if(s<3.5)return feed(uv);
  if(s<4.5)return voice(uv);if(s<5.5)return spectrum(uv);return globe(uv);
}
void main(){
  vec2 uv=(gl_FragCoord.xy*2.-u_r)/min(u_r.x,u_r.y);
  float y=gl_FragCoord.y/u_r.y;
  vec3 c;
  if(u_k>=1.)c=scene(u_b,uv);
  else{float edge=u_k*1.25-.125;float m=smoothstep(edge-.12,edge+.005,1.-y);
    c=m<.001?scene(u_b,uv):m>.999?scene(u_a,uv):mix(scene(u_b,uv),scene(u_a,uv),m);
    c+=AMB*smoothstep(.02,0.,abs((1.-y)-edge))*.5;}
  vec2 v=gl_FragCoord.xy/u_r-.5;c*=1.-dot(v,v)*.9;
  c+=(h1(gl_FragCoord.xy+fract(u_t)*91.)-.5)*.028;
  gl_FragColor=vec4(pow(max(c,0.),vec3(.92)),1.);
}`;

type Props = {
  scene: ShaderScene;
  className?: string;
  /** false pauses drawing (e.g. a preview that is hidden). Off-screen canvases always pause. */
  playing?: boolean;
};

const FALLBACK: Record<ShaderScene, string> = {
  ripple: "radial-gradient(120% 90% at 50% 20%, #4a4a4a 0%, #1c1c1c 55%, #0d0d0d 100%)",
  silk: "linear-gradient(135deg, #1a1208 0%, #8a5a12 45%, #f5a524 70%, #2a1c08 100%)",
  orb: "radial-gradient(40% 55% at 50% 52%, #f5a524 0%, #3a2a10 45%, #0d0d0d 100%)",
  feed: "linear-gradient(90deg, #111 0 8%, #2c2c2c 8% 30%, #111 30% 39%, #8a5a12 39% 61%, #111 61% 70%, #2c2c2c 70% 92%, #111 92%)",
  voice: "radial-gradient(35% 55% at 50% 45%, #b9741c 0%, #1c1c1c 70%, #0d0d0d 100%)",
  spectrum: "radial-gradient(circle at 50% 50%, #1c1c1c 0 22%, #f5a524 23% 30%, #141414 31% 100%)",
  globe: "radial-gradient(circle at 42% 40%, #3a3a3a 0%, #151515 42%, #0d0d0d 43% 100%)",
};

/**
 * A live generative "frame". The canvas only draws while it is on screen, at a capped resolution and ~30 fps,
 * and holds a single still frame for visitors who prefer reduced motion. If WebGL is not available
 * the wrapper's gradient shows instead.
 */
export function ShaderFrame({ scene, className = "", playing = true }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef(shaderScenes.indexOf(scene));
  const fromRef = useRef(shaderScenes.indexOf(scene));
  const wipeAt = useRef(-1e9);
  const playRef = useRef(playing);
  const kick = useRef<() => void>(() => {});

  useEffect(() => {
    const next = shaderScenes.indexOf(scene);
    if (next !== sceneRef.current) {
      fromRef.current = sceneRef.current;
      sceneRef.current = next;
      wipeAt.current = performance.now();
      kick.current();
    }
  }, [scene]);

  useEffect(() => {
    playRef.current = playing;
    if (playing) kick.current();
  }, [playing]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    // A fresh canvas every time the effect runs: a page hidden and shown again (or remounted)
    // never has to revive a context it gave back.
    const canvas = document.createElement("canvas");
    canvas.className = "absolute inset-0 size-full";
    wrap.appendChild(canvas);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let gl: WebGLRenderingContext | null = null;
    let uni: Record<string, WebGLUniformLocation | null> = {};
    let raf = 0;
    let visible = false;
    let failed = false;
    const t0 = performance.now();

    const init = () => {
      if (gl || failed) return;
      gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
      if (!gl) {
        failed = true;
        return;
      }
      const make = (type: number, src: string) => {
        const s = gl!.createShader(type)!;
        gl!.shaderSource(s, src);
        gl!.compileShader(s);
        return s;
      };
      const prog = gl.createProgram()!;
      gl.attachShader(prog, make(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, make(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        failed = true;
        gl = null;
        return;
      }
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, "a");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      uni = Object.fromEntries(["u_r", "u_t", "u_a", "u_b", "u_k"].map((n) => [n, gl!.getUniformLocation(prog, n)]));
    };

    // Size the canvas from a ResizeObserver instead of measuring it every frame: a layout read per
    // canvas per frame, while the page scrolls, was a big part of the jank. The drawing buffer is
    // capped (DPR 1.25 and ~420k pixels): these scenes are soft and grainy, so it looks the same.
    let cssW = 0,
      cssH = 0;
    const resize = () => {
      if (!cssW || !cssH) return;
      const scale = Math.min(window.devicePixelRatio || 1, 1.25, Math.sqrt(420000 / (cssW * cssH)));
      const w = Math.max(2, Math.round(cssW * scale));
      const h = Math.max(2, Math.round(cssH * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };
    const ro = new ResizeObserver(([entry]) => {
      cssW = entry.contentRect.width;
      cssH = entry.contentRect.height;
      resize();
      if (raf === 0 && gl) raf = requestAnimationFrame(draw);
    });
    ro.observe(canvas);

    // Ambient scenes run at ~30 fps: half the GPU work of 60, and the motion is slow enough that
    // it reads the same. Wipes between scenes (hover reel) still run at full rate.
    let lastDraw = -1e9;
    const draw = (now: number) => {
      raf = 0;
      if (!gl) return;
      const k = Math.min(1, (now - wipeAt.current) / 650);
      const keepGoing = !reduced && visible && playRef.current;
      if (keepGoing && k >= 1 && now - lastDraw < 30) {
        raf = requestAnimationFrame(draw);
        return;
      }
      lastDraw = now;
      resize();
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uni.u_r, canvas.width, canvas.height);
      gl.uniform1f(uni.u_t, reduced ? 4 : (now - t0) / 1000 + 4);
      gl.uniform1f(uni.u_a, fromRef.current);
      gl.uniform1f(uni.u_b, sceneRef.current);
      gl.uniform1f(uni.u_k, reduced ? 1 : k);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (keepGoing) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      // A hidden preview (hover reel before the first hover) never needs a WebGL context.
      if (!visible || (!playRef.current && !gl)) return;
      init();
      if (gl && !raf) raf = requestAnimationFrame(draw);
    };
    kick.current = start;

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
      },
      { rootMargin: "0px" },
    );
    io.observe(canvas);

    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
      kick.current = () => {};
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
      gl = null;
      canvas.remove();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className={`shader-frame relative overflow-hidden ${className}`}
      style={{ background: FALLBACK[scene] }}
    />
  );
}

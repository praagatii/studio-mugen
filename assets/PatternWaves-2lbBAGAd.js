import{r as L,j as yt}from"./react-bgbWjeFE.js";import{R as St,c as kt,T as Ze,M as le,P as se,b as et}from"./vendor-DWCI0WC0.js";const tt={silk:{pattern:"dot",wave:"silk",spacing:9,markSize:.95,depth:.95,light:0,shine:.8,contrast:1.2,speed:.35,scale:1,direction:20},ocean:{pattern:"dot",wave:"swell",spacing:10,markSize:.9,depth:.42,light:0,shine:1,contrast:1.2,speed:.5,scale:1,direction:100},pond:{pattern:"dot",wave:"ripple",spacing:10,markSize:.9,depth:.55,light:0,shine:1.2,contrast:1.2,speed:.5,scale:1,direction:35},lines:{pattern:"line",wave:"silk",spacing:12,markSize:.42,depth:.9,light:0,shine:.6,contrast:1.2,speed:.3,scale:1,direction:20},terminal:{pattern:"glyph",wave:"ripple",spacing:13,markSize:.95,depth:.75,light:0,shine:.9,contrast:1.4,speed:.3,scale:1.1,direction:200},mesh:{pattern:"plus",wave:"silk",spacing:14,markSize:.8,depth:.95,light:0,shine:1,contrast:1.45,speed:.4,scale:1.1,direction:325}},At={dot:0,square:1,plus:2,line:3,glyph:4},bt={silk:0,swell:1,ripple:2},Ft={none:0,edges:1,center:2,bottom:3,top:4},ot=".:-=+*#%@",Mt="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",z=128,at=520,nt=8,Et=60,zt=45e5,Pt=2,u=(f,v,r)=>Math.min(Math.max(f,v),r),ue=f=>.2126*f[0]+.7152*f[1]+.0722*f[2],it=(f,v)=>{try{const r=document.createElement("canvas").getContext("2d");if(!r)return v;r.fillStyle="#000000",r.fillStyle=f;const x=r.fillStyle;if(x.startsWith("#")){const p=parseInt(x.slice(1),16);return[(p>>16&255)/255,(p>>8&255)/255,(p&255)/255,1]}const l=x.match(/[\d.]+/g);return!l||l.length<3?v:[Number(l[0])/255,Number(l[1])/255,Number(l[2])/255,l[3]?Number(l[3]):1]}catch(r){return v}},Tt=f=>{const v=Array.from(f&&f.length?f:ot),r=Math.ceil(Math.sqrt(v.length)),x=Math.ceil(v.length/r),l=document.createElement("canvas");l.width=r*z,l.height=x*z;const p=l.getContext("2d");return p?(p.fillStyle="#ffffff",p.textAlign="center",p.textBaseline="middle",p.font=`500 ${Math.round(z*.86)}px ${Mt}`,v.forEach((D,C)=>{const N=C%r*z+z/2,_=Math.floor(C/r)*z+z/2;p.fillText(D,N,_)}),{canvas:l,columns:r,lines:x,count:v.length}):null},ce=`#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`,Rt=`#version 300 es
precision highp float;
precision highp int;
uniform vec2 uSize;
uniform float uDpr;
uniform vec2 uOrigin;
uniform vec2 uPitch;
uniform int uWave;
uniform float uTime;
uniform float uUnit;
uniform vec2 uHeading;
uniform float uAmp;
uniform float uDepth;
uniform vec3 uLight;
uniform float uShine;
uniform float uContrast;
uniform float uInk;
uniform float uOpacity;
uniform int uFade;
uniform float uFadeSize;
uniform float uAppear;
uniform sampler2D tRipple;
uniform float uRipple;
out vec4 fragColor;

const float FOLDS = 5.5;

uvec3 scramble(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  return v;
}

vec3 lattice(vec3 corner) {
  uvec3 h = scramble(uvec3(ivec3(corner) + 4096));
  return vec3(h & 65535u) / 32767.5 - 1.0;
}

float gradientNoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = p - i;
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float n000 = dot(lattice(i), f);
  float n100 = dot(lattice(i + vec3(1.0, 0.0, 0.0)), f - vec3(1.0, 0.0, 0.0));
  float n010 = dot(lattice(i + vec3(0.0, 1.0, 0.0)), f - vec3(0.0, 1.0, 0.0));
  float n110 = dot(lattice(i + vec3(1.0, 1.0, 0.0)), f - vec3(1.0, 1.0, 0.0));
  float n001 = dot(lattice(i + vec3(0.0, 0.0, 1.0)), f - vec3(0.0, 0.0, 1.0));
  float n101 = dot(lattice(i + vec3(1.0, 0.0, 1.0)), f - vec3(1.0, 0.0, 1.0));
  float n011 = dot(lattice(i + vec3(0.0, 1.0, 1.0)), f - vec3(0.0, 1.0, 1.0));
  float n111 = dot(lattice(i + vec3(1.0, 1.0, 1.0)), f - vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
    mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y),
    u.z
  );
}

vec2 turn(vec2 v, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
}

float surface(vec2 p, float t) {
  if (uWave == 0) {
    vec2 side = vec2(-uHeading.y, uHeading.x);
    float u = dot(p, uHeading);
    float v = dot(p, side);
    float bend = gradientNoise(vec3(v * 0.85, u * 0.3, t * 0.05)) * 1.7 + 0.4 * sin(v * 1.6 + t * 0.2);
    float phase = u * FOLDS + bend - t * 0.45;
    float swell = 0.6 + 0.4 * gradientNoise(vec3(u * 0.55 + 3.0, v * 0.45, t * 0.04));
    float fold = sin(phase) + 0.32 * sin(2.0 * phase + 1.3);
    float ripple = 0.16 * sin(u * FOLDS * 2.5 + bend * 1.9 - t * 0.9 + 2.1);
    return (fold + ripple) * swell;
  }
  if (uWave == 1) {
    float bend = gradientNoise(vec3(p * 0.6, t * 0.05)) * 0.6;
    float phase = dot(p, uHeading) * 15.0 + bend * 2.2 - t * 1.4;
    float swell = sin(phase) + 0.3 * sin(2.0 * phase - 0.8);
    float roll = 0.75 + 0.25 * gradientNoise(vec3(p * 0.9 + 11.0, t * 0.05));
    return 0.8 * swell * roll;
  }
  float r = length(p + uHeading * 1.2);
  float bend = gradientNoise(vec3(p * 1.2, t * 0.05)) * 0.1;
  return sin((r + bend) * 9.0 - t * 1.8) * (0.45 + 0.55 * exp(-(r - 0.6) * 0.8));
}

float heightAt(vec2 css) {
  float h = surface((css - 0.5 * uSize) / uUnit, uTime) * uAmp;
  if (uRipple > 0.0) h += texture(tRipple, css / uSize).r * uRipple;
  return h;
}

void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  vec2 center = uOrigin + (cell + 0.5) * uPitch;
  vec2 css = center / uDpr;
  vec2 uv = css / uSize;
  float e = max(uPitch.y / uDpr, 4.0);
  float h = heightAt(css);
  float hx = (heightAt(css + vec2(e, 0.0)) - heightAt(css - vec2(e, 0.0))) / (2.0 * e);
  float hy = (heightAt(css + vec2(0.0, e)) - heightAt(css - vec2(0.0, e))) / (2.0 * e);
  vec2 grad = vec2(hx, hy) * uUnit * uDepth * 0.4;
  vec3 n = normalize(vec3(-grad, 1.0));

  float diffuse = clamp(dot(n, uLight), 0.0, 1.0);
  vec3 halfway = normalize(uLight + vec3(0.0, 0.0, 1.0));
  float spec = pow(clamp(dot(n, halfway), 0.0, 1.0), 160.0) * uShine * 1.15;
  float hollow = 0.7 + 0.3 * clamp(h * 0.5 + 0.5, 0.0, 1.0);
  float tone = clamp(diffuse * hollow * 0.78 + spec, 0.0, 1.0);
  tone = clamp((tone - 0.42) * uContrast + 0.42, 0.0, 1.0);

  float level = uInk > 0.5 ? pow(clamp(1.0 - tone / 0.46, 0.0, 1.0), 2.4) * 0.72 : pow(tone, 2.2);
  float emphasis = uInk > 0.5 ? smoothstep(0.55, 0.95, level) : clamp(spec * 1.6, 0.0, 1.0);

  float fade = 1.0;
  vec2 c = uv * 2.0 - 1.0;
  if (uFade == 1) {
    fade = 1.0 - smoothstep(1.0 - uFadeSize, 1.18, length(c));
  } else if (uFade == 2) {
    fade = mix(0.05, 1.0, smoothstep(0.08, 0.08 + uFadeSize, length(c * vec2(1.0, 1.35))));
  } else if (uFade == 3) {
    fade = smoothstep(0.0, uFadeSize, uv.y);
  } else if (uFade == 4) {
    fade = smoothstep(0.0, uFadeSize, 1.0 - uv.y);
  }

  float reach = length(css - 0.5 * uSize) / max(0.5 * length(uSize), 1.0);
  float appear = smoothstep(reach - 0.05, reach + 0.3, uAppear * 1.35);

  float alpha = uOpacity * fade * appear * (0.22 + 0.78 * level);
  float lift = clamp(h * uDepth * 0.42, -0.48, 0.48);
  fragColor = vec4(level, alpha, emphasis, lift + 0.5);
}
`,Lt=`#version 300 es
precision highp float;
uniform sampler2D tState;
uniform vec2 uTexel;
uniform vec2 uSize;
uniform vec2 uFrom;
uniform vec2 uTo;
uniform float uRadius;
uniform float uImpulse;
uniform float uDamping;
out vec4 fragColor;

void main() {
  vec2 uv = gl_FragCoord.xy * uTexel;
  vec2 state = texture(tState, uv).rg;
  float left = texture(tState, uv - vec2(uTexel.x, 0.0)).r;
  float right = texture(tState, uv + vec2(uTexel.x, 0.0)).r;
  float below = texture(tState, uv - vec2(0.0, uTexel.y)).r;
  float above = texture(tState, uv + vec2(0.0, uTexel.y)).r;
  float next = ((left + right + below + above) * 0.5 - state.g) * uDamping;
  vec2 p = uv * uSize;
  vec2 segment = uTo - uFrom;
  float along = clamp(dot(p - uFrom, segment) / max(dot(segment, segment), 1e-4), 0.0, 1.0);
  float d = length(p - uFrom - segment * along) / uRadius;
  next -= uImpulse * exp(-d * d * 2.0);
  fragColor = vec4(next, state.r, 0.0, 1.0);
}
`,Ct=`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D tField;
uniform sampler2D tAtlas;
uniform vec2 uOrigin;
uniform vec2 uPitch;
uniform vec2 uGrid;
uniform int uPattern;
uniform float uMarkSize;
uniform float uStroke;
uniform vec3 uColor;
uniform vec3 uAccent;
uniform vec4 uBackground;
uniform vec3 uAtlas;
out vec4 fragColor;

float box(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float coverage(vec2 local, float level) {
  float span = uPitch.y * uMarkSize;
  float area = max(sqrt(level), 0.14);
  if (uPattern == 0) {
    return clamp(0.5 - (length(local) - 0.5 * span * area), 0.0, 1.0);
  }
  if (uPattern == 1) {
    float extent = 0.5 * span * area;
    return clamp(0.5 - box(local, vec2(extent), extent * 0.3), 0.0, 1.0);
  }
  if (uPattern == 2) {
    float arm = 0.5 * span * mix(0.3, 1.0, level);
    float width = 0.5 * uStroke;
    return clamp(0.5 - min(box(local, vec2(arm, width), width), box(local, vec2(width, arm), width)), 0.0, 1.0);
  }
  if (uAtlas.z < 1.0) return 0.0;
  vec2 g = local / span + 0.5;
  if (g.x < 0.0 || g.y < 0.0 || g.x > 1.0 || g.y > 1.0) return 0.0;
  float index = min(floor(level * uAtlas.z), uAtlas.z - 1.0);
  vec2 tile = vec2(mod(index, uAtlas.x), floor(index / uAtlas.x));
  vec2 atlasUv = (tile + vec2(g.x, 1.0 - g.y)) / uAtlas.xy;
  vec2 texel = 1.0 / (span * uAtlas.xy);
  return textureGrad(tAtlas, atlasUv, vec2(texel.x, 0.0), vec2(0.0, texel.y)).a;
}

vec4 lineInk(vec2 rel) {
  float fx = rel.x / uPitch.x - 0.5;
  float c0 = clamp(floor(fx), 0.0, uGrid.x - 1.0);
  float c1 = min(c0 + 1.0, uGrid.x - 1.0);
  float t = clamp(fx - c0, 0.0, 1.0);
  float row = floor(rel.y / uPitch.y);
  vec4 ink = vec4(0.0);
  for (int k = -1; k <= 1; k++) {
    float cy = row + float(k);
    if (cy < 0.0 || cy >= uGrid.y) continue;
    vec4 a = texelFetch(tField, ivec2(int(c0), int(cy)), 0);
    vec4 b = texelFetch(tField, ivec2(int(c1), int(cy)), 0);
    vec4 f = mix(a, b, t);
    if (f.g < 0.002) continue;
    float y = (cy + 0.5 + f.a - 0.5) * uPitch.y;
    float slope = (b.a - a.a) * uPitch.y / uPitch.x;
    float thickness = max(uStroke, uPitch.y * uMarkSize * f.r);
    float d = abs(rel.y - y) / sqrt(1.0 + slope * slope) - 0.5 * thickness;
    float alpha = clamp(0.5 - d, 0.0, 1.0) * f.g;
    if (alpha > ink.a) ink = vec4(mix(uColor, uAccent, f.b) * alpha, alpha);
  }
  return ink;
}

void main() {
  vec2 rel = gl_FragCoord.xy - uOrigin;
  vec4 background = vec4(uBackground.rgb * uBackground.a, uBackground.a);
  vec4 ink = vec4(0.0);
  if (uPattern == 3) {
    ink = lineInk(rel);
  } else {
    float cx = floor(rel.x / uPitch.x);
    float row = floor(rel.y / uPitch.y);
    if (cx >= 0.0 && cx < uGrid.x) {
      for (int k = -1; k <= 1; k++) {
        float cy = row + float(k);
        if (cy < 0.0 || cy >= uGrid.y) continue;
        vec4 f = texelFetch(tField, ivec2(int(cx), int(cy)), 0);
        if (f.g < 0.002) continue;
        vec2 center = (vec2(cx, cy) + 0.5) * uPitch + vec2(0.0, (f.a - 0.5) * uPitch.y);
        float alpha = coverage(rel - center, f.r) * f.g;
        if (alpha > ink.a) ink = vec4(mix(uColor, uAccent, f.b) * alpha, alpha);
      }
    }
  }
  fragColor = ink + background * (1.0 - ink.a);
}
`,Dt=({preset:f="silk",pattern:v,wave:r,spacing:x,markSize:l,depth:p,light:D,shine:C,contrast:N,speed:_,scale:fe,direction:ve,color:pe="#ffffff",backgroundColor:de="#000000",opacity:he=1,fade:me="edges",fadeSize:ge=.5,characters:xe=ot,interactive:we=!0,cursorSize:ye=50,cursorStrength:Se=.6,intro:ke=!0,paused:Ae=!1,className:rt="",style:lt})=>{const be=L.useRef(null),U=L.useRef(null),I=L.useRef(null),st=tt[f]||tt.silk,h=(c,m)=>c==null?st[m]:c,Fe=L.useMemo(()=>({color:it(pe,[1,1,1,1]),background:it(de,[0,0,0,1])}),[pe,de]);return L.useEffect(()=>{var c;U.current={...Fe,pattern:h(v,"pattern"),wave:h(r,"wave"),spacing:h(x,"spacing"),markSize:h(l,"markSize"),depth:h(p,"depth"),light:h(D,"light"),shine:h(C,"shine"),contrast:h(N,"contrast"),speed:h(_,"speed"),scale:h(fe,"scale"),direction:h(ve,"direction"),opacity:he,fade:me,fadeSize:ge,characters:xe,interactive:we,cursorSize:ye,cursorStrength:Se,intro:ke,paused:Ae},(c=I.current)==null||c.call(I)},[Fe,v,r,x,l,p,D,C,N,_,fe,ve,he,me,ge,xe,we,ye,Se,ke,Ae]),L.useEffect(()=>{var Be,Ge,He;const c=be.current;if(!c)return;const m=new St({alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1}),n=m.gl;if(!m.isWebgl2){(Be=n.getExtension("WEBGL_lose_context"))==null||Be.loseContext();return}n.clearColor(0,0,0,0);const y=n.canvas;y.style.display="block",y.style.width="100%",y.style.height="100%",y.setAttribute("aria-hidden","true"),c.appendChild(y);const j=new kt(n),$=new Ze(n),ut=!!n.getExtension("EXT_color_buffer_float"),P=t=>{n.deleteFramebuffer(t.buffer),n.deleteTexture(t.texture.texture)},Me=(t,e)=>new et(n,{width:t,height:e,depth:!1,minFilter:n.NEAREST,magFilter:n.NEAREST}),Ee=(t,e)=>new et(n,{width:t,height:e,depth:!1,type:n.HALF_FLOAT,format:n.RGBA,internalFormat:n.RGBA16F,minFilter:n.LINEAR,magFilter:n.LINEAR});let S=Me(1,1),o=null;const K=new Ze(n,{generateMipmaps:!0,minFilter:n.LINEAR_MIPMAP_LINEAR,magFilter:n.LINEAR,flipY:!1}),i={uSize:{value:[1,1]},uDpr:{value:1},uOrigin:{value:[0,0]},uPitch:{value:[1,1]},uWave:{value:0},uTime:{value:0},uUnit:{value:at},uHeading:{value:[1,0]},uAmp:{value:0},uDepth:{value:.5},uLight:{value:[0,0,1]},uShine:{value:.8},uContrast:{value:1},uInk:{value:0},uOpacity:{value:1},uFade:{value:0},uFadeSize:{value:.5},uAppear:{value:0},tRipple:{value:$},uRipple:{value:0}},ct=new le(n,{geometry:j,program:new se(n,{vertex:ce,fragment:Rt,uniforms:i,depthTest:!1,depthWrite:!1})}),k={tState:{value:$},uTexel:{value:[1,1]},uSize:{value:[1,1]},uFrom:{value:[0,0]},uTo:{value:[0,0]},uRadius:{value:40},uImpulse:{value:0},uDamping:{value:.975}},ft=new le(n,{geometry:j,program:new se(n,{vertex:ce,fragment:Lt,uniforms:k,depthTest:!1,depthWrite:!1})}),d={tField:{value:S.texture},tAtlas:{value:K},uOrigin:{value:[0,0]},uPitch:{value:[1,1]},uGrid:{value:[1,1]},uPattern:{value:0},uMarkSize:{value:.9},uStroke:{value:2},uColor:{value:[1,1,1]},uAccent:{value:[1,1,1]},uBackground:{value:[0,0,0,1]},uAtlas:{value:[1,1,0]}},vt=new le(n,{geometry:j,program:new se(n,{vertex:ce,fragment:Ct,uniforms:d,depthTest:!1,depthWrite:!1})}),J=(He=(Ge=window.matchMedia)==null?void 0:Ge.call(window,"(prefers-reduced-motion: reduce)").matches)!=null?He:!1;let F=1,A=1,g=0,Q=performance.now(),ze=0,O=0,b=!0,Z=!0,W=!0,Pe=0,T=!1,B=0,Te="";const a={x:0,y:0,inside:!1,placed:!1,lastX:0,lastY:0,burst:0},pt=()=>{if(!ut)return;const t=u(Math.ceil(F/nt),4,512),e=u(Math.ceil(A/nt),4,512);o&&o.width===t&&o.height===e||(o&&(P(o.read),P(o.write)),o={width:t,height:e,read:Ee(t,e),write:Ee(t,e)},T=!1)},dt=()=>{o&&([o.read,o.write].forEach(t=>{m.bindFramebuffer(t),n.viewport(0,0,t.width,t.height),n.clear(n.COLOR_BUFFER_BIT)}),m.bindFramebuffer())},ht=t=>{if(t.characters===Te)return;Te=t.characters;const e=Tt(t.characters);e&&(K.image=e.canvas,d.uAtlas.value=[e.columns,e.lines,e.count])};let ee=!1;const mt=()=>{F=Math.max(1,c.clientWidth),A=Math.max(1,c.clientHeight),m.dpr=Math.min(window.devicePixelRatio||1,2,Math.sqrt(zt/(F*A))),m.setSize(F,A),pt(),W=!0},Re=()=>{ee=!0,M()},gt=(t,e,s)=>{B=Math.min(B+s*Et,4);const w=u(e.cursorStrength,0,1),te=Math.hypot(a.x-a.lastX,a.y-a.lastY);let R=(a.inside?Math.min(te/14,1)*.35*w:0)+a.burst*w;for(a.burst=0,k.uTexel.value=[1/t.width,1/t.height],k.uSize.value=[F,A],k.uFrom.value=[a.lastX,A-a.lastY],k.uTo.value=[a.x,A-a.y],k.uRadius.value=u(e.cursorSize,8,400);B>=1;){B-=1,k.tState.value=t.read.texture,k.uImpulse.value=R,m.render({scene:ft,target:t.write,clear:!1});const ae=t.read;t.read=t.write,t.write=ae,R=0}a.lastX=a.x,a.lastY=a.y},Le=t=>{var $e,Ke,Je;if(g=0,ee&&(ee=!1,mt()),!Z||!b||document.hidden)return;const e=U.current,s=Math.min(.05,Math.max(1/240,(t-Q)/1e3));if(Q=t,!e)return;const w=!e.paused&&!J&&e.speed!==0;w&&(ze+=s*e.speed),O=e.intro&&!J?Math.min(1,O+s/Pt):1;const te=1-Math.pow(1-u(O/.75,0,1),3),R=u((O-.1)/.9,0,1),ae=R*R*(3-2*R),ne=e.interactive&&!J&&!!o&&e.cursorStrength>0;ne&&a.inside&&!a.placed&&(a.lastX=a.x,a.lastY=a.y,a.placed=!0),ne&&(a.inside||a.burst>0)&&(Pe=t+5e3);const qe=ne&&t<Pe;qe&&o?(gt(o,e,s),T=!0):T&&(dt(),T=!1);const H=($e=At[e.pattern])!=null?$e:0;H===4&&ht(e);const ie=n.canvas.width,Xe=n.canvas.height,q=ie/F,E=Math.max(4,Math.round(u(e.spacing,4,120)*q)),X=H===3?Math.max(2,Math.round(E/4)):E,Y=Math.min(4096,Math.ceil(ie/X)+1),V=Math.min(4096,Math.ceil(Xe/E)+2),Ye=[Math.floor((ie-Y*X)/2),Math.floor((Xe-V*E)/2)];(S.width!==Y||S.height!==V)&&(P(S),S=Me(Y,V),d.tField.value=S.texture);const Ve=e.direction*Math.PI/180,je=(e.direction+180+u(e.light,-90,90))*Math.PI/180,oe=e.background,re=oe[3]>.02?ue(e.color)<ue(oe):ue(e.color)<.5;i.uSize.value=[F,A],i.uDpr.value=q,i.uOrigin.value=Ye,i.uPitch.value=[X,E],i.uWave.value=(Ke=bt[e.wave])!=null?Ke:0,i.uTime.value=ze,i.uUnit.value=at*u(e.scale,.2,5),i.uHeading.value=[Math.cos(Ve),Math.sin(Ve)],i.uAmp.value=ae,i.uDepth.value=u(e.depth,0,1.5),i.uLight.value=[Math.cos(je)*.78,Math.sin(je)*.78,.62],i.uShine.value=u(e.shine,0,2),i.uContrast.value=u(e.contrast,.3,3),i.uInk.value=re?1:0,i.uOpacity.value=u(e.opacity,0,1),i.uFade.value=(Je=Ft[e.fade])!=null?Je:0,i.uFadeSize.value=u(e.fadeSize,.05,1),i.uAppear.value=te,i.tRipple.value=o&&T?o.read.texture:$,i.uRipple.value=T?.32:0,m.render({scene:ct,target:S}),d.uOrigin.value=Ye,d.uPitch.value=[X,E],d.uGrid.value=[Y,V],d.uPattern.value=H,d.uMarkSize.value=u(e.markSize,.05,1),d.uStroke.value=H===3?.9*q:Math.max(1.1*q,E*.08);const xt=re?0:1,wt=re?.35:.55;d.uColor.value=e.color.slice(0,3),d.uAccent.value=e.color.slice(0,3).map(Qe=>Qe+(xt-Qe)*wt),d.uBackground.value=oe,m.render({scene:vt}),W=!1,b&&!document.hidden&&(w||O<1||qe||W)&&(g=requestAnimationFrame(Le))},M=()=>{g||!b||!Z||document.hidden||(Q=performance.now(),g=requestAnimationFrame(Le))},Ce=t=>{const e=c.getBoundingClientRect(),s=t.clientX-e.left,w=t.clientY-e.top;return{x:s,y:w,inside:s>=0&&w>=0&&s<=e.width&&w<=e.height}},Ie=t=>{var s;if(!b||document.hidden||!((s=U.current)!=null&&s.interactive))return;const e=Ce(t);a.x=e.x,a.y=e.y,e.inside!==a.inside&&(a.placed=!1),a.inside=e.inside,e.inside&&M()},Oe=t=>{var s;if(!b||document.hidden||!((s=U.current)!=null&&s.interactive))return;const e=Ce(t);e.inside&&(a.x=e.x,a.y=e.y,a.inside||(a.lastX=e.x,a.lastY=e.y),a.burst=1.2,M())},G=()=>{a.inside=!1,a.placed=!1,M()},De=t=>{t.relatedTarget||G()},Ne=t=>{t.pointerType==="touch"&&G()},_e=()=>{document.hidden?(cancelAnimationFrame(g),g=0):M()};window.addEventListener("pointermove",Ie,{passive:!0}),window.addEventListener("pointerdown",Oe,{passive:!0}),window.addEventListener("pointerout",De,{passive:!0}),window.addEventListener("pointerup",Ne,{passive:!0}),window.addEventListener("blur",G),document.addEventListener("visibilitychange",_e);const Ue=new ResizeObserver(Re);Ue.observe(c);const We=new IntersectionObserver(([t])=>{b=t.isIntersecting,!b&&g&&(cancelAnimationFrame(g),g=0),M()});return We.observe(c),I.current=()=>{W=!0,M()},Re(),()=>{var t;Z=!1,b=!1,cancelAnimationFrame(g),Ue.disconnect(),We.disconnect(),window.removeEventListener("pointermove",Ie),window.removeEventListener("pointerdown",Oe),window.removeEventListener("pointerout",De),window.removeEventListener("pointerup",Ne),window.removeEventListener("blur",G),document.removeEventListener("visibilitychange",_e),I.current=null,o&&(P(o.read),P(o.write)),P(S),n.deleteTexture(K.texture),(t=n.getExtension("WEBGL_lose_context"))==null||t.loseContext(),y.parentNode&&y.parentNode.removeChild(y)}},[]),yt.jsx("div",{ref:be,className:`pattern-waves ${rt}`.trim(),style:lt})};export{Dt as P};

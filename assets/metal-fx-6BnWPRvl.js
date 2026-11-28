import{r as $,j as tt}from"./react-bgbWjeFE.js";function ue(t){let e=t.replace("#","");return e.length===3&&(e=e[0]+e[0]+e[1]+e[1]+e[2]+e[2]),[parseInt(e.slice(0,2),16)/255,parseInt(e.slice(2,4),16)/255,parseInt(e.slice(4,6),16)/255]}function he(t,e,r){t/=255,e/=255,r/=255;const a=Math.max(t,e,r),o=Math.min(t,e,r),n=a-o;let i=0;const c=a===0?0:n/a;return n!==0&&(a===t?i=((e-r)/n+6)%6:a===e?i=(r-t)/n+2:i=(t-e)/n+4,i/=6),[i,c,a]}function fe(t,e,r){const a=Math.floor(t*6),o=t*6-a,n=r*(1-e),i=r*(1-o*e),c=r*(1-(1-o)*e);let l=0,d=0,f=0;switch(a%6){case 0:l=r,d=c,f=n;break;case 1:l=i,d=r,f=n;break;case 2:l=n,d=r,f=c;break;case 3:l=n,d=i,f=r;break;case 4:l=c,d=n,f=r;break;case 5:l=r,d=n,f=i;break}return[Math.round(l*255),Math.round(d*255),Math.round(f*255)]}const pe=66,me=66,ge=1500,xe=1,St=16,ve=16,we=8,be=96,ye=2,Me={name:"chromatic",modes:{dark:{colors:["#000000","#aae8ff","#c5fe9e","#f7888d","#0d0d0d","#fffdc3","#007cff"],alphas:[1,1,1,1,1,1,1],direction:80,speed:1.2,intensity:2,scale:1.6,softness:.18,distortion:.3,complexity:.68,shape:1,blur:1,vignette:.26,vigOpacity:.6,shaderOpacity:1},light:{colors:["#ffffff","#ffffff","#ffffff","#ffb3b3","#adadad","#f5ff70","#007cff"],alphas:[1,1,1,1,1,1,1],direction:80,speed:1.2,intensity:2,scale:2.5,softness:.18,distortion:.3,complexity:.68,shape:1,blur:1,vignette:.24,vigOpacity:.16,shaderOpacity:1}}},_e={name:"silver",modes:{dark:{colors:["#000000","#dedede","#747270","#e5e5e5","#0d0d0d","#ffffff","#e6e6e6"],alphas:[1,1,1,1,1,1,1],direction:80,speed:1.2,intensity:2,scale:2.5,softness:.18,distortion:.3,complexity:.68,shape:1,blur:1,vignette:.26,vigOpacity:.6,shaderOpacity:.88},light:{colors:["#f6f6f6","#ffffff","#ffffff","#f7f7f7","#c9c9c9","#d0d0d0","#d1d1d1"],alphas:[1,1,1,1,1,1,1],direction:80,speed:1.2,intensity:2,scale:2.5,softness:.18,distortion:.3,complexity:.68,shape:1,blur:1,vignette:.2,vigOpacity:.26,shaderOpacity:1}}},ke={name:"gold",modes:{dark:{colors:["#000000","#ffffff","#ffffff","#f7d488","#0d0d0d","#fffdc3","#ffffff"],alphas:[1,1,1,1,1,1,1],direction:80,speed:1,intensity:2,scale:2.5,softness:.18,distortion:.3,complexity:.68,shape:1,blur:1,vignette:.26,vigOpacity:.6,shaderOpacity:.92},light:{colors:["#fff8e1","#fffbe0","#ffffff","#fff6d6","#d2c7a7","#dcd2bc","#f9f7e5"],alphas:[1,1,1,1,1,1,1],direction:80,speed:1.2,intensity:2,scale:2.5,softness:.18,distortion:.3,complexity:.68,shape:1,blur:1,vignette:.22,vigOpacity:.24,shaderOpacity:1}}},Qt={chromatic:Me,silver:_e,gold:ke},Ce=`
  attribute vec2 a_position;
  void main() { gl_Position = vec4(a_position, 0.0, 1.0); }
`,Se=`
  precision highp float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec3 u_color1, u_color2, u_color3, u_color4, u_color5, u_color6, u_color7;
  uniform float u_alpha1, u_alpha2, u_alpha3, u_alpha4, u_alpha5, u_alpha6, u_alpha7;
  uniform float u_intensity, u_scale, u_direction;
  uniform float u_softness, u_distortion, u_complexity, u_shape;
  uniform float u_vignette, u_vigOpacity, u_blur, u_shaderOpacity;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289v2(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289((x * 34.0 + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                        -0.577350269189626, 0.024390243902439);
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289v2(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m; m = m * m;
    vec3 x_ = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x_) - 0.5;
    vec3 ox = floor(x_ + 0.5);
    vec3 a0 = x_ - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 p, float oct) {
    float val = 0.0, amp = 0.5;
    int n = int(oct);
    for (int i = 0; i < 7; i++) {
      if (i >= n) break;
      val += amp * snoise(p);
      p *= 2.0;
      amp *= 0.5;
    }
    return val;
  }

  float nfbm(vec2 p) { return fbm(p, 3.0 + u_complexity * 4.0); }

  /* 5-stop palette used by effect 1 (Plasma) — direct port of \`palette\` from
   * the canonical engine. Stops at t = 0, 0.25, 0.5, 0.75, 1.0. */
  vec3 palette(float t) {
    t = clamp(t, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    float k = 64.0;
    float w1 = u_alpha1 * exp(-k * t * t);
    float w2 = u_alpha2 * exp(-k * (t - 0.25) * (t - 0.25));
    float w3 = u_alpha3 * exp(-k * (t - 0.5)  * (t - 0.5));
    float w4 = u_alpha4 * exp(-k * (t - 0.75) * (t - 0.75));
    float w5 = u_alpha5 * exp(-k * (t - 1.0)  * (t - 1.0));
    float total = w1 + w2 + w3 + w4 + w5 + 0.0001;
    return (u_color1 * w1 + u_color2 * w2 + u_color3 * w3 +
            u_color4 * w4 + u_color5 * w5) / total;
  }

  /* Per-pixel alpha that re-introduces transparency when the user dials any
   * palette stop's alpha below 1. Same \`paletteAlpha\` from the canonical
   * engine. With every preset shipping all-1 alphas, this returns ~1 for every
   * pixel — but mirroring it keeps custom-preset behaviour identical. */
  float paletteAlpha(float t) {
    t = clamp(t, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    float k = 64.0;
    float w1 = u_alpha1 * exp(-k * t * t);
    float w2 = u_alpha2 * exp(-k * (t - 0.25) * (t - 0.25));
    float w3 = u_alpha3 * exp(-k * (t - 0.5)  * (t - 0.5));
    float w4 = u_alpha4 * exp(-k * (t - 0.75) * (t - 0.75));
    float w5 = u_alpha5 * exp(-k * (t - 1.0)  * (t - 1.0));
    float totalW = w1 + w2 + w3 + w4 + w5 + 0.0001;
    float rawW = exp(-k * t * t)
               + exp(-k * (t - 0.25) * (t - 0.25))
               + exp(-k * (t - 0.5)  * (t - 0.5))
               + exp(-k * (t - 0.75) * (t - 0.75))
               + exp(-k * (t - 1.0)  * (t - 1.0))
               + 0.0001;
    return totalW / rawW;
  }

  vec2 warp(vec2 p, float t) {
    float str = u_distortion * 2.0;
    return vec2(
      nfbm(p + vec2(t * 0.1, 0.0)),
      nfbm(p + vec2(0.0, t * 0.12) + 5.0)
    ) * str;
  }

  /* Plasma: four sine bands warped by an FBM field, mapped through the
   * 5-stop palette. Identical to effect 1 in the canonical engine. */
  vec3 computeEffect(vec2 uv, float aspect, float t, float dist, float cpx) {
    vec2 p = (uv - 0.5) * u_scale;
    p.x *= aspect;
    p += vec2(cos(u_direction), sin(u_direction)) * t * 0.15;

    float freq = 3.0 + cpx * 8.0;
    float val = 0.0;
    val += sin(p.x * freq + t);
    val += sin(p.y * freq + t * 1.3);
    val += sin((p.x + p.y) * freq * 0.7 + t * 0.7);
    val += sin(length(p) * freq * 0.8 - t * 1.5);
    vec2 w = warp(p, t);
    val += (w.x + w.y) * dist;
    val = val * 0.2 * u_intensity + 0.5;

    return palette(clamp(val, 0.0, 1.0));
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution;
    float aspect = u_resolution.x / u_resolution.y;
    float t = u_time;          // JS already multiplied u_time by preset.speed.
    float dist = u_distortion;
    float cpx = u_complexity;

    /* 5-tap cross blur (center + cardinal offsets). The chromatic/silver/gold
     * presets all ship with blur=1 so this path is always active. 5 taps
     * instead of the canonical engine's 9 saves ~44% fragment work; the
     * perceptual difference is nil because the output is already soft from
     * the plasma's low spatial frequency and CSS blur on reflections. */
    vec3 col;
    if (u_blur < 0.01) {
      col = computeEffect(uv, aspect, t, dist, cpx);
    } else {
      float r = u_blur * 0.02;
      col  = computeEffect(uv,                  aspect, t, dist, cpx) * 0.4;
      col += computeEffect(uv + vec2( r, 0.0),  aspect, t, dist, cpx) * 0.15;
      col += computeEffect(uv + vec2(-r, 0.0),  aspect, t, dist, cpx) * 0.15;
      col += computeEffect(uv + vec2(0.0,  r),  aspect, t, dist, cpx) * 0.15;
      col += computeEffect(uv + vec2(0.0, -r),  aspect, t, dist, cpx) * 0.15;
    }

    /* Gamma punch — adds the contrast pop that defines the chromatic
     * highlights. From the canonical engine: \`col = pow(col, vec3(1.3))\`. */
    col = pow(col, vec3(1.3));

    /* Vignette — soft edge darkening so corners read as recessed. The 40-px
     * scale at the bottom of the formula is hard-coded in the canonical
     * engine; we keep it for visual parity. */
    float edgeDist = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));
    float vigPx = 40.0 / min(u_resolution.x, u_resolution.y);
    float vigRange = vigPx * (1.0 + u_vignette * 3.0);
    float vig = edgeDist * edgeDist / (vigRange * vigRange);
    vig = smoothstep(0.0, 1.0, vig);
    col *= mix(1.0, vig, u_vignette * u_vigOpacity);

    /* Per-pixel alpha. With all-1 alphas the formula collapses to ~1 but the
     * computation matches the canonical engine so custom presets behave the
     * same. */
    float colorAlpha = (u_alpha1 + u_alpha2 + u_alpha3 + u_alpha4 + u_alpha5) / 5.0;
    if (colorAlpha < 0.999) {
      vec3 c1d = col - u_color1, c2d = col - u_color2, c3d = col - u_color3,
           c4d = col - u_color4, c5d = col - u_color5;
      float prox1 = exp(-8.0 * dot(c1d, c1d));
      float prox2 = exp(-8.0 * dot(c2d, c2d));
      float prox3 = exp(-8.0 * dot(c3d, c3d));
      float prox4 = exp(-8.0 * dot(c4d, c4d));
      float prox5 = exp(-8.0 * dot(c5d, c5d));
      float pTotal = prox1 + prox2 + prox3 + prox4 + prox5 + 0.0001;
      colorAlpha = (prox1 * u_alpha1 + prox2 * u_alpha2 + prox3 * u_alpha3 +
                    prox4 * u_alpha4 + prox5 * u_alpha5) / pTotal;
    }
    float alpha = colorAlpha;

    /* Touch the unused-at-effect-1 uniforms so GL drivers that complain about
     * declared-but-unread uniforms (some Mali / Adreno builds do) keep them
     * live. The contribution is provably zero. */
    alpha += 0.0 * (u_softness + u_shape +
                    u_alpha6 + u_alpha7 +
                    u_color6.x + u_color7.x);

    gl_FragColor = vec4(col, alpha * u_shaderOpacity);
  }
`;function Tt(t,e,r){const a=t.createShader(e);if(!a)throw new Error("metal-fx: gl.createShader returned null");if(t.shaderSource(a,r),t.compileShader(a),!t.getShaderParameter(a,t.COMPILE_STATUS)){const o=t.getShaderInfoLog(a);throw t.deleteShader(a),new Error(`metal-fx: shader compile failed: ${o!=null?o:"(no info log)"}`)}return a}function Te(t,e,r){const a=t.createProgram();if(!a)throw new Error("metal-fx: gl.createProgram returned null");if(t.attachShader(a,e),t.attachShader(a,r),t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS)){const o=t.getProgramInfoLog(a);throw t.deleteProgram(a),new Error(`metal-fx: program link failed: ${o!=null?o:"(no info log)"}`)}return a}const Vt=140,Xt=40,Yt=1.6,Kt=1.3;let s=null,xt=null;function $e(t){xt=t}const Re=["u_resolution","u_time","u_color1","u_color2","u_color3","u_color4","u_color5","u_color6","u_color7","u_alpha1","u_alpha2","u_alpha3","u_alpha4","u_alpha5","u_alpha6","u_alpha7","u_intensity","u_scale","u_direction","u_softness","u_distortion","u_complexity","u_shape","u_vignette","u_vigOpacity","u_blur","u_shaderOpacity"];function $t(t){t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA);const e=Tt(t,t.VERTEX_SHADER,Ce),r=Tt(t,t.FRAGMENT_SHADER,Se),a=Te(t,e,r);t.useProgram(a);const o=t.createBuffer();if(!o)throw new Error("metal-fx: gl.createBuffer returned null");t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),t.STATIC_DRAW);const n=t.getAttribLocation(a,"a_position");t.enableVertexAttribArray(n),t.vertexAttribPointer(n,2,t.FLOAT,!1,0,0);const i={};for(const c of Re)i[c]=t.getUniformLocation(a,c);return{program:a,buffer:o,uniforms:i}}function Jt(){var f;if(s)return s;const t=Math.min(ye,typeof window<"u"&&window.devicePixelRatio||1),e=Math.round(be*t),r=typeof OffscreenCanvas<"u";let a,o;if(r)a=new OffscreenCanvas(e,e),o=a.getContext("webgl",{alpha:!0,premultipliedAlpha:!1,antialias:!1});else{const h=document.createElement("canvas");h.width=e,h.height=e,o=(f=h.getContext("webgl",{alpha:!0,premultipliedAlpha:!1,antialias:!1,preserveDrawingBuffer:!0}))!=null?f:h.getContext("experimental-webgl"),a=h}if(!o)throw new Error("metal-fx: WebGL not supported");const{program:n,buffer:i,uniforms:c}=$t(o),l=h=>{h.preventDefault(),s&&(s.contextLost=!0)},d=()=>{if(!s)return;const h=$t(s.gl);s.program=h.program,s.buffer=h.buffer,s.uniforms=h.uniforms,s.presetDirty=!0,s.contextLost=!1,xt==null||xt()};return a.addEventListener("webglcontextlost",l,!1),a.addEventListener("webglcontextrestored",d,!1),s={glCanvas:a,gl:o,program:n,buffer:i,uniforms:c,preset:Qt.chromatic.modes.dark,presetDirty:!0,contextLost:!1,useOffscreen:r,frameBitmap:null,startMs:performance.now(),pausedMs:0,pausedAtMs:null,rafId:0,dpr:t,instances:new Set,frameCount:0,glowQueue:[],glowIdx:0,glowSkip:0,glowPixels:new Uint8Array(e*e*4),glowPixelsW:e,glowPixelsH:e},s}function Fe(){var t;if(!s)return;const{gl:e,program:r,buffer:a,frameBitmap:o}=s;try{o==null||o.close(),e.deleteBuffer(a),e.deleteProgram(r),(t=e.getExtension("WEBGL_lose_context"))==null||t.loseContext()}catch(n){}s=null}let Rt=0;function lt(){if(!s)return;const t=performance.now();if(t-Rt<ge)return;Rt=t;const{gl:e,glCanvas:r}=s,a=r.width,o=r.height;(s.glowPixelsW!==a||s.glowPixelsH!==o)&&(s.glowPixelsW=a,s.glowPixelsH=o,s.glowPixels=new Uint8Array(a*o*4)),e.readPixels(0,0,a,o,e.RGBA,e.UNSIGNED_BYTE,s.glowPixels)}const X={bx:0,by:0};function bt(t,e,r){if(!s)return X.bx=0,X.by=0,X;const{glCanvas:a}=s,o=a.width,n=a.height,i=t.dpr,c=t.cssWidth*i,l=t.cssHeight*i,d=Vt*i,f=Xt*i;let h=c*(o/d)/t.shaderScale,u=l*(n/f)/t.shaderScale;h>o&&(h=o),u>n&&(u=n);const g=(o-h)/2,m=(n-u)/2,p=g+e/t.cssWidth*h,R=m+r/t.cssHeight*u;return X.bx=Math.round(p),X.by=Math.round(n-1-R),X}const N={r:0,g:0,b:0,lum:0,count:0};function Zt(t,e,r,a,o,n){const i=Math.max(1,n|0),c=Math.max(0,a-i),l=Math.min(e,a+i+1),d=Math.max(0,o-i),f=Math.min(r,o+i+1);N.r=0,N.g=0,N.b=0,N.lum=0,N.count=0;for(let h=d;h<f;h++){const u=h*e;for(let g=c;g<l;g++){const m=(u+g)*4;N.r+=t[m],N.g+=t[m+1],N.b+=t[m+2],N.lum+=(.2126*t[m]+.7152*t[m+1]+.0722*t[m+2])/255,N.count++}}return N}const T={r:255,g:255,b:255};function Ft(t,e,r,a){if(!s)return 0;lt();const o=bt(t,e,r),n=Zt(s.glowPixels,s.glowPixelsW,s.glowPixelsH,o.bx,o.by,a);return n.count>0?n.lum/n.count:0}function Oe(t,e,r,a){if(!s)return T.r=255,T.g=255,T.b=255,T;lt();const o=bt(t,e,r),n=Zt(s.glowPixels,s.glowPixelsW,s.glowPixelsH,o.bx,o.by,a);return n.count===0?(T.r=255,T.g=255,T.b=255,T):(T.r=n.r/n.count,T.g=n.g/n.count,T.b=n.b/n.count,T)}function Pe(t,e,r,a){if(!s)return T.r=255,T.g=255,T.b=255,T;lt();const o=bt(t,e,r),{glowPixels:n,glowPixelsW:i,glowPixelsH:c}=s,l=Math.max(1,a|0),d=Math.max(0,o.bx-l),f=Math.min(i,o.bx+l+1),h=Math.max(0,o.by-l),u=Math.min(c,o.by+l+1);let g=-1;T.r=255,T.g=255,T.b=255;for(let m=h;m<u;m++){const p=m*i;for(let R=d;R<f;R++){const x=(p+R)*4,F=n[x],O=n[x+1],B=n[x+2],C=Math.max(F,O,B),I=Math.min(F,O,B),z=(C>0?(C-I)/C:0)*(.35+.65*(C/255));z>g&&(g=z,T.r=F,T.g=O,T.b=B)}}return T}$e(()=>{s&&s.instances.size>0&&s.pausedAtMs===null&&ot()});typeof document<"u"&&document.addEventListener("visibilitychange",()=>{!s||s.pausedAtMs!==null||s.contextLost||(document.hidden?ae():s.instances.size>0&&ot())});function Ae(t){var n,i,c,l,d;const e=Jt(),r=t.hostCanvas.getContext("2d",{alpha:!0});if(!r)throw new Error("metal-fx: canvas 2D context unavailable");const a=(n=t.scale)!=null?n:1,o={canvas:t.hostCanvas,ctx:r,cssWidth:t.cssWidth,cssHeight:t.cssHeight,cornerRadius:t.cornerRadius,kind:t.kind,ringCssPx:(i=t.ringCssPx)!=null?i:(t.kind==="circle"?2:1)*a,shaderScale:(c=t.shaderScale)!=null?c:(t.kind==="circle"?Kt:Yt)*a,opacityMul:(l=t.opacityMul)!=null?l:1,visible:!0,paused:(d=t.paused)!=null?d:!1,everCopied:!1,dpr:typeof window<"u"&&window.devicePixelRatio||1,scale:a,onAfterFrame:t.onAfterFrame,onFirstCopy:t.onFirstCopy};return te(o),e.instances.add(o),e.rafId===0&&e.pausedAtMs===null&&ot(),o}function Ie(t){if(!s)return;s.instances.delete(t);const e=s.glowQueue.indexOf(t);e!==-1&&s.glowQueue.splice(e,1),s.instances.size===0&&(ae(),Fe())}function Ee(t){s&&(s.glowQueue.includes(t)||s.glowQueue.push(t))}function Le(t){if(!s)return;const e=s.glowQueue.indexOf(t);e!==-1&&s.glowQueue.splice(e,1)}function et(t,e){let r=!1;e.cssWidth!==void 0&&e.cssWidth!==t.cssWidth&&(t.cssWidth=e.cssWidth,r=!0),e.cssHeight!==void 0&&e.cssHeight!==t.cssHeight&&(t.cssHeight=e.cssHeight,r=!0),e.cornerRadius!==void 0&&(t.cornerRadius=e.cornerRadius),e.scale!==void 0&&(t.scale=e.scale),e.kind!==void 0&&e.kind!==t.kind&&(t.kind=e.kind,e.shaderScale===void 0&&(t.shaderScale=(e.kind==="circle"?Kt:Yt)*t.scale),e.ringCssPx===void 0&&(t.ringCssPx=(e.kind==="circle"?2:1)*t.scale)),e.shaderScale!==void 0&&(t.shaderScale=e.shaderScale),e.ringCssPx!==void 0&&(t.ringCssPx=e.ringCssPx),e.opacityMul!==void 0&&(t.opacityMul=e.opacityMul),e.paused!==void 0&&e.paused!==t.paused&&(t.paused=e.paused,!e.paused&&s&&s.rafId===0&&s.pausedAtMs===null&&!s.contextLost&&ot()),r&&te(t)}function Be(t,e){t.visible=e,e&&s&&s.rafId===0&&s.pausedAtMs===null&&!s.contextLost&&ot()}function We(t,e){const r=Jt();r.preset=Qt[t].modes[e],r.presetDirty=!0}let vt=null;function ze(t){vt=t}function te(t){t.dpr=typeof window<"u"&&window.devicePixelRatio||1;const e=Math.max(1,Math.round(t.cssWidth*t.dpr)),r=Math.max(1,Math.round(t.cssHeight*t.dpr));t.canvas.width!==e&&(t.canvas.width=e),t.canvas.height!==r&&(t.canvas.height=r)}function He(t){const{ctx:e,dpr:r,canvas:a}=t,o=t.ringCssPx*r,n=a.width,i=a.height,c=Math.max(0,(t.cornerRadius-t.ringCssPx)*r);e.save(),e.globalCompositeOperation="destination-out",e.fillStyle="#000",e.beginPath(),e.roundRect(o,o,n-2*o,i-2*o,c),e.fill(),e.restore()}function Ge(t){var m;var e;if(!s)return;const r=(m=s.frameBitmap)!=null?m:s.glCanvas,a=t.dpr,o=t.canvas.width,n=t.canvas.height;if(o<1||n<1)return;const i=s.glCanvas.width,c=s.glCanvas.height,l=Vt*a,d=Xt*a;let f=o*(i/l)/t.shaderScale,h=n*(c/d)/t.shaderScale;f>i&&(f=i),h>c&&(h=c);const u=Math.max(0,(i-f)/2),g=Math.max(0,(c-h)/2);if(t.ctx.clearRect(0,0,o,n),t.opacityMul<1&&(t.ctx.globalAlpha=t.opacityMul),t.ctx.drawImage(r,u,g,f,h,0,0,o,n),t.opacityMul<1&&(t.ctx.globalAlpha=1),He(t),t.onFirstCopy){const p=t.onFirstCopy;t.onFirstCopy=void 0,p()}(e=t.onAfterFrame)==null||e.call(t)}function Ne(){if(!s)return;const{gl:t,uniforms:e,preset:r,glCanvas:a}=s;e.u_resolution&&t.uniform2f(e.u_resolution,a.width,a.height);for(let o=0;o<7;o++){const n=e[`u_color${o+1}`];if(n){const[c,l,d]=ue(r.colors[o]);t.uniform3f(n,c,l,d)}const i=e[`u_alpha${o+1}`];i&&t.uniform1f(i,r.alphas[o])}e.u_intensity&&t.uniform1f(e.u_intensity,r.intensity),e.u_scale&&t.uniform1f(e.u_scale,r.scale),e.u_direction&&t.uniform1f(e.u_direction,r.direction*Math.PI/180),e.u_softness&&t.uniform1f(e.u_softness,r.softness),e.u_distortion&&t.uniform1f(e.u_distortion,r.distortion),e.u_complexity&&t.uniform1f(e.u_complexity,r.complexity),e.u_shape&&t.uniform1f(e.u_shape,r.shape),e.u_vignette&&t.uniform1f(e.u_vignette,r.vignette),e.u_vigOpacity&&t.uniform1f(e.u_vigOpacity,r.vigOpacity),e.u_blur&&t.uniform1f(e.u_blur,r.blur),e.u_shaderOpacity&&t.uniform1f(e.u_shaderOpacity,r.shaderOpacity),s.presetDirty=!1}function De(t){if(!s)return;const{gl:e,uniforms:r,preset:a,glCanvas:o}=s,n=(t-s.startMs-s.pausedMs)/1e3*a.speed;e.viewport(0,0,o.width,o.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),s.presetDirty&&Ne(),r.u_time&&e.uniform1f(r.u_time,n),e.drawArrays(e.TRIANGLES,0,6),s.frameCount++}let Ot=0;function ee(t){var e;if(!s)return;if(s.contextLost){s.rafId=0;return}let r=!1;for(const a of s.instances)if(a.visible&&(!a.paused||!a.everCopied)){r=!0;break}if(!r){s.rafId=0;return}if(s.rafId=requestAnimationFrame(ee),!(t-Ot<pe)){Ot=t,De(t),s.useOffscreen&&(s.glowQueue.length>0&&lt(),(e=s.frameBitmap)==null||e.close(),s.frameBitmap=s.glCanvas.transferToImageBitmap());for(const a of s.instances)a.visible&&(a.paused&&a.everCopied||(Ge(a),a.everCopied=!0));if(vt&&s.glowQueue.length>0&&++s.glowSkip%xe===0){const a=s.glowQueue;s.glowIdx>=a.length&&(s.glowIdx=0);const o=a[s.glowIdx];o.visible&&!o.paused&&vt(o,t),s.glowIdx++}}}function ot(){!s||s.rafId!==0||(s.rafId=requestAnimationFrame(ee))}function ae(){s&&(s.rafId!==0&&cancelAnimationFrame(s.rafId),s.rafId=0)}const it={linear:t=>t,smoothstep:t=>t*t*(3-2*t)};function Y(t,e,r,a=it.linear){return{from:t,to:e,dur:r,ease:a,startMs:-1,val:t,done:!1}}function K(t,e){t.startMs=e,t.val=t.from,t.done=!1}function Pt(t,e){if(t.done||t.startMs<0)return t.val;const r=Math.min(1,(e-t.startMs)/t.dur);return t.val=t.from+(t.to-t.from)*t.ease(r),r>=1&&(t.done=!0),t.val}const Ue=1.5,rt=1/3,je=4*rt,qe=2*rt,Qe=2*rt,Ve=1.35*rt,Xe=13*rt;function yt(t,e,r){const a=Math.max(0,Math.min(r,Math.min(t,e)/2));return 2*Math.max(0,t-2*a)+2*Math.max(0,e-2*a)+2*Math.PI*a}function Mt(t,e,r,a){return a==="circle"?2*Math.PI*Math.max(0,Math.min(r,Math.min(t,e)/2)):yt(t,e,r)}function at(t,e,r,a,o,n,i,c){const l=c||{x:0,y:0},d=Math.max(0,Math.min(a,Math.min(e,r)/2));if(i==="circle"){const x=2*Math.PI*d;if(x<=1e-4)return l.x=e*.5,l.y=r*.5,l;t=(t%x+x)%x;const F=-Math.PI/2+t/x*Math.PI*2,O=Math.max(0,d-o+n);return l.x=e*.5+O*Math.cos(F),l.y=r*.5+O*Math.sin(F),l}const f=Math.max(0,e-2*d),h=Math.max(0,r-2*d),u=Math.PI*d/2,g=2*(f+h)+4*u;t=(t%g+g)%g;const m=Math.max(0,d-o+n);let p=t;if(p<f)return l.x=d+p,l.y=o-n,l;if(p-=f,p<u){const x=-Math.PI/2+(u>0?p/u:0)*(Math.PI/2);return l.x=e-d+m*Math.cos(x),l.y=d+m*Math.sin(x),l}if(p-=u,p<h)return l.x=e-o+n,l.y=d+p,l;if(p-=h,p<u){const x=(u>0?p/u:0)*(Math.PI/2);return l.x=e-d+m*Math.cos(x),l.y=r-d+m*Math.sin(x),l}if(p-=u,p<f)return l.x=e-d-p,l.y=r-o+n,l;if(p-=f,p<u){const x=Math.PI/2+(u>0?p/u:0)*(Math.PI/2);return l.x=d+m*Math.cos(x),l.y=r-d+m*Math.sin(x),l}if(p-=u,p<h)return l.x=o-n,l.y=r-d-p,l;p-=h;const R=Math.PI+(u>0?p/u:0)*(Math.PI/2);return l.x=d+m*Math.cos(R),l.y=d+m*Math.sin(R),l}function At(t,e){const r=t*2/e;let a="";for(let o=0;o<=e;o++){const n=-t+o*r;a+=(o===0?"M ":"L ")+n.toFixed(3)+" 0 "}return a}const ut={x:0,y:0},ht={x:0,y:0};function Ye(t,e,r,a,o,n){return at(t-.1,e,r,a,o,0,n,ut),at(t+.1,e,r,a,o,0,n,ht),Math.atan2(ht.y-ut.y,ht.x-ut.x)}function It(t,e,r){const a=Math.max(0,Math.min(1,(r-t)/(e-t)));return a*a*(3-2*a)}function Ke(t){var o;const e=Mt(t.width,t.height,t.cornerRadius,t.kind),r=Ue*((o=t.scale)!=null?o:1),a=[];for(let n=0;n<St;n++){const i=n/St*e,c=at(i,t.width,t.height,t.cornerRadius,r,0,t.kind);a.push({x:c.x,y:c.y,arc:i})}return a}function Je(t,e){var R;const{width:r,height:a,cornerRadius:o}=t,n=(R=t.scale)!=null?R:1,i=t.kind==="circle"?2:1,c=Math.max(0,o-i),l=(-200*n).toFixed(0),d=l,f=(540*n).toFixed(0),h=(440*n).toFixed(0),u=`x="${l}" y="${d}" width="${f}" height="${h}"`,g=`${u} filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"`,m=x=>(x*n).toFixed(3),p=x=>(x*n).toFixed(3);return["<defs>",`<filter id="${e}_bXl" ${g}><feGaussianBlur stdDeviation="${p(8.4)}"/></filter>`,`<filter id="${e}_bLg" ${g}><feGaussianBlur stdDeviation="${p(4.8)}"/></filter>`,`<filter id="${e}_bMd" ${g}><feGaussianBlur stdDeviation="${p(2.1)}"/></filter>`,`<filter id="${e}_bSm" ${g}><feGaussianBlur stdDeviation="${p(.9)}"/></filter>`,`<filter id="${e}_ebO" ${g}><feGaussianBlur stdDeviation="${p(Qe)}"/></filter>`,`<filter id="${e}_ebC" ${g}><feGaussianBlur stdDeviation="${p(Ve)}"/></filter>`,`<radialGradient id="${e}_fg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="white"/><stop offset="0.30" stop-color="white"/><stop offset="0.65" stop-color="#404040"/><stop offset="1" stop-color="black"/></radialGradient>`,`<mask id="${e}_fm" maskUnits="userSpaceOnUse" ${u}><rect ${u} fill="black"/><circle id="${e}_fc" cx="0" cy="0" r="${(Xe*n).toFixed(3)}" fill="url(#${e}_fg)"/></mask>`,`<mask id="${e}_rm" maskUnits="userSpaceOnUse" ${u}><rect ${u} fill="#808080"/><rect x="0" y="0" width="${r}" height="${a}" rx="${o}" ry="${o}" fill="white"/><rect x="${i}" y="${i}" width="${r-i*2}" height="${a-i*2}" rx="${c}" ry="${c}" fill="black"/></mask>`,"</defs>",`<g id="${e}_h" mask="url(#${e}_rm)" opacity="0">`,`<rect ${u} fill="none" pointer-events="none"/>`,`<g id="${e}_hI" stroke="white">`,`<path id="${e}_pXl" stroke-width="${m(26.4)}" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.385" filter="url(#${e}_bXl)"/>`,`<path id="${e}_pLg" stroke-width="${m(15.6)}" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.595" filter="url(#${e}_bLg)"/>`,`<path id="${e}_pMd" stroke-width="${m(7.2)}" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.70" filter="url(#${e}_bMd)"/>`,`<path id="${e}_pSm" stroke-width="${m(3)}" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.70" filter="url(#${e}_bSm)"/>`,"</g></g>",`<g id="${e}_e" mask="url(#${e}_rm)" opacity="0">`,`<rect ${u} fill="none" pointer-events="none"/>`,`<g mask="url(#${e}_fm)">`,`<g id="${e}_eI" stroke="white">`,`<path id="${e}_eO" stroke-width="${m(je)}" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.85" filter="url(#${e}_ebO)"/>`,`<path id="${e}_eC" stroke-width="${m(qe)}" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="1.0" filter="url(#${e}_ebC)"/>`,"</g></g></g>"].join("")}const Ze=.00875,Et=.08,Lt=.32,ta=.05,ea=3e3,Bt=.85,nt=.34,ft=1500,aa=15,oa=.0075,ra=120,na=1.5,ia=7.8,sa=9.13952,la=1,ca=1/3,da=.8,ua=3.51,Wt=2e3,pt=400,ha=2.625,fa=1.008,pa=.31,oe=140,re=40,ne=20;let ma=0;const q={x:0,y:0};function zt(t,e){var x;const r=`mfxg_${++ma}`,a=document.createElementNS("http://www.w3.org/2000/svg","svg");a.setAttribute("class","metal-fx-glow-svg"),a.setAttribute("preserveAspectRatio","none"),a.setAttribute("viewBox",`0 0 ${e.width} ${e.height}`),a.innerHTML=Je(e,r),t.appendChild(a);const o=F=>a.querySelector(`#${r}_${F}`),n=o("h"),i=o("hI"),c=o("e"),l=o("eI"),d=o("fc"),f=Mt(e.width,e.height,e.cornerRadius,e.kind)/yt(oe,re,ne),h=Math.max(1,ia*f),u=Math.max(.6,sa*ca*f),g=At(h,ve),m=At(u,we),p=[o("pXl"),o("pLg"),o("pMd"),o("pSm")],R=[o("eO"),o("eC")];for(const F of p)F.setAttribute("d",g);for(const F of R)F.setAttribute("d",m);return i.style.transformOrigin="0 0",l.style.transformOrigin="0 0",i.style.willChange="transform",l.style.willChange="transform",i.style.transition="transform 100ms linear",l.style.transition="transform 100ms linear",n.style.willChange="opacity",c.style.willChange="opacity",n.style.transition="opacity 100ms linear",c.style.transition="opacity 100ms linear",d.style.willChange="transform",{svg:a,haloGroup:n,haloInner:i,extraGroup:c,extraInner:l,fadeCircle:d,width:e.width,height:e.height,cornerRadius:e.cornerRadius,kind:e.kind,scale:(x=e.scale)!=null?x:1,perim:Ke(e),currentIdx:0,appearedAt:0,glowOpacity:0,relocTween:null,relocNextIdx:-1,wanderS:0,wanderTargetS:0,wanderFrames:0,tintFrom:{r:255,g:255,b:255},tintTarget:{r:255,g:255,b:255},tintTween:null,tintHoldUntil:0,lastHaloStroke:"",lastExtraStroke:""}}function ga(t,e,r,a,o="dark"){var n;const{width:i,height:c,cornerRadius:l,perim:d}=t;if(d.length===0)return;const f=2;let h=-1,u=t.currentIdx,g=0;for(let v=0;v<d.length;v++){const k=d[v],_=Ft(e,k.x,k.y,f);_>h&&(h=_,u=v),v===t.currentIdx&&(g=_)}const m=t.appearedAt>0&&r-t.appearedAt<ea,p=nt+(Bt-nt)*It(Et,Lt,g),R=!m&&h-g>ta;if(!t.relocTween||t.relocTween.done)if(t.appearedAt===0)t.currentIdx=u,t.appearedAt=r,t.wanderS=0,t.wanderTargetS=0,t.wanderFrames=0,t.relocTween=Y(0,p,ft,it.smoothstep),K(t.relocTween,r);else if((n=t.relocTween)!=null&&n.done&&t.relocTween.to===0){t.currentIdx=t.relocNextIdx,t.appearedAt=r,t.wanderS=0,t.wanderTargetS=0,t.wanderFrames=0;const v=d[t.currentIdx],k=Ft(e,v.x,v.y,f),_=nt+(Bt-nt)*It(Et,Lt,k);t.relocTween=Y(0,_,ft,it.smoothstep),K(t.relocTween,r)}else R?(t.relocNextIdx=u,t.relocTween=Y(t.glowOpacity,0,ft,it.smoothstep),K(t.relocTween,r)):t.glowOpacity+=(p-t.glowOpacity)*Ze;t.relocTween&&(t.glowOpacity=Pt(t.relocTween,r)),t.glowOpacity=Math.max(0,Math.min(1,t.glowOpacity));const x=Mt(i,c,l,t.kind)/yt(oe,re,ne),F=aa*x;t.wanderFrames++>=ra&&(t.wanderTargetS=(Math.random()*2-1)*F,t.wanderFrames=0),t.wanderS+=(t.wanderTargetS-t.wanderS)*oa;const O=d[t.currentIdx].arc+t.wanderS,B=na*t.scale;at(O,i,c,l,B,0,t.kind,q);const C=q.x,I=q.y,z=Ye(O,i,c,l,B,t.kind),V=`translate(${C.toFixed(3)}px,${I.toFixed(3)}px) rotate(${z.toFixed(4)}rad)`;t.haloInner.style.transform=V;const D=la*x*t.scale;at(O,i,c,l,B,D,t.kind,q),t.extraInner.style.transform=`translate(${q.x.toFixed(3)}px,${q.y.toFixed(3)}px) rotate(${z.toFixed(4)}rad)`,t.fadeCircle.style.transform=`translate(${q.x.toFixed(3)}px,${q.y.toFixed(3)}px)`;const E=o==="light",M=E?Pe(e,C,I,f):Oe(e,C,I,f);t.tintTween?t.tintTween.done&&(E?(t.tintFrom={r:t.tintFrom.r+(t.tintTarget.r-t.tintFrom.r)*t.tintTween.val,g:t.tintFrom.g+(t.tintTarget.g-t.tintFrom.g)*t.tintTween.val,b:t.tintFrom.b+(t.tintTarget.b-t.tintFrom.b)*t.tintTween.val},t.tintTarget={...M},t.tintTween=Y(0,1,pt),K(t.tintTween,r)):r>=t.tintHoldUntil&&(t.tintFrom={...t.tintTarget},t.tintTarget={...M},t.tintTween=Y(0,1,pt),K(t.tintTween,r),t.tintHoldUntil=r+Wt)):(t.tintFrom={...M},t.tintTarget={...M},t.tintTween=Y(0,1,pt),K(t.tintTween,r),t.tintHoldUntil=E?0:r+Wt),Pt(t.tintTween,r);const y=t.tintTween.val;let W,L,H;if(E)W=Math.round(t.tintFrom.r+(t.tintTarget.r-t.tintFrom.r)*y),L=Math.round(t.tintFrom.g+(t.tintTarget.g-t.tintFrom.g)*y),H=Math.round(t.tintFrom.b+(t.tintTarget.b-t.tintFrom.b)*y);else{const v=t.tintFrom.r+(t.tintTarget.r-t.tintFrom.r)*y,k=t.tintFrom.g+(t.tintTarget.g-t.tintFrom.g)*y,_=t.tintFrom.b+(t.tintTarget.b-t.tintFrom.b)*y,P=Math.max(v,k,_)||1;W=Math.round(255*(v/P)),L=Math.round(255*(k/P)),H=Math.round(255*(_/P))}const b=`rgb(${W},${L},${H})`;if(b!==t.lastHaloStroke&&(t.lastHaloStroke=b,t.haloInner.style.stroke=b),E){const v=he(W,L,H),[k,_,P]=fe(v[0],Math.min(1,v[1]*ha),Math.max(pa,v[2]*fa)),G=`rgb(${k},${_},${P})`;G!==t.lastExtraStroke&&(t.lastExtraStroke=G,t.extraInner.style.stroke=G)}else t.lastExtraStroke!=="#ffffff"&&(t.lastExtraStroke="#ffffff",t.extraInner.style.stroke="#ffffff");const w=Math.max(0,Math.min(1,a));t.haloGroup.style.opacity=(t.glowOpacity*da*w).toFixed(3),t.extraGroup.style.opacity=Math.min(1,t.glowOpacity*ua*w).toFixed(3)}const wt=12,Ht=32,Gt=1,Nt=.55,xa=1,va=1,wa=.85,ba=0,ya=1.3,Dt=3.6,Ma=.7,_a=1,ka=.52,Ca=1,Sa=.044,Ta=235,$a=2.535,Ra=.7,Fa=.5,Oa=new Set(["INPUT","TEXTAREA","SELECT","OPTION"]);function Pa(t,e){const r=Math.max(t.left-e.right,e.left-t.right,0),a=Math.max(t.top-e.bottom,e.top-t.bottom,0);return Math.sqrt(r*r+a*a)}function Aa(t,e,r,a){return!(Math.min(t.bottom,e.bottom)-Math.max(t.top,e.top)<r||Math.max(t.left-e.right,e.left-t.right,0)>a)}function Ia(t,e,r,a){return Math.min(t.right,e.right)-Math.max(t.left,e.left)<r?!1:Math.max(t.top-e.bottom,e.top-t.bottom,0)<=a}function Q(t,e,r,a,o,n){const i=Math.max(0,Math.min(n,a*.5,o*.5)),c=t.roundRect;if(typeof c=="function"){c.call(t,e,r,a,o,i);return}t.moveTo(e+i,r),t.lineTo(e+a-i,r),t.quadraticCurveTo(e+a,r,e+a,r+i),t.lineTo(e+a,r+o-i),t.quadraticCurveTo(e+a,r+o,e+a-i,r+o),t.lineTo(e+i,r+o),t.quadraticCurveTo(e,r+o,e,r+o-i),t.lineTo(e,r+i),t.quadraticCurveTo(e,r,e+i,r)}function ie(t,e,r,a,o){if(!o.flipX&&!o.flipY){t.drawImage(e,0,0,r,a,o.x,o.y,o.w,o.h);return}t.save(),o.flipX&&(t.translate(o.x+o.w,0),t.scale(-1,1)),o.flipY&&(t.translate(0,o.y+o.h),t.scale(1,-1)),t.drawImage(e,0,0,r,a,o.flipX?0:o.x,o.flipY?0:o.y,o.w,o.h),t.restore()}const Ea=4;function La(t,e,r,a,o,n,i){if(a<=2*i||o<=2*i){t.beginPath(),Q(t,e,r,a,o,n),t.clip();return}t.beginPath(),Q(t,e,r,a,o,n),Q(t,e+i,r+i,a-2*i,o-2*i,Math.max(0,n-i)),t.clip("evenodd")}function Ba(t,e,r,a,o,n,i,c,l,d,f){const h=Math.max(1,Math.round((wt+Ea*3)*f));let u=Math.max(0,i),g=!0;for(let m=0;m<3&&u>1e-4;m++){const p=Math.min(1,u);t.save(),La(t,d.x,d.y,d.w,d.h,d.r,h),t.globalCompositeOperation=g?"source-over":"lighter",g=!1,t.globalAlpha=p,ie(t,e,r,a,l),t.globalAlpha=1,t.globalCompositeOperation="destination-in",t.fillStyle=c,t.fillRect(0,0,o,n),t.restore(),u-=p}}function se(t,e,r,a,o,n,i){const c=i|0;if(c<1||a<=2*c||o<=2*c){t.beginPath(),Q(t,e,r,a,o,n),t.clip();return}t.beginPath(),Q(t,e,r,a,o,n),Q(t,e+c,r+c,a-2*c,o-2*c,Math.max(0,n-c)),t.clip("evenodd")}function Wa(t,e,r,a,o,n,i,c,l,d,f,h){let u=c*f,g=!0;for(let m=0;m<3&&u>1e-4;m++){const p=Math.min(1,u);t.save(),se(t,i.x,i.y,i.w,i.h,i.r,l),t.globalCompositeOperation=g?"source-over":"lighter",g=!1,t.globalAlpha=p,ie(t,e,r,a,h),t.globalAlpha=1,t.globalCompositeOperation="destination-in",t.fillStyle=d,t.fillRect(0,0,o,n),t.restore(),u-=p}}function za(t,e,r,a,o,n,i,c){const l=t.createLinearGradient(a,o,n,i);l.addColorStop(0,`rgba(255,255,255,${c.toFixed(3)})`),l.addColorStop(.5,`rgba(255,255,255,${(c*.45).toFixed(3)})`),l.addColorStop(1,"rgba(255,255,255,0)"),t.save(),se(t,e.x,e.y,e.w,e.h,e.r,r),t.globalCompositeOperation="lighter",t.lineWidth=r*2,t.strokeStyle=l,t.beginPath(),Q(t,e.x,e.y,e.w,e.h,e.r),t.stroke(),t.restore()}function le(t){const e=getComputedStyle(t),r=[parseFloat(e.borderTopLeftRadius)||0,parseFloat(e.borderTopRightRadius)||0,parseFloat(e.borderBottomRightRadius)||0,parseFloat(e.borderBottomLeftRadius)||0].filter(a=>a>0);return r.length?Math.min.apply(null,r):0}function ce(t){const e=getComputedStyle(t),r=Math.max(parseFloat(e.borderTopWidth)||0,parseFloat(e.borderRightWidth)||0,parseFloat(e.borderBottomWidth)||0,parseFloat(e.borderLeftWidth)||0);let a=0,o=0;const n=e.boxShadow;if(n&&n!=="none"){const c=n.replace(/rgba?\([^)]*\)/g,f=>f.replace(/,/g,"\0")).split(/,\s*/);let l=1/0,d=1/0;for(const f of c){const h=f.match(/-?\d+(?:\.\d+)?px/g);if(!h||h.length<4)continue;const u=parseFloat(h[3]);u>0&&(/\binset\b/.test(f)?u<l&&(l=u):u<d&&(d=u))}Number.isFinite(l)&&(a=l),Number.isFinite(d)&&(o=d)}const i=Math.max(r,o);return{width:Math.max(r,a,o)||1,outerCssPx:i}}function Ut(t){t.cornerRadius=le(t.el);const e=ce(t.el);t.hairlineWidth=e.width,t.hairlineOuterCssPx=e.outerCssPx}function Ha(t){typeof ResizeObserver<"u"&&(t.resizeObserver=new ResizeObserver(()=>Ut(t)),t.resizeObserver.observe(t.el)),typeof MutationObserver<"u"&&(t.mutationObserver=new MutationObserver(()=>Ut(t)),t.mutationObserver.observe(t.el,{attributes:!0,attributeFilter:["style","class"]}))}function Ga(t){var e,r;(e=t.resizeObserver)==null||e.disconnect(),t.resizeObserver=null,(r=t.mutationObserver)==null||r.disconnect(),t.mutationObserver=null}const J=new Set;function Na(t,e,r){if(typeof document>"u"||Oa.has(t.tagName))return null;for(const g of J)if(g.el===t)return g;const a=document.createElement("div");a.setAttribute("data-metal-fx-reflection",""),a.setAttribute("aria-hidden","true");const o=document.createElement("canvas");o.className="metal-fx-reflection-canvas";const n=o.getContext("2d",{alpha:!0});if(!n)return null;const i=document.createElement("canvas");i.className="metal-fx-reflection-stroke-canvas";const c=i.getContext("2d",{alpha:!0});if(!c)return null;a.appendChild(o),a.appendChild(i);const l=getComputedStyle(t);let d=!1;l.position==="static"&&(t.style.position="relative",d=!0);let f=!1;l.isolation!=="isolate"&&(t.style.isolation="isolate",f=!0),t.setAttribute("data-metal-fx-reflect-host",""),t.insertBefore(a,t.firstChild);const h=ce(t),u={el:t,anchor:e,anchorEl:r,wrap:a,canvas:o,ctx:n,strokeCanvas:i,strokeCtx:c,cornerRadius:le(t),hairlineWidth:h.width,hairlineOuterCssPx:h.outerCssPx,appliedPositionRelative:d,appliedIsolation:f,resizeObserver:null,mutationObserver:null};return Ha(u),J.add(u),u}function Da(t){for(const e of J)if(e.el===t){Ga(e),e.canvas.width=0,e.canvas.height=0,e.strokeCanvas.width=0,e.strokeCanvas.height=0,e.wrap.parentNode===e.el&&e.el.removeChild(e.wrap),e.el.removeAttribute("data-metal-fx-reflect-host"),e.appliedPositionRelative&&(e.el.style.position=""),e.appliedIsolation&&(e.el.style.isolation=""),J.delete(e);return}}function Ua(){var r;if(J.size===0)return;const t=typeof window<"u"&&window.devicePixelRatio||1,e=new Map;for(const a of J){const o=a.el.getBoundingClientRect();let n=e.get(a.anchorEl);if(n||(n=a.anchorEl.getBoundingClientRect(),e.set(a.anchorEl,n)),o.width<1||o.height<1||n.width<1||n.height<1)continue;if(!Aa(n,o,Gt,Ht)&&!Ia(n,o,Gt,Ht)){a.canvas.width!==1&&(a.canvas.width=1,a.canvas.height=1),a.strokeCanvas.width!==1&&(a.strokeCanvas.width=1,a.strokeCanvas.height=1);continue}const i=a.anchor.canvas,c=i.width|0,l=i.height|0;if(c<4||l<4)continue;const d=(n.left+n.right)*.5,f=(n.top+n.bottom)*.5,h=(o.left+o.right)*.5,u=(o.top+o.bottom)*.5,g=d-h,m=f-u,p=Math.max(n.left-o.right,o.left-n.right,0),R=Math.max(n.top-o.bottom,o.top-n.bottom,0),x=p>=R,F=Pa(n,o);let O=1-Math.min(1,F/wt);O=O*O*(3-2*O);const B=Nt+(xa-Nt)*O,C=Math.min(Dt,B*ya*Ma),I=(r=a.anchor.scale)!=null?r:1,z=Math.max(_a*I,a.hairlineWidth),V=Math.max(1,Math.round(z*t)),D=Math.max(1,Math.round(Math.max(Ca*I,a.hairlineWidth)*t)),E=a.hairlineOuterCssPx;a.wrap.style.inset=`${-E}px`,a.wrap.style.borderRadius=`${Math.max(0,a.cornerRadius)}px`;const M=Math.max(1,Math.round((o.width+E*2)*t)),y=Math.max(1,Math.round((o.height+E*2)*t));a.canvas.width!==M&&(a.canvas.width=M),a.canvas.height!==y&&(a.canvas.height=y),a.strokeCanvas.width!==M&&(a.strokeCanvas.width=M),a.strokeCanvas.height!==y&&(a.strokeCanvas.height=y);const W=a.ctx;W.setTransform(1,0,0,1,0,0),W.clearRect(0,0,M,y);const L=a.strokeCtx;L.setTransform(1,0,0,1,0,0),L.clearRect(0,0,M,y);const H=Math.min(wt*t,Math.max(M,y));let b,w,v,k;x?(b=g>0?M:0,v=g>0?M-H:H,w=y*.5,k=y*.5):(w=m>0?y:0,k=m>0?y-H:H,b=M*.5,v=M*.5);const _=W.createLinearGradient(b,w,v,k);_.addColorStop(0,`rgba(0,0,0,${va})`),_.addColorStop(.5,`rgba(0,0,0,${wa})`),_.addColorStop(1,`rgba(0,0,0,${ba})`);const P=c/t,G=Math.max(1,Math.round(Ta*Math.max(.1,P/140)*t));let U,S,A,j,_t=!1,kt=!1;if(x){const Z=Math.max(n.top,o.top),dt=Math.min(n.bottom,o.bottom);_t=!0,U=g>0?M-G:0,S=Math.round((Z-o.top+E)*t),A=G,j=Math.max(1,Math.round((dt-Z)*t))}else{const Z=Math.max(n.left,o.left),dt=Math.min(n.right,o.right);kt=!0,U=Math.round((Z-o.left+E)*t),S=m>0?y-G:0,A=Math.max(1,Math.round((dt-Z)*t)),j=G}const Ct={x:U,y:S,w:A,h:j,flipX:_t,flipY:kt},ct={x:0,y:0,w:M,h:y,r:Math.max(0,a.cornerRadius*t)},de=Math.min(Dt,C*$a*Ra*Fa);Ba(W,i,c,l,M,y,de,_,Ct,ct,t),Wa(L,i,c,l,M,y,ct,C,V,_,ka,Ct),za(L,ct,D,b,w,v,k,Math.min(.85,Sa*C)),W.globalCompositeOperation="source-over",L.globalCompositeOperation="source-over"}}let mt=!1,jt=0;function ja(){mt||(mt=!0,!(typeof requestAnimationFrame>"u")&&requestAnimationFrame(t=>{mt=!1,!(t-jt<me)&&(jt=t,Ua())}))}const qt="metal-fx-styles",qa=`
.metal-fx-root {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  isolation: isolate;
  overflow: visible;
  background: #272727;
  color: #f8f8f8;
}
.metal-fx-root[data-theme='light'] {
  background: #ffffff;
  color: #1d1d1d;
}

.metal-fx-root::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 2;
  box-shadow: inset 0 0 50px 0 rgba(255, 255, 255, 0.02);
}
.metal-fx-root[data-theme='light']::before {
  box-shadow: inset 0 0 50px 0 rgba(0, 0, 0, 0.02);
}

.metal-fx-root::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 4;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1);
}
.metal-fx-root[data-theme='light']::after {
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.06);
}
/* Circle variant gets a thicker outer rim than the button variant. */
.metal-fx-root[data-variant='circle']::after {
  box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.1);
}
.metal-fx-root[data-theme='light'][data-variant='circle']::after {
  box-shadow: inset 0 0 0 2px rgba(0, 0, 0, 0.06);
}

.metal-fx-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  z-index: 0;
  pointer-events: none;
  border-radius: inherit;
}

/* The inner spacer — defines the inset geometry where the metal ring meets
   the interior (3 px for Button, 1-2 px for Circle) and carries the Circle dark
   hairline ('box-shadow: inset' rules below). Intentionally transparent so
   the wrapper's background propagates through to the punched shader centre,
   giving consumers a single surface tone to override. See "Single-surface
   background" in the file header for the rationale. */
.metal-fx-inner {
  position: absolute;
  inset: 3px;
  border-radius: inherit;
  z-index: 1;
  pointer-events: none;
}

.metal-fx-root[data-variant='button'][data-shape='pill'] .metal-fx-inner {
  border-radius: calc(var(--mfx-radius, 20px) - 3px);
}
.metal-fx-root[data-variant='button'][data-shape='circle'] .metal-fx-inner {
  border-radius: calc(var(--mfx-radius, 16px) - 3px);
}
.metal-fx-root[data-variant='circle'][data-shape='pill'] .metal-fx-inner {
  inset: 0;
  border-radius: var(--mfx-radius, 20px);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.45);
}
.metal-fx-root[data-variant='circle'][data-shape='circle'] .metal-fx-inner {
  inset: 0;
  border-radius: var(--mfx-radius, 16px);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.45);
}
/* Circle-variant hairline alpha — light mode.
   Source-of-truth: index.html L2261-2267. The 0.45-alpha black inset that
   reads as a single-pixel frame against the dark interior is too heavy
   on a #ffffff inner: it ends up looking like a hard 2-px black ring
   against the iridescent shader. Suppressed entirely (alpha 0) — the
   shader's own iridescent rim already defines the silhouette in light
   mode, so an extra dark hairline only competes with it. The rule is
   kept (rather than deleted) as a tunable hook in case a future variant
   wants to re-introduce a soft edge. NOTE: we keep the dark-mode inset
   and border-radius values because — unlike index.html — our renderer
   does NOT overscan the canvas in light mode, so there is no 1-px gap
   between inner element and shader to compensate for. */
.metal-fx-root[data-theme='light'][data-variant='circle'][data-shape='pill'] .metal-fx-inner,
.metal-fx-root[data-theme='light'][data-variant='circle'][data-shape='circle'] .metal-fx-inner {
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0);
}

/* ─── Combined glow SVG (z=3) ──────────────────────────────────────────────
   Single SVG per instance that holds BOTH the wide-halo group
   (#mfx_haloTravel) and the catch-light group (#mfx_extraTravel), exactly
   mirroring canonical's _buildGlowSvgInner (index.html L8078). One
   mix-blend-mode: screen lifts the combined composite onto the shader
   ring; per-frame opacity attributes on each inner group still drive the
   independent fade-in / fade-out cycles for the halo and the catch-light.

   Why a single SVG: the circle variant anchors halo + catch-light at the same
   perimeter point, so they overlap in the bright zone. Two separately-
   screened SVGs would double-screen the overlap (A + B + C - AB - AC -
   BC + ABC instead of A + B + C - AB - AC once both groups composite
   in source-over inside one SVG and then screen against the host once).
   That overlap looked muted versus canonical specifically on the circle
   variant where both layers travel together.

   Source-of-truth opacity: #btnGlowSvg drops to 0.7 in dark and 0.2746 in
   light (index.html L632/L643). */
.metal-fx-glow-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  z-index: 3;
  pointer-events: none;
  opacity: 0.7;
}
.metal-fx-root[data-theme='light'] .metal-fx-glow-svg {
  /* Light-mode 1-px overscan mirrors .btn-glow-svg in metal.html so the
     halo stays glued to the visible silhouette (the shader ring there sits
     1 px outside the host's padding box). */
  inset: -1px;
  width: calc(100% + 2px);
  height: calc(100% + 2px);
  mix-blend-mode: multiply;
  /* Source-of-truth: html[data-theme="light"] #btnGlowSvg { opacity: 0.2746 }
     → −35 % from 0.4225 from the original 0.7 dark-mode opacity. */
  opacity: 0.2746;
  filter: saturate(5.355) brightness(0.78);
}
/* Circle light-mode small variants (e.g. 36×36 send button): the geometrically
   shrunk halo loses density when multiplied against #ffffff. Mirror the
   canonical override at index.html L2316 — bump saturation + drop brightness
   so the small glow holds together visually. */
.metal-fx-root[data-variant='circle'][data-shape='circle'][data-theme='light'] .metal-fx-glow-svg {
  filter: saturate(7.5) brightness(0.6);
}

/* The wrapped child — hoisted into z=5 so it sits above every overlay, with
   normalized chrome so consumer button styles don't fight the metal frame. */
.metal-fx-content {
  position: relative;
  z-index: 5;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  pointer-events: none;
}
.metal-fx-content > * {
  pointer-events: auto;
}
.metal-fx-root[data-normalize='true'] .metal-fx-content > * {
  background: transparent !important;
  border: 0 !important;
  outline: 0 !important;
  box-shadow: none !important;
  /* Sizing: we deliberately DO NOT force \`width: 100%; height: 100%\` on the
     child here. That used to be the contract ("the wrapper is the visible
     button surface; the child stretches to fill it"), but it created a cyclic
     percentage dependency: the wrapper is \`inline-flex\` with no intrinsic
     size, .metal-fx-content is \`width/height: 100%\` of the wrapper, and the
     child was \`100%\` of .metal-fx-content. With nothing breaking the cycle,
     icon-only / class-sized children collapsed.

     The new contract: the child sizes itself (intrinsic content, CSS class,
     or inline style — all work), and the wrapper's \`inline-flex\` wraps it
     tightly. Consumers who want a metal frame BIGGER than the child (e.g.
     padding around an icon) size <MetalFx style={{ width, height }}> AND
     explicitly set width/height on the child to fill (or accept that the
     child renders at its intrinsic size, centered).

     Typography is intentionally NOT touched. We used to apply
     \`color: inherit; font: inherit;\` here to "match" the wrapper, but
     \`font: inherit\` is a shorthand that overrides font-family, font-size,
     font-weight, AND line-height on the child — which (a) shrank the
     button height (line-height changes propagate through the flex
     content box) and (b) scaled em-based icons / font-icons inside the
     child to whatever the wrapper inherited. The wrapper now stays out
     of the child's typography entirely; consumers who want typographic
     normalization can apply it themselves on the child element. */
}

[data-metal-fx-reflection] {
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: inherit;
  overflow: hidden;
  z-index: 0;
  isolation: isolate;
}
.metal-fx-reflection-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  filter: blur(4px) saturate(1.2) brightness(1.58);
}
.metal-fx-reflection-stroke-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  filter: saturate(1.35) brightness(1.75);
}
/* Hosts that participate as reflection targets need positioning + isolation
   so the wrap composites only against the host (not the parent stack). The
   wrap injects these inline as well, but stating them here keeps reflections
   working on hosts that already have other inline styles applied. */
[data-metal-fx-reflect-host] {
  isolation: isolate;
}
`;let gt=!1;function Qa(){if(gt||typeof document>"u")return;if(document.getElementById(qt)){gt=!0;return}const t=document.createElement("style");t.id=qt,t.textContent=qa,document.head.appendChild(t),gt=!0}Qa();const Va={position:"absolute",inset:0,width:"100%",height:"100%"},Xa={position:"absolute",inset:3},Ya={position:"absolute",inset:0,pointerEvents:"none",zIndex:3,borderRadius:"inherit"},st=new Map;ze((t,e)=>{const r=st.get(t);r&&ga(r.handles,t,e,t.opacityMul,r.themeRef.current)});function Ka(t){const[e,r]=$.useState(()=>t!=="auto"?t:typeof window>"u"||!window.matchMedia||window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");return $.useEffect(()=>{if(t!=="auto"){r(t);return}if(typeof window>"u"||!window.matchMedia)return;const a=window.matchMedia("(prefers-color-scheme: dark)"),o=()=>r(a.matches?"dark":"light");return o(),a.addEventListener("change",o),()=>a.removeEventListener("change",o)},[t]),e}const Ja=$.forwardRef(function({children:t,variant:e="button",preset:r="chromatic",theme:a="auto",strength:o=1,paused:n=!1,borderRadius:i,normalizeHostStyles:c=!0,reflectionTargets:l,disableGlow:d=!1,shaderScale:f,ringCssPx:h,scale:u=1,className:g,style:m,...p},R){const x=$.useRef(null),F=$.useRef(null),O=$.useRef(null),B=$.useRef(null),C=$.useRef(null),I=$.useRef(null),z=$.useRef("dark"),V=$.useRef(0),[D,E]=$.useState(!1),M=Ka(a);z.current=M;const y=e==="circle"?"circle":"pill",W=!d;$.useImperativeHandle(R,()=>x.current,[]);const L=(b,w)=>{if(y==="circle")return Math.min(b,w)/2;const v=typeof i=="number"?i:(()=>{var k;const _=(k=B.current)==null?void 0:k.firstElementChild;if(_){const P=parseFloat(getComputedStyle(_).borderTopLeftRadius);if(Number.isFinite(P)&&P>0)return P}return V.current})();return Math.min(v,Math.min(b,w)/2)};$.useEffect(()=>{We(r,M)},[r,M]),$.useEffect(()=>{const b=C.current;b&&et(b,{paused:n})},[n]),$.useEffect(()=>{const b=C.current;if(!b)return;const w={};f!==void 0&&(w.shaderScale=f),h!==void 0&&(w.ringCssPx=h),u!==void 0&&(w.scale=u),Object.keys(w).length>0&&et(b,w)},[f,h,u]),$.useLayoutEffect(()=>{const b=F.current,w=x.current,v=O.current;if(!b||!w)return;{const S=getComputedStyle(w),A=parseFloat(S.borderTopLeftRadius);V.current=Number.isFinite(A)?A:0}const k=()=>{const S=w.getBoundingClientRect(),A=Math.max(1,Math.round(S.width)),j=Math.max(1,Math.round(S.height));return{cssWidth:A,cssHeight:j,cornerRadius:L(A,j)}},_=k();C.current=Ae({hostCanvas:b,cssWidth:_.cssWidth,cssHeight:_.cssHeight,cornerRadius:_.cornerRadius,kind:y,paused:n,shaderScale:f,ringCssPx:h,scale:u,onFirstCopy:()=>E(!0)}),w.style.setProperty("--mfx-radius",`${_.cornerRadius}px`),w.style.borderRadius=`${_.cornerRadius}px`,v&&(I.current=zt(v,{width:_.cssWidth,height:_.cssHeight,cornerRadius:_.cornerRadius,kind:y,scale:u}));let P=0;const G=new ResizeObserver(()=>{P===0&&(P=requestAnimationFrame(()=>{P=0;const S=k(),A=C.current;A&&(et(A,{cssWidth:S.cssWidth,cssHeight:S.cssHeight,cornerRadius:S.cornerRadius}),w.style.setProperty("--mfx-radius",`${S.cornerRadius}px`),w.style.borderRadius=`${S.cornerRadius}px`,v&&(v.innerHTML="",I.current=zt(v,{width:S.cssWidth,height:S.cssHeight,cornerRadius:S.cornerRadius,kind:y,scale:u}),A&&I.current&&st.set(A,{handles:I.current,themeRef:z})))}))});G.observe(w);let U=null;return typeof IntersectionObserver<"u"&&(U=new IntersectionObserver(S=>{const A=C.current;if(A)for(const j of S)Be(A,j.isIntersecting)},{rootMargin:"64px"}),U.observe(w)),C.current&&I.current&&(st.set(C.current,{handles:I.current,themeRef:z}),Ee(C.current)),()=>{G.disconnect(),U==null||U.disconnect(),P!==0&&cancelAnimationFrame(P);const S=C.current;S&&(st.delete(S),Le(S),Ie(S)),C.current=null,I.current=null,v&&(v.innerHTML="")}},[y]),$.useEffect(()=>{const b=C.current;b&&et(b,{opacityMul:Math.max(0,Math.min(1,o))})},[o,e]),$.useEffect(()=>{const b=C.current,w=x.current;if(!b||!w||!l||M!=="dark")return;b.onAfterFrame=ja;const v=l.flatMap(k=>k.current?[k.current]:[]);for(const k of v)Na(k,b,w);return()=>{b.onAfterFrame=void 0;for(const k of v)Da(k)}},[l,M]),$.useEffect(()=>{const b=x.current,w=C.current;if(!b||!w)return;const v=L(w.cssWidth,w.cssHeight);et(w,{cornerRadius:v}),b.style.setProperty("--mfx-radius",`${v}px`),b.style.borderRadius=`${v}px`},[i,M,e,y]);const H=$.useMemo(()=>({...m,"--mfx-strength":String(Math.min(1,Math.max(0,o))),opacity:D?1:0,visibility:D?"visible":"hidden",transition:D?"opacity 0.15s ease-out":"none"}),[m,o,D]);return tt.jsxs("div",{...p,ref:x,className:g?`metal-fx-root ${g}`:"metal-fx-root","data-variant":e,"data-shape":y,"data-theme":M,"data-paused":n?"true":void 0,"data-normalize":c?"true":"false",style:H,children:[tt.jsx("canvas",{ref:F,className:"metal-fx-canvas",style:Va}),tt.jsx("div",{className:"metal-fx-inner","aria-hidden":"true",style:Xa}),tt.jsx("div",{ref:O,"aria-hidden":"true",style:{...Ya,display:W?void 0:"none"}}),tt.jsx("div",{ref:B,className:"metal-fx-content",children:t})]})});Ja.displayName="MetalFx";export{Ja as a};

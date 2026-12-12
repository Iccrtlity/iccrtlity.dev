import React, { useEffect, useRef } from 'react';

/**
 * Fixed full-screen molten-lava WebGL shader.
 * Cheap on purpose: half-res buffer, 30fps cap, one quad, alpha = luminance so it
 * blends over the page background without CSS blend modes.
 * Reacts to pointer (heat), scroll position (intensity/parallax) and scroll speed (flare).
 */
const VERT = `attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 r; uniform float t; uniform vec2 m; uniform float s; uniform float k; uniform float i;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){
  vec2 q = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h(q), h(q + vec2(1., 0.)), f.x), mix(h(q + vec2(0., 1.)), h(q + vec2(1., 1.)), f.x), f.y);
}
float fbm(vec2 p){
  float v = 0., a = .5;
  for (int j = 0; j < 4; j++) { v += a * n(p); p = p * 2.02 + vec2(1.7, 9.2); a *= .5; }
  return v;
}
void main(){
  vec2 uv = gl_FragCoord.xy / r;
  vec2 p = (gl_FragCoord.xy - .5 * r) / r.y;
  p.y += s * .55;
  float T = t * .07;
  vec2 q = vec2(fbm(p * 2. + T), fbm(p * 2. + vec2(5.2, 1.3) - T));
  vec2 w = vec2(fbm(p * 2. + 4. * q + vec2(1.7, 9.2) + T * 1.5), fbm(p * 2. + 4. * q + vec2(8.3, 2.8) - T * 1.2));
  float f = fbm(p * 2. + 4. * w);

  vec2 mp = (m * r - .5 * r) / r.y;
  float d = length(p - mp);
  float heat = exp(-d * d * 7.) * .55;

  float lava = smoothstep(.5, .86, f + heat * .5 + k * .1);
  vec3 col = mix(vec3(.0), vec3(.42, .015, .03), lava);
  col = mix(col, vec3(.95, .22, .05), smoothstep(.62, 1., lava + heat * .5) * .7);
  col += vec3(1., .4, .12) * pow(max(0., f - .62), 2.) * 2.4;

  float vig = 1. - smoothstep(.15, 1.3, length(uv - .5) * 1.5);
  col = clamp(col * vig * i * .8, 0., 1.);
  gl_FragColor = vec4(col, clamp(max(col.r, max(col.g, col.b)), 0., 1.));
}`;

const ShaderField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const gl = canvas.getContext('webgl', { antialias: false, alpha: true, powerPreference: 'low-power' });
    if (!gl) return;

    const onLost = (e: Event) => {
      e.preventDefault();
      canvas.style.display = 'none';
    };
    canvas.addEventListener('webglcontextlost', onLost);

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;

    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(prog, name);
    const uR = u('r'), uT = u('t'), uM = u('m'), uS = u('s'), uK = u('k'), uI = u('i');

    const SCALE = window.innerWidth < 700 ? 0.4 : 0.5;
    const resize = () => {
      canvas.width = Math.max(2, Math.round(window.innerWidth * SCALE));
      canvas.height = Math.max(2, Math.round(window.innerHeight * SCALE));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    const mouse = { x: 0.5, y: 0.6, tx: 0.5, ty: 0.6 };
    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX / window.innerWidth;
      mouse.ty = 1 - e.clientY / window.innerHeight;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let raf = 0;
    let last = 0;
    let lastY = window.scrollY;
    let flare = 0;
    const start = performance.now();

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (document.hidden || now - last < 33) return;
      last = now;

      mouse.x += (mouse.tx - mouse.x) * 0.07;
      mouse.y += (mouse.ty - mouse.y) * 0.07;

      const y = window.scrollY;
      flare += (Math.min(2, Math.abs(y - lastY) * 0.05) - flare) * 0.12;
      lastY = y;

      const vh = window.innerHeight;
      const doc = document.documentElement.scrollHeight - vh;
      const hero = 1 - Math.min(1, y / (vh * 1.1));
      const end = doc > 0 ? Math.max(0, (y / doc - 0.82) / 0.18) : 0;
      const intensity = 0.3 + hero * 0.7 + end * 0.55;

      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, (now - start) / 1000);
      gl.uniform2f(uM, mouse.x, mouse.y);
      gl.uniform1f(uS, y / vh);
      gl.uniform1f(uK, flare);
      gl.uniform1f(uI, intensity);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('webglcontextlost', onLost);
    };
  }, []);

  return <canvas ref={canvasRef} className="shader-field" aria-hidden />;
};

export default React.memo(ShaderField);

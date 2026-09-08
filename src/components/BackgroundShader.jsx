import React, { useEffect, useRef } from 'react';

const THEME_SHADERS = {
  luffy: {
    deep: [0.031, 0.051, 0.102],
    crest: [0.075, 0.141, 0.282],
    aura: [1.0, 0.82, 0.28],
    highlight: [0.88, 0.25, 0.98]
  },
  ichigo: {
    deep: [0.025, 0.03, 0.05],
    crest: [0.15, 0.02, 0.04],
    aura: [1.0, 0.09, 0.27],
    highlight: [0.89, 0.27, 1.0]
  },
  naruto: {
    deep: [0.03, 0.05, 0.07],
    crest: [0.14, 0.08, 0.02],
    aura: [1.0, 0.45, 0.0],
    highlight: [0.0, 0.9, 1.0]
  },
  jinwoo: {
    deep: [0.02, 0.02, 0.05],
    crest: [0.08, 0.04, 0.14],
    aura: [0.66, 0.33, 0.97],
    highlight: [0.02, 0.71, 0.83]
  },
  goku: {
    deep: [0.02, 0.04, 0.08],
    crest: [0.05, 0.12, 0.22],
    aura: [0.95, 0.98, 1.0],
    highlight: [0.22, 0.74, 0.97]
  }
};

export default function BackgroundShader({ theme = 'luffy' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animId;
    let gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return;

    function syncSize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    }
    syncSize();
    window.addEventListener('resize', syncSize);

    const vs = `attribute vec2 a_position;
varying vec2 v_texCoord;
void main() {
  v_texCoord = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

    const fs = `precision highp float;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec3 u_colDeep;
uniform vec3 u_colCrest;
uniform vec3 u_colAura;
uniform vec3 u_colHighlight;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy) );
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m*m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 p = uv * 2.0 - 1.0;
    p.x *= u_resolution.x / u_resolution.y;

    float t = u_time * 0.35;
    float wave1 = snoise(vec2(p.x * 1.5 + t * 0.5, p.y * 1.8 - t * 0.4));
    float wave2 = snoise(vec2(p.x * 2.8 - t * 0.4, p.y * 3.0 + t * 0.5));
    float depth = smoothstep(-1.2, 1.2, p.y + wave1 * 0.15 + wave2 * 0.08);

    vec3 col = mix(u_colDeep, u_colCrest, depth);
    col += u_colCrest * max(0.0, wave1 * wave2 * 0.35);

    vec2 moonCenter = vec2(0.65, 0.65);
    float distToMoon = length(p - moonCenter);
    float moonGlow = exp(-distToMoon * 1.8) * 0.9;
    
    float auraBeams = max(0.0, sin(atan(p.y - moonCenter.y, p.x - moonCenter.x) * 6.0 + t * 1.0));
    col += u_colAura * (moonGlow * 0.4 + auraBeams * moonGlow * 0.15);

    float lightningNoise = abs(snoise(vec2(p.x * 5.0 + t * 2.0, p.y * 5.0)));
    float lightning = smoothstep(0.92, 0.99, 1.0 - lightningNoise) * step(0.75, fract(u_time * 0.25));
    col += u_colHighlight * lightning * 1.2;

    float vig = 1.0 - smoothstep(0.6, 1.6, length(p));
    col *= vig;

    gl_FragColor = vec4(col, 1.0);
}`;

    function createShader(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, createShader(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, createShader(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);

    const pos = gl.getAttribLocation(prog, 'a_position');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uRes = gl.getUniformLocation(prog, 'u_resolution');
    const uDeep = gl.getUniformLocation(prog, 'u_colDeep');
    const uCrest = gl.getUniformLocation(prog, 'u_colCrest');
    const uAura = gl.getUniformLocation(prog, 'u_colAura');
    const uHigh = gl.getUniformLocation(prog, 'u_colHighlight');

    const startTime = performance.now();

    function render() {
      const cfg = THEME_SHADERS[theme] || THEME_SHADERS.luffy;
      gl.uniform1f(uTime, (performance.now() - startTime) * 0.001);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform3fv(uDeep, cfg.deep);
      gl.uniform3fv(uCrest, cfg.crest);
      gl.uniform3fv(uAura, cfg.aura);
      gl.uniform3fv(uHigh, cfg.highlight);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      animId = requestAnimationFrame(render);
    }
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', syncSize);
    };
  }, [theme]);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-45 mix-blend-screen" aria-hidden="true">
      <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />
    </div>
  );
}

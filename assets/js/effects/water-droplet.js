(function initWebGLDroplet() {
  const canvas = document.getElementById('droplet-canvas');
  const waterLens = document.getElementById('water-lens');
  const waterTurb = document.getElementById('water-turb');
  const aboutSection = document.getElementById('about');
  const anchor = document.getElementById('about-droplet-anchor');
  const workSection = document.getElementById('work');
  if (!canvas || !aboutSection || !anchor || !workSection) return;

  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: false });
  if (!gl) return;

  const RADIOS = [410,411,415,422,431,426,417,412,418,419,416,412,411,416,418,420,420,419,416,419,422,424,421,419,418,418,419,423,417,419,419,420,419,418,416,413,411,414,416,418,421,424,415,403,411,431,430,420];
  const AROS   = [8,8,8,9,11,16,20,22,23,23,21,20,19,19,18,18,16,14,12,15,18,16,14,13,12,11,10,10,9,9,9,10,12,18,23,27,30,29,27,23,21,20,19,19,22,17,11,9];
  const TINTES = [[0,163,88,85],[20,145,82,140],[40,90,62,162],[60,55,72,176],[90,14,92,183],[125,6,114,194],[155,3,115,195],[185,40,50,150],[205,119,72,154],[225,120,70,90],[245,203,138,72],[270,198,128,69],[305,204,136,72],[335,200,129,71],[360,163,88,85]];

  const vs = `attribute vec2 a; void main(){ gl_Position = vec4(a,0.,1.); }`;
  const fs = `
  precision highp float;
  uniform vec2 res, centro, uVel, uMouse;
  uniform float t, radio, agita, uOpacity, uPortraitMix, uPortraitReady;
  uniform sampler2D forma, uPortrait;

  float hash(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7)))*43758.5453); }
  float ruido(vec3 p){
    vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
    return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x), mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
               mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x), mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y), f.z);
  }
  float luz(vec3 r, vec3 dir, float dureza){ return exp((dot(r, normalize(dir))-1.0)*dureza); }
  vec3 entorno(vec3 r){
    vec3 c = vec3(0.0);
    c += vec3(0.01,0.30,1.00) * luz(r, vec3(-0.75,0.65,-0.10), 6.0) * 1.3;
    c += vec3(0.80,0.93,1.00) * luz(r, vec3(-0.55,0.80, 0.15), 38.0) * 1.6;
    c += vec3(0.55,0.22,0.75) * luz(r, vec3( 1.00,0.25,-0.20), 9.0);
    c += vec3(1.00,0.45,0.10) * luz(r, vec3( 0.20,-1.0,-0.15), 7.0) * 1.2;
    c += vec3(1.00,0.85,0.65) * luz(r, vec3( 0.45,-0.85, 0.05), 45.0) * 1.3;
    c += vec3(0.90)           * luz(r, vec3(-0.95,-0.30,-0.25), 14.0) * 0.7;
    return c;
  }
  vec4 perfil(float a, float fila){ return texture2D(forma, vec2(a/6.2831853, fila)); }

  float borde(float a){
    float calm = 1.0 - uPortraitMix * 0.78;
    float k = (1.25 + agita * 1.45) * calm;
    float a2 = a + (0.24*sin(t*0.85) + 0.12*sin(2.0*a - t*1.45) + 0.08*cos(3.0*a + t*1.25)) * calm;
    float base = mix(0.86 + 0.24*perfil(a2, 0.25).r, 1.0, uPortraitMix * 0.85);
    float espacio =
        0.056*sin(2.0*a + t*1.25)
      + 0.044*sin(3.0*a - t*1.75)
      + 0.028*sin(4.0*a + t*2.15)
      + 0.020*sin(5.0*a - t*2.65)
      + 0.014*sin(7.0*a + t*3.30)*sin(2.0*a - t*1.05)
      + 0.072*(ruido(vec3(cos(a)*2.0 + sin(t*0.45)*0.65, sin(a)*2.0 + cos(t*0.38)*0.65, t*0.85)) - 0.5);
    return base + k * espacio;
  }

  void main(){
    vec2 px = gl_FragCoord.xy;
    vec2 p = (px - centro) / radio;
    float calmMix = 1.0 - uPortraitMix * 0.92;
    vec2 vel = uVel * calmMix;
    float speed = length(vel);
    if (speed > 0.001) {
      vec2 dir = vel / speed;
      float stretch = 1.0 + min(speed * 0.22, 0.28);
      float squash = 1.0 / stretch;
      float proj = dot(p, dir);
      vec2 perp = p - dir * proj;
      p = dir * (proj / stretch) + perp / squash;
    }
    float a = atan(p.y, p.x);
    float r = borde(a);
    vec2 mVec = (uMouse - centro) / radio;
    float mLen = length(mVec);
    if (mLen > 0.02 && calmMix > 0.02) {
      vec2 mDir = mVec / mLen;
      float align = max(dot(normalize(p + vec2(1e-5)), mDir), 0.0);
      float proximity = exp(-pow(mLen - 0.85, 2.0) * 1.15);
      float pull = pow(align, 3.0) * proximity * 0.16 * calmMix;
      r += pull;
    }
    float d = length(p) / r;
    float aa = 2.5 / radio;

    float mask = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, d);
    float halo = exp(-max(d - 1.0, 0.0) * 52.0) * 0.42;

    float q = min(d, 1.0);
    vec2 s = p / r;
    if (d > 1.0) s /= d;
    vec3 w = vec3(s*2.6, t*0.52);
    float h = ruido(w);
    vec2 g = vec2(ruido(w+vec3(0.06,0,0)) - h, ruido(w+vec3(0,0.06,0)) - h) / 0.06;
    float z = sqrt(max(1.0 - q*q, 0.0));
    vec3 n = normalize(vec3(s + g*0.24*smoothstep(0.12, 0.92, q), z + 0.03));
    vec3 rf = reflect(vec3(0.0, 0.0, -1.0), n);
    vec2 cen = s - g*0.09;
    vec3 col = vec3(0.16, 0.17, 0.19) * exp(-dot(cen,cen)*2.8) + vec3(0.014)*h;

    float ndotv = clamp(n.z, 0.0, 1.0);
    float fPhys = 0.03 + 0.97 * pow(1.0 - ndotv, 4.0);
    float keyLight  = exp((dot(rf, normalize(vec3(-0.58, 0.74, 0.34))) - 1.0) * 18.0);
    float keyGlow   = exp((dot(rf, normalize(vec3(-0.52, 0.68, 0.50))) - 1.0) * 6.0);
    float rimBounce = exp((dot(rf, normalize(vec3( 0.62,-0.70, 0.35))) - 1.0) * 12.0);
    vec3 envCol = entorno(rf);
    float envLum = dot(envCol, vec3(0.299, 0.587, 0.114));
    col += mix(envCol, vec3(envLum), uPortraitMix) * (0.14 + fPhys * 0.65);
    col += vec3(0.95, 0.98, 1.00) * (keyLight * 0.55 + keyGlow * 0.16);
    col += mix(vec3(1.00, 0.92, 0.82), vec3(0.93), uPortraitMix) * rimBounce * 0.24;

    float thickness = pow(1.0 - ndotv, 2.2);
    col += vec3(0.06, 0.08, 0.11) * thickness;

    if (uPortraitReady > 0.5 && uPortraitMix > 0.005) {
      vec2 uv = s * 0.48 + 0.5;
      uv.y = 1.0 - uv.y;
      vec3 pCol = texture2D(uPortrait, clamp(uv, 0.0, 1.0)).rgb;
      float lum = dot(pCol, vec3(0.299, 0.587, 0.114));
      col = mix(col, vec3(lum) * 1.05, uPortraitMix);
    }

    float e = 1.0 - q;
    float ancho = perfil(a, 0.25).g * (22.0 / 418.0) * (1.0 + 0.16 * sin(4.0 * a - t * 1.7));
    float aro = 1.0 - smoothstep(ancho * 0.42, ancho * 1.05, e);
    float rimBand = (e - ancho * 1.35) / (0.026 + ancho * 0.62);
    vec3 rimTint = perfil(a + 0.08 * sin(t * 0.55), 0.75).rgb;
    float rimLum = dot(rimTint, vec3(0.299, 0.587, 0.114));
    rimTint = mix(rimTint, vec3(rimLum), uPortraitMix);
    col += rimTint * exp(-rimBand * rimBand) * 1.45;
    float innerShadow = smoothstep(0.0, 0.09, e) * (1.0 - smoothstep(0.09, 0.22, e));
    col *= 1.0 - innerShadow * 0.42;
    col += vec3(0.10) * exp(-e * 14.0);
    col = mix(col, vec3(0.99, 0.99, 1.0), aro * 0.96);

    col = col / (1.0 + max(col - 0.85, vec3(0.0)));
    col += vec3((hash(vec3(px, 1.0)) - 0.5) / 140.0);

    float glassAlpha = mix(0.16, 0.92, pow(1.0 - ndotv, 1.6));
    glassAlpha = max(glassAlpha, aro * 0.98 + exp(-rimBand * rimBand) * 0.55 + keyLight * 0.35 + keyGlow * 0.10);
    glassAlpha = mix(glassAlpha, 0.96, uPortraitMix);

    vec3 outRgb = col * mask + vec3(0.55, 0.58, 0.68) * halo * (1.0 - mask);
    float outA = clamp(mask * glassAlpha + halo, 0.0, 1.0) * uOpacity;
    gl_FragColor = vec4(outRgb * uOpacity, outA);
  }`;

  function compilar(tipo, src){
    const s = gl.createShader(tipo);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  }

  const prog = gl.createProgram();
  gl.attachShader(prog, compilar(gl.VERTEX_SHADER, vs));
  gl.attachShader(prog, compilar(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'a');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const u = n => gl.getUniformLocation(prog, n);
  const U = {
    res: u('res'), centro: u('centro'), t: u('t'),
    radio: u('radio'), agita: u('agita'),
    vel: u('uVel'), mouse: u('uMouse'),
    opacity: u('uOpacity'), pMix: u('uPortraitMix'), pReady: u('uPortraitReady')
  };

  const nudo = (v,i) => v[(i+v.length)%v.length];
  function suave(v, x){
    const i = Math.floor(x), f = x-i, [p0,p1,p2,p3] = [-1,0,1,2].map(o => nudo(v,i+o));
    return p1 + 0.5*f*(p2-p0 + f*(2*p0-5*p1+4*p2-p3 + f*(3*(p1-p2)+p3-p0)));
  }
  const tabla = new Uint8Array(256*2*4);
  for (let n=0; n<256; n++){
    const g = n/256*360, x = n/256*48;
    const k = TINTES.findIndex((c,i) => i && g <= c[0]), A = TINTES[k-1] || TINTES[0], B = TINTES[k] || TINTES[1];
    const f = (g-A[0])/(B[0]-A[0]);
    tabla.set([(suave(RADIOS,x)/418-0.9)/0.2*255, suave(AROS,x)/40*255, 0, 255], n*4);
    tabla.set([1,2,3].map(c => A[c]+(B[c]-A[c])*f).concat(255), (256+n)*4);
  }

  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 2, 0, gl.RGBA, gl.UNSIGNED_BYTE, tabla);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.uniform1i(u('forma'), 0);

  let portraitReady = 0;
  const pTex = gl.createTexture();
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, pTex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([20,20,20,255]));
  gl.uniform1i(u('uPortrait'), 1);

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, pTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    portraitReady = 1;
  };
  img.src = 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85';

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  let W = 0, H = 0, dpr = 1;
  let cursorX = innerWidth * 0.58, cursorY = innerHeight * 0.5;
  let posX = cursorX, posY = cursorY, agita = 0;
  let velX = 0, velY = 0;
  function ajustar(){
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = canvas.width = Math.round(innerWidth * dpr);
    H = canvas.height = Math.round(innerHeight * dpr);
    gl.viewport(0, 0, W, H);
  }
  addEventListener('resize', ajustar);
  ajustar();

  addEventListener('pointermove', e => {
    const dx = e.clientX - cursorX, dy = e.clientY - cursorY;
    agita = Math.min(agita + Math.hypot(dx, dy) / (innerWidth * 0.25), 1.35);
    cursorX = e.clientX;
    cursorY = e.clientY;
  });

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const calma = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let antes = 0, tiempo = 0;

  function dibujar(ms){
    const dt = Math.min((ms - antes) / 1000, 0.05);
    antes = ms;
    tiempo += dt * (calma ? 0.25 : 1.0) * (1.0 + agita * 0.7);
    agita *= Math.exp(-dt * 2.0);

    const vw = innerWidth, vh = innerHeight;
    const aboutRect = aboutSection.getBoundingClientRect();
    const anchorRect = anchor.getBoundingClientRect();
    const workRect = workSection.getBoundingClientRect();

    const pEnter = clamp((vh * 0.95 - aboutRect.top) / (vh * 0.85), 0, 1);
    const easedEnter = pEnter * pEnter * (3 - 2 * pEnter);
    const pExit = clamp((vh * 0.92 - workRect.top) / (vh * 0.58), 0, 1);
    const easedExit = pExit * pExit;

    const heroRestX = vw < 768 ? vw * 0.54 : vw * 0.58;
    const heroRestY = vh * 0.50;
    const heroTargetX = lerp(heroRestX, cursorX, vw < 768 ? 0.35 : 0.58);
    const heroTargetY = lerp(heroRestY, cursorY, vw < 768 ? 0.35 : 0.58);

    const aboutX = anchorRect.left + anchorRect.width / 2;
    const aboutY = anchorRect.top + anchorRect.height / 2;

    const targetX = lerp(heroTargetX, aboutX, easedEnter);
    const targetY = lerp(heroTargetY, aboutY, easedEnter);

    const s = 1 - Math.exp(-dt * 6.5);
    const prevX = posX, prevY = posY;
    posX += (targetX - posX) * s;
    posY += (targetY - posY) * s;

    const rawVx = (posX - prevX) / Math.max(dt, 0.008) / 420;
    const rawVy = -(posY - prevY) / Math.max(dt, 0.008) / 420;
    const vs = 1 - Math.exp(-dt * 12.0);
    velX += (rawVx - velX) * vs;
    velY += (rawVy - velY) * vs;

    const heroR = Math.min(W * 0.34, H * 0.38);
    const aboutR = (anchorRect.width * 0.52) * dpr;
    const radius = lerp(heroR, aboutR, easedEnter) * lerp(1.0, 0.45, easedExit);
    const opacity = 1.0 - easedExit;
    const pMix = clamp((pEnter - 0.45) / 0.42, 0, 1) * (1.0 - easedExit);

    if (waterLens) {
      const cssD = (radius / dpr) * 1.92;
      waterLens.style.width = `${cssD}px`;
      waterLens.style.height = `${cssD}px`;
      waterLens.style.transform = `translate3d(${posX}px, ${posY}px, 0) translate(-50%, -50%)`;
      waterLens.style.opacity = String(opacity * (1.0 - pMix * 0.85));
      waterLens.style.visibility = opacity > 0.01 ? 'visible' : 'hidden';
    }
    if (waterTurb && !calma && opacity > 0.01) {
      const fx = (0.0032 + 0.0008 * Math.sin(tiempo * 0.55) + agita * 0.001).toFixed(4);
      const fy = (0.0040 + 0.0010 * Math.cos(tiempo * 0.45) + agita * 0.001).toFixed(4);
      waterTurb.setAttribute('baseFrequency', `${fx} ${fy}`);
    }

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    if (opacity > 0.01) {
      gl.uniform2f(U.res, W, H);
      gl.uniform2f(U.centro, posX * dpr, H - posY * dpr);
      gl.uniform2f(U.vel, calma ? 0 : velX, calma ? 0 : velY);
      gl.uniform2f(U.mouse, cursorX * dpr, H - cursorY * dpr);
      gl.uniform1f(U.t, tiempo);
      gl.uniform1f(U.radio, radius);
      gl.uniform1f(U.agita, calma ? 0 : agita);
      gl.uniform1f(U.opacity, opacity);
      gl.uniform1f(U.pMix, pMix);
      gl.uniform1f(U.pReady, portraitReady);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    requestAnimationFrame(dibujar);
  }
  requestAnimationFrame(dibujar);
})();

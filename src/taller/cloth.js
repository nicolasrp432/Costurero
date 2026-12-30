// Height field, pinned top edge. Integrate the four neighbouring springs at 60 Hz.
export function fabric(canvas, source, title) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false });
  if (!gl) return () => {};
  const program = gl.createProgram();
  const vertex = `#version 300 es
 layout(location=0) in vec2 uv;
 layout(location=1) in float height;
 uniform float time;
 uniform float fold;
 out vec2 tex;
 out float depth;
 void main(){
 float wave=sin(time+uv.x*10.+uv.y*2.);
 float x=uv.x-fold;
 float ridge=exp(-x*x*170.);
 float z=height+uv.y*(wave*.09+.04*sin(uv.x*31.-time))+ridge*.64;
 depth=z;
 tex=uv;
 vec2 p=uv+vec2(z*(wave*.032-.012)+x*ridge*.7, z*.042)*sin(uv*3.141593);
 gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);
 }`;
  const fragment = `#version 300 es
 precision highp float;
 in vec2 tex;
 in float depth;
 uniform sampler2D silk;
 uniform vec2 size;
 out vec4 color;
 void main(){
 float slope=dFdx(depth)*size.x*.16;
 vec3 n=normalize(vec3(-slope,dFdy(depth)*size.y*.12,1.));
 float glint=pow(max(0.,dot(n,normalize(vec3(-.6,.1,1.)))),12.);
 float weave=sin(gl_FragCoord.y*2.7)*.016;
 vec3 c=texture(silk,tex).rgb;
 color=vec4(c*(.975+.25*n.x+weave)+vec3(1.,.75,.42)*glint*.13,1.);
 }`;
  for (const [kind, src] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const s = gl.createShader(kind);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(program, s);
    gl.deleteShader(s);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return () => {};
  }
  gl.useProgram(program);
  const nx = 97,
    ny = 45,
    uv = [],
    idx = [],
    u = new Float32Array(nx * ny),
    v = u.slice();
  for (let j = 0; j < ny; j++)
    for (let i = 0; i < nx; i++) {
      uv.push(i / (nx - 1), j / (ny - 1));
      const k = j * nx + i;
      if (i * j) idx.push(k - nx - 1, k - 1, k, k, k - nx, k - nx - 1);
    }
  const buffers = [];
  function buffer(target, data) {
    const b = gl.createBuffer();
    buffers.push(b);
    gl.bindBuffer(target, b);
    gl.bufferData(target, data, gl.DYNAMIC_DRAW);
  }
  buffer(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx));
  buffer(gl.ARRAY_BUFFER, new Float32Array(uv));
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  buffer(gl.ARRAY_BUFFER, u);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 0, 0);
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  for (const param of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D, param, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  const [time, size, fold] = ['time', 'size', 'fold'].map((n) =>
    gl.getUniformLocation(program, n),
  );
  const parent = canvas.parentElement,
    host = parent.closest('section,footer');
  let raf,
    prev = 0,
    carry = 0,
    visible = false,
    ready = false,
    low = 0,
    scale = 1,
    lastPush = -Infinity,
    settled = true,
    painted = false,
    lastWidth,
    lastHeight,
    lastRatio;
  function resize() {
    if (!source.naturalWidth) return;
    const w = parent.clientWidth,
      h = parent.clientHeight,
      d = Math.min(devicePixelRatio, Math.sqrt(2350000 / (w * h))) * scale;
    if (
      !w ||
      !h ||
      (ready && lastWidth === w && lastHeight === h && lastRatio === d)
    )
      return;
    lastWidth = w;
    lastHeight = h;
    lastRatio = d;
    canvas.width = w * d;
    canvas.height = h * d;
    const t = document.createElement('canvas');
    t.width = canvas.width;
    t.height = canvas.height;
    const c = t.getContext('2d');
    c.scale(d, d);
    const ratio = Math.max(w / source.width, h / source.height),
      dw = source.width * ratio,
      dh = source.height * ratio;
    c.filter = parent.dataset.filter;
    c.drawImage(source, (w - dw) / 2, h - dh, dw, dh);
    c.filter = 'none';
    const rect = canvas.getBoundingClientRect();
    for (const span of title.children) {
      const r = span.getBoundingClientRect(),
        css = getComputedStyle(span),
        fs = parseFloat(css.fontSize);
      c.font = css.fontStyle + ' ' + fs + 'px Georgia,serif';
      c.textBaseline = 'middle';
      c.letterSpacing = css.letterSpacing;
      c.wordSpacing = css.wordSpacing;
      c.textAlign = parent.tagName === 'FOOTER' ? 'center' : 'left';
      const foot = parent.tagName === 'FOOTER';
      c.shadowColor = foot ? '#180f09aa' : '#fff7e680';
      c.shadowBlur = 3;
      c.shadowOffsetY = 3;
      const thread = c.createLinearGradient(
        0,
        r.top - rect.top,
        0,
        r.bottom - rect.top,
      );
      thread.addColorStop(0, foot ? '#ffebc5' : '#392c23');
      thread.addColorStop(0.8, foot ? '#e7c68e' : '#271d17');
      thread.addColorStop(1, foot ? '#dfb374' : '#38291f');
      c.fillStyle = thread;
      c.fillText(
        span.innerText,
        parent.tagName === 'FOOTER' ? w / 2 : r.left - rect.left,
        r.top - rect.top + r.height * 0.54,
      );
    }
    gl.viewport(0, 0, t.width, t.height);
    gl.uniform2f(size, t.width, t.height);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, t);
    ready = true;
  }
  function push(e) {
    if (!visible || document.hidden) return;
    settled = false;
    lastPush = performance.now();
    const r = host.getBoundingClientRect(),
      px = ((e.clientX - r.left) / r.width) * nx,
      py = ((e.clientY - r.top) / r.height) * ny;
    // Fuera de 14 celdas, el impulso gaussiano ya es nulo.
    const bottom = Math.min(ny - 1, py + 14),
      right = Math.min(nx - 1, px + 14);
    for (let y = Math.max(1, Math.ceil(py - 14)); y < bottom; y++)
      for (let x = Math.max(1, Math.ceil(px - 14)); x < right; x++) {
        const d = ((x - px) ** 2 + (y - py) ** 2) * 0.035;
        if (d < 6)
          v[y * nx + x] +=
            Math.exp(-d) *
            Math.min(0.11, 0.006 + Math.abs(e.movementX || 0) * 0.006);
      }
  }
  function step() {
    for (let y = 1; y < ny; y++)
      for (let x = 1; x < nx - 1; x++) {
        const k = y * nx + x;
        const lap =
          u[k - 1] +
          u[k + 1] +
          u[k - nx] +
          (y === ny - 1 ? u[k] : u[k + nx]) -
          4 * u[k];
        v[k] = 0.948 * v[k] + 0.22 * lap - 0.046 * u[k];
      }
    for (let k = 0; k < u.length; k++)
      u[k] = Math.max(-0.84, Math.min(0.84, u[k] + v[k]));
  }
  function draw(now) {
    if (!visible || document.hidden) return;
    raf = requestAnimationFrame(draw);
    if (!ready) return;
    const dt = now - prev;
    const crease = Number(host.dataset.fold ?? -1);
    const active = now - lastPush < 700 || crease >= 0;
    if (dt < (active ? 15 : 31)) return;
    if (active && dt > 36 && dt < 200 && scale > 0.68 && ++low > 35) {
      scale *= 0.8;
      low = 0;
      resize();
    }
    prev = now;
    // En reposo el shader mantiene el vaivén sin simular ni transferir la malla.
    if (!settled) {
      if (now - lastPush > 3200) {
        u.fill(0);
        v.fill(0);
        settled = true;
        carry = 0;
      } else {
        carry += Math.min(50, dt);
        while (carry >= 16.66) {
          step();
          carry -= 16.66;
        }
      }
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, u);
    }
    gl.uniform1f(time, now * 0.0012);
    gl.uniform1f(fold, crease);
    gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
    if (!painted) {
      parent.classList.add('woven');
      painted = true;
    }
  }
  function sync() {
    cancelAnimationFrame(raf);
    if (visible && !document.hidden) raf = requestAnimationFrame(draw);
  }
  const observer = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    sync();
  });
  const ro = new ResizeObserver(resize);
  ro.observe(parent);
  observer.observe(parent);
  const lose = () => {
    painted = false;
    parent.classList.remove('woven');
    ready = false;
  };
  canvas.addEventListener('webglcontextlost', lose);
  document.addEventListener('visibilitychange', sync);
  source.addEventListener('load', resize);
  host.addEventListener('pointermove', push);
  resize();
  return () => {
    visible = false;
    cancelAnimationFrame(raf);
    ro.disconnect();
    observer.disconnect();
    lose();
    source.removeEventListener('load', resize);
    document.removeEventListener('visibilitychange', sync);
    host.removeEventListener('pointermove', push);
    canvas.removeEventListener('webglcontextlost', lose);
    buffers.forEach((b) => gl.deleteBuffer(b));
    gl.deleteTexture(texture);
    gl.deleteProgram(program);
    queueMicrotask(() => {
      if (!canvas.isConnected)
        gl.getExtension('WEBGL_lose_context')?.loseContext();
    });
  };
}

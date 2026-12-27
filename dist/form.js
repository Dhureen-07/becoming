// A closed (2,3) torus knot. The moving cross section twists along the tangent.
const shared = `
precision highp float;
uniform vec3 pose;
uniform float finish;
const float tau=6.2831853;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec3 path(float a){
  float rad=1.54+.68*cos(3.*a);
  vec3 p=vec3(rad*cos(2.*a),rad*sin(2.*a),.86*sin(3.*a));
  p.yz=rot(pose.x)*p.yz;
  p.xz=rot(pose.y)*p.xz;
  p.xy=rot(pose.z)*p.xy;
  return p;
}`;
const vert =
  shared +
  `
layout(location=0) in vec2 st;
out vec3 pos, norm, binorm;
out vec2 uv;
vec3 surface(float a,float b){
  vec3 p=path(a),t=normalize(path(a+.002)-path(a-.002));
  vec3 w=normalize(cross(t,path(a+.012)+path(a-.012)-p*2.));
  vec3 v=cross(t,w);
  float k=b+a*2.;
  float r=.605+.048*cos(3.*a+.3)+.053*cos(3.*k);
  return p+r*(cos(b)*v+sin(b)*w);
}
void main(){
  uv=st*tau;float a=uv.x,b=uv.y;
  pos=surface(a,b);
  binorm=normalize(surface(a,b+.005)-surface(a,b-.005));
  norm=normalize(cross(binorm,surface(a+.003,b)-surface(a-.003,b)));
  if(dot(norm,pos-path(a))<0.)norm=-norm;
  gl_Position=vec4(pos.xy/3.12,-pos.z*.2,1.-.058*pos.z);
}`;
const frag =
  shared +
  `
in vec3 pos, norm, binorm;
in vec2 uv;
out vec4 color;
uniform vec3 centers[48];
float band(float t,float a,float b,float blur){return smoothstep(a-blur,a+blur,t)*(1.-smoothstep(b-blur,b+blur,t));}
vec3 studio(vec3 r){
  float h=r.y+.15*sin(5.*r.x+3.*r.z)+.09*cos(9.*r.x);
  float base=.054+.68*smoothstep(-.06,.43,h)+.16*smoothstep(.1,.8,h);
  base+=.64*band(h,.34,.53,.065)+.36*band(h,-.38,-.32,.045)+.6*band(h,-.21,-.19,.023);
  base+=.9*band(r.x+.38*r.z,-.66,-.46,.032)*smoothstep(-.8,.4,r.y);
  base*=1.-.84*band(r.z+.27*r.x,-.6,-.3,.09);
  base+=.42*band(h,.035,.08,.014);
  base+=.52*smoothstep(.47,1.,-r.y);
  vec3 light=mix(vec3(.80,.87,.99),vec3(1.03,.995,.95),smoothstep(-.3,.42,h));
  return base*light;
}
void main(){
  vec3 v=normalize(vec3(-pos.xy,17.-pos.z));
  float s=uv.y+2.*uv.x, f=fract(s/tau*3.);
  float d=abs(f-.5);
  float brush=sin(s*54.)*.02+sin(s*108.)*.006;
  float lines=smoothstep(.16,.21,d)*brush;
  vec3 n=normalize(norm+binorm*(lines+band(d,.09,.12,.005)*sign(f-.5)*.24));
  vec3 r=reflect(-v,n);
  float ao=0.,oc=0.;
  for(int i=0;i<48;i++){
    vec3 l=centers[i]-pos;
    float dd=dot(l,l);
    float b=dot(l,r);
    ao+=max(dot(n,l)+.15,0.)/(dd*dd+.2);
    oc=max(oc,smoothstep(0.,.6,b)*(1.-smoothstep(.18,.61,dd-b*b)));
  }
  float edge=pow(1.-max(0.,dot(n,v)),3.);
  vec3 env=studio(r);
  vec3 metal=mix(env,studio(vec3(-r.z,-r.y,r.x))*.59,oc);
  float val=metal.g;
  vec3 fire=vec3(1.,.295,.027);
  if(finish>.5)fire=vec3(.11,.44,1.);
  if(finish>1.5)fire=vec3(.82,.99,.18);
  vec3 glass=fire*(.9+val*.21)+pow(val*.64,3.)*.72;
  glass+=.15*vec3(r.z,r.y,-r.z);
  float seam=1.-smoothstep(.067,.073,d);
  metal=mix(metal,glass,seam);
  metal*=1.-.82*band(d,.078,.094,.003);
  metal*=1.-.55*band(d,.143,.149,.003);
  metal+=fire*.34*band(d,.12,.14,.015);
  metal+=fire*.23*oc*smoothstep(.28,.9,n.y);
  metal=mix(metal,vec3(.99,.99,1.),edge*.72);
  metal*=exp(-.105*ao);
  float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.54);
  color=vec4(metal+(grain-.5)*.033,1.);
}`;

function createRenderer(canvas) {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, src] of [
    [gl.VERTEX_SHADER, vert],
    [gl.FRAGMENT_SHADER, frag],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, '#version 300 es\n' + src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  const n = 400,
    m = 96,
    points = [],
    indices = [];
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= m; j++) {
      points.push(i / n, j / m);
      const k = i * (m + 1) + j;
      if (i < n && j < m) indices.push(k, k + 1, k + m + 1, k + 1, k + m + 1, k + m + 2);
    }
  function bind(key, data) {
    gl.bindBuffer(key, gl.createBuffer());
    gl.bufferData(key, data, gl.STATIC_DRAW);
  }
  bind(gl.ARRAY_BUFFER, new Float32Array(points));
  bind(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices));
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const [p, f, c] = ['pose', 'finish', 'centers[0]'].map((k) => gl.getUniformLocation(program, k));
  const { sin, cos, PI } = Math,
    centers = new Float32Array(144);
  function turn(a, b, t) {
    return [cos(t) * a - sin(t) * b, sin(t) * a + cos(t) * b];
  }
  return (x, y, z, finish, cap) => {
    const size = Math.min(cap, Math.ceil(canvas.clientWidth * Math.min(devicePixelRatio, 1.65)));
    if (size !== canvas.width || canvas.width !== canvas.height) {
      canvas.width = canvas.height = size;
      gl.viewport(0, 0, size, size);
    }
    for (let i = 0; i < 48; i++) {
      const a = (PI * i) / 24,
        rad = 1.54 + 0.68 * cos(3 * a);
      let u = rad * cos(2 * a),
        v = rad * sin(2 * a),
        w = 0.86 * sin(3 * a);
      [v, w] = turn(v, w, x);
      [u, w] = turn(u, w, y);
      [u, v] = turn(u, v, z);
      centers.set([u, v, w], i * 3);
    }
    gl.uniform3fv(c, centers);
    gl.uniform3f(p, x, y, z);
    gl.uniform1f(f, finish);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
  };
}

(() => {
  const canvas = document.querySelector('#sculpture'),
    poster = document.querySelector('#poster');
  const poses = [
    [0.35, -0.38, 0.82],
    [-0.3, 0.55, 0.14],
    [0.51, 0.15, -0.55],
  ];
  // Touch-sized layouts keep the turntable ready without a GPU context.
  const compact = matchMedia('(max-width: 600px)');
  function still() {
    return index === 0 && compact.matches
      ? 'assets/knot-compact.webp'
      : 'assets/knot' + index + '.webp';
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0,
    render,
    frame,
    drag,
    dx = 0,
    dy = 0,
    scroll = 0,
    last = 0,
    cap = 1060,
    slow = 0,
    now = poses[0].slice(),
    px = 0,
    py = 0;
  function request() {
    if (render && !frame) frame = requestAnimationFrame(draw);
  }
  function draw(t) {
    frame = 0;
    const goal = poses[index].slice();
    goal[0] += dy + py;
    goal[1] += dx + px;
    goal[2] += scroll * 0.95;
    const gap = t - last;
    last = t;
    if (gap > 36 && gap < 200 && ++slow >= 5) {
      cap = Math.max(420, cap * 0.8);
      slow = 0;
    }
    const dt = Math.min(1, Math.max(0.08, gap / 110));
    let moving = false;
    now = now.map((x, i) => {
      if (Math.abs(goal[i] - x) < 0.001 || reduced.matches) return goal[i];
      moving = true;
      return x + (goal[i] - x) * dt;
    });
    render(...now, index, Math.round(cap));
    poster.style.visibility = 'hidden';
    if (moving) request();
  }
  // Browsers without WebGL can still scrub real offline renders of the mesh.
  function turntable() {
    const obj = document.querySelector('#object');
    obj.tabIndex = 0;
    obj.classList.add('turntable');
    obj.setAttribute('role', 'slider');
    obj.setAttribute('aria-label', 'Sculpture rotation');
    obj.setAttribute('aria-valuemin', '0');
    obj.setAttribute('aria-valuemax', '350');
    let start,
      angle = 0,
      ticket = 0;
    function scrub(number) {
      angle = ((number % 36) + 36) % 36;
      obj.setAttribute('aria-valuenow', String(angle * 10));
      const req = ++ticket;
      const img = new Image();
      img.onload = () => {
        if (req === ticket) {
          poster.removeAttribute('srcset');
          poster.src = img.src;
        }
      };
      img.src = angle ? 'assets/turn/' + index + '-' + angle + '.webp' : still();
    }
    obj.onpointerdown = (e) => {
      start = [e.clientX, angle];
      obj.setPointerCapture(e.pointerId);
    };
    obj.onlostpointercapture = () => (start = null);
    obj.onpointermove = (e) => {
      if (start) {
        const j = start[1] + Math.round((e.clientX - start[0]) / 10);
        if (((j % 36) + 36) % 36 !== angle) scrub(j);
      }
    };
    obj.onkeydown = (e) => {
      if (['ArrowRight', 'ArrowUp', 'ArrowLeft', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
        e.preventDefault();
        scrub(
          e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? 35
              : angle + (['ArrowRight', 'ArrowUp'].includes(e.key) ? 1 : -1),
        );
      }
    };
    document
      .querySelectorAll('[data-step]')
      .forEach((b) => b.addEventListener('click', () => scrub(0)));
    obj.setAttribute('aria-valuenow', '0');
  }
  function start() {
    if (document.querySelector('.turntable')) return;
    if (compact.matches || reduced.matches || navigator.connection?.saveData) {
      turntable();
      return;
    }
    try {
      render = createRenderer(canvas);
    } catch (e) {
      console.warn(e.message);
    }
    if (render) {
      canvas.hidden = false;
      request();
    } else turntable();
  }
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    render = null;
    cancelAnimationFrame(frame);
    frame = 0;
    canvas.hidden = true;
    poster.style.visibility = '';
  });
  canvas.addEventListener('webglcontextrestored', start);
  canvas.addEventListener('pointerdown', (e) => {
    drag = [e.clientX, e.clientY, dx, dy];
    canvas.setPointerCapture(e.pointerId);
  });
  function reset() {
    dx = dy = px = py = 0;
    request();
  }
  canvas.addEventListener('lostpointercapture', () => (drag = null));
  canvas.addEventListener('keydown', (e) => {
    if (e.key === 'Home') reset();
    else if (e.key === 'ArrowLeft') dx -= 0.3;
    else if (e.key === 'ArrowRight') dx += 0.3;
    else if (e.key === 'ArrowUp') dy -= 0.3;
    else if (e.key === 'ArrowDown') dy += 0.3;
    else return;
    e.preventDefault();
    request();
  });
  addEventListener(
    'pointermove',
    (e) => {
      if (!render || !visible || reduced.matches) return;
      if (drag) {
        dx = drag[2] + (e.clientX - drag[0]) * 0.01;
        dy = drag[3] + (e.clientY - drag[1]) * 0.01;
      } else if (e.pointerType === 'mouse') {
        px = (e.clientX / innerWidth - 0.5) * 0.25;
        py = (e.clientY / innerHeight - 0.5) * 0.23;
      }
      request();
    },
    { passive: true },
  );
  addEventListener('resize', request);
  const object = document.querySelector('#object');
  let visible = false;
  function travel() {
    if (!visible) return;
    const rect = object.getBoundingClientRect();
    scroll = reduced.matches ? 0 : (innerHeight / 2 - rect.top - rect.height / 2) / innerHeight;
    poster.style.transform = render || reduced.matches ? '' : 'rotate(' + scroll * 26 + 'deg)';
    request();
  }
  addEventListener('scroll', travel, { passive: true });
  reduced.addEventListener('change', travel);
  document.querySelectorAll('[data-step]').forEach(
    (btn) =>
      (btn.onclick = () => {
        index = (index + Number(btn.dataset.step) + 3) % 3;
        document.body.style.setProperty('--finish', ['#ff591e', '#438afe', '#d6fc29'][index]);
        document.getElementById('material').textContent = ['Ember', 'Cobalt', 'Citrine'][index];
        poster.removeAttribute('srcset');
        poster.src = still();
        reset();
      }),
  );
  let initialized = false;
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !initialized) {
        initialized = true;
        start();
      }
      travel();
    },
    { rootMargin: '200px' },
  ).observe(object);
})();

// A shallow field of faceted lights over the fixed landscape, animated on pointer input.
const canvas = document.querySelector('[data-v2i-world]');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

function field(gl) {
  const program = gl.createProgram();
  function attach(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return false;
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
    return true;
  }
  if (!attach(gl.VERTEX_SHADER, `
    attribute vec3 vertex;
    attribute vec3 center;
    uniform vec2 view;
    varying float light;
    void main() {
      float a = view.x * 1.7 + center.x;
      mat2 turn = mat2(cos(a), sin(a), -sin(a), cos(a));
      vec3 v = vertex;
      v.xz = turn * v.xz;
      light = 0.63 + v.z * 0.35;
      vec3 p = center + v * vec3(0.012, 0.068, 0.02);
      p.xy += view * 0.12;
      gl_Position = vec4(p.xy, p.z - 1.5, p.z);
    }
  `) || !attach(gl.FRAGMENT_SHADER, `
    precision mediump float;
    varying float light;
    void main() {
      gl_FragColor = vec4(1., .9, .64, 1.) * light;
    }
  `)) return null;
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  const vertices = [];
  const rim = [[1,0,0], [0,0,1], [-1,0,0], [0,0,-1]];
  for (let i = 0; i < 32; i++) {
    const z = 1 + (i * 13 % 23) / 12;
    const center = [Math.sin(i * 23) * z, Math.cos(i * 7) * z * 0.8, z];
    for (const sign of [-1, 1]) {
      rim.forEach((point, j) => {
        for (const v of [point, rim[(j + 1) % 4], [0, sign, 0]]) vertices.push(...v, ...center);
      });
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
  for (const [name, offset] of [['vertex', 0], ['center', 12]]) {
    const index = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index, 3, gl.FLOAT, false, 24, offset);
  }
  gl.enable(gl.DEPTH_TEST);
  const view = gl.getUniformLocation(program, 'view');
  return (x, y) => {
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(view, x, y);
    gl.drawArrays(gl.TRIANGLES, 0, vertices.length / 6);
    return !gl.isContextLost() && gl.getError() === gl.NO_ERROR;
  };
}

function install() {
  canvas.width = 1800;
  canvas.height = 520;
  let draw;
  function paint(x = 0, y = 0) {
    if (motion.matches) {
      canvas.hidden = true;
      return;
    }
    try {
      const gl = canvas.getContext('webgl', { antialias: true });
      if (!gl) return;
      draw ??= field(gl);
      canvas.hidden = !draw?.(x, y);
    } catch {
      canvas.hidden = true;
      // The full SVG remains visible even if the driver rejects initialization.
    }
  }
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    canvas.hidden = true;
    draw = null;
  });
  canvas.addEventListener('webglcontextrestored', () => paint());
  canvas.addEventListener('pointermove', event => {
    const box = canvas.getBoundingClientRect();
    paint((event.clientX - box.left) / box.width - .5, .5 - (event.clientY - box.top) / box.height);
  });
  canvas.addEventListener('pointerleave', () => paint());
  motion.addEventListener('change', () => paint());
  paint();
}

if (canvas) install();

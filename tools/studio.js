import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const V = T.Vector3;
const cream = 0xffefca,
  ink = 0x34213a,
  copper = 0xee5421,
  blue = 0x6745b3,
  mint = 0x428575;
function exhibit(index) {
  const group = new T.Group();
  function mesh(geo, color, x = 0, y = 0, z = 0) {
    const obj = new T.Mesh(geo, new T.MeshStandardMaterial({ color, roughness: 0.69 }));
    obj.position.set(x, y, z);
    obj.castShadow = obj.receiveShadow = true;
    group.add(obj);
    return obj;
  }
  function box(x, y, z, w, h, d, c, r = 0.045) {
    return mesh(new RoundedBoxGeometry(w, h, d, 2, r), c, x, y, z);
  }
  function line(points, r, c) {
    const curve = new T.CatmullRomCurve3(points.map((p) => new V(...p)));
    return mesh(new T.TubeGeometry(curve, 64, r, 9), c);
  }
  if (index === 0) {
    // Interwoven strands follow the parallel-transport frame of a closed trefoil.
    const points = Array.from({ length: 144 }, (_, i) => {
      const a = (i * Math.PI) / 72;
      return new V(
        Math.sin(a) + 2 * Math.sin(2 * a),
        Math.cos(a) - 2 * Math.cos(2 * a),
        -0.93 * Math.sin(3 * a),
      ).multiplyScalar(0.77);
    });
    const path = new T.CatmullRomCurve3(points, true);
    const frames = path.computeFrenetFrames(600, true);
    for (let j = 0; j < 3; j++) {
      const strand = new T.CatmullRomCurve3(
        Array.from({ length: 600 }, (_, i) => {
          const a = 2 * Math.PI * ((i / 600) * 17 + j / 3);
          return path
            .getPointAt(i / 600)
            .addScaledVector(frames.normals[i], 0.216 * Math.cos(a))
            .addScaledVector(frames.binormals[i], 0.216 * Math.sin(a));
        }),
        true,
      );
      const tube = mesh(
        new T.TubeGeometry(strand, 840, 0.249, 18, true),
        [0xff6821, 0xff853c, 0xe74a19][j],
      );
      tube.material.onBeforeCompile = (shader) => {
        shader.vertexShader =
          'varying vec2 weave;\n' +
          shader.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\nweave=uv;');
        shader.fragmentShader =
          'varying vec2 weave;\n' +
          shader.fragmentShader.replace(
            '#include <color_fragment>',
            `#include <color_fragment>
       float yarn=weave.y*16.+weave.x*82.;
       float fiber=sin(yarn*6.28318)*.14+sin(yarn*18.84955)*.06;
       diffuseColor.rgb*=.96+fiber*(1.-smoothstep(.25,.85,fwidth(yarn)));`,
          );
      };
    }
    group.rotation.z = 0.32;
  } else if (index === 1) {
    for (let i = 0; i < 3; i++) {
      let x = (i - 1) * 0.47,
        y = (i - 1) * 0.48,
        z = i * 0.53 - 0.53;
      box(x, y, z, 2.95, 3.35, 0.105, [blue, copper, cream][i], 0.08);
    }
    for (let i = 0; i < 7; i++)
      box(
        0.33 - (i % 3) * 0.14,
        1.55 - i * 0.36,
        0.61,
        2.1 - (i % 3) * 0.28,
        0.095,
        0.03,
        i === 0 ? copper : ink,
      );
    box(0.48, 0.38, 0.68, 3.35, 0.22, 0.22, mint);
    line(
      [
        [-2.4, -1.65, 0],
        [-1.75, 0.15, 0.2],
        [-1.27, 0.4, 0.67],
      ],
      0.08,
      copper,
    );
  } else if (index === 2) {
    for (const y of [-1.86, 0, 1.86]) box(0, y, 0, 4.45, 0.16, 1.3, 0xb36738);
    for (const x of [-2.1, 2.1]) box(x, 0, 0, 0.18, 3.86, 1.3, 0x87452f);
    for (let i = 0; i < 18; i++) {
      const h = 1.12 + 0.47 * Math.abs(Math.sin(i * 7));
      const x = ((i % 9) - 4) * 0.425,
        y = (i < 9 ? -1.77 : 0.09) + h / 2;
      box(x, y, 0, 0.39, h, 1.07, [cream, copper, mint, blue, ink][i % 5]);
      box(x, y + h * 0.26, 0.54, 0.27, 0.05, 0.015, 0xffc164);
    }
    line(
      [
        [-2.4, -1.9, 1],
        [-1.6, -0.6, 1],
        [0, -0.78, 1],
        [1, 0.81, 0.88],
        [2.25, 1, 1],
      ],
      0.065,
      copper,
    );
  } else {
    box(0, 0, 0, 4.2, 3.7, 0.23, 0x286157, 0.15);
    for (let i = 0; i < 8; i++) {
      const y = (i - 3.5) * 0.33;
      box(0, y, 0.2, 3.8, 0.055, 0.05, 0xffb347);
      box(0, y, 0.35, 2.25, 0.13, 0.16, cream);
      for (const x of [-1.77, 1.77]) mesh(new T.SphereGeometry(0.11, 12, 8), cream, x, y, 0.22);
    }
    box(0, 0, 0.54, 1.8, 2.68, 0.36, ink, 0.15);
    line(
      Array.from({ length: 60 }, (_, i) => [i / 14 - 2.1, Math.sin(i * 0.28) * 0.65, 0.88]),
      0.073,
      0xff7828,
    );
  }
  return group;
}

export function studio(canvas) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const world = new T.Scene(),
    camera = new T.PerspectiveCamera(35, 1, 0.1, 40);
  camera.position.z = 10;
  const key = new T.DirectionalLight(0xfff0d9, 2.35);
  key.position.set(-4, 7, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.normalBias = 0.017;
  const fill = new T.DirectionalLight(0xffe1ff, 1.7);
  fill.position.set(3, 2, -3);
  world.add(key, fill, new T.HemisphereLight(0xfffaff, 0xffb099, 1.38));
  const pivot = new T.Group();
  world.add(pivot);
  let current, object;
  function clear() {
    if (!object) return;
    pivot.remove(object);
    object.children.forEach((m) => {
      m.geometry.dispose();
      m.material.dispose();
    });
  }
  return {
    draw(index, x, y, size) {
      if (index !== current) {
        clear();
        object = exhibit(index);
        pivot.add(object);
        current = index;
      }
      if (canvas.width !== size) renderer.setSize(size, size, false);
      pivot.rotation.set(0.16 + y, 0.32 + x, 0);
      key.position.x = -4 + x * 2;
      renderer.render(world, camera);
    },
    dispose() {
      clear();
      key.shadow.dispose();
      renderer.dispose();
    },
  };
}

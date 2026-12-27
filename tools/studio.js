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
    // A subtle grain shared by the paper, timber and board substrates.
    if (index && geo.type !== 'TubeGeometry') {
      const wood = color === 0xb36738 || color === 0x87452f;
      const foil = color === 0xffc164 || color === 0xffb347;
      obj.material.roughness = foil ? 0.26 : wood ? 0.55 : 0.81;
      obj.material.metalness = foil ? 0.43 : 0;
      obj.material.customProgramCacheKey = () => (wood ? 'ash' : 'paper');
      obj.material.onBeforeCompile = (shader) => {
        shader.vertexShader =
          'varying vec3 grain;\n' +
          shader.vertexShader.replace(
            '#include <begin_vertex>',
            '#include <begin_vertex>\ngrain=position;',
          );
        shader.fragmentShader =
          'varying vec3 grain;\n' +
          shader.fragmentShader.replace(
            '#include <color_fragment>',
            '#include <color_fragment>\n' +
              'float pulp=fract(sin(dot(floor(grain*164.),vec3(12.73,7.19,31.41)))*4358.);' +
              'diffuseColor.rgb*=.93+.14*pulp;' +
              (wood
                ? 'diffuseColor.rgb*=.91+.09*sin(grain.y*144.+3.*sin(grain.x*3.+grain.z*5.));'
                : ''),
          );
      };
    }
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
      tube.material.roughness = 0.83;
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
       float nap=fract(sin(dot(floor(weave*vec2(3600.,220.)),vec2(29.33,78.23)))*4318.);
       diffuseColor.rgb*=.89+.18*nap+fiber*(1.-smoothstep(.25,.85,fwidth(yarn)));`,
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
    // The brass rail marks the line being read.
    box(0.48, 0.38, 0.68, 3.35, 0.18, 0.19, mint);
    box(0.48, 0.38, 0.79, 3.18, 0.034, 0.02, 0xffc164);
    for (let i = 0; i < 6; i++) {
      mesh(
        new T.TorusGeometry(0.115, 0.027, 8, 24),
        0xffc164,
        -0.96,
        i * 0.48 - 0.71,
        0.57,
      ).rotation.x = 1.14;
    }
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
      const firstPart = group.children.length;
      const h = 1.12 + 0.47 * Math.abs(Math.sin(i * 7));
      const x = ((i % 9) - 4) * 0.425,
        y = (i < 9 ? -1.77 : 0.09) + h / 2;
      box(x, y, 0, 0.39, h, 1.07, [cream, copper, mint, blue, ink][i % 5]);
      for (const shift of [0.09, 0.16])
        box(x, y - h / 2 + shift, 0.54, 0.31, 0.023, 0.018, 0xffc164);
      box(x, y + h * 0.26, 0.54, 0.27, 0.05, 0.015, 0xffc164);
      if (i === 13)
        for (const part of group.children.slice(firstPart)) part.userData.selected = true;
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
    for (const x of [-1.8, 1.8])
      for (const y of [-1.56, 1.56])
        mesh(new T.TorusGeometry(0.105, 0.037, 8, 24), 0xffb347, x, y, 0.13);
    for (let i = 0; i < 8; i++) box(-0.56 + i * 0.16, -0.95, 0.73, 0.075, 0.3, 0.025, 0xffb347);
    line(
      Array.from({ length: 60 }, (_, i) => [i / 14 - 2.1, Math.sin(i * 0.28) * 0.65, 0.88]),
      0.073,
      0xff7828,
    );
  }
  // Store rest poses so inspection and reverse scrolling never accumulate drift.
  for (const part of group.children) part.userData.rest = part.position.clone();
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
  const shadowSize = innerWidth < 700 ? 512 : 1024;
  key.shadow.mapSize.set(shadowSize, shadowSize);
  key.shadow.normalBias = 0.017;
  const fill = new T.DirectionalLight(0xffe1ff, 1.7);
  fill.position.set(3, 2, -3);
  const bounce = new T.HemisphereLight(0xfffaff, 0xffb099, 1.38);
  world.add(key, fill, bounce);
  const evening = { value: 0 };
  // Analytic reflection of two long luminaires in the alcove, in view space.
  function reflect(part) {
    const mat = part.material;
    const compile = mat.onBeforeCompile.bind(mat);
    const cacheKey = mat.customProgramCacheKey();
    mat.customProgramCacheKey = () => cacheKey + '-atelier';
    mat.onBeforeCompile = (shader) => {
      compile(shader);
      shader.uniforms.evening = evening;
      shader.fragmentShader =
        'uniform float evening;\n' +
        shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
        vec3 ray=reflect(-normalize(vViewPosition),normal);
        float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
        float topStrip=smoothstep(.83,.98,ray.y);
        float sideStrip=1.-smoothstep(.04,.12+.24*roughnessFactor,abs(ray.x+.72));
        vec3 ceiling=mix(vec3(1.,.91,.76),vec3(.55,.7,1.),evening);
        vec3 glint=ceiling*topStrip+vec3(1.,.76,.44)*sideStrip;
        outgoingLight+=glint*(.018+edge*.1+metalnessFactor*.48)*(1.+evening*.45);
        #include <opaque_fragment>`,
        );
    };
  }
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
    draw(index, x, y, size, inspection = 0, night = 0) {
      if (index !== current) {
        clear();
        object = exhibit(index);
        object.children.forEach(reflect);
        pivot.add(object);
        current = index;
      }
      if (canvas.width !== size) renderer.setSize(size, size, false);
      pivot.rotation.set(0.16 + y, 0.32 + x, 0);
      const t = inspection;
      if (index) {
        for (const part of object.children) {
          const rest = part.userData.rest;
          part.position.copy(rest);
          if (index === 1) {
            part.position.x += (rest.z < 0 ? -0.82 : rest.z > 0.5 ? 0.55 : 0) * t;
            part.position.z += rest.z * t;
          } else if (index === 2 && part.userData.selected) {
            part.position.z += 1.48 * t;
            part.position.y += 0.22 * t;
          } else if (index === 3) {
            part.position.z +=
              (rest.z * 1.55 + (part.geometry.type === 'TubeGeometry' ? 1.65 : 0)) * t;
          }
        }
        pivot.rotation.y += t * (index === 1 ? 0.55 : -1.03);
      }
      camera.position.z = 10 + t * 1.42;
      key.position.x = -4 + Math.sin(x) * 2 + t * 2;
      evening.value = night;
      key.intensity = 2.35 + night * 0.45;
      key.color.set(0xfff0d9).lerp(new T.Color(0xffd49f), night);
      fill.color.set(0xffe1ff).lerp(new T.Color(0xbad7ff), night);
      fill.intensity = 1.7 + night * 1.5;
      bounce.intensity = 1.38 - night * 0.75;
      renderer.render(world, camera);
    },
    dispose() {
      clear();
      key.shadow.dispose();
      renderer.dispose();
    },
  };
}

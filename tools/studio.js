import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const V = T.Vector3;
// Bake local transforms into a single buffer per rigid material layer.
// Separate the one book that slides out and keep each inspection plane independent.
function batch(group, index) {
  const layers = new Map();
  for (const m of group.children.slice()) {
    if (m.geometry.type === 'TubeGeometry') continue;
    const key = [
      m.material.color.getHex(),
      index === 2 ? 0 : m.position.z,
      !!m.userData.selected,
    ].join('/');
    if (!layers.has(key)) layers.set(key, []);
    layers.get(key).push(m);
  }
  for (const parts of layers.values()) {
    if (parts.length < 2) continue;
    const first = parts[0];
    const buffers = parts.map((m) => {
      m.updateMatrix();
      const geo = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry;
      return geo
        .applyMatrix4(m.matrix)
        .translate(-first.position.x, -first.position.y, -first.position.z);
    });
    const merged = mergeGeometries(buffers);
    for (const part of parts) {
      part.geometry.dispose();
      if (part !== first) {
        group.remove(part);
        part.material.dispose();
      }
    }
    first.rotation.set(0, 0, 0);
    first.geometry = merged;
  }
}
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
      const solder = color === 0xc4c2b9;
      const lacquer = color === 0x286157 || color === mint;
      obj.material.roughness = solder ? 0.31 : foil ? 0.28 : lacquer ? 0.39 : wood ? 0.53 : 0.81;
      obj.material.metalness = solder ? 0.78 : foil ? 0.64 : 0;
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
              'diffuseColor.rgb*=1.+.15*(pulp-.5)*(1.-smoothstep(.6,2.,length(fwidth(grain))*100.));' +
              (wood
                ? 'float growth=grain.y*73.+2.*sin(grain.x*3.+grain.z*5.)+.8*sin(grain.x*7.+grain.y*14.);diffuseColor.rgb*=.95+(.07*sin(growth)+.04*sin(3.*growth))*(1.-smoothstep(.7,3.,fwidth(growth)));'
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
    // Thin foil and page edges project to just a few pixels at tour scale.
    const thin = Math.min(w, h, d);
    const geometry =
      thin < 0.05
        ? new T.BoxGeometry(w, h, d)
        : new RoundedBoxGeometry(w, h, d, thin < 0.4 ? 1 : 2, r);
    return mesh(geometry, c, x, y, z);
  }
  function line(points, r, c) {
    const curve = new T.CatmullRomCurve3(points.map((p) => new V(...p)));
    return mesh(new T.TubeGeometry(curve, index === 3 ? 160 : 84, r, 12), c);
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
      // Bake occlusion where a filament meets its neighbours. This stays fixed to the twist.
      const geom = tube.geometry,
        occlusion = [];
      for (let ring = 0; ring <= 840; ring++) {
        const axis = path.getPointAt(ring / 840);
        const local = new V().fromBufferAttribute(geom.attributes.position, ring * 19);
        const center = local.addScaledVector(
          new V().fromBufferAttribute(geom.attributes.normal, ring * 19),
          -0.249,
        );
        const outward = center.sub(axis).normalize();
        for (let k = 0; k <= 18; k++) {
          const n = new V().fromBufferAttribute(geom.attributes.normal, ring * 19 + k);
          const shade = 0.63 + 0.37 * T.MathUtils.smoothstep(outward.dot(n), -0.66, 0.42);
          occlusion.push(shade, shade, shade);
        }
      }
      geom.setAttribute('color', new T.Float32BufferAttribute(occlusion, 3));
      tube.material.vertexColors = true;
      tube.material.roughness = 0.74;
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
       float threadDetail=1.-smoothstep(.18,.66,fwidth(yarn));
       diffuseColor.rgb*=.97+(.13*nap-.065+fiber)*threadDetail;`,
          );
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <normal_fragment_maps>',
          `
          #include <normal_fragment_maps>
          vec3 tangent=cross(normal,vec3(0.,1.,0.));
          normal=normalize(normal+tangent*(cos(yarn*6.28318)*.11+(nap-.5)*.06)*threadDetail);
        `,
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
    // A recessed index and a brass edge pick up the moving light.
    for (let j = 0; j < 3; j++) {
      box(1.54, 1.67 - j * 0.13, 0.61, 0.22, 0.035, 0.018, 0xffc164, 0.007);
    }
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
      // Exposed page block and two raised spine ribs, attached to the sliding book.
      box(x, y + h / 2 - 0.01, -0.015, 0.31, 0.042, 0.97, 0xf2dfb6, 0.012);
      for (const side of [-1, 1])
        box(
          x + side * 0.18,
          y,
          0,
          0.035,
          h + 0.028,
          1.075,
          [cream, copper, mint, blue, ink][i % 5],
          0.012,
        );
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
      box(0, y, 0.35, 2.25, 0.13, 0.16, 0xc4c2b9);
      for (const side of [-1, 1]) {
        box(side * 1.07, y, 0.26, 0.18, 0.19, 0.17, 0xc4c2b9);
        mesh(new T.TorusGeometry(0.098, 0.022, 6, 18), 0xffb347, side * 1.47, y, 0.14);
      }
      for (const x of [-1.77, 1.77]) mesh(new T.SphereGeometry(0.11, 12, 8), 0xc4c2b9, x, y, 0.22);
    }
    box(0, 0, 0.54, 1.8, 2.68, 0.36, ink, 0.15);
    mesh(new T.CylinderGeometry(0.085, 0.085, 0.015, 24), 0xc4c2b9, -0.63, 1.06, 0.725).rotation.x =
      Math.PI / 2;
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
  if (index) batch(group, index);
  // Store rest poses so inspection and reverse scrolling never accumulate drift.
  for (const part of group.children) part.userData.rest = part.position.clone();
  return group;
}

export function studio(canvas) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: false,
  });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const world = new T.Scene(),
    camera = new T.PerspectiveCamera(35, 1, 0.1, 40);
  camera.position.z = 10;
  const key = new T.DirectionalLight(0xfff0d9, 2.35);
  key.position.set(-4, 7, 5);
  key.castShadow = true;
  const shadowSize = innerWidth < 700 ? 512 : 768;
  Object.assign(key.shadow.camera, { left: -3.4, right: 3.4, top: 3.4, bottom: -3.4 });
  key.shadow.camera.updateProjectionMatrix();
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
        float topStrip=smoothstep(.85,.98,ray.y);
        float sideStrip=1.-smoothstep(.04,.12+.24*roughnessFactor,abs(ray.x+.72));
        vec3 ceiling=mix(vec3(1.,.91,.76),vec3(.55,.7,1.),evening);
        vec3 glint=ceiling*topStrip+vec3(1.,.76,.44)*sideStrip;
        float windowBand=smoothstep(.62,.92,ray.z)*(1.-smoothstep(.06,.09+.17*roughnessFactor,abs(ray.y-.38)));
        vec3 reflection=glint+windowBand*ceiling*.85;
        outgoingLight+=reflection*(.014+edge*.105+metalnessFactor*.63)*(1.+evening*.45);
        outgoingLight+=edge*(1.-metalnessFactor)*diffuseColor.rgb*.16;
        #include <opaque_fragment>`,
        );
    };
  }
  const pivot = new T.Group();
  const neutral = new T.Quaternion().setFromEuler(new T.Euler(0.16, 0.32, 0)).invert();
  const rotation = new T.Quaternion();
  let shelfPose;
  world.add(pivot);
  let current, object;
  const cache = new Map();
  const gold = new T.Color(0xffd49f),
    cool = new T.Color(0xbad7ff);
  return {
    draw(index, x, y, size, inspection = 0, night = 0) {
      if (index !== current) {
        if (object) pivot.remove(object);
        if (!cache.has(index)) {
          const model = exhibit(index);
          model.children.forEach(reflect);
          cache.set(index, model);
        }
        object = cache.get(index);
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
      // The shelf and its lamp rotate together. Only the sliding book changes occlusion.
      renderer.shadowMap.autoUpdate = index !== 2;
      key.shadow.camera.up.set(0, 1, 0);
      if (index === 2) {
        rotation.copy(pivot.quaternion).multiply(neutral);
        key.position.set(-4, 7, 5).applyQuaternion(rotation);
        key.shadow.camera.up.applyQuaternion(rotation);
        key.updateMatrixWorld();
        key.shadow.updateMatrices(key);
        renderer.shadowMap.needsUpdate = shelfPose !== t;
        shelfPose = t;
      } else {
        key.position.set(-4 + Math.sin(x) * 2 + t * 2, 7, 5);
        shelfPose = undefined;
      }
      evening.value = night;
      key.intensity = 2.35 + night * 0.45;
      key.color.set(0xfff0d9).lerp(gold, night);
      fill.color.set(0xffe1ff).lerp(cool, night);
      fill.intensity = 1.7 + night * 1.5;
      bounce.intensity = 1.38 - night * 0.75;
      renderer.render(world, camera);
    },
    dispose() {
      for (const model of cache.values())
        for (const m of model.children) {
          m.geometry.dispose();
          m.material.dispose();
        }
      cache.clear();
      key.shadow.dispose();
      renderer.dispose();
    },
  };
}

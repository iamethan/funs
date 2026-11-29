import * as THREE from 'three';
import {
  terrainVertex,
  terrainFragment,
  oceanVertex,
  oceanFragment,
  atmosphereVertex,
  atmosphereFragment,
  starsVertex,
  starsFragment,
} from './shaders.js';
import { RADIUS, OCEAN_SCALE, LAND_SCALE, VIS_EXP, ATMOSPHERE_OUTER, visualOffset } from './config.js';

const ATMO_WET = new THREE.Color(0x5fa8ff);
const ATMO_DRY = new THREE.Color(0xd8a56a);

function createStars(pixelRatio) {
  const count = 3000;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const warm = new THREE.Color(0xffe3c0);
  const cool = new THREE.Color(0xcfe0ff);
  const c = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const z = Math.random() * 2 - 1;
    const phi = Math.random() * Math.PI * 2;
    const r = Math.sqrt(1 - z * z);
    positions.set([60 * r * Math.cos(phi), 60 * z, 60 * r * Math.sin(phi)], i * 3);
    c.copy(warm).lerp(cool, Math.random()).multiplyScalar(0.35 + 0.65 * Math.random() * Math.random());
    colors.set([c.r, c.g, c.b], i * 3);
    sizes[i] = 0.5 + Math.random() * 1.1;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  const material = new THREE.ShaderMaterial({
    vertexShader: starsVertex,
    fragmentShader: starsFragment,
    uniforms: { uPixelRatio: { value: pixelRatio } },
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  return new THREE.Points(geometry, material);
}

/**
 * 地球 = 地形球（陆地 + 海床，顶点按高程位移）+ 水面球（随海平面缩放）+ 大气辉光 + 星空。
 * 地形和水面共用一组 uniform，保证两边对"哪里有水"的判断一致。
 */
export function createEarth({ heightTex, dayTex, heightStep, heightOffset, pixelRatio }) {
  const shared = {
    uHeight: { value: heightTex },
    uHeightParams: { value: new THREE.Vector2(heightStep, heightOffset) },
    uVis: { value: new THREE.Vector3(OCEAN_SCALE, LAND_SCALE, VIS_EXP) },
    uSeaLevel: { value: 0 },
    uSunDir: { value: new THREE.Vector3(1, 0.4, 1).normalize() },
    uCamPos: { value: new THREE.Vector3() },
    uSky: { value: new THREE.Color(0x9cc4ff) },
  };

  const terrain = new THREE.Mesh(
    new THREE.SphereGeometry(RADIUS, 384, 192),
    new THREE.ShaderMaterial({
      vertexShader: terrainVertex,
      fragmentShader: terrainFragment,
      uniforms: {
        ...shared,
        uDay: { value: dayTex },
        uTexel: { value: new THREE.Vector2(1 / heightTex.image.width, 1 / heightTex.image.height) },
        uBump: { value: 2.0 },
        uSand: { value: new THREE.Color(0xd6c08e) },
        uTan: { value: new THREE.Color(0xb48c5a) },
        uBrown: { value: new THREE.Color(0x8b6240) },
        uSlate: { value: new THREE.Color(0x565d69) },
        uDeep: { value: new THREE.Color(0x353a47) },
        uHadal: { value: new THREE.Color(0x1c1b28) },
      },
    }),
  );

  const ocean = new THREE.Mesh(
    new THREE.SphereGeometry(RADIUS, 256, 128),
    new THREE.ShaderMaterial({
      vertexShader: oceanVertex,
      fragmentShader: oceanFragment,
      uniforms: {
        ...shared,
        uTime: { value: 0 },
        uShallow: { value: new THREE.Color(0x3fb8c8) },
        uDeep: { value: new THREE.Color(0x0a2a6e) },
      },
      transparent: true,
      depthWrite: false,
      side: THREE.FrontSide,
    }),
  );
  ocean.renderOrder = 1;

  const atmoUniforms = {
    uCamPos: shared.uCamPos,
    uColor: { value: ATMO_WET.clone() },
    uInner: { value: RADIUS },
    uOuter: { value: ATMOSPHERE_OUTER },
  };
  const atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(ATMOSPHERE_OUTER, 128, 64),
    new THREE.ShaderMaterial({
      vertexShader: atmosphereVertex,
      fragmentShader: atmosphereFragment,
      uniforms: atmoUniforms,
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  atmosphere.renderOrder = 2;

  const stars = createStars(pixelRatio);

  const _right = new THREE.Vector3();
  const _up = new THREE.Vector3();
  const _back = new THREE.Vector3();

  function update(seaLevel, camera, time) {
    shared.uSeaLevel.value = seaLevel;
    shared.uCamPos.value.copy(camera.position);
    ocean.scale.setScalar(RADIUS + visualOffset(seaLevel));
    ocean.material.uniforms.uTime.value = time;

    // 光源方向跟随相机：来自观察者左上方，保证看到的半球总是受光
    _right.setFromMatrixColumn(camera.matrixWorld, 0);
    _up.setFromMatrixColumn(camera.matrixWorld, 1);
    _back.setFromMatrixColumn(camera.matrixWorld, 2);
    shared.uSunDir.value
      .copy(_right)
      .multiplyScalar(-0.55)
      .addScaledVector(_up, 0.45)
      .addScaledVector(_back, 0.7)
      .normalize();
  }

  /** dryness: 0 = 今天的海洋，1 = 海洋完全消失。大气从蔚蓝变成土黄。 */
  function setDryness(dryness) {
    atmoUniforms.uColor.value.copy(ATMO_WET).lerp(ATMO_DRY, dryness);
  }

  return { terrain, ocean, atmosphere, stars, update, setDryness };
}

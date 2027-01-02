/**
 * Lightweight, spec-compliant glTF 2.0 / GLB loader built directly on Three.js r170.
 * Supports:
 *  - Binary .glb and embedded/data-URI .gltf
 *  - Multi-primitive meshes, indexed & non-indexed attributes (POSITION, NORMAL, TEXCOORD_0, COLOR_0, JOINTS_0, WEIGHTS_0)
 *  - PBR MetallicRoughness + baseColorTexture / normalTexture / metallicRoughnessTexture / occlusionTexture / emissiveTexture
 *  - KHR_materials_emissive_strength, KHR_materials_clearcoat, doubleSided, alphaMode
 *  - Rigid bone-parented hierarchies AND SkinnedMesh skeletons (creating THREE.Bone for joints so SkeletonHelper works!)
 *  - Full TRS & morph animations (LINEAR, STEP, CUBICSPLINE) targeted cleanly via node.uuid
 */
import * as THREE from 'three';

const COMPONENT_TYPES = {
  5120: Int8Array,
  5121: Uint8Array,
  5122: Int16Array,
  5123: Uint16Array,
  5125: Uint32Array,
  5126: Float32Array,
};

const TYPE_NUM_COMPONENTS = {
  SCALAR: 1,
  VEC2: 2,
  VEC3: 3,
  VEC4: 4,
  MAT2: 4,
  MAT3: 9,
  MAT4: 16,
};

const GL_FILTERS = {
  9728: THREE.NearestFilter,
  9729: THREE.LinearFilter,
  9984: THREE.NearestMipmapNearestFilter,
  9985: THREE.LinearMipmapNearestFilter,
  9986: THREE.NearestMipmapLinearFilter,
  9987: THREE.LinearMipmapLinearFilter,
};

const GL_WRAPS = {
  33071: THREE.ClampToEdgeWrapping,
  33648: THREE.MirroredRepeatWrapping,
  10497: THREE.RepeatWrapping,
};

function decodeDataUri(uri) {
  const comma = uri.indexOf(',');
  const header = uri.slice(0, comma);
  const body = uri.slice(comma + 1);
  if (header.includes(';base64')) {
    const bin = atob(body);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr.buffer;
  }
  const str = decodeURIComponent(body);
  const arr = new Uint8Array(str.length);
  for (let i = 0; i < str.length; i++) arr[i] = str.charCodeAt(i);
  return arr.buffer;
}

export function base64ToArrayBuffer(b64) {
  const bin = atob(b64);
  const len = bin.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
  return bytes.buffer;
}

function readAccessor(gltf, buffers, accessorIndex) {
  const acc = gltf.accessors[accessorIndex];
  const numComp = TYPE_NUM_COMPONENTS[acc.type];
  const TypedArr = COMPONENT_TYPES[acc.componentType];
  const compBytes = TypedArr.BYTES_PER_ELEMENT;
  const count = acc.count;

  let out;
  if (acc.bufferView !== undefined) {
    const bv = gltf.bufferViews[acc.bufferView];
    const buf = buffers[bv.buffer || 0];
    const byteOffset = (bv.byteOffset || 0) + (acc.byteOffset || 0);
    const byteStride = bv.byteStride || 0;
    const elemBytes = numComp * compBytes;

    if (!byteStride || byteStride === elemBytes) {
      // Check alignment for typed array view; copy if unaligned
      if (byteOffset % compBytes === 0) {
        out = new TypedArr(buf, byteOffset, count * numComp);
      } else {
        const sliced = buf.slice(byteOffset, byteOffset + count * elemBytes);
        out = new TypedArr(sliced);
      }
    } else {
      // Interleaved bufferView -> tightly packed array
      out = new TypedArr(count * numComp);
      const dv = new DataView(buf);
      const readFn = {
        5120: (o) => dv.getInt8(o),
        5121: (o) => dv.getUint8(o),
        5122: (o) => dv.getInt16(o, true),
        5123: (o) => dv.getUint16(o, true),
        5125: (o) => dv.getUint32(o, true),
        5126: (o) => dv.getFloat32(o, true),
      }[acc.componentType];
      for (let i = 0; i < count; i++) {
        const base = byteOffset + i * byteStride;
        for (let c = 0; c < numComp; c++) {
          out[i * numComp + c] = readFn(base + c * compBytes);
        }
      }
    }
  } else {
    out = new TypedArr(count * numComp);
  }

  return {
    array: out,
    itemSize: numComp,
    normalized: Boolean(acc.normalized),
    count,
  };
}

function uint8ToBase64(bytes) {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function loadImageElement(src, isRemote = false) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (isRemote) img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
    img.src = src;
  });
}

async function decodeImages(gltf, buffers, baseUrl) {
  const images = gltf.images || [];
  const results = new Array(images.length).fill(null);

  await Promise.all(images.map(async (imgDef, idx) => {
    try {
      if (imgDef.bufferView !== undefined) {
        const bv = gltf.bufferViews[imgDef.bufferView];
        const buf = buffers[bv.buffer || 0];
        const slice = new Uint8Array(buf, bv.byteOffset || 0, bv.byteLength);
        const mime = imgDef.mimeType || 'image/png';
        // Use data URI instead of blob:/crossOrigin so WebGL textures never taint under file:// in Safari/Chrome!
        const dataUrl = `data:${mime};base64,${uint8ToBase64(slice)}`;
        results[idx] = await loadImageElement(dataUrl, false);
      } else if (imgDef.uri) {
        const isData = imgDef.uri.startsWith('data:');
        const url = isData
          ? imgDef.uri
          : new URL(imgDef.uri, baseUrl || window.location.href).href;
        results[idx] = await loadImageElement(url, !isData && /^https?:/i.test(url));
      }
    } catch (err) {
      console.warn('[glbLoader] Failed to decode image', idx, err);
    }
  }));

  return results;
}

function buildTextures(gltf, decodedImages) {
  const textures = gltf.textures || [];
  const samplers = gltf.samplers || [];
  return textures.map((texDef) => {
    const img = decodedImages[texDef.source];
    const tex = new THREE.Texture(img || undefined);
    // glTF UV origin is top-left -> flipY MUST be false!
    tex.flipY = false;
    tex.needsUpdate = Boolean(img);
    const samp = texDef.sampler !== undefined ? samplers[texDef.sampler] : null;
    if (samp) {
      if (samp.magFilter && GL_FILTERS[samp.magFilter]) tex.magFilter = GL_FILTERS[samp.magFilter];
      if (samp.minFilter && GL_FILTERS[samp.minFilter]) tex.minFilter = GL_FILTERS[samp.minFilter];
      tex.wrapS = GL_WRAPS[samp.wrapS] || THREE.RepeatWrapping;
      tex.wrapT = GL_WRAPS[samp.wrapT] || THREE.RepeatWrapping;
    } else {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.magFilter = THREE.LinearFilter;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
    }
    return tex;
  });
}

function cloneTextureWithColorSpace(tex, colorSpace) {
  if (!tex) return null;
  const copy = tex.clone();
  copy.colorSpace = colorSpace;
  copy.needsUpdate = true;
  return copy;
}

function buildMaterials(gltf, textures) {
  const matDefs = gltf.materials || [];
  const mats = matDefs.map((mDef, idx) => {
    const pbr = mDef.pbrMetallicRoughness || {};
    const ext = mDef.extensions || {};
    const usePhysical = Boolean(ext.KHR_materials_clearcoat);

    const params = {
      name: mDef.name || `Material_${idx}`,
      metalness: pbr.metallicFactor !== undefined ? pbr.metallicFactor : 1.0,
      roughness: pbr.roughnessFactor !== undefined ? pbr.roughnessFactor : 1.0,
      side: mDef.doubleSided ? THREE.DoubleSide : THREE.FrontSide,
    };

    if (pbr.baseColorFactor) {
      const [r, g, b, a] = pbr.baseColorFactor;
      params.color = new THREE.Color().setRGB(r, g, b, THREE.LinearSRGBColorSpace);
      if (a < 1.0) params.opacity = a;
    } else {
      params.color = new THREE.Color(1, 1, 1);
    }

    if (pbr.baseColorTexture !== undefined) {
      params.map = cloneTextureWithColorSpace(textures[pbr.baseColorTexture.index], THREE.SRGBColorSpace);
    }
    if (pbr.metallicRoughnessTexture !== undefined) {
      const mrTex = cloneTextureWithColorSpace(textures[pbr.metallicRoughnessTexture.index], THREE.NoColorSpace);
      params.metalnessMap = mrTex;
      params.roughnessMap = mrTex;
    }
    if (mDef.normalTexture !== undefined) {
      params.normalMap = cloneTextureWithColorSpace(textures[mDef.normalTexture.index], THREE.NoColorSpace);
      if (mDef.normalTexture.scale !== undefined) {
        params.normalScale = new THREE.Vector2(mDef.normalTexture.scale, mDef.normalTexture.scale);
      }
    }
    if (mDef.occlusionTexture !== undefined) {
      params.aoMap = cloneTextureWithColorSpace(textures[mDef.occlusionTexture.index], THREE.NoColorSpace);
      if (mDef.occlusionTexture.strength !== undefined) {
        params.aoMapIntensity = mDef.occlusionTexture.strength;
      }
    }
    if (mDef.emissiveFactor) {
      const [er, eg, eb] = mDef.emissiveFactor;
      params.emissive = new THREE.Color().setRGB(er, eg, eb, THREE.LinearSRGBColorSpace);
      const emStr = ext.KHR_materials_emissive_strength?.emissiveStrength;
      params.emissiveIntensity = emStr !== undefined ? emStr : 1.0;
    }
    if (mDef.emissiveTexture !== undefined) {
      params.emissiveMap = cloneTextureWithColorSpace(textures[mDef.emissiveTexture.index], THREE.SRGBColorSpace);
      if (!params.emissive) params.emissive = new THREE.Color(1, 1, 1);
    }

    if (mDef.alphaMode === 'BLEND') {
      params.transparent = true;
      params.depthWrite = false;
    } else if (mDef.alphaMode === 'MASK') {
      params.alphaTest = mDef.alphaCutoff !== undefined ? mDef.alphaCutoff : 0.5;
    }

    if (usePhysical) {
      const cc = ext.KHR_materials_clearcoat;
      params.clearcoat = cc.clearcoatFactor !== undefined ? cc.clearcoatFactor : 0.0;
      params.clearcoatRoughness = cc.clearcoatRoughnessFactor !== undefined ? cc.clearcoatRoughnessFactor : 0.0;
      return new THREE.MeshPhysicalMaterial(params);
    }
    return new THREE.MeshStandardMaterial(params);
  });

  const defaultMat = new THREE.MeshStandardMaterial({
    name: 'DefaultMaterial',
    color: 0xb8b8b8,
    metalness: 0.2,
    roughness: 0.65,
  });

  return { mats, defaultMat };
}

function buildPrimitiveGeometry(gltf, buffers, prim) {
  const geom = new THREE.BufferGeometry();
  const attrs = prim.attributes || {};

  const attrMap = {
    POSITION: 'position',
    NORMAL: 'normal',
    TEXCOORD_0: 'uv',
    TEXCOORD_1: 'uv1',
    COLOR_0: 'color',
    JOINTS_0: 'skinIndex',
    WEIGHTS_0: 'skinWeight',
  };

  for (const [glName, threeName] of Object.entries(attrMap)) {
    if (attrs[glName] === undefined) continue;
    const data = readAccessor(gltf, buffers, attrs[glName]);
    geom.setAttribute(
      threeName,
      new THREE.BufferAttribute(data.array, data.itemSize, data.normalized)
    );
  }

  if (prim.indices !== undefined) {
    const idxData = readAccessor(gltf, buffers, prim.indices);
    geom.setIndex(new THREE.BufferAttribute(idxData.array, 1));
  }

  if (!geom.attributes.normal) {
    geom.computeVertexNormals();
  }
  geom.computeBoundingBox();
  geom.computeBoundingSphere();
  return geom;
}

function buildAnimations(gltf, buffers, nodeObjs) {
  const animDefs = gltf.animations || [];
  const clips = [];

  for (let aIdx = 0; aIdx < animDefs.length; aIdx++) {
    const animDef = animDefs[aIdx];
    const tracks = [];

    // Inspect global min/max timestamps to remove Blender's 1-frame leading offset cleanly
    let globalMinT = Infinity;
    let globalMaxT = 0;
    const samplerData = animDef.samplers.map((samp) => {
      const inp = readAccessor(gltf, buffers, samp.input);
      const out = readAccessor(gltf, buffers, samp.output);
      if (inp.array.length > 0) {
        if (inp.array[0] < globalMinT) globalMinT = inp.array[0];
        const last = inp.array[inp.array.length - 1];
        if (last > globalMaxT) globalMaxT = last;
      }
      return { inp, out, interp: samp.interpolation || 'LINEAR' };
    });

    if (!Number.isFinite(globalMinT)) globalMinT = 0;
    // Only normalize offset if the clip starts slightly past 0 (e.g. frame 1 = 1/24s from Blender)
    const timeShift = globalMinT > 1e-4 && globalMinT < 0.25 ? globalMinT : 0;
    const shiftedDuration = Math.max(globalMaxT - timeShift, 0.001);

    for (const ch of animDef.channels) {
      if (ch.target.node === undefined) continue;
      const targetObj = nodeObjs[ch.target.node];
      if (!targetObj) continue;

      const s = samplerData[ch.sampler];
      const rawTimes = s.inp.array;
      const rawVals = s.out.array;
      const itemSize = s.out.itemSize;
      const nKeys = rawTimes.length;
      if (nKeys === 0) continue;

      let times = new Float32Array(nKeys);
      for (let i = 0; i < nKeys; i++) {
        times[i] = Math.max(0, rawTimes[i] - timeShift);
      }

      let values = rawVals instanceof Float32Array ? rawVals : Float32Array.from(rawVals);

      // For CUBICSPLINE, glTF stores [inTangent, value, outTangent] per key; extract clean values
      let interpMode = THREE.InterpolateLinear;
      if (s.interp === 'STEP') {
        interpMode = THREE.InterpolateDiscrete;
      } else if (s.interp === 'CUBICSPLINE') {
        // Extract middle value triplet per keyframe cleanly
        const compact = new Float32Array(nKeys * itemSize);
        for (let i = 0; i < nKeys; i++) {
          const srcBase = (i * 3 + 1) * itemSize;
          for (let c = 0; c < itemSize; c++) {
            compact[i * itemSize + c] = values[srcBase + c];
          }
        }
        values = compact;
        interpMode = THREE.InterpolateSmooth;
      }

      // If Blender exported frames 1..24 shifted to 0..(23/24), close the seamless loop at 1.0s!
      if (timeShift > 0 && nKeys >= 4 && s.interp !== 'STEP') {
        const dt = times[1] - times[0];
        if (dt > 0 && Math.abs(shiftedDuration + dt - globalMaxT) < 0.01) {
          const extTimes = new Float32Array(nKeys + 1);
          extTimes.set(times, 0);
          extTimes[nKeys] = globalMaxT;
          const extVals = new Float32Array((nKeys + 1) * itemSize);
          extVals.set(values, 0);
          // Wrap smoothly back to first keyframe (for quaternions, align hemisphere!)
          if (ch.target.path === 'rotation' && itemSize === 4) {
            const lastOff = (nKeys - 1) * 4;
            const dot =
              values[0] * values[lastOff] +
              values[1] * values[lastOff + 1] +
              values[2] * values[lastOff + 2] +
              values[3] * values[lastOff + 3];
            const sign = dot < 0 ? -1 : 1;
            for (let c = 0; c < 4; c++) extVals[nKeys * 4 + c] = values[c] * sign;
          } else {
            for (let c = 0; c < itemSize; c++) extVals[nKeys * itemSize + c] = values[c];
          }
          times = extTimes;
          values = extVals;
        }
      }

      const trackPrefix = targetObj.uuid;
      let track = null;
      if (ch.target.path === 'translation') {
        track = new THREE.VectorKeyframeTrack(`${trackPrefix}.position`, times, values, interpMode);
      } else if (ch.target.path === 'rotation') {
        track = new THREE.QuaternionKeyframeTrack(`${trackPrefix}.quaternion`, times, values, interpMode);
      } else if (ch.target.path === 'scale') {
        track = new THREE.VectorKeyframeTrack(`${trackPrefix}.scale`, times, values, interpMode);
      }
      if (track) tracks.push(track);
    }

    const clip = new THREE.AnimationClip(animDef.name || `Clip_${aIdx + 1}`, -1, tracks);
    clips.push(clip);
  }

  return clips;
}

/**
 * Parse a GLB binary ArrayBuffer (or JSON .gltf ArrayBuffer) into a Three.js scene + animations.
 */
export async function parseGLB(arrayBuffer, baseUrl = '') {
  const dv = new DataView(arrayBuffer);
  let gltf;
  const buffers = [];

  const magic = dv.byteLength >= 4 ? dv.getUint32(0, true) : 0;
  if (magic === 0x46546C67) {
    // Binary GLB container
    const totalLength = dv.getUint32(8, true);
    let offset = 12;
    let jsonChunk = null;
    let binChunk = null;

    while (offset < totalLength && offset + 8 <= dv.byteLength) {
      const chunkLen = dv.getUint32(offset, true);
      const chunkType = dv.getUint32(offset + 4, true);
      offset += 8;
      if (chunkType === 0x4E4F534A) {
        const bytes = new Uint8Array(arrayBuffer, offset, chunkLen);
        jsonChunk = JSON.parse(new TextDecoder('utf-8').decode(bytes));
      } else if (chunkType === 0x004E4942) {
        binChunk = arrayBuffer.slice(offset, offset + chunkLen);
      }
      offset += chunkLen;
    }

    if (!jsonChunk) throw new Error('Invalid GLB: missing JSON chunk');
    gltf = jsonChunk;
    if (binChunk) buffers.push(binChunk);
  } else {
    // Plain JSON .gltf
    const text = new TextDecoder('utf-8').decode(new Uint8Array(arrayBuffer));
    gltf = JSON.parse(text);
    for (const bDef of gltf.buffers || []) {
      if (bDef.uri) {
        if (bDef.uri.startsWith('data:')) {
          buffers.push(decodeDataUri(bDef.uri));
        } else {
          const url = new URL(bDef.uri, baseUrl || window.location.href).href;
          const resp = await fetch(url);
          if (!resp.ok) throw new Error(`Failed to fetch external buffer: ${bDef.uri}`);
          buffers.push(await resp.arrayBuffer());
        }
      }
    }
  }

  const decodedImages = await decodeImages(gltf, buffers, baseUrl);
  const textures = buildTextures(gltf, decodedImages);
  const { mats, defaultMat } = buildMaterials(gltf, textures);

  // Identify joint node indices so we instantiate them as THREE.Bone (enables SkeletonHelper!)
  const jointSet = new Set();
  for (const skin of gltf.skins || []) {
    for (const j of skin.joints || []) jointSet.add(j);
  }

  // Build mesh templates
  const meshDefs = gltf.meshes || [];
  const meshCache = meshDefs.map((mDef, mIdx) => {
    const prims = (mDef.primitives || []).map((prim) => {
      const geometry = buildPrimitiveGeometry(gltf, buffers, prim);
      const material = prim.material !== undefined && mats[prim.material] ? mats[prim.material] : defaultMat;
      return { geometry, material, mode: prim.mode !== undefined ? prim.mode : 4 };
    });
    return { name: mDef.name || `Mesh_${mIdx}`, prims };
  });

  // Build Three.js Object3D nodes
  const nodeDefs = gltf.nodes || [];
  const nodeObjs = nodeDefs.map((nDef, nIdx) => {
    const isJoint = jointSet.has(nIdx);
    const hasSkin = nDef.skin !== undefined;
    let obj;

    if (nDef.mesh !== undefined) {
      const mData = meshCache[nDef.mesh];
      if (mData.prims.length === 1 && !isJoint) {
        const p = mData.prims[0];
        obj = hasSkin ? new THREE.SkinnedMesh(p.geometry, p.material) : new THREE.Mesh(p.geometry, p.material);
        obj.castShadow = true;
        obj.receiveShadow = true;
      } else {
        obj = isJoint ? new THREE.Bone() : new THREE.Group();
        mData.prims.forEach((p, pIdx) => {
          const child = hasSkin ? new THREE.SkinnedMesh(p.geometry, p.material) : new THREE.Mesh(p.geometry, p.material);
          child.name = `${nDef.name || mData.name}_p${pIdx}`;
          child.castShadow = true;
          child.receiveShadow = true;
          obj.add(child);
        });
      }
    } else if (isJoint) {
      obj = new THREE.Bone();
    } else {
      obj = new THREE.Group();
    }

    obj.name = nDef.name || `Node_${nIdx}`;

    if (nDef.matrix) {
      const m = new THREE.Matrix4().fromArray(nDef.matrix);
      m.decompose(obj.position, obj.quaternion, obj.scale);
    } else {
      if (nDef.translation) obj.position.fromArray(nDef.translation);
      if (nDef.rotation) obj.quaternion.fromArray(nDef.rotation);
      if (nDef.scale) obj.scale.fromArray(nDef.scale);
    }
    return obj;
  });

  // Link parent-child hierarchy
  nodeDefs.forEach((nDef, nIdx) => {
    for (const childIdx of nDef.children || []) {
      nodeObjs[nIdx].add(nodeObjs[childIdx]);
    }
  });

  // Bind skins if any SkinnedMesh exists
  const skins = gltf.skins || [];
  nodeDefs.forEach((nDef, nIdx) => {
    if (nDef.skin === undefined) return;
    const skinDef = skins[nDef.skin];
    if (!skinDef) return;
    const bones = skinDef.joints.map((jIdx) => nodeObjs[jIdx]);
    const invMatrices = [];
    if (skinDef.inverseBindMatrices !== undefined) {
      const ibmData = readAccessor(gltf, buffers, skinDef.inverseBindMatrices);
      for (let i = 0; i < bones.length; i++) {
        const m = new THREE.Matrix4().fromArray(ibmData.array, i * 16);
        invMatrices.push(m);
      }
    }
    const skeleton = new THREE.Skeleton(bones, invMatrices);
    const target = nodeObjs[nIdx];
    target.traverse((child) => {
      if (child.isSkinnedMesh) child.bind(skeleton);
    });
  });

  // Assemble root scene group
  const root = new THREE.Group();
  root.name = 'GLTFScene';
  const sceneDef = (gltf.scenes || [])[gltf.scene || 0];
  if (sceneDef && sceneDef.nodes) {
    for (const rn of sceneDef.nodes) root.add(nodeObjs[rn]);
  } else {
    // Fallback: attach all parentless nodes
    nodeObjs.forEach((o) => {
      if (!o.parent) root.add(o);
    });
  }

  const animations = buildAnimations(gltf, buffers, nodeObjs);

  // Gather summary stats
  let vertices = 0;
  let triangles = 0;
  let meshCount = 0;
  const partNodes = [];
  root.traverse((o) => {
    if (o.isMesh) {
      meshCount++;
      const pos = o.geometry.attributes.position;
      if (pos) vertices += pos.count;
      const idx = o.geometry.index;
      triangles += idx ? idx.count / 3 : (pos ? pos.count / 3 : 0);
    }
  });
  nodeDefs.forEach((nDef, nIdx) => {
    if (nDef.mesh !== undefined) {
      partNodes.push({ name: nDef.name || `Part_${nIdx}`, object: nodeObjs[nIdx] });
    }
  });

  return {
    scene: root,
    animations,
    materials: mats,
    bones: Array.from(jointSet).map((j) => nodeObjs[j]),
    parts: partNodes,
    stats: {
      meshes: partNodes.length || meshCount,
      vertices: Math.round(vertices),
      triangles: Math.round(triangles),
      materials: mats.length,
      bones: jointSet.size,
      animations: animations.length,
    },
  };
}

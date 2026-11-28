import * as THREE from '../node_modules/three/build/three.module.min.js';

export const COAT_PRESETS = [
  {
    id: 'siamese',
    name: 'Siamese',
    pattern: 'points',
    mask: '#2e2521',
    lid: '#2e2521',
    shut: '#16110f',
    leg: '#2e2521',
    legFade: [0.38, 0.62],
    fur: '#e2d6c0',
    patch: '#2e2521',
    line: '#4a3c30',
    eye: '#8fbde8',
    whisker: '#efe8dc',
    whiskerOut: '#8a7b66',
    stripe: '#e2d6c0',
    inner: '#3a2f28',
    ear: '#2e2521',
    tail: '#2e2521',
    swatch: 'radial-gradient(circle at 50% 45%, #2e2521 30%, #e2d6c0 72%)'
  },
  {
    id: 'orange-tabby',
    name: 'Orange Tabby',
    pattern: 'tabby',
    fur: '#e9973f',
    patch: '#fbe8c9',
    line: '#7a4312',
    eye: '#5c8a3a',
    whisker: '#fffaf0',
    stripe: '#c26a1f',
    inner: '#e9973f',
    swatch: 'linear-gradient(135deg, #e9973f 50%, #c26a1f 100%)'
  },
  {
    id: 'orange-white',
    name: 'Orange & White',
    pattern: 'bicolor',
    fur: '#e9973f',
    patch: '#fbf3e4',
    line: '#7a4312',
    eye: '#5c9a3a',
    whisker: '#fffaf0',
    stripe: '#e9973f',
    inner: '#efb0a0',
    swatch: 'linear-gradient(135deg, #e9973f 50%, #fbf3e4 50%)'
  },
  {
    id: 'tuxedo',
    name: 'Tuxedo',
    pattern: 'bicolor',
    fur: '#151515',
    patch: '#f8f6ef',
    line: '#8b8f86',
    eye: '#e2b93b',
    whisker: '#f4f4ee',
    stripe: '#151515',
    inner: '#151515',
    swatch: 'linear-gradient(135deg, #151515 55%, #f8f6ef 55%)'
  },
  {
    id: 'calico',
    name: 'Calico',
    pattern: 'calico',
    fur: '#f8f6ef',
    patch: '#f8f6ef',
    patchA: '#e9973f',
    patchB: '#1d1c1a',
    tail: '#1d1c1a',
    line: '#8a8676',
    eye: '#c79a2e',
    whisker: '#b5b1a2',
    whiskerOut: '#b5b1a2',
    stripe: '#f8f6ef',
    inner: '#f2b9b0',
    pale: true,
    swatch: 'linear-gradient(135deg, #e9973f 0 33%, #f8f6ef 33% 66%, #1d1c1a 66%)'
  },
  {
    id: 'tortoiseshell',
    name: 'Tortie',
    pattern: 'calico',
    dark: true,
    fur: '#24201d',
    patch: '#24201d',
    patchA: '#c8692c',
    patchB: '#8c4d22',
    tail: '#24201d',
    line: '#8b8f86',
    eye: '#e2a83a',
    whisker: '#e8e4da',
    whiskerOut: '#24201d',
    stripe: '#24201d',
    inner: '#b98a80',
    swatch: 'linear-gradient(135deg, #24201d, #c8692c 55%, #8c4d22)'
  },
  {
    id: 'cream',
    name: 'Cream',
    pattern: 'tabby',
    pale: true,
    fur: '#f2dcb3',
    patch: '#faf0dc',
    line: '#9a7b52',
    eye: '#c4722a',
    whisker: '#b5a688',
    whiskerOut: '#b5a688',
    stripe: '#e2bf8a',
    inner: '#eeaaa0',
    swatch: '#f2dcb3'
  },
  {
    id: 'white',
    name: 'White',
    pattern: 'solid',
    pale: true,
    fur: '#f8f6ef',
    patch: '#f8f6ef',
    line: '#8a8676',
    eye: '#5aa9c9',
    whisker: '#b5b1a2',
    whiskerOut: '#b5b1a2',
    stripe: '#f8f6ef',
    inner: '#f2b9b0',
    swatch: '#f8f6ef'
  },
  {
    id: 'black-gold',
    name: 'Black · Gold',
    pattern: 'solid',
    dark: true,
    fur: '#101010',
    patch: '#101010',
    line: '#8b8f86',
    eye: '#eab03c',
    whisker: '#a4a79e',
    whiskerOut: '#101010',
    stripe: '#101010',
    inner: '#101010',
    swatch: 'radial-gradient(circle at 38% 45%, #eab03c 16%, #101010 22%)'
  },
  {
    id: 'black-blue',
    name: 'Black · Blue',
    pattern: 'solid',
    dark: true,
    fur: '#101010',
    patch: '#101010',
    line: '#8b8f86',
    eye: '#74b9ec',
    whisker: '#a4a79e',
    whiskerOut: '#101010',
    stripe: '#101010',
    inner: '#101010',
    swatch: 'radial-gradient(circle at 38% 45%, #74b9ec 16%, #101010 22%)'
  },
  {
    id: 'blue-gray',
    name: 'Blue-Gray',
    pattern: 'solid',
    fur: '#8090a0',
    patch: '#8090a0',
    line: '#3c4650',
    eye: '#e0a63a',
    whisker: '#f4f4ee',
    stripe: '#667686',
    inner: '#c59aa0',
    swatch: '#8090a0'
  },
  {
    id: 'silver-tabby',
    name: 'Silver Shaded',
    pattern: 'solid',
    pale: true,
    fur: '#d6dadd',
    patch: '#f1f2f2',
    line: '#6e767c',
    eye: '#4aa868',
    whisker: '#9ea6ac',
    whiskerOut: '#9ea6ac',
    stripe: '#d6dadd',
    inner: '#e6b6b6',
    swatch: 'linear-gradient(135deg, #d6dadd 50%, #f1f2f2 100%)'
  },
  {
    id: 'golden-british',
    name: 'Golden Shaded',
    pattern: 'tabby',
    fur: '#e6b873',
    patch: '#f4dcc0',
    line: '#7a5224',
    eye: '#48a885',
    whisker: '#fffaf0',
    stripe: '#b87b33',
    inner: '#df9a94',
    swatch: 'linear-gradient(135deg, #f4dcc0, #e6b873 55%, #b87b33)'
  },
  {
    id: 'brown-tabby',
    name: 'Brown Tabby',
    pattern: 'tabby',
    fur: '#a08a6c',
    patch: '#a08a6c',
    line: '#3f3324',
    eye: '#8fae4a',
    whisker: '#f4f0e4',
    stripe: '#4d3d2b',
    inner: '#d9a79a',
    swatch: 'linear-gradient(135deg, #a08a6c 50%, #4d3d2b 100%)'
  },
  {
    id: 'sakura',
    name: 'Sakura',
    pattern: 'points',
    pale: true,
    mask: '#d67892',
    lid: '#d67892',
    shut: '#7d3a50',
    leg: '#d67892',
    legFade: [0.38, 0.62],
    fur: '#fbe9ee',
    patch: '#d67892',
    line: '#9c5268',
    eye: '#7289da',
    whisker: '#fff7f9',
    whiskerOut: '#b57b8c',
    stripe: '#fbe9ee',
    inner: '#f2b9b0',
    ear: '#d67892',
    tail: '#d67892',
    swatch: 'radial-gradient(circle at 50% 45%, #d67892 30%, #fbe9ee 72%)'
  }
];

function createParametricGeometry(func, slices, stacks) {
  const geom = new THREE.BufferGeometry();
  const indices = [];
  const vertices = [];
  const normals = [];
  const uvs = [];
  const p0 = new THREE.Vector3();
  const pu = new THREE.Vector3();
  const pv = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const EPS = 0.00001;

  for (let i = 0; i <= stacks; i++) {
    const v = i / stacks;
    for (let j = 0; j <= slices; j++) {
      const u = j / slices;
      func(u, v, p0);
      vertices.push(p0.x, p0.y, p0.z);

      if (u - EPS >= 0) {
        func(u - EPS, v, pu);
        pu.subVectors(p0, pu);
      } else {
        func(u + EPS, v, pu);
        pu.subVectors(pu, p0);
      }

      if (v - EPS >= 0) {
        func(u, v - EPS, pv);
        pv.subVectors(p0, pv);
      } else {
        func(u, v + EPS, pv);
        pv.subVectors(pv, p0);
      }

      normal.crossVectors(pu, pv).normalize();
      normals.push(normal.x, normal.y, normal.z);
      uvs.push(u, v);
    }
  }

  const sliceCount = slices + 1;
  for (let i = 0; i < stacks; i++) {
    for (let j = 0; j < slices; j++) {
      const a = i * sliceCount + j;
      const b = i * sliceCount + j + 1;
      const c = (i + 1) * sliceCount + j + 1;
      const d = (i + 1) * sliceCount + j;
      indices.push(a, b, d, b, c, d);
    }
  }

  geom.setIndex(indices);
  geom.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  return geom;
}

function createSplineEvaluator(points) {
  const curve = new THREE.SplineCurve(points.map(([x, y]) => new THREE.Vector2(x, y)));
  const pts = curve.getPoints(120);
  return (x) => {
    let i = 0;
    while (i < pts.length - 2 && pts[i + 1].x < x) i++;
    const a = pts[i];
    const b = pts[i + 1];
    const t = THREE.MathUtils.clamp((x - a.x) / Math.max(0.000001, b.x - a.x), 0, 1);
    return a.y + (b.y - a.y) * t;
  };
}

function smoothstep(edge0, edge1, x) {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function createRoundedBoxGeometry(width, depth, radius, height) {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const hd = depth / 2;
  shape.moveTo(-hw + radius, -hd);
  shape.lineTo(hw - radius, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + radius);
  shape.lineTo(hw, hd - radius);
  shape.quadraticCurveTo(hw, hd, hw - radius, hd);
  shape.lineTo(-hw + radius, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - radius);
  shape.lineTo(-hw, -hd + radius);
  shape.quadraticCurveTo(-hw, -hd, -hw + radius, -hd);
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: false,
    curveSegments: 6
  });
  geom.rotateX(-Math.PI / 2);
  return geom;
}

function isDarkHex(hex) {
  const c = new THREE.Color(hex || '#ffffff');
  return 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b < 0.08;
}

function isPaleHex(hex) {
  const c = new THREE.Color(hex || '#ffffff');
  return 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b > 0.7;
}

function darkenHex(hex, mult) {
  return '#' + new THREE.Color(hex).multiplyScalar(mult).getHexString();
}

function softClamp2D(x, y, limit) {
  const len = Math.hypot(x, y);
  if (len <= limit) return [x, y];
  const s = (limit + (1 - limit) * (1 - Math.exp(-(len - limit) / 4))) / len;
  return [x * s, y * s];
}

export class CatScene {
  constructor(container, keymap) {
    this.container = container;
    this.keymap = keymap;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    container.appendChild(this.renderer.domElement);

    const w = container.clientWidth || 420;
    const h = container.clientHeight || 360;

    // Offscreen MSAA render target + 2D rim outline shader pass
    const useSamples = this.renderer.capabilities.isWebGL2 ? 4 : 0;
    this.rt = new THREE.WebGLRenderTarget(w, h, useSamples ? { samples: 4 } : {});
    this.rimSize = 1.0;
    this.outlineMat = new THREE.ShaderMaterial({
      uniforms: {
        map: { value: this.rt.texture },
        px: { value: new THREE.Vector2() },
        rim: { value: new THREE.Color('#f1eee2') },
        on: { value: 1.0 }
      },
      vertexShader: 'varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader:
        'uniform sampler2D map; uniform vec2 px; uniform vec3 rim; uniform float on; varying vec2 v;' +
        'void main() {' +
        '  vec4 c = texture2D(map, v);' +
        '  float a = 0.0;' +
        '  for (int i = 0; i < 8; i++) {' +
        '    float k = float(i) * 0.7853982;' +
        '    a = max(a, texture2D(map, v + vec2(cos(k), sin(k)) * px).a);' +
        '  }' +
        '  a *= on;' +
        '  gl_FragColor = vec4(c.rgb + rim * a * (1.0 - c.a), c.a + a * (1.0 - c.a));' +
        '}',
      depthTest: false,
      depthWrite: false,
      blending: THREE.NoBlending,
      toneMapped: false
    });
    this.postScene = new THREE.Scene();
    this.postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.outlineMat));

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(29, w / h, 0.1, 100);
    this.camPos = new THREE.Vector3(0, 5.0, 10.2);
    this.camTarget = new THREE.Vector3(0, 1.35, 0.45);
    this.camera.position.copy(this.camPos);
    this.camera.lookAt(this.camTarget);

    this.settings = null;
    this.pressedKeys = new Set();
    this.heldKeys = new Map();
    this.mouseButtons = { left: false, right: false, middle: false };
    this.cursorTarget = { nx: 0, ny: 0, dist: 999, insideWindow: false };

    this.state = {
      last: performance.now(),
      lastKey: -1e9,
      lastMouse: -1e9,
      lastInput: performance.now(),
      sleepAt: 0,
      thump: 0,
      thumpSide: 0,
      jolt: -1e9,
      rate: 0,
      turn: 0,
      nod: 0,
      tilt: 0,
      lid: 0,
      blinkAt: performance.now() + 2400,
      blinkUntil: 0,
      happyUntil: 0,
      wokeAt: -1e9,
      act: null,
      actUntil: 0,
      nextAct: performance.now() + 6000,
      gazeX: 0,
      gazeY: 0,
      phase: 0,
      lastSide: 'R',
      wigX: 0,
      wigZ: 0,
      lidDir: 1,
      mouseLean: 0,
      sx: 0,
      fwd: 0,
      fwdGoal: 0,
      tailDown: 0,
      low: 0,
      lastWheel: -1e9,
      wheelAt: -1e9,
      wheelDir: 1,
      pupil: 1,
      pet: false,
      petSide: -1,
      turbo: false,
      pounced: false,
      mouseSide: 'L',
      cursorWaveScore: 0,
      lastCursorSampleAt: 0
    };

    this.gamepadState = {
      lx: 0,
      ly: 0,
      rx: 0,
      ry: 0,
      buttons: { a: false, b: false, x: false, y: false, dpad: false, lb: false, rb: false }
    };

    // Floating DOM overlays for key chips & sleep Zzz
    this.chips = [];
    this.zzzEl = document.createElement('div');
    this.zzzEl.className = 'zzz';
    this.zzzEl.innerHTML = '<span>Z</span><span>Z</span><span>Z</span>';
    this.zzzEl.style.display = 'none';
    this.container.appendChild(this.zzzEl);

    this.raycaster = new THREE.Raycaster();
    this.pointerNdc = new THREE.Vector2();

    this.buildMaterials();
    this.buildKeyboard();
    this.buildMouse();
    this.buildGamepad();
    this.buildDeskProps();
    this.buildCat();
    this.buildAccessories();
    this.resize();
    this.startLoop();
  }

  buildMaterials() {
    const basic = (color) => new THREE.MeshBasicMaterial({ color });
    const back = (color) => new THREE.MeshBasicMaterial({ color, side: THREE.BackSide });
    const poly = (color, order) =>
      new THREE.MeshBasicMaterial({
        color,
        polygonOffset: true,
        polygonOffsetFactor: -4 * order,
        polygonOffsetUnits: -4 * order
      });

    this.mats = {
      lid: poly('#101010', 3),
      blush: basic('#f08f9c'),
      shut: poly('#8b8f86', 1),
      fur: basic('#101010'),
      patch: basic('#101010'),
      line: back('#8b8f86'),
      eye: poly('#b9d36b', 1),
      pupil: poly('#0b0b0b', 2),
      whisker: basic('#f4f4ee'),
      whiskerOut: basic('#101010'),
      stripe: poly('#101010', 1),
      inner: basic('#101010'),
      ear: new THREE.MeshBasicMaterial({ color: '#101010', side: THREE.DoubleSide }),
      tail: basic('#101010'),
      leg: new THREE.MeshBasicMaterial({ color: '#ffffff', vertexColors: true }),
      legTop: basic('#101010'),
      mouth: poly('#d8667c', 2)
    };
    this.mats.shut2 = this.mats.shut.clone();
    this.mats.eye2 = this.mats.eye.clone();
    this.mats.eye.side = THREE.DoubleSide;
    this.mats.eye2.side = THREE.DoubleSide;
    this.mats.pupil.side = THREE.DoubleSide;
    this.mats.stripe.side = THREE.DoubleSide;
    this.mats.inner.side = THREE.DoubleSide;
  }

  buildKeyboard() {
    this.kbGroup = new THREE.Group();
    this.scene.add(this.kbGroup);

    const { KEYS, UNIT, Z0, BOARD_OFFSET_X } = this.keymap;
    this.boardOffsetX = BOARD_OFFSET_X;
    this.boardZ0 = Z0;

    this.boardMat = new THREE.MeshBasicMaterial({ color: '#22231f' });
    this.boardMesh = new THREE.Mesh(
      createRoundedBoxGeometry(15 * UNIT + 0.2, 5 * UNIT + 0.2, 0.11, 0.1),
      this.boardMat
    );
    this.boardMesh.position.set(BOARD_OFFSET_X, 0, Z0 + 2.5 * UNIT);
    this.kbGroup.add(this.boardMesh);

    this.keyPalette = {
      plain: new THREE.Color('#fbfbf3'),
      mod: new THREE.Color('#e3dfce'),
      accent: new THREE.Color('#f2b25c')
    };
    this.keyGlowColor = new THREE.Color('#b9d36b');
    this.keyMap = new Map();

    for (const k of KEYS) {
      const baseColor =
        k.code === 'Enter' || k.code === 'Backquote'
          ? this.keyPalette.accent
          : k.wUnits > 1 && k.code !== 'Space'
          ? this.keyPalette.mod
          : /^(Alt|Meta|Control)/.test(k.code)
          ? this.keyPalette.mod
          : this.keyPalette.plain;

      const capGeom = createRoundedBoxGeometry(k.width, k.depth, 0.035, 0.09);
      capGeom.translate(0, -0.045, 0);
      const capMesh = new THREE.Mesh(capGeom, new THREE.MeshBasicMaterial({ color: '#fbfbf3' }));
      capMesh.position.set(k.x, 0.145, k.z);
      this.kbGroup.add(capMesh);

      // Legend facing the cat (rotated Math.PI on Z)
      const texW = Math.round(96 * Math.max(1, k.wUnits));
      const c = document.createElement('canvas');
      c.width = texW;
      c.height = 96;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#4a473e';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      let fontSize = k.label.length <= 1 ? 62 : k.label.length <= 3 ? 40 : 30;
      ctx.font = `700 ${fontSize}px ui-rounded, system-ui, sans-serif`;
      while (ctx.measureText(k.label).width > texW * 0.86 && fontSize > 14) {
        fontSize -= 2;
        ctx.font = `700 ${fontSize}px ui-rounded, system-ui, sans-serif`;
      }
      ctx.fillText(k.label, texW / 2, 50);

      const tex = new THREE.CanvasTexture(c);
      tex.anisotropy = 4;
      const labelMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(k.wUnits * UNIT - 0.05, UNIT - 0.05),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
      );
      labelMesh.rotation.set(-Math.PI / 2, 0, Math.PI);
      labelMesh.position.y = 0.047;
      labelMesh.renderOrder = 2;
      capMesh.add(labelMesh);

      this.keyMap.set(k.code, {
        code: k.code,
        label: k.label,
        mesh: capMesh,
        base: baseColor,
        ox: k.ox,
        x: k.x,
        z: k.z,
        hand: k.hand,
        down: false,
        glow: 0
      });
    }
  }

  buildMouse() {
    this.mouseHome = new THREE.Vector3(-1.795 + this.boardOffsetX, 0, 1.08);
    this.mousepadMesh = new THREE.Mesh(
      createRoundedBoxGeometry(0.92, 0.96, 0.14, 0.025),
      new THREE.MeshBasicMaterial({ color: '#353842' })
    );
    this.mousepadMesh.position.set(this.mouseHome.x, -0.01, this.mouseHome.z);
    this.scene.add(this.mousepadMesh);

    this.mouseGroup = new THREE.Group();
    this.mouseGroup.position.copy(this.mouseHome);
    this.scene.add(this.mouseGroup);

    this.mouseBaseColor = new THREE.Color('#fbfbf3');
    this.mouseBodyMat = new THREE.MeshBasicMaterial({ color: '#fbfbf3' });
    this.mouseOutlineMat = new THREE.MeshBasicMaterial({ color: '#1c1d1a', side: THREE.BackSide });
    this.mouseAccentMat = new THREE.MeshBasicMaterial({ color: '#f2b25c' });

    const body = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 16), this.mouseBodyMat);
    body.scale.set(0.7, 0.42, 1.2);
    body.position.y = 0.1;
    this.mouseGroup.add(body);

    const outline = new THREE.Mesh(body.geometry, this.mouseOutlineMat);
    outline.scale.set(0.77, 0.47, 1.27);
    outline.position.y = 0.1;
    this.mouseGroup.add(outline);

    const divider = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.02, 0.16), new THREE.MeshBasicMaterial({ color: '#1c1d1a' }));
    divider.position.set(0, 0.215, 0.24);
    this.mouseGroup.add(divider);

    this.mouseWheelMesh = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.03, 0.09), this.mouseAccentMat);
    this.mouseWheelMesh.position.set(0, 0.222, 0.16);
    this.mouseGroup.add(this.mouseWheelMesh);

    const makeBtnCap = (isLeft) => {
      const cap = new THREE.Mesh(
        new THREE.SphereGeometry(0.303, 16, 8, isLeft ? Math.PI / 2 : 0, Math.PI / 2, 0, 1.5),
        this.mouseAccentMat
      );
      cap.scale.copy(body.scale);
      cap.position.y = 0.1;
      cap.visible = false;
      this.mouseGroup.add(cap);
      return cap;
    };
    this.mouseBtnCapL = makeBtnCap(true);
    this.mouseBtnCapR = makeBtnCap(false);
  }

  buildGamepad() {
    this.gamepadGroup = new THREE.Group();
    this.gamepadGroup.position.set(0, 0.28, 1.04);
    this.gamepadGroup.rotation.x = 0.26;
    this.gamepadGroup.visible = false;
    this.scene.add(this.gamepadGroup);

    const shellMat = new THREE.MeshBasicMaterial({ color: '#e6e3da' });
    const shellRimMat = new THREE.MeshBasicMaterial({ color: '#1c1d1a', side: THREE.BackSide });
    const gripMat = new THREE.MeshBasicMaterial({ color: '#d0ccc2' });
    const stickMat = new THREE.MeshBasicMaterial({ color: '#454854' });

    const body = new THREE.Mesh(createRoundedBoxGeometry(1.56, 0.70, 0.22, 0.16), shellMat);
    body.position.y = -0.04;
    const bodyRim = new THREE.Mesh(createRoundedBoxGeometry(1.62, 0.76, 0.24, 0.18), shellRimMat);
    bodyRim.position.y = -0.05;
    this.gamepadGroup.add(bodyRim, body);

    for (const s of [-1, 1]) {
      const grip = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 14), gripMat);
      grip.scale.set(0.95, 0.68, 1.35);
      grip.position.set(s * 0.65, -0.02, -0.22);
      grip.rotation.y = s * 0.28;
      const gripRim = new THREE.Mesh(grip.geometry, shellRimMat);
      gripRim.scale.set(1.03, 0.74, 1.43);
      gripRim.position.copy(grip.position);
      gripRim.rotation.copy(grip.rotation);
      this.gamepadGroup.add(gripRim, grip);
    }

    // D-pad (cat's left = viewer +X)
    const dpadMat = new THREE.MeshBasicMaterial({ color: '#33353e' });
    const dH = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.045, 0.075), dpadMat);
    const dV = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.045, 0.24), dpadMat);
    dH.position.set(0.46, 0.13, 0.05);
    dV.position.set(0.46, 0.13, 0.05);
    this.gpDpad = new THREE.Group();
    this.gpDpad.add(dH, dV);
    this.gamepadGroup.add(this.gpDpad);

    // Thumbsticks
    const makeStick = (x, z) => {
      const pivot = new THREE.Group();
      pivot.position.set(x, 0.11, z);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.08, 12), stickMat);
      stem.position.y = 0.03;
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 18), new THREE.MeshBasicMaterial({ color: '#2b2d36' }));
      cap.position.y = 0.07;
      pivot.add(stem, cap);
      this.gamepadGroup.add(pivot);
      return pivot;
    };
    this.gpStickL = makeStick(0.22, -0.14);
    this.gpStickR = makeStick(-0.22, -0.14);

    // Face Buttons (A/B/X/Y on cat's right = viewer -X)
    const btnColors = { a: '#57c478', b: '#e65c5c', x: '#5ca4e6', y: '#f2b25c' };
    const btnOffsets = {
      a: [-0.46, -0.04],
      b: [-0.56, 0.05],
      x: [-0.36, 0.05],
      y: [-0.46, 0.14]
    };
    this.gpButtons = {};
    for (const [k, [bx, bz]] of Object.entries(btnOffsets)) {
      const mat = new THREE.MeshBasicMaterial({ color: btnColors[k] });
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 14), mat);
      mesh.position.set(bx, 0.13, bz);
      this.gamepadGroup.add(mesh);
      this.gpButtons[k] = { mesh, baseColor: new THREE.Color(btnColors[k]), baseY: 0.13 };
    }
  }

  buildDeskProps() {
    this.deskPropGroup = new THREE.Group();
    this.deskPropGroup.position.set(2.05, 0, 1.05);
    this.scene.add(this.deskPropGroup);

    // 1. Steaming Coffee Mug
    this.propCoffee = new THREE.Group();
    const mugBody = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.17, 0.34, 20), new THREE.MeshBasicMaterial({ color: '#f7f2e8' }));
    mugBody.position.y = 0.17;
    const mugRim = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.185, 0.35, 20), new THREE.MeshBasicMaterial({ color: '#24201d', side: THREE.BackSide }));
    mugRim.position.y = 0.17;
    const coffeeTop = new THREE.Mesh(new THREE.CircleGeometry(0.16, 18), new THREE.MeshBasicMaterial({ color: '#4a2f1d' }));
    coffeeTop.rotation.x = -Math.PI / 2;
    coffeeTop.position.y = 0.342;
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.025, 10, 16, Math.PI), new THREE.MeshBasicMaterial({ color: '#f7f2e8' }));
    handle.rotation.z = -Math.PI / 2;
    handle.position.set(0.18, 0.18, 0);
    this.propCoffee.add(mugBody, mugRim, coffeeTop, handle);

    this.steamPuffs = [];
    for (let i = 0; i < 3; i++) {
      const puff = new THREE.Mesh(
        new THREE.SphereGeometry(0.045, 10, 8),
        new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.55 })
      );
      puff.position.set((i - 1) * 0.05, 0.42 + i * 0.1, 0);
      this.propCoffee.add(puff);
      this.steamPuffs.push(puff);
    }
    this.propCoffee.visible = false;
    this.deskPropGroup.add(this.propCoffee);

    // 2. Boba Milk Tea Cup
    this.propBoba = new THREE.Group();
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.13, 0.42, 20), new THREE.MeshBasicMaterial({ color: '#ecd2a8' }));
    cup.position.y = 0.21;
    const bobaRim = new THREE.Mesh(new THREE.CylinderGeometry(0.195, 0.145, 0.43, 20), new THREE.MeshBasicMaterial({ color: '#24201d', side: THREE.BackSide }));
    bobaRim.position.y = 0.21;
    const lid = new THREE.Mesh(new THREE.SphereGeometry(0.182, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#f7f4ec' }));
    lid.position.y = 0.41;
    const straw = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.34, 10), new THREE.MeshBasicMaterial({ color: '#e9738d' }));
    straw.position.set(0.04, 0.54, 0);
    straw.rotation.z = -0.18;
    const pearlMat = new THREE.MeshBasicMaterial({ color: '#241c18' });
    for (let i = 0; i < 5; i++) {
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), pearlMat);
      const a = (i / 5) * Math.PI * 2;
      p.position.set(Math.cos(a) * 0.08, 0.05 + (i % 2) * 0.03, Math.sin(a) * 0.08);
      this.propBoba.add(p);
    }
    this.propBoba.add(cup, bobaRim, lid, straw);
    this.propBoba.visible = false;
    this.deskPropGroup.add(this.propBoba);

    // 3. Mini Succulent Plant
    this.propPlant = new THREE.Group();
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.14, 0.26, 18), new THREE.MeshBasicMaterial({ color: '#c96f4b' }));
    pot.position.y = 0.13;
    const soil = new THREE.Mesh(new THREE.CircleGeometry(0.18, 16), new THREE.MeshBasicMaterial({ color: '#423025' }));
    soil.rotation.x = -Math.PI / 2;
    soil.position.y = 0.262;
    const leafMat = new THREE.MeshBasicMaterial({ color: '#6cb373' });
    const leafMat2 = new THREE.MeshBasicMaterial({ color: '#83c987' });
    for (let i = 0; i < 7; i++) {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), i % 2 ? leafMat : leafMat2);
      leaf.scale.set(0.7, 0.4, 1.35);
      const a = (i / 7) * Math.PI * 2;
      leaf.position.set(Math.cos(a) * 0.09, 0.30, Math.sin(a) * 0.09);
      leaf.rotation.y = -a + Math.PI / 2;
      leaf.rotation.x = 0.35;
      this.propPlant.add(leaf);
    }
    this.propPlant.add(pot, soil);
    this.propPlant.visible = false;
    this.deskPropGroup.add(this.propPlant);
  }

  buildCat() {
    this.catRoot = new THREE.Group();
    this.catRoot.position.set(0, 0, 0.08);
    this.scene.add(this.catRoot);

    this.leanGroup = new THREE.Group();
    this.leanGroup.matrixAutoUpdate = false;
    this.catRoot.add(this.leanGroup);

    this.bodyScaleGroup = new THREE.Group();
    this.leanGroup.add(this.bodyScaleGroup);

    // Coat Canvas Textures (256x256)
    this.texSize = 256;
    const makeTex = () => {
      const c = document.createElement('canvas');
      c.width = c.height = this.texSize;
      return { canvas: c, ctx: c.getContext('2d'), tex: new THREE.CanvasTexture(c) };
    };
    this.bodyTex = makeTex();
    this.headTex = makeTex();

    // Pear-shaped sitting cat body
    this.bodyHeight = 2.5;
    this.bodyRx = createSplineEvaluator([
      [0, 0.86], [0.07, 0.9], [0.3, 1.0], [0.62, 1.03], [0.95, 0.93],
      [1.3, 0.75], [1.6, 0.58], [1.85, 0.47], [2.02, 0.41], [2.5, 0.37]
    ]);
    this.bodyZFront = createSplineEvaluator([
      [0, 0.4], [0.07, 0.43], [0.3, 0.5], [0.6, 0.54], [0.95, 0.52],
      [1.3, 0.48], [1.6, 0.46], [1.9, 0.42], [2.02, 0.4], [2.5, 0.36]
    ]);
    this.bodyZBack = createSplineEvaluator([
      [0, -1.14], [0.07, -1.19], [0.3, -1.32], [0.6, -1.38], [0.95, -1.24],
      [1.3, -1.0], [1.6, -0.76], [1.9, -0.56], [2.02, -0.5], [2.5, -0.44]
    ]);
    this.bodyRz = (y) => (this.bodyZFront(y) - this.bodyZBack(y)) / 2;
    this.bodyZc = (y) => (this.bodyZFront(y) + this.bodyZBack(y)) / 2;

    this.mats.body = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      map: this.bodyTex.tex,
      side: THREE.DoubleSide
    });
    this.bodyMesh = new THREE.Mesh(new THREE.BufferGeometry(), this.mats.body);
    this.bodyScaleGroup.add(this.bodyMesh);
    this.rebuildBodyGeometry(1.31, 1.15);

    // Hind feet peeking out at sides
    this.hindFeet = [-1, 1].map((side) => {
      const g = new THREE.Group();
      g.position.set(side * 0.6, 0.1, 0.25);
      this.catRoot.add(g);
      const rim = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), this.mats.line);
      rim.scale.set(0.216, 0.118, 0.325);
      rim.position.set(0, -0.012, 0.022);
      rim.renderOrder = 0;
      const foot = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), this.mats.patch);
      foot.scale.set(0.2, 0.11, 0.31);
      foot.renderOrder = 1;
      g.add(rim, foot);
      return g;
    });

    // Head Group (with shear compensation group)
    this.headShearGroup = new THREE.Group();
    this.headShearGroup.matrixAutoUpdate = false;
    this.leanGroup.add(this.headShearGroup);

    this.headGroup = new THREE.Group();
    this.headGroup.position.set(0, 2.3, 0.1);
    this.headShearGroup.add(this.headGroup);

    this.headRadii = [0.86, 0.66, 0.70];
    this.mats.head = new THREE.MeshBasicMaterial({ map: this.headTex.tex });
    this.headMesh = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), this.mats.head);
    this.headMesh.scale.set(...this.headRadii);
    this.headGroup.add(this.headMesh);

    // Spline Lathe Ears + Parametric Inner Ears
    const earCurve = createSplineEvaluator([
      [0, 0.3], [0.12, 0.285], [0.32, 0.22], [0.48, 0.13], [0.56, 0.062], [0.588, 0]
    ]);
    const earLen = 0.588;
    const earLathe = new THREE.LatheGeometry(
      Array.from({ length: 29 }, (_, i) => new THREE.Vector2(Math.max(0, earCurve((i / 28) * earLen)), (i / 28) * earLen)),
      32
    );
    const innerEarGeom = createParametricGeometry((u, v, out) => {
      const y = THREE.MathUtils.lerp(0.1, 0.47, v);
      const r = earCurve(y);
      const a = (u - 0.5) * 2 * 0.72 * Math.sqrt(Math.max(0, 1 - Math.pow(v, 5))) * (0.72 + 0.28 * Math.min(1, v * 6));
      out.set(r * Math.sin(a), y, r * Math.cos(a) * 0.5 + 0.007);
    }, 20, 28);

    this.ears = [-1, 1].map((side) => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.46, 0.3, -0.04);
      pivot.rotation.z = -side * 0.24;
      this.headGroup.add(pivot);

      const outer = new THREE.Mesh(earLathe, this.mats.ear);
      outer.scale.z = 0.5;
      pivot.add(outer);

      const inner = new THREE.Mesh(innerEarGeom, this.mats.inner);
      inner.renderOrder = 3;
      pivot.add(inner);
      return pivot;
    });

    // Surface-conforming Ellipsoid-Projected Facial Features (Eyes, Pupils, Lids, Blush, Stripes, Mouth)
    this.faceRings = 6;
    this.faceSegs = 32;
    this.eyes = [-1, 1].map((side) => ({
      s: side,
      iris: this.createSurfacePatch(side < 0 ? this.mats.eye : this.mats.eye2, 3),
      pupil: this.createSurfacePatch(this.mats.pupil, 4),
      lid: this.createSurfacePatch(this.mats.lid, 5),
      blush: this.createSurfacePatch(this.mats.blush, 2)
    }));

    this.foreheadStripes = [-0.2, 0, 0.2].map((x) => ({
      x,
      mesh: this.createSurfacePatch(this.mats.stripe, 2)
    }));

    this.mouthPatch = this.createSurfacePatch(this.mats.mouth, 4);
    this.mouthPatch.visible = false;

    this.tongueMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1, 14, 12),
      new THREE.MeshBasicMaterial({ color: '#f08a98' })
    );
    this.tongueMesh.scale.set(0.06, 0.085, 0.04);
    this.tongueMesh.position.set(0.02, -0.36, 0.62);
    this.tongueMesh.visible = false;
    this.headGroup.add(this.tongueMesh);

    // Curved 2-tone Whiskers (3 per side)
    this.whiskers = [];
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const pivot = new THREE.Group();
        this.headGroup.add(pivot);
        const pts = new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(side * 0.24, 0.005, 0),
          new THREE.Vector3(side * 0.44, -0.075, 0)
        ).getPoints(14);
        pivot.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.slice(0, 7)), 8, 0.008, 5), this.mats.whisker));
        pivot.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.slice(6)), 10, 0.008, 5), this.mats.whiskerOut));
        this.whiskers.push({ s: side, i, pivot });
      }
    }

    // Dynamic Tube Geometry constants & reusable scratch vectors (used by Tail + Arms)
    this.tubeSteps = 48;
    this.tubeRadial = 14;
    this.tubeCap = 5;
    this.tubeRings = this.tubeSteps + 1 + this.tubeCap;
    this.tmpV1 = new THREE.Vector3();
    this.tmpV2 = new THREE.Vector3();
    this.tmpV3 = new THREE.Vector3();
    this.tmpV4 = new THREE.Vector3();
    this.tmpShoulder = new THREE.Vector3();
    this.tmpTarget = new THREE.Vector3();
    this.tmpHeadWorld = new THREE.Vector3();
    this.axisX = new THREE.Vector3(1, 0, 0);
    this.axisZ = new THREE.Vector3(0, 0, 1);

    // Tail
    this.tailCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0.3, 0.36, -0.75),
        new THREE.Vector3(0.82, 0.2, -0.64),
        new THREE.Vector3(1.16, 0.3, -0.5),
        new THREE.Vector3(1.3, 0.58, -0.42),
        new THREE.Vector3(1.46, 0.8, -0.37),
        new THREE.Vector3(1.66, 0.87, -0.35)
      ],
      false,
      'catmullrom',
      0.5
    );
    this.tailAwakePts = this.tailCurve.points.map((p) => p.clone());
    this.tailSleepPts = [
      new THREE.Vector3(0.3, 0.36, -0.75),
      new THREE.Vector3(0.84, 0.15, -0.62),
      new THREE.Vector3(1.22, 0.12, -0.42),
      new THREE.Vector3(1.44, 0.12, -0.1),
      new THREE.Vector3(1.46, 0.12, 0.26),
      new THREE.Vector3(1.3, 0.12, 0.52)
    ];
    this.tailMesh = this.createTubeMesh(this.mats.tail, 1);
    this.catRoot.add(this.tailMesh);
    this.tailThick = 0.73;
    this.updateTailMesh();

    // Arms & Paws
    this.shoulders = { L: new THREE.Vector3(-0.25, 1.5, 0.19), R: new THREE.Vector3(0.25, 1.5, 0.19) };
    this.restPaws = { L: new THREE.Vector3(-0.23, 0.11, 0.76), R: new THREE.Vector3(0.23, 0.11, 0.76) };
    this.hoverPaws = { L: new THREE.Vector3(-0.46, 1.1, 0.9), R: new THREE.Vector3(0.46, 1.1, 0.9) };

    this.paws = {};
    for (const side of ['L', 'R']) {
      const rim = this.createTubeMesh(this.mats.line, 1);
      const core = this.createTubeMesh(this.mats.leg, 2);
      core.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(this.tubeRings * this.tubeRadial * 3), 3));
      this.scene.add(rim, core);

      const rootBall = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 16), this.mats.legTop);
      this.scene.add(rootBall);

      const footGroup = new THREE.Group();
      this.scene.add(footGroup);
      const footRim = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), this.mats.line);
      footRim.scale.set(0.216, 0.118, 0.325);
      footRim.position.set(0, -0.012, 0.022);
      footRim.renderOrder = 2;
      const footMain = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), this.mats.patch);
      footMain.scale.set(0.2, 0.11, 0.31);
      footMain.renderOrder = 3;
      footGroup.add(footRim, footMain);

      this.paws[side] = {
        side,
        rim,
        core,
        foot: footGroup,
        root: rootBall,
        pos: this.restPaws[side].clone(),
        to: this.restPaws[side].clone(),
        from: new THREE.Vector3(),
        tapAt: -1e9,
        landed: true,
        landedAt: -1e9,
        pending: null,
        held: 0,
        mode: 'rest'
      };
    }

    this.legRadius = 0.16;
    this.footSize = 0.89;
    this.armCurve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3());

    // Default proportions matching cute aesthetic
    this.shape = {
      headSize: 0.86,
      headW: 0.94,
      headH: 1.01,
      neck: 0.02,
      neckW: 1.31,
      shoulderW: 1.15,
      earSize: 1.05,
      earSpread: 0.95,
      eyeSize: 1.2,
      eyeSpread: 0.9,
      eyeY: 0.31,
      eyeTilt: -0.08,
      bodyW: 0.86,
      bodyH: 0.98,
      legThick: 0.97,
      legGap: 1.0,
      footSize: 0.89,
      tailThick: 0.73,
      whiskY: 0.08
    };
    this.applyProportions();
  }

  buildAccessories() {
    // 1. Hats (attached to headGroup)
    this.hats = {};

    // Gamer Headset
    const headset = new THREE.Group();
    const band = new THREE.Mesh(
      new THREE.TorusGeometry(0.76, 0.055, 12, 28, Math.PI * 0.92),
      new THREE.MeshBasicMaterial({ color: '#262830' })
    );
    band.rotation.z = Math.PI * 0.04;
    band.position.set(0, 0.12, -0.02);
    headset.add(band);
    for (const s of [-1, 1]) {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.11, 20), new THREE.MeshBasicMaterial({ color: '#1f2128' }));
      cup.rotation.z = Math.PI / 2;
      cup.position.set(s * 0.85, 0.06, 0.02);
      const glow = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.018, 8, 20), new THREE.MeshBasicMaterial({ color: '#4ee6d4' }));
      glow.rotation.y = Math.PI / 2;
      glow.position.set(s * 0.91, 0.06, 0.02);
      headset.add(cup, glow);
    }
    const mic = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.42, 8), new THREE.MeshBasicMaterial({ color: '#393d47' }));
    mic.rotation.z = Math.PI / 2.8;
    mic.rotation.y = 0.5;
    mic.position.set(0.64, -0.14, 0.34);
    headset.add(mic);
    headset.visible = false;
    this.headGroup.add(headset);
    this.hats.headset = headset;

    // Witch Hat
    const witch = new THREE.Group();
    witch.position.set(0, 0.62, -0.04);
    witch.rotation.z = -0.08;
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.78, 0.04, 28), new THREE.MeshBasicMaterial({ color: '#2a2238' }));
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.88, 24), new THREE.MeshBasicMaterial({ color: '#342a47' }));
    cone.position.y = 0.42;
    cone.rotation.z = 0.12;
    const buckleBand = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.43, 0.09, 24), new THREE.MeshBasicMaterial({ color: '#e9973f' }));
    buckleBand.position.y = 0.06;
    witch.add(brim, cone, buckleBand);
    witch.visible = false;
    this.headGroup.add(witch);
    this.hats.witch = witch;

    // Leaf Sprout
    const sprout = new THREE.Group();
    sprout.position.set(0, 0.62, 0.04);
    const stemCurve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.03, 0.16, 0), new THREE.Vector3(0.06, 0.28, 0));
    const stem = new THREE.Mesh(new THREE.TubeGeometry(stemCurve, 10, 0.022, 8, false), new THREE.MeshBasicMaterial({ color: '#58a846' }));
    const leafGeo = new THREE.SphereGeometry(0.11, 14, 10);
    const leafMat = new THREE.MeshBasicMaterial({ color: '#72c95b' });
    const leafL = new THREE.Mesh(leafGeo, leafMat);
    leafL.scale.set(1.25, 0.28, 0.68);
    leafL.position.set(-0.07, 0.29, 0);
    leafL.rotation.z = 0.35;
    const leafR = new THREE.Mesh(leafGeo, leafMat);
    leafR.scale.set(1.25, 0.28, 0.68);
    leafR.position.set(0.16, 0.29, 0);
    leafR.rotation.z = -0.35;
    sprout.add(stem, leafL, leafR);
    sprout.visible = false;
    this.headGroup.add(sprout);
    this.hats.sprout = sprout;

    // Mini Crown
    const crown = new THREE.Group();
    crown.position.set(0, 0.64, 0.04);
    const crownBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.14, 16), new THREE.MeshBasicMaterial({ color: '#f2c14e' }));
    crown.add(crownBase);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const pt = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.14, 8), new THREE.MeshBasicMaterial({ color: '#f2c14e' }));
      pt.position.set(Math.cos(a) * 0.18, 0.12, Math.sin(a) * 0.18);
      crown.add(pt);
    }
    crown.visible = false;
    this.headGroup.add(crown);
    this.hats.crown = crown;

    // Sleeping Nightcap (shown automatically when sleeping)
    const nightcap = new THREE.Group();
    nightcap.position.set(-0.05, 0.56, -0.02);
    nightcap.rotation.z = 0.24;
    const capTrim = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.08, 12, 24), new THREE.MeshBasicMaterial({ color: '#f7f5ef' }));
    capTrim.rotation.x = Math.PI / 2;
    const capCone = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.72, 20), new THREE.MeshBasicMaterial({ color: '#5c85c7' }));
    capCone.position.set(0.08, 0.3, -0.06);
    capCone.rotation.z = -0.32;
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.10, 14, 12), new THREE.MeshBasicMaterial({ color: '#f7f5ef' }));
    pom.position.set(0.21, 0.64, -0.06);
    nightcap.add(capTrim, capCone, pom);
    nightcap.visible = false;
    this.headGroup.add(nightcap);
    this.hats.nightcap = nightcap;

    // 2. Glasses (attached to headGroup)
    this.glasses = {};
    const makeGlasses = (isSunglasses) => {
      const g = new THREE.Group();
      g.position.set(0, 0.30, 0.72);
      const frameMat = new THREE.MeshBasicMaterial({ color: '#1f1e24' });
      const lensMat = new THREE.MeshBasicMaterial({
        color: isSunglasses ? '#18181f' : '#ffffff',
        transparent: true,
        opacity: isSunglasses ? 0.88 : 0.15
      });
      for (const s of [-1, 1]) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.022, 10, 24), frameMat);
        ring.position.set(s * 0.31, 0, 0);
        const lens = new THREE.Mesh(new THREE.CircleGeometry(0.20, 20), lensMat);
        lens.position.set(s * 0.31, 0, -0.005);
        g.add(ring, lens);
      }
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.025, 0.02), frameMat);
      bridge.position.y = 0.03;
      g.add(bridge);
      g.visible = false;
      this.headGroup.add(g);
      return g;
    };
    this.glasses.round = makeGlasses(false);
    this.glasses.sunglasses = makeGlasses(true);

    // 3. Collar / Bowtie (attached to bodyScaleGroup at front neck)
    this.collars = {};
    const bellCollar = new THREE.Group();
    bellCollar.position.set(0, 1.78, 0.04);
    const bandMesh = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.055, 10, 26), new THREE.MeshBasicMaterial({ color: '#d94848' }));
    bandMesh.rotation.x = Math.PI / 2 + 0.12;
    const bell = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 14), new THREE.MeshBasicMaterial({ color: '#f2c14e' }));
    bell.position.set(0, -0.08, 0.47);
    bellCollar.add(bandMesh, bell);
    bellCollar.visible = false;
    this.bodyScaleGroup.add(bellCollar);
    this.collars.bell = bellCollar;

    const bowtie = new THREE.Group();
    bowtie.position.set(0, 1.72, 0.50);
    const tieMat = new THREE.MeshBasicMaterial({ color: '#d94862' });
    const wingL = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.22, 4), tieMat);
    wingL.rotation.z = -Math.PI / 2;
    wingL.scale.z = 0.45;
    wingL.position.x = -0.11;
    const wingR = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.22, 4), tieMat);
    wingR.rotation.z = Math.PI / 2;
    wingR.scale.z = 0.45;
    wingR.position.x = 0.11;
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 10), tieMat);
    bowtie.add(wingL, wingR, knot);
    bowtie.visible = false;
    this.bodyScaleGroup.add(bowtie);
    this.collars.bowtie = bowtie;
  }

  rebuildBodyGeometry(neckW, shoulderW) {
    const key = Math.round(neckW * 100) + Math.round(shoulderW * 100) * 1000;
    if (this._bodyGeomKey === key) return;
    this._bodyGeomKey = key;
    if (this.bodyMesh.geometry) this.bodyMesh.geometry.dispose();
    this.bodyMesh.geometry = createParametricGeometry((u, v, out) => {
      const y = v * this.bodyHeight;
      const a = u * Math.PI * 2;
      const cap = Math.sqrt(1 - Math.pow(1 - Math.min(1, y / 0.12), 2));
      const wScale =
        (1 + (neckW - 1) * smoothstep(1.15, 1.95, y)) *
        (1 + (shoulderW - 1) * smoothstep(0.55, 1.4, y) * (1 - smoothstep(1.6, 2.25, y))) *
        (1 + 0.34 * smoothstep(1.72, 2.2, y));
      const dScale = 1 + (wScale / (1 + 0.34 * smoothstep(1.72, 2.2, y)) - 1) * 0.3;
      const topPinch = 1 - 0.8 * smoothstep(2.17, 2.46, y);
      out.set(
        Math.cos(a) * this.bodyRx(y) * wScale * cap * topPinch,
        y,
        this.bodyZc(y) + 0.1 * (1 - topPinch) + Math.sin(a) * this.bodyRz(y) * dScale * cap * topPinch
      );
    }, 56, 44);
  }

  createSurfacePatch(material, order) {
    const geom = new THREE.BufferGeometry();
    const verts = new Float32Array((1 + this.faceRings * this.faceSegs) * 3);
    geom.setAttribute('position', new THREE.BufferAttribute(verts, 3));
    const idx = [];
    for (let j = 0; j < this.faceSegs; j++) idx.push(0, 1 + j, 1 + ((j + 1) % this.faceSegs));
    for (let r = 0; r < this.faceRings - 1; r++) {
      for (let j = 0; j < this.faceSegs; j++) {
        const a = 1 + r * this.faceSegs + j;
        const b = 1 + r * this.faceSegs + ((j + 1) % this.faceSegs);
        idx.push(a, a + this.faceSegs, b, b, a + this.faceSegs, b + this.faceSegs);
      }
    }
    geom.setIndex(idx);
    const mesh = new THREE.Mesh(geom, material);
    mesh.renderOrder = order;
    mesh.frustumCulled = false;
    this.headGroup.add(mesh);
    return mesh;
  }

  projectPointToHead(x, y, z, offset, attr, index) {
    const [rx, ry, rz] = this.headRadii;
    const inv = 1 / Math.sqrt((x / rx) ** 2 + (y / ry) ** 2 + (z / rz) ** 2);
    x *= inv;
    y *= inv;
    z *= inv;
    const nx = x / (rx * rx);
    const ny = y / (ry * ry);
    const nz = z / (rz * rz);
    const nLen = Math.hypot(nx, ny, nz);
    attr.setXYZ(index, x + (nx / nLen) * offset, y + (ny / nLen) * offset, z + (nz / nLen) * offset);
  }

  updateSurfacePatch(mesh, cx, cy, rxPatch, ryPatch, rot, offset, bend = 0) {
    cx = THREE.MathUtils.clamp(cx, -0.78, 0.78);
    cy = THREE.MathUtils.clamp(cy, -0.58, 0.58);
    const attr = mesh.geometry.attributes.position;
    const [rx, ry, rz] = this.headRadii;
    const zSq = Math.max(0.03, 1 - (cx / rx) ** 2 - (cy / ry) ** 2);
    const cz = rz * Math.sqrt(zSq);

    let tx = 1;
    let tzX = -(cx / (rx * rx)) / (cz / (rz * rz));
    const nX = Math.hypot(tx, tzX);
    tx /= nX;
    tzX /= nX;

    let ty = 1;
    let tzY = -(cy / (ry * ry)) / (cz / (rz * rz));
    const nY = Math.hypot(ty, tzY);
    ty /= nY;
    tzY /= nY;

    const cR = Math.cos(rot);
    const sR = Math.sin(rot);
    const dx0 = -bend * sR;
    const dy0 = bend * cR;
    this.projectPointToHead(cx + tx * dx0, cy + ty * dy0, cz + tzX * dx0 + tzY * dy0, offset, attr, 0);

    const invRx2 = 1 / Math.max(0.0001, rxPatch * rxPatch);
    for (let r = 1; r <= this.faceRings; r++) {
      for (let j = 0; j < this.faceSegs; j++) {
        const ang = (j / this.faceSegs) * Math.PI * 2;
        const lx = (Math.cos(ang) * rxPatch * r) / this.faceRings;
        const ly = (Math.sin(ang) * ryPatch * r) / this.faceRings + bend * Math.max(0, 1 - lx * lx * invRx2);
        const dx = lx * cR - ly * sR;
        const dy = lx * sR + ly * cR;
        this.projectPointToHead(cx + tx * dx, cy + ty * dy, cz + tzX * dx + tzY * dy, offset, attr, 1 + (r - 1) * this.faceSegs + j);
      }
    }
    attr.needsUpdate = true;
  }

  createTubeMesh(material, order) {
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.tubeRings * this.tubeRadial * 3), 3));
    const idx = [];
    for (let i = 0; i < this.tubeRings - 1; i++) {
      for (let j = 0; j < this.tubeRadial; j++) {
        const a = i * this.tubeRadial + j;
        const b = i * this.tubeRadial + ((j + 1) % this.tubeRadial);
        const c = a + this.tubeRadial;
        const d = b + this.tubeRadial;
        idx.push(a, b, c, b, d, c);
      }
    }
    geom.setIndex(idx);
    const mesh = new THREE.Mesh(geom, material);
    mesh.frustumCulled = false;
    mesh.renderOrder = order;
    return mesh;
  }

  sweepTube(mesh, curve, radiusFn, upRef) {
    const attr = mesh.geometry.attributes.position;
    let idx = 0;
    let tipR = 0;
    for (let i = 0; i < this.tubeRings; i++) {
      let rad;
      if (i <= this.tubeSteps) {
        const t = i / this.tubeSteps;
        curve.getPoint(t, this.tmpV1);
        curve.getTangent(t, this.tmpV2);
        rad = radiusFn(t);
        if (i === this.tubeSteps) tipR = rad;
      } else {
        const a = ((i - this.tubeSteps) / this.tubeCap) * (Math.PI / 2);
        curve.getPoint(1, this.tmpV1);
        curve.getTangent(1, this.tmpV2);
        this.tmpV1.addScaledVector(this.tmpV2, tipR * Math.sin(a));
        rad = tipR * Math.cos(a);
      }
      this.tmpV3.copy(upRef).addScaledVector(this.tmpV2, -upRef.dot(this.tmpV2)).normalize();
      this.tmpV4.crossVectors(this.tmpV2, this.tmpV3);
      for (let j = 0; j < this.tubeRadial; j++) {
        const ang = (j / this.tubeRadial) * Math.PI * 2;
        const cx = Math.cos(ang) * rad;
        const sy = Math.sin(ang) * rad;
        attr.setXYZ(
          idx++,
          this.tmpV1.x + this.tmpV3.x * cx + this.tmpV4.x * sy,
          this.tmpV1.y + this.tmpV3.y * cx + this.tmpV4.y * sy,
          this.tmpV1.z + this.tmpV3.z * cx + this.tmpV4.z * sy
        );
      }
    }
    attr.needsUpdate = true;
  }

  updateTailMesh() {
    const thick = this.tailThick;
    this.sweepTube(this.tailMesh, this.tailCurve, (t) => 0.16 * thick * (1 + 0.7 * Math.pow(1 - smoothstep(0, 0.16, t), 2)), this.axisZ);
  }

  updateTailPose(sleepBlend, wag) {
    if (Math.abs(sleepBlend - (this._lastTailSleep || 0)) < 0.002 && Math.abs(wag - (this._lastTailWag || 0)) < 0.002) return;
    this._lastTailSleep = sleepBlend;
    this._lastTailWag = wag;
    const s = sleepBlend * sleepBlend * (3 - 2 * sleepBlend);
    const len = this.tailCurve.points.length;
    this.tailCurve.points.forEach((p, idx) => {
      p.lerpVectors(this.tailAwakePts[idx], this.tailSleepPts[idx], s);
      const tipWeight = Math.max(0, (idx - (len - 3)) / 2);
      p.x += wag * 0.22 * tipWeight * tipWeight;
      p.y += Math.abs(wag) * 0.05 * tipWeight;
    });
    this.updateTailMesh();
  }

  paintCoatTextures(coat) {
    const sz = this.texSize;
    const bg = this.bodyTex.ctx;
    const hg = this.headTex.ctx;
    for (const ctx of [bg, hg]) {
      ctx.fillStyle = coat.fur;
      ctx.fillRect(0, 0, sz, sz);
    }
    const pat = coat.pattern || '';

    if (pat.includes('tabby')) {
      const drawStripe = (ctx, x0, y0, x1, y1, thick) => {
        ctx.fillStyle = coat.stripe;
        for (const wrap of [-1, 0, 1]) {
          const sx0 = (x0 + wrap) * sz;
          const sy0 = (1 - y0) * sz;
          const sx1 = (x1 + wrap) * sz;
          const sy1 = (1 - y1) * sz;
          const mx = (sx0 + sx1) / 2;
          const my = (sy0 + sy1) / 2;
          const len = Math.hypot(sx1 - sx0, sy1 - sy0);
          const nx = (-(sy1 - sy0) / len) * thick * sz;
          const ny = ((sx1 - sx0) / len) * thick * sz;
          ctx.beginPath();
          ctx.moveTo(sx0, sy0);
          ctx.quadraticCurveTo(mx + nx, my + ny, sx1, sy1);
          ctx.quadraticCurveTo(mx - nx * 0.9, my - ny * 0.9, sx0, sy0);
          ctx.fill();
        }
      };
      for (const [y, dx, dy] of [
        [0.2, 0.17, 0.05], [0.285, 0.1, 0.03], [0.37, 0.19, 0.06],
        [0.455, 0.12, 0.035], [0.54, 0.16, 0.05], [0.62, 0.09, 0.03]
      ]) {
        drawStripe(bg, 0.86, y + 0.02, 0.86 + dx + 0.12, y - dy, 0.02);
        drawStripe(bg, 0.64, y + 0.02, 0.64 - dx - 0.12, y - dy, 0.02);
      }
      drawStripe(bg, 0.75, 0.12, 0.75, 0.7, 0.02);
      drawStripe(hg, 0.75, 0.35, 0.75, 0.85, 0.022);
      drawStripe(hg, 0.68, 0.45, 0.62, 0.72, 0.016);
      drawStripe(hg, 0.82, 0.45, 0.88, 0.72, 0.016);
    }

    if (pat.includes('calico')) {
      const blot = (ctx, x, y, rx, ry, color, rot = 0) => {
        ctx.fillStyle = color;
        for (const wrap of [-1, 0, 1]) {
          ctx.beginPath();
          ctx.ellipse((x + wrap) * sz, (1 - y) * sz, rx * sz, ry * sz, rot, 0, Math.PI * 2);
          ctx.fill();
        }
      };
      blot(bg, 0.04, 0.42, 0.15, 0.2, coat.patchA);
      blot(bg, 0.56, 0.22, 0.13, 0.13, coat.patchB);
      blot(bg, 0.78, 0.5, 0.16, 0.22, coat.patchB);
      blot(bg, 0.5, 0.56, 0.1, 0.12, coat.patchA);
      blot(hg, 0.11, 0.7, 0.13, 0.24, coat.patchA, 0.3);
      blot(hg, 0.42, 0.72, 0.11, 0.22, coat.patchB, -0.3);
      blot(hg, 0.75, 0.5, 0.2, 0.3, coat.patchB);
    }

    if (pat.includes('points')) {
      const mc = new THREE.Color(coat.mask || coat.ear);
      const rgb = `${Math.round(mc.r * 255)},${Math.round(mc.g * 255)},${Math.round(mc.b * 255)}`;
      for (const wrap of [-1, 0, 1]) {
        hg.save();
        hg.translate((0.25 + wrap) * sz, (1 - 0.465) * sz);
        hg.scale(0.18 * sz, 0.24 * sz);
        const grad = hg.createRadialGradient(0, 0, 0, 0, 0, 1);
        grad.addColorStop(0, `rgba(${rgb},1)`);
        grad.addColorStop(0.62, `rgba(${rgb},1)`);
        grad.addColorStop(1, `rgba(${rgb},0)`);
        hg.fillStyle = grad;
        hg.beginPath();
        hg.arc(0, 0, 1, 0, Math.PI * 2);
        hg.fill();
        hg.restore();
      }
    }

    if (pat.includes('bicolor')) {
      const cx = (x) => x * sz;
      const cy = (y) => (1 - y) * sz;
      for (const ctx of [bg, hg]) {
        ctx.save();
        ctx.shadowColor = coat.patch;
        ctx.shadowBlur = sz * 0.03;
        ctx.fillStyle = coat.patch;
      }
      bg.beginPath();
      bg.ellipse(cx(0.25), cy(0.28), 0.15 * sz, 0.38 * sz, 0, 0, Math.PI * 2);
      bg.fill();

      hg.beginPath();
      hg.moveTo(cx(0.25), cy(0.715));
      hg.bezierCurveTo(cx(0.17), cy(0.715), cx(0.09), cy(0.5), cx(0.04), cy(0.02));
      hg.lineTo(cx(0.46), cy(0.02));
      hg.bezierCurveTo(cx(0.41), cy(0.5), cx(0.33), cy(0.715), cx(0.25), cy(0.715));
      hg.fill();
      for (const ctx of [bg, hg]) ctx.restore();
    }

    this.bodyTex.tex.needsUpdate = true;
    this.headTex.tex.needsUpdate = true;
  }

  paintLegGradient(coat) {
    const cTop = new THREE.Color(coat.legTop || coat.fur);
    const cTip = new THREE.Color(coat.leg || coat.fur);
    const cMix = new THREE.Color();
    const [fade0, fade1] = coat.legFade || [0.5, 0.5];
    this.mats.legTop.color.copy(cTop);

    for (const side of ['L', 'R']) {
      const attr = this.paws[side].core.geometry.attributes.color;
      let idx = 0;
      for (let i = 0; i < this.tubeRings; i++) {
        const t = i <= this.tubeSteps ? i / this.tubeSteps : 1;
        const f = fade0 === fade1 ? (t < fade0 ? 0 : 1) : smoothstep(fade0, fade1, t);
        cMix.copy(cTop).lerp(cTip, f);
        for (let j = 0; j < this.tubeRadial; j++) {
          attr.setXYZ(idx++, cMix.r, cMix.g, cMix.b);
        }
      }
      attr.needsUpdate = true;
    }
  }

  applyProportions() {
    const s = this.shape;
    this.headGroup.scale.set(s.headSize * s.headW, s.headSize * s.headH, s.headSize);
    this.ears.forEach((ear, i) => {
      ear.position.x = (i ? 1 : -1) * 0.46 * s.earSpread;
      ear.scale.setScalar(s.earSize);
    });
    this.rebuildBodyGeometry(s.neckW, s.shoulderW);
    this.foreheadStripes.forEach((st) => {
      this.updateSurfacePatch(st.mesh, st.x * 0.8, THREE.MathUtils.clamp(s.eyeY + 0.3, 0.34, 0.5) - Math.abs(st.x) * 0.25, 0.04, 0.09, 0, 0.006);
    });
    this.whiskers.forEach((w) => {
      const wx = w.s * 0.4;
      const wy = s.eyeY * 0.35 - 0.2 + s.whiskY - w.i * 0.085;
      const [rx, ry, rz] = this.headRadii;
      const wz = rz * Math.sqrt(Math.max(0.03, 1 - (wx / rx) ** 2 - (wy / ry) ** 2));
      w.pivot.position.set(wx, wy, wz + 0.008);
      w.pivot.rotation.set(0, -w.s * 0.52, w.s * (0.2 - w.i * 0.2));
      w.pivot.scale.setScalar(0.78);
    });
    this.hindFeet.forEach((foot, i) => {
      foot.position.x = (i ? 1 : -1) * 0.6 * s.bodyW;
      foot.scale.setScalar(s.footSize);
    });
    this.legRadius = 0.16 * s.legThick;
    this.footSize = s.footSize;
    for (const side of ['L', 'R']) {
      this.paws[side].foot.scale.setScalar(s.footSize);
      const sign = side === 'L' ? -1 : 1;
      this.shoulders[side].x = sign * Math.min(0.25 * s.legGap, 0.42 * s.bodyW);
      this.shoulders[side].y = 1.5 * s.bodyH;
      this.restPaws[side].x = sign * 0.23 * s.legGap;
      this.hoverPaws[side].x = sign * 0.46 * s.legGap;
      this.hoverPaws[side].y = 1.1 * s.bodyH;
    }
    this.tailThick = s.tailThick;
    this.updateTailMesh();
  }

  applySettings(settings) {
    this.settings = settings;
    const preset = COAT_PRESETS.find((c) => c.id === settings.coat) || COAT_PRESETS[0];
    let coat = preset;
    if (settings.coat === 'custom') {
      const cc = settings.customColors || {};
      const fur = cc.fur || '#a08a6c';
      const dark = isDarkHex(fur);
      const pale = isPaleHex(fur);
      coat = {
        pattern: 'solid',
        dark,
        pale,
        fur,
        patch: cc.paw || fur,
        ear: cc.ear || fur,
        tail: cc.tail || cc.ear || fur,
        inner: '#e6a6a0',
        eye: cc.eye || '#e2b93b',
        stripe: darkenHex(fur, 0.55),
        line: pale ? '#8a8676' : dark ? '#8b8f86' : darkenHex(fur, 0.4),
        whisker: pale ? '#b5b1a2' : '#f4f4ee',
        whiskerOut: pale ? '#b5b1a2' : dark ? fur : darkenHex(fur, 0.4)
      };
    }

    for (const k of ['fur', 'patch', 'line', 'eye', 'whisker', 'stripe', 'inner']) {
      if (coat[k]) this.mats[k].color.set(coat[k]);
    }
    this.mats.body.color.set('#ffffff');
    this.mats.ear.color.set(coat.ear || coat.fur);
    this.mats.tail.color.set(coat.tail || coat.fur);
    this.mats.eye2.color.set(coat.eye2 || coat.eye);
    this.mats.lid.color.set(coat.lid || coat.fur);
    const defaultShut = coat.dark ? '#9aa0a6' : '#261e1a';
    this.mats.shut.color.set(coat.shut || defaultShut);
    this.mats.shut2.color.set(coat.shut || defaultShut);
    this.mats.whiskerOut.color.set(coat.whiskerOut || coat.line);
    this.keyGlowColor.set(coat.eye);

    const paleRim = !!coat.pale || coat.fur === '#f8f6ef';
    this.outlineMat.uniforms.rim.value.set(paleRim ? '#b5b1a2' : '#f1eee2');
    this.rimSize = paleRim ? 0.7 : 1.0;

    this.paintCoatTextures(coat);
    this.paintLegGradient(coat);
    const isTabby = (coat.pattern || '').includes('tabby');
    this.foreheadStripes.forEach((st) => {
      st.mesh.visible = isTabby;
    });

    // Gear colors
    const cc = settings.customColors || {};
    if (cc.keyboard) {
      const kbCol = new THREE.Color(cc.keyboard);
      this.boardMat.color.copy(kbCol).multiplyScalar(0.22);
      this.keyPalette.plain.copy(kbCol);
    }
    if (cc.mouse) {
      this.mouseBaseColor.set(cc.mouse);
    }

    this.kbGroup.visible = settings.inputMode !== 'gamepad' && settings.showKeyboard !== false;
    this.mouseGroup.visible = settings.inputMode !== 'gamepad' && settings.showMouse !== false;
    this.mousepadMesh.visible = this.mouseGroup.visible && settings.showMousepad !== false;
    this.gamepadGroup.visible = settings.inputMode === 'gamepad';

    this.setLeftMouse(!!settings.leftMouse);

    // Accessories & Desk Props
    const hatId = settings.hat || 'none';
    for (const [id, mesh] of Object.entries(this.hats || {})) {
      if (id !== 'nightcap') mesh.visible = id === hatId;
    }
    const glassesId = settings.glasses || 'none';
    for (const [id, mesh] of Object.entries(this.glasses || {})) {
      mesh.visible = id === glassesId;
    }
    const collarId = settings.collar || 'none';
    for (const [id, mesh] of Object.entries(this.collars || {})) {
      mesh.visible = id === collarId;
    }
    const propId = settings.deskProp || 'none';
    this.propCoffee.visible = propId === 'coffee';
    this.propBoba.visible = propId === 'boba';
    this.propPlant.visible = propId === 'plant';
    this.deskPropGroup.visible = propId !== 'none';

    // Proportions from user sliders
    const p = settings.proportions || {};
    this.shape.headSize = 0.86 * (p.headSize || 1);
    this.shape.bodyW = 0.86 * (p.bodyWidth || 1);
    this.shape.shoulderW = 1.15 * (p.bodyWidth || 1);
    this.shape.eyeSize = 1.2 * (p.eyeSize || 1);
    this.shape.eyeSpread = 0.9 * (p.eyeSpread || 1);
    this.shape.earSize = 1.05 * (p.earSize || 1);
    this.shape.footSize = 0.89 * (p.pawSize || 1);
    this.shape.legThick = 0.97 * (0.65 + 0.35 * (p.pawSize || 1));
    this.applyProportions();
  }

  buildAccessories() {
    // 1. Hats (attached to headGroup)
    this.hats = {};

    // Gamer Headset
    const headset = new THREE.Group();
    const band = new THREE.Mesh(
      new THREE.TorusGeometry(0.76, 0.055, 12, 28, Math.PI * 0.92),
      new THREE.MeshBasicMaterial({ color: '#262830' })
    );
    band.rotation.z = Math.PI * 0.04;
    band.position.set(0, 0.12, -0.02);
    headset.add(band);
    for (const s of [-1, 1]) {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.11, 20), new THREE.MeshBasicMaterial({ color: '#1f2128' }));
      cup.rotation.z = Math.PI / 2;
      cup.position.set(s * 0.85, 0.06, 0.02);
      const glow = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.018, 8, 20), new THREE.MeshBasicMaterial({ color: '#4ee6d4' }));
      glow.rotation.y = Math.PI / 2;
      glow.position.set(s * 0.91, 0.06, 0.02);
      headset.add(cup, glow);
    }
    const mic = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.42, 8), new THREE.MeshBasicMaterial({ color: '#393d47' }));
    mic.rotation.z = Math.PI / 2.8;
    mic.rotation.y = 0.5;
    mic.position.set(0.64, -0.14, 0.34);
    headset.add(mic);
    headset.visible = false;
    this.headGroup.add(headset);
    this.hats.headset = headset;

    // Witch Hat
    const witch = new THREE.Group();
    witch.position.set(0, 0.62, -0.04);
    witch.rotation.z = -0.08;
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.78, 0.04, 28), new THREE.MeshBasicMaterial({ color: '#2a2238' }));
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.88, 24), new THREE.MeshBasicMaterial({ color: '#342a47' }));
    cone.position.y = 0.42;
    cone.rotation.z = 0.12;
    const buckleBand = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.43, 0.09, 24), new THREE.MeshBasicMaterial({ color: '#e9973f' }));
    buckleBand.position.y = 0.06;
    witch.add(brim, cone, buckleBand);
    witch.visible = false;
    this.headGroup.add(witch);
    this.hats.witch = witch;

    // Leaf Sprout
    const sprout = new THREE.Group();
    sprout.position.set(0, 0.62, 0.04);
    const stemCurve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.03, 0.16, 0), new THREE.Vector3(0.06, 0.28, 0));
    const stem = new THREE.Mesh(new THREE.TubeGeometry(stemCurve, 10, 0.022, 8, false), new THREE.MeshBasicMaterial({ color: '#58a846' }));
    const leafGeo = new THREE.SphereGeometry(0.11, 14, 10);
    const leafMat = new THREE.MeshBasicMaterial({ color: '#72c95b' });
    const leafL = new THREE.Mesh(leafGeo, leafMat);
    leafL.scale.set(1.25, 0.28, 0.68);
    leafL.position.set(-0.07, 0.29, 0);
    leafL.rotation.z = 0.35;
    const leafR = new THREE.Mesh(leafGeo, leafMat);
    leafR.scale.set(1.25, 0.28, 0.68);
    leafR.position.set(0.16, 0.29, 0);
    leafR.rotation.z = -0.35;
    sprout.add(stem, leafL, leafR);
    sprout.visible = false;
    this.headGroup.add(sprout);
    this.hats.sprout = sprout;

    // Mini Crown
    const crown = new THREE.Group();
    crown.position.set(0, 0.64, 0.04);
    const crownBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.14, 16), new THREE.MeshBasicMaterial({ color: '#f2c14e' }));
    crown.add(crownBase);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const pt = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.14, 8), new THREE.MeshBasicMaterial({ color: '#f2c14e' }));
      pt.position.set(Math.cos(a) * 0.18, 0.12, Math.sin(a) * 0.18);
      crown.add(pt);
    }
    crown.visible = false;
    this.headGroup.add(crown);
    this.hats.crown = crown;

    // Sleeping Nightcap (shown automatically when sleeping)
    const nightcap = new THREE.Group();
    nightcap.position.set(-0.05, 0.56, -0.02);
    nightcap.rotation.z = 0.24;
    const capTrim = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.08, 12, 24), new THREE.MeshBasicMaterial({ color: '#f7f5ef' }));
    capTrim.rotation.x = Math.PI / 2;
    const capCone = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.72, 20), new THREE.MeshBasicMaterial({ color: '#5c85c7' }));
    capCone.position.set(0.08, 0.3, -0.06);
    capCone.rotation.z = -0.32;
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.10, 14, 12), new THREE.MeshBasicMaterial({ color: '#f7f5ef' }));
    pom.position.set(0.21, 0.64, -0.06);
    nightcap.add(capTrim, capCone, pom);
    nightcap.visible = false;
    this.headGroup.add(nightcap);
    this.hats.nightcap = nightcap;

    // 2. Glasses (attached to headGroup)
    this.glasses = {};
    const makeGlasses = (isSunglasses) => {
      const g = new THREE.Group();
      g.position.set(0, 0.30, 0.72);
      const frameMat = new THREE.MeshBasicMaterial({ color: '#1f1e24' });
      const lensMat = new THREE.MeshBasicMaterial({
        color: isSunglasses ? '#18181f' : '#ffffff',
        transparent: true,
        opacity: isSunglasses ? 0.88 : 0.15
      });
      for (const s of [-1, 1]) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.022, 10, 24), frameMat);
        ring.position.set(s * 0.31, 0, 0);
        const lens = new THREE.Mesh(new THREE.CircleGeometry(0.20, 20), lensMat);
        lens.position.set(s * 0.31, 0, -0.005);
        g.add(ring, lens);
      }
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.025, 0.02), frameMat);
      bridge.position.y = 0.03;
      g.add(bridge);
      g.visible = false;
      this.headGroup.add(g);
      return g;
    };
    this.glasses.round = makeGlasses(false);
    this.glasses.sunglasses = makeGlasses(true);

    // 3. Collar / Bowtie (attached to bodyScaleGroup at front neck)
    this.collars = {};
    const bellCollar = new THREE.Group();
    bellCollar.position.set(0, 1.78, 0.04);
    const bandMesh = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.055, 10, 26), new THREE.MeshBasicMaterial({ color: '#d94848' }));
    bandMesh.rotation.x = Math.PI / 2 + 0.12;
    const bell = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 14), new THREE.MeshBasicMaterial({ color: '#f2c14e' }));
    bell.position.set(0, -0.08, 0.47);
    bellCollar.add(bandMesh, bell);
    bellCollar.visible = false;
    this.bodyScaleGroup.add(bellCollar);
    this.collars.bell = bellCollar;

    const bowtie = new THREE.Group();
    bowtie.position.set(0, 1.72, 0.50);
    const tieMat = new THREE.MeshBasicMaterial({ color: '#d94862' });
    const wingL = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.22, 4), tieMat);
    wingL.rotation.z = -Math.PI / 2;
    wingL.scale.z = 0.45;
    wingL.position.x = -0.11;
    const wingR = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.22, 4), tieMat);
    wingR.rotation.z = Math.PI / 2;
    wingR.scale.z = 0.45;
    wingR.position.x = 0.11;
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 10), tieMat);
    bowtie.add(wingL, wingR, knot);
    bowtie.visible = false;
    this.bodyScaleGroup.add(bowtie);
    this.collars.bowtie = bowtie;
  }

  wakeUpIfAsleep(now = performance.now()) {
    if (this.state.sleepAt && now > this.state.sleepAt) {
      this.state.sleepAt = 0;
      this.state.blinkUntil = now + 320;
      this.state.blinkAt = now + 620;
      this.state.wokeAt = now;
    }
    this.state.lastInput = now;
  }

  landPaw(paw, now) {
    paw.landed = true;
    paw.landedAt = now;
    this.state.thump = 1;
    this.state.thumpSide = paw.side === 'L' ? -1 : 1;
    this.state.jolt = now;
    const keyObj = paw.pending;
    paw.pending = null;
    if (!keyObj) return;
    keyObj.glow = 1;
    keyObj.down = this.pressedKeys.has(keyObj.code);
    this.spawnKeyChip(keyObj);
    if (!keyObj.down && this.chips.length > 0) {
      const chip = this.chips[this.chips.length - 1];
      setTimeout(() => {
        chip.gone = performance.now();
      }, 160);
    }
  }

  spawnKeyChip(keyObj) {
    const el = document.createElement('div');
    el.className = 'chip';
    el.textContent = keyObj.label;
    this.container.appendChild(el);
    this.chips.push({ el, k: keyObj, code: keyObj.code, born: performance.now(), gone: 0 });
  }

  tapPaw(side, x, z, now, keyObj) {
    const paw = this.paws[side];
    if (!paw.landed) this.landPaw(paw, now);
    if (paw.mode === 'up') paw.pos.copy(this.hoverPaws[side]);
    paw.from.copy(paw.pos);
    paw.to.set(x, 0.29, z);
    paw.tapAt = paw.mode === 'up' ? now - 30 : now;
    paw.landed = false;
    paw.pending = keyObj || null;
    paw.mode = 'key';
    this.state.lastKey = now;
    this.state.rate = Math.min(12, this.state.rate + 1);
    this.state.lastSide = side;
  }

  handleKeyEvent(type, code, explicitSide) {
    const now = performance.now();
    this.wakeUpIfAsleep(now);

    if (type === 'keydown') {
      const resolved = code ? this.keymap.resolveKeyCode(code) : null;
      if (resolved && this.pressedKeys.has(resolved)) return;

      const keyObj = resolved ? this.keyMap.get(resolved) : null;
      let side = explicitSide || (keyObj ? keyObj.hand : 'R');
      if (resolved === 'Space' && now - this.state.lastMouse < 1600) {
        side = this.state.mouseSide === 'L' ? 'R' : 'L';
      }

      let tx, tz;
      if (keyObj) {
        tx = keyObj.x + (resolved === 'Space' ? (side === 'L' ? -1 : 1) * 0.3 : 0);
        tz = keyObj.z;
      } else {
        const generic = this.keymap.getGenericHandTarget(side);
        tx = generic.x;
        tz = generic.z;
      }

      if (resolved) this.pressedKeys.add(resolved);
      this.tapPaw(side, tx, tz, now, keyObj);
      this.paws[side].held = 1;
      if (this.state.turbo && keyObj && Math.random() < 0.35) {
        this.spawnFloatingEmoji(Math.random() < 0.5 ? '⚡' : '🔥', keyObj.x, 0.85, keyObj.z);
      }
    } else if (type === 'keyup') {
      const resolved = code ? this.keymap.resolveKeyCode(code) : null;
      if (resolved) {
        this.pressedKeys.delete(resolved);
        const keyObj = this.keyMap.get(resolved);
        if (keyObj) keyObj.down = false;
        this.chips.forEach((c) => {
          if (c.code === resolved && !c.gone) c.gone = now;
        });
      }
      for (const s of ['L', 'R']) {
        const anyStillHeld = [...this.pressedKeys].some((k) => {
          const ko = this.keyMap.get(k);
          return ko ? ko.hand === s : false;
        });
        if (!anyStillHeld) this.paws[s].held = 0;
      }
    }
  }

  handleMouseButton(type, button) {
    const now = performance.now();
    this.wakeUpIfAsleep(now);
    this.state.lastMouse = now;
    const down = type === 'mousedown';
    if (button === 1) this.mouseButtons.left = down;
    else if (button === 2) this.mouseButtons.right = down;
    else if (button === 3) this.mouseButtons.middle = down;
    this.state.mouseDown = this.mouseButtons.left || this.mouseButtons.right || this.mouseButtons.middle;
  }

  handleWheel(rotation) {
    const now = performance.now();
    this.wakeUpIfAsleep(now);
    this.state.lastMouse = now;
    this.state.lastWheel = now;
    const dir = rotation > 0 ? 1 : -1;
    if (now - this.state.wheelAt > 170 || dir !== this.state.wheelDir) {
      this.state.wheelAt = now;
      this.state.wheelDir = dir;
    }
  }

  setLeftMouse(leftMouse) {
    const dir = leftMouse ? -1 : 1;
    this.state.mouseSide = leftMouse ? 'R' : 'L';
    this.boardMesh.position.x = this.boardOffsetX * dir;
    this.keyMap.forEach((k) => {
      k.x = this.boardOffsetX * dir + k.ox;
      k.mesh.position.x = k.x;
    });
    this.mouseHome.x = (-1.795 + this.boardOffsetX) * dir;
    this.mousepadMesh.position.x = this.mouseHome.x;
    this.deskPropGroup.position.x = 2.05 * dir;
  }

  setTurbo(active) {
    this.state.turbo = !!active;
  }

  triggerBreakStretch() {
    const now = performance.now();
    this.wakeUpIfAsleep(now);
    this.state.act = 'stretch';
    this.state.actUntil = now + 2400;
  }

  spawnFloatingEmoji(emoji, x, y, z) {
    const el = document.createElement('div');
    el.className = 'chip chip-fx';
    el.textContent = emoji;
    this.container.appendChild(el);
    this.chips.push({ el, k: { x, z }, code: null, born: performance.now(), gone: performance.now() + 360 });
  }

  updateGamepadState(gp) {
    if (!gp) return;
    this.gamepadState = gp;
    const now = performance.now();
    if (
      Math.abs(gp.lx) > 0.18 ||
      Math.abs(gp.ly) > 0.18 ||
      Math.abs(gp.rx) > 0.18 ||
      Math.abs(gp.ry) > 0.18 ||
      Object.values(gp.buttons || {}).some(Boolean)
    ) {
      this.wakeUpIfAsleep(now);
      this.state.lastKey = now;
    }
  }

  setCursorPos(data) {
    this.cursorTarget = data;
    const now = performance.now();
    if (this._lastCursorX !== data.screenX || this._lastCursorY !== data.screenY) {
      const dx = (data.screenX || 0) - (this._lastCursorX ?? (data.screenX || 0));
      const dy = (data.screenY || 0) - (this._lastCursorY ?? (data.screenY || 0));
      this._lastCursorX = data.screenX;
      this._lastCursorY = data.screenY;
      const speed = Math.abs(dx) + Math.abs(dy);
      if (speed > 2) {
        this.wakeUpIfAsleep(now);
        this.state.lastMouse = now;
        this.state.wigX = THREE.MathUtils.clamp(this.state.wigX + dx * 0.004, -0.16, 0.16);
        this.state.wigZ = THREE.MathUtils.clamp(this.state.wigZ + dy * 0.004, -0.12, 0.12);

        // Playful cursor pounce/swat when waving rapidly near the cat
        if ((data.insideWindow || data.dist < 240) && speed > 28 && this.state.act !== 'pounce') {
          this.state.cursorWaveScore = Math.min(10, this.state.cursorWaveScore + 1);
          if (this.state.cursorWaveScore >= 5) {
            this.state.cursorWaveScore = 0;
            this.state.act = 'pounce';
            this.state.actUntil = now + 950;
            this.state.pounced = false;
          }
        }
      }
    }
  }

  hitTestHead(clientX, clientY) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return false;
    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObject(this.headGroup, true);
    if (!hits.length) return false;
    this.tmpHeadWorld.setFromMatrixPosition(this.headGroup.matrixWorld).project(this.camera);
    this.state.petSide = this.pointerNdc.x > this.tmpHeadWorld.x ? -1 : 1;
    return true;
  }

  setPetting(active) {
    const now = performance.now();
    if (active) {
      this.wakeUpIfAsleep(now);
      this.state.pet = true;
      this.state.happyUntil = now + 1e9;
    } else if (this.state.pet) {
      this.state.pet = false;
      this.state.happyUntil = now + 900;
    }
  }

  updateArm(paw, shoulderPos) {
    const sSign = paw.side === 'L' ? -1 : 1;
    const wrist = this.tmpV4.copy(paw.pos);
    paw.foot.position.copy(paw.pos);
    wrist.y += 0.05 * this.footSize;
    wrist.z -= 0.1 * this.footSize;

    const dx = wrist.x - shoulderPos.x;
    const dz = wrist.z - shoulderPos.z;
    const dy = shoulderPos.y - wrist.y;
    const lowFactor = THREE.MathUtils.clamp(1 - dy / 1.25, 0, 1);
    const span = Math.hypot(dx, dz);

    this.armCurve.v0.copy(shoulderPos);
    this.armCurve.v2.copy(wrist);
    this.armCurve.v1.set(
      shoulderPos.x + dx * 0.5 + sSign * (0.1 * lowFactor + 0.04 * span),
      wrist.y + dy * (0.5 - 0.35 * lowFactor) + 0.16 * span,
      shoulderPos.z + dz * 0.5 + 0.08 + 0.45 * lowFactor + 0.1 * span
    );

    const far = smoothstep(0.6, 1.0, span);
    const high = smoothstep(0.25, 0.7, paw.pos.y);
    const rimMesh = paw.foot.children[0];
    rimMesh.position.set(0, -0.012 - 0.024 * high, 0.022 * (1 - high));
    rimMesh.scale.set(0.216 - 0.01 * high, 0.118, 0.325 - 0.01 * high);

    this.armCurve.v1.z = THREE.MathUtils.lerp(Math.max(this.armCurve.v1.z, wrist.z + 0.32), this.armCurve.v1.z, Math.max(far, high));
    const rimExtra = THREE.MathUtils.lerp(0.03, 0.013, Math.max(far, high));
    const rFn = (t) => this.legRadius * THREE.MathUtils.lerp(1.6, 0.8, smoothstep(0, 0.8, t));
    this.sweepTube(paw.core, this.armCurve, rFn, this.axisX);
    this.sweepTube(paw.rim, this.armCurve, (t) => rFn(t) + rimExtra * smoothstep(0.3, 0.6, t), this.axisX);

    paw.root.position.copy(shoulderPos);
    paw.root.scale.setScalar(this.legRadius * 1.6 * 1.02);
  }

  resize() {
    const w = this.container.clientWidth || 420;
    const h = this.container.clientHeight || 360;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.fov = w / h < 1 ? 38 : 31;
    this.camera.updateProjectionMatrix();
  }

  startLoop() {
    const tick = () => {
      this.rafId = requestAnimationFrame(tick);
      this.renderFrame();
    };
    this.rafId = requestAnimationFrame(tick);
  }

  renderFrame() {
    const now = performance.now();
    const rawDt = Math.min(1, (now - this.state.last) / 1000);
    const dt = Math.min(0.05, rawDt);
    this.state.last = now;
    const damp = (rate) => 1 - Math.exp(-dt * rate);

    const st = this.state;
    const sleepThresholdMs = this.settings && this.settings.sleepMinutes > 0 ? this.settings.sleepMinutes * 60000 : Infinity;
    if (!st.sleepAt && now - st.lastInput > sleepThresholdMs) {
      st.sleepAt = now;
    }

    const sleeping = !!(st.sleepAt && now > st.sleepAt);
    const typingActive = now - st.lastKey < 3000;
    const hoverActive = now - st.lastKey < 900;
    const mouseActive = this.mouseGroup.visible && now - st.lastMouse < 1600 && !sleeping;
    const mouseLeaning = this.mouseGroup.visible && now - st.lastMouse < 2200 && st.lastMouse > st.lastKey && !sleeping;

    st.wigX *= Math.exp(-dt * 5);
    st.wigZ *= Math.exp(-dt * 5);
    st.mouseLean += ((mouseLeaning ? 1 : 0) - st.mouseLean) * damp(5);
    st.rate *= Math.exp(-dt * 1.2);
    st.thump *= Math.exp(-dt * 13);

    // Mouse mesh position & button caps & scroll wheel
    const wheelActive = now - st.lastWheel < 260;
    this.mouseWheelMesh.scale.set(1, wheelActive ? 1.4 : 1, 1);
    this.mouseWheelMesh.rotation.x = wheelActive
      ? Math.sin(THREE.MathUtils.clamp((now - st.wheelAt) / 170, 0, 1) * Math.PI) * 0.4 * st.wheelDir
      : 0;

    this.mouseGroup.position.set(this.mouseHome.x + Math.min(st.wigX, 0.05), 0, this.mouseHome.z + st.wigZ);
    this.mouseBodyMat.color
      .copy(this.mouseBaseColor)
      .lerp(this.mouseAccentMat.color, st.mouseDown && mouseActive && (this.mouseButtons.middle || (!this.mouseButtons.left && !this.mouseButtons.right)) ? 1 : 0);
    this.mouseBtnCapL.visible = this.mouseButtons.left && st.mouseDown && mouseActive;
    this.mouseBtnCapR.visible = this.mouseButtons.right && st.mouseDown && mouseActive;

    // Keyboard jolt & keycap states
    const joltY = 0.03 * Math.exp(-(now - st.jolt) / 55);
    this.kbGroup.position.y = -joltY;
    this.keyMap.forEach((k) => {
      if (!k.down && k.glow > 0) k.glow = Math.max(0, k.glow - dt * 5);
      k.mesh.position.y = 0.145 - (k.down ? 0.045 : 0);
      k.mesh.material.color.copy(k.base).lerp(this.keyGlowColor, k.glow);
    });

    // Breathing & Body squash/stretch
    st.phase += dt * (sleeping ? 0.9 : st.turbo ? 3.2 : 1.7 + Math.min(1.4, st.rate * 0.14));
    const breath = Math.sin(st.phase);

    // Idle behaviors & Micro-Animations (lick, yawn, stretch, pounce, lookL/R, tilt, ear, stare)
    const happy = now < st.happyUntil;
    const isPounce = st.act === 'pounce';
    const canIdle = !typingActive && !sleeping && !happy && !mouseLeaning;
    if (canIdle && now > st.nextAct) {
      const pool = ['lookL', 'lookR', 'tilt', 'ear', 'ear', 'lick', 'yawn', 'stretch', 'stare'];
      st.act = pool[Math.floor(Math.random() * pool.length)];
      st.actUntil = now + ({ ear: 420, lick: 3200, yawn: 1900, stretch: 1700, stare: 4200 }[st.act] || 1700);
      st.nextAct = now + 5500 + Math.random() * 7500;
    }
    if (st.act && (now > st.actUntil || (!canIdle && !isPounce))) st.act = null;

    const isStretch = st.act === 'stretch';
    const isLick = st.act === 'lick';
    const isYawn = st.act === 'yawn';
    const actRem = st.actUntil - now;
    const yawnAmt = isYawn ? Math.pow(Math.sin(THREE.MathUtils.clamp(1 - actRem / 1900, 0, 1) * Math.PI), 0.7) : 0;
    const pounceCrouch = isPounce && actRem > 420;
    const pounceSwat = isPounce && actRem <= 420 && actRem > 100;
    st.low += ((isStretch ? 1 : pounceCrouch ? 0.55 : 0) - st.low) * damp(pounceCrouch ? 9 : 5);

    const s = this.shape;
    const bodyLowScale = 1 - 0.16 * st.low;
    this.bodyScaleGroup.scale.set(
      s.bodyW * (1 + breath * 0.012),
      s.bodyH * bodyLowScale * (1 + breath * 0.012 - st.thump * 0.012),
      1 + breath * 0.02
    );

    // Body shear toward active keys / mouse
    let reachZ = 0;
    for (const side of ['L', 'R']) {
      const p = this.paws[side];
      if (p.held || now - p.tapAt < 260) reachZ = Math.max(reachZ, p.to.z);
    }
    if (reachZ) st.fwdGoal = THREE.MathUtils.clamp(0.14 + (reachZ - this.boardZ0) * 0.32, 0.14, 0.42);
    st.fwd += ((sleeping ? 0 : mouseLeaning ? 0.2 : hoverActive ? st.fwdGoal : 0) - st.fwd) * damp(5);

    const swayX =
      (this.paws.L.pos.z > 0.86 ? this.paws.L.pos.x - this.restPaws.L.x : 0) +
      (this.paws.R.pos.z > 0.86 ? this.paws.R.pos.x - this.restPaws.R.x : 0);
    const leanDir = st.mouseSide === 'L' ? 1 : -1;
    st.sx += (THREE.MathUtils.clamp(swayX * 0.13, -0.2, 0.2) - leanDir * st.mouseLean * 0.24 - st.sx) * damp(5);
    const sx = st.sx + st.thump * st.thumpSide * 0.012 + (pounceCrouch ? Math.sin(now / 55) * 0.02 : 0);
    const fz = st.fwd;
    this.leanGroup.matrix.set(1, sx, 0, 0, 0, 1 - fz * fz * 0.35, 0, 0, 0, fz, 1, 0, 0, 0, 0, 1);

    // Tail animation
    st.tailDown += ((sleeping ? 1 : 0) - st.tailDown) * damp(2.6);
    const wagTail = pounceCrouch ? Math.sin(now / 60) * 0.5 : 0;
    this.updateTailPose(st.tailDown < 0.003 ? 0 : st.tailDown > 0.997 ? 1 : st.tailDown, wagTail);
    const turboWag = st.turbo ? Math.sin(now / 85) * 0.14 : typingActive ? Math.sin(now / 160) * 0.025 : 0;
    this.tailMesh.rotation.z = Math.sin(now / 900) * 0.05 * (1 - st.tailDown) + turboWag;

    // Gaze & Pupil Dilation
    const typingLook = typingActive && now - st.lastKey < 1000;
    this.tmpHeadWorld.setFromMatrixPosition(this.headGroup.matrixWorld).project(this.camera);
    const rawLookDx = (this.cursorTarget.nx || 0) - this.tmpHeadWorld.x;
    const rawLookDy = (this.cursorTarget.ny || 0) + this.tmpHeadWorld.y;
    const [lookX, lookY] = softClamp2D(rawLookDx * 1.15, rawLookDy * 1.2, 0.8);
    const closeFactor = this.cursorTarget.insideWindow ? 1 : Math.max(0, 1 - (this.cursorTarget.dist || 600) / 420);
    const staring = !sleeping && !typingActive && !happy && !st.pet && !mouseLeaning && !isPounce &&
      (st.act === 'stare' || now - Math.max(st.lastMouse, st.lastKey) > 9000);
    const targetPupil = sleeping ? 1 : isPounce ? 1.85 : staring ? 1.5 : 0.85 + 0.6 * closeFactor;
    st.pupil += (targetPupil - st.pupil) * damp(5);

    // Head Orientation
    const targetTurn =
      sleeping || staring ? 0 :
      typingLook ? (st.lastSide === 'L' ? -0.3 : 0.3) :
      st.act === 'lookL' ? -0.45 :
      st.act === 'lookR' ? 0.45 :
      lookX * 0.42;
    const targetNod =
      sleeping ? 0.5 :
      staring ? -0.03 :
      yawnAmt > 0.05 ? -0.3 * yawnAmt :
      pounceCrouch ? 0.16 :
      isLick ? 0.34 + Math.sin(now / 140) * 0.09 :
      isStretch ? -0.18 :
      happy ? -0.10 :
      typingLook ? 0.3 :
      THREE.MathUtils.clamp(lookY * 0.36, -0.26, 0.38);
    const targetTilt =
      sleeping ? 0.16 :
      isLick ? -0.12 :
      st.act === 'tilt' ? 0.2 :
      happy ? (st.petSide || -1) * 0.1 + Math.sin(now / 330) * 0.06 : 0;

    st.turn += (targetTurn - st.turn) * damp(8);
    st.nod += (targetNod - st.nod) * damp(8);
    st.tilt += (targetTilt - st.tilt) * damp(8);

    const wakeProg = (now - st.wokeAt) / 750;
    const wakeShake = wakeProg > 0.15 && wakeProg < 1 ? Math.sin(wakeProg * 26) * 0.16 * (1 - wakeProg) : 0;

    this.headGroup.rotation.set(st.nod + st.thump * 0.05, st.turn + wakeShake, st.tilt);
    this.headGroup.position.z = 0.1 - fz * 0.5;
    this.headGroup.position.y = (2.3 * s.bodyH + s.neck) * bodyLowScale + breath * 0.018 - (sleeping ? 0.14 : 0) - st.thump * 0.02;

    const hy = this.headGroup.position.y;
    this.headShearGroup.matrix.set(1, -sx, 0, sx * hy, 0, 1, 0, 0, 0, -fz, 1, fz * hy, 0, 0, 0, 1);

    // Nightcap auto-show on sleep, plus sprout sway & coffee steam
    if (this.hats?.nightcap) {
      const noHat = !this.settings?.hat || this.settings.hat === 'none';
      this.hats.nightcap.visible = sleeping && this.settings?.autoNightcap !== false && noHat;
    }
    if (this.hats?.sprout?.visible) {
      this.hats.sprout.rotation.z = Math.sin(now / 420) * 0.08 + st.turn * -0.15;
    }
    if (this.propCoffee?.visible) {
      this.steamPuffs.forEach((puff, i) => {
        const cycle = ((now / 1100 + i * 0.33) % 1);
        puff.position.y = 0.40 + cycle * 0.32;
        puff.position.x = Math.sin(now / 350 + i * 2) * 0.035;
        puff.material.opacity = Math.sin(cycle * Math.PI) * 0.5;
        puff.scale.setScalar(0.7 + cycle * 0.6);
      });
    }

    // Tongue & Yawn Mouth
    const pawInLick = this.paws.R.mode === 'lick';
    this.tongueMesh.visible = isLick && pawInLick;
    if (this.tongueMesh.visible) {
      const lWave = Math.sin(now / 140);
      this.tongueMesh.position.y = -0.36 - 0.05 * lWave;
      this.tongueMesh.scale.set(0.06, 0.085 + 0.03 * lWave, 0.04);
    }
    this.mouthPatch.visible = yawnAmt > 0.04;
    if (this.mouthPatch.visible) {
      this.updateSurfacePatch(this.mouthPatch, 0, -0.29 - 0.05 * yawnAmt, 0.03 + 0.085 * yawnAmt, 0.01 + 0.14 * yawnAmt, 0, 0.012);
    }

    // Ear twitch & happy flatten
    const earTw = st.act === 'ear' ? Math.sin(((st.actUntil - now) / 420) * Math.PI * 2) * 0.28 : 0;
    const earFlat = happy ? 0.2 * smoothstep(0.5, 1, st.lid) : isStretch ? 0.14 : 0;
    this.ears[0].rotation.z = 0.24 + earFlat + earTw;
    this.ears[1].rotation.z = -0.24 - earFlat - earTw * 0.5;

    // Blinking & Eyelids (happy squint morphs into clean ^ ^ arch; sleep/blink into ︶ ︶)
    if (now > st.blinkAt) {
      st.blinkUntil = now + 130;
      st.blinkAt = now + 2600 + Math.random() * 3000;
    }
    st.lidDir = happy ? -1 : 1;
    const targetLid = sleeping || now < st.blinkUntil || happy || isLick || isStretch || yawnAmt > 0.25 ? 1 : 0;
    st.lid += (targetLid - st.lid) * (1 - Math.exp(-rawDt * (targetLid > st.lid ? 34 : 16)));

    const gxTarget = staring ? 0 : typingLook ? (st.lastSide === 'L' ? -0.5 : 0.5) : lookX;
    const gyTarget = staring ? 0 : typingLook ? 1 : lookY;
    st.gazeX += (gxTarget - st.gazeX) * damp(10);
    st.gazeY += (gyTarget - st.gazeY) * damp(10);

    const eyeSpreadX = 0.37 * s.eyeSpread;
    const eyeY = s.eyeY;
    const eyeRx = 0.205 * s.eyeSize;
    const eyeRy = eyeRx * 0.74;
    const lid = st.lid;
    const happyMode = st.lidDir < 0;
    const closed = lid > 0.52;

    for (const eye of this.eyes) {
      const squintH = eyeRy * THREE.MathUtils.lerp(1, closed ? 0.16 : 0.22, smoothstep(0, 0.85, lid));
      const yShift = eyeY - eyeRy * 0.25 * smoothstep(0.35, 0.85, lid);
      const bend = (happyMode ? 0.095 : -0.045) * smoothstep(0.35, 0.85, lid);

      eye.iris.material = closed ? (eye.s < 0 ? this.mats.shut : this.mats.shut2) : eye.s < 0 ? this.mats.eye : this.mats.eye2;
      this.updateSurfacePatch(eye.iris, eye.s * eyeSpreadX, yShift, eyeRx * (closed ? 0.86 : 1), squintH, eye.s * s.eyeTilt, 0.008, bend);

      const pRx = eyeRx * 0.3 * (typingLook ? 1.25 : 1) * st.pupil;
      const ox = THREE.MathUtils.clamp(st.gazeX * eyeRx * 0.42, -(eyeRx * 0.9 - pRx), eyeRx * 0.9 - pRx);
      const maxPy = squintH * Math.sqrt(Math.max(0, 1 - ((Math.abs(ox) + pRx * 0.7) / eyeRx) ** 2));
      const pRy = Math.min(eyeRx * 0.62, maxPy * 0.68);
      const oy = THREE.MathUtils.clamp(-st.gazeY * eyeRy * 0.34, -(maxPy - pRy), maxPy - pRy);
      this.updateSurfacePatch(eye.pupil, eye.s * eyeSpreadX + ox, yShift + oy, pRx, pRy, eye.s * s.eyeTilt * 0.5, 0.013);
      eye.pupil.visible = lid < 0.45;
      eye.lid.visible = false;

      const blushAmt = happyMode ? smoothstep(0.45, 1, lid) : 0;
      eye.blush.visible = blushAmt > 0.02;
      if (eye.blush.visible) {
        this.updateSurfacePatch(eye.blush, eye.s * eyeSpreadX * 1.42, eyeY - eyeRx * 1.22, eyeRx * 0.46 * blushAmt, eyeRx * 0.25 * blushAmt, 0, 0.007);
      }
    }

    // Gamepad stick & button visuals
    const gpMode = this.settings?.inputMode === 'gamepad' && this.gamepadGroup.visible;
    if (gpMode) {
      const gp = this.gamepadState;
      this.gpStickL.rotation.z = -(gp.lx || 0) * 0.38;
      this.gpStickL.rotation.x = (gp.ly || 0) * 0.38;
      this.gpStickR.rotation.z = -(gp.rx || 0) * 0.38;
      this.gpStickR.rotation.x = (gp.ry || 0) * 0.38;
      for (const [k, btn] of Object.entries(this.gpButtons)) {
        const active = !!gp.buttons?.[k];
        btn.mesh.position.y = btn.baseY - (active ? 0.025 : 0);
        btn.mesh.material.color.copy(btn.baseColor).lerp(this.keyGlowColor, active ? 0.75 : 0);
      }
    }

    // Paws & Arms Kinematics
    const TAP_UP_MS = 30;
    const TAP_DOWN_MS = 46;
    const TAP_TOTAL_MS = TAP_UP_MS + TAP_DOWN_MS;
    const swatSide = (this.cursorTarget.nx || 0) > 0 ? 'R' : 'L';
    for (const side of ['L', 'R']) {
      const paw = this.paws[side];
      const elapsed = now - paw.tapAt;
      if (gpMode && !sleeping && !isStretch && !isLick) {
        paw.mode = 'gamepad';
        const gp = this.gamepadState;
        const stickX = side === 'R' ? 0.44 + (gp.lx || 0) * 0.08 : -0.44 + (gp.rx || 0) * 0.08;
        const stickZ = 0.90 + (side === 'R' ? gp.ly || 0 : gp.ry || 0) * 0.08;
        const pressed = side === 'L' ? (gp.buttons?.a || gp.buttons?.b || gp.buttons?.x || gp.buttons?.y) : gp.buttons?.dpad;
        this.tmpTarget.set(stickX, 0.42 - (pressed ? 0.05 : 0), stickZ);
        paw.pos.lerp(this.tmpTarget, damp(20));
      } else if (elapsed < TAP_TOTAL_MS) {
        const horiz = 1 - Math.pow(1 - Math.min(1, elapsed / 60), 3);
        paw.pos.lerpVectors(paw.from, paw.to, horiz);
        const peakY = Math.max(paw.from.y, paw.to.y + 0.7);
        paw.pos.y =
          elapsed < TAP_UP_MS
            ? THREE.MathUtils.lerp(paw.from.y, peakY, elapsed / TAP_UP_MS)
            : THREE.MathUtils.lerp(peakY, paw.to.y - 0.03, Math.pow((elapsed - TAP_UP_MS) / TAP_DOWN_MS, 2));
      } else {
        if (!paw.landed) this.landPaw(paw, now);
        if (paw.held) {
          paw.pos.x += (paw.to.x - paw.pos.x) * damp(18);
          paw.pos.z += (paw.to.z - paw.pos.z) * damp(18);
          paw.pos.y += (paw.to.y - 0.04 - paw.pos.y) * damp(18);
        } else if (side === st.mouseSide && mouseActive && elapsed > TAP_TOTAL_MS + 110) {
          paw.mode = 'mouse';
          this.tmpTarget.copy(this.mouseGroup.position);
          this.tmpTarget.y = 0.3 - (st.mouseDown ? 0.05 : 0);
          this.tmpTarget.z += 0.02;
          if (now - st.lastWheel < 420) {
            const wp = THREE.MathUtils.clamp((now - st.wheelAt) / 170, 0, 1);
            this.tmpTarget.y = 0.34 - 0.045 * Math.sin(Math.PI * wp);
            this.tmpTarget.z += 0.04 + st.wheelDir * THREE.MathUtils.lerp(0.015, -0.015, wp);
          }
          paw.pos.lerp(this.tmpTarget, damp(16));
        } else if (isLick && side === 'R' && elapsed > TAP_TOTAL_MS + 110) {
          paw.mode = 'lick';
          this.headGroup.getWorldPosition(this.tmpTarget);
          this.tmpTarget.x += 0.06;
          this.tmpTarget.y += -0.5 * s.headSize - Math.sin(now / 140) * 0.06;
          this.tmpTarget.z += 0.66 * s.headSize;
          paw.pos.lerp(this.tmpTarget, damp(12));
        } else if (pounceSwat && side === swatSide && elapsed > TAP_TOTAL_MS + 110) {
          paw.mode = 'swat';
          this.tmpTarget.set((side === 'L' ? -1 : 1) * 0.62, 1.25, 1.05);
          paw.pos.lerp(this.tmpTarget, damp(18));
        } else if (isStretch && elapsed > TAP_TOTAL_MS + 110) {
          paw.mode = 'rest';
          this.tmpTarget.copy(this.restPaws[side]);
          this.tmpTarget.z += 0.85;
          paw.pos.lerp(this.tmpTarget, damp(8));
        } else if (elapsed > TAP_TOTAL_MS + 110) {
          paw.mode = hoverActive ? 'up' : 'rest';
          const goal = hoverActive ? this.tmpTarget.copy(this.hoverPaws[side]) : this.restPaws[side];
          if (hoverActive) goal.z += fz * 0.6;
          paw.pos.lerp(goal, damp(hoverActive ? 20 : 9));
          if (hoverActive) paw.pos.y += Math.sin(now / 240 + (side === 'L' ? 0 : 1.8)) * 0.004;
        }
      }

      this.tmpShoulder.copy(this.shoulders[side]);
      this.tmpShoulder.x += sx * this.tmpShoulder.y;
      this.tmpShoulder.z += fz * this.tmpShoulder.y;
      this.tmpShoulder.y = this.tmpShoulder.y * (1 - fz * fz * 0.35) * bodyLowScale * s.bodyH + breath * 0.02;
      this.updateArm(paw, this.tmpShoulder);
    }

    // Render Scene through Rim-Outline Post Pass
    const cw = this.renderer.domElement.width;
    const ch = this.renderer.domElement.height;
    if (this.rt.width !== cw || this.rt.height !== ch) this.rt.setSize(cw, ch);
    const rimPx = this.rimSize * this.renderer.getPixelRatio();
    this.outlineMat.uniforms.px.value.set(rimPx / cw, rimPx / ch);
    this.renderer.setRenderTarget(this.rt);
    this.renderer.render(this.scene, this.camera);
    this.renderer.setRenderTarget(null);
    this.renderer.render(this.postScene, this.postCam);

    // Update Floating Sleep Zzz & Key Chips
    const viewW = this.container.clientWidth || 420;
    const viewH = this.container.clientHeight || 360;
    this.zzzEl.style.fontSize = viewW * 0.063 + 'px';
    this.zzzEl.style.display = sleeping ? 'block' : 'none';
    if (sleeping) {
      this.headGroup.getWorldPosition(this.tmpHeadWorld);
      this.tmpHeadWorld.x += 0.5;
      this.tmpHeadWorld.y += 0.5;
      this.tmpHeadWorld.project(this.camera);
      this.zzzEl.style.left = ((this.tmpHeadWorld.x + 1) / 2) * viewW + 'px';
      this.zzzEl.style.top = ((1 - this.tmpHeadWorld.y) / 2) * viewH + 'px';
    }

    this.chips = this.chips.filter((chip) => {
      if (!chip.gone && !this.pressedKeys.has(chip.code) && now - chip.born > 300) chip.gone = now;
      const fade = chip.gone ? (now - chip.gone) / 240 : 0;
      if (fade >= 1) {
        chip.el.remove();
        return false;
      }
      this.tmpHeadWorld.set(chip.k.x, 0.75, chip.k.z).project(this.camera);
      chip.el.style.left = ((this.tmpHeadWorld.x + 1) / 2) * viewW + 'px';
      chip.el.style.top = ((1 - this.tmpHeadWorld.y) / 2) * viewH - fade * 8 + 'px';
      chip.el.style.opacity = String(Math.min(1, (now - chip.born) / 80) * (1 - fade));
      return true;
    });
  }

  dispose() {
    cancelAnimationFrame(this.rafId);
    this.chips.forEach((c) => c.el.remove());
    this.zzzEl.remove();
    this.rt.dispose();
    this.outlineMat.dispose();
    this.renderer.dispose();
  }
}

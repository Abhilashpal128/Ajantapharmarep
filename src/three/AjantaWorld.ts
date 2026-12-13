import * as THREE from 'three';

export interface ProjectedAnchor {
  x: number;
  y: number;
  visible: boolean;
}

export class AjantaWorld {
  private container: HTMLElement;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private clock = new THREE.Clock();
  private rafId = 0;

  // Camera smooth interpolation state
  private targetCameraPos = new THREE.Vector3(0, 16, 22);
  private targetLookAt = new THREE.Vector3(0, 1.2, 0);
  private currentLookAt = new THREE.Vector3(0, 1.2, 0);

  // Interactive user orbit / drag offset
  private dragOffsetYaw = 0;
  private dragOffsetPitch = 0;
  private targetYaw = 0;
  private targetPitch = 0;
  private isDragging = false;
  private lastPointer = { x: 0, y: 0 };

  // Named 3D anchors for projected HTML callout labels
  private anchors = new Map<string, THREE.Object3D>();

  // Animated groups / meshes
  private dnaGroup = new THREE.Group();
  private orbitAtoms: THREE.Mesh[] = [];
  private pipePulses: { mesh: THREE.Mesh; start: THREE.Vector3; end: THREE.Vector3; offset: number }[] = [];
  private flowPackets: { mesh: THREE.Mesh; curve: THREE.CatmullRomCurve3; offset: number; speed: number }[] = [];
  private tabletItems: { mesh: THREE.Group; t: number }[] = [];
  private robotArmBase = new THREE.Group();
  private robotUpperArm = new THREE.Group();
  private sterileCarousel = new THREE.Group();
  private uvSweepBeam!: THREE.Mesh;
  private qcLaserPlane!: THREE.Mesh;
  private qcBarrierArm = new THREE.Group();
  private qcStatusLight!: THREE.Mesh;
  private heartMesh!: THREE.Mesh;
  private eyeRingGroup = new THREE.Group();
  private globeGroup = new THREE.Group();
  private arcPackets: { mesh: THREE.Mesh; curve: THREE.QuadraticBezierCurve3; offset: number }[] = [];
  private cargoPlaneGroup = new THREE.Group();
  private truckGroup = new THREE.Group();
  private ambientParticles!: THREE.Points;

  // Interactive impulse state (e.g., user clicks "Approve" in iPhone)
  private impulseTimer = 0;
  private barrierOpenTarget = 0.65;

  private onFrameCallback?: (anchors: Record<string, ProjectedAnchor>) => void;

  constructor(
    container: HTMLElement,
    onFrame?: (anchors: Record<string, ProjectedAnchor>) => void
  ) {
    this.container = container;
    this.onFrameCallback = onFrame;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#dbe8f6');
    this.scene.fog = new THREE.Fog('#e3edf8', 34, 72);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 160);
    this.camera.position.copy(this.targetCameraPos);
    this.camera.lookAt(this.currentLookAt);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;

    container.appendChild(this.renderer.domElement);

    this.buildSkyDome();
    this.setupLighting();
    this.buildCampusEnvironment();
    this.buildBrandBillboardTotem();
    this.buildRDZone();
    this.buildAPIZone();
    this.buildFormulationZone();
    this.buildSterileOphthalmicZone();
    this.buildQualityGateZone();
    this.buildTherapeuticPlaza();
    this.buildGlobalSupplyZone();
    this.buildSupplyFlowConduits();
    this.buildParticles();

    this.bindEvents();
    this.animate();
  }

  public setCameraTarget(pos: [number, number, number], lookAt: [number, number, number]) {
    this.targetCameraPos.set(pos[0], pos[1], pos[2]);
    this.targetLookAt.set(lookAt[0], lookAt[1], lookAt[2]);
    this.targetYaw *= 0.25;
    this.targetPitch *= 0.25;
  }

  public triggerApproveImpulse() {
    this.impulseTimer = 2.6;
    this.barrierOpenTarget = 1.15;
  }

  /** Draws crisp Ajanta Pharma logo signage textures onto 3D surfaces */
  private createBrandSignTexture(
    title: string,
    subtitle: string,
    theme: 'navy' | 'white' = 'navy'
  ): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 384;
    const ctx = canvas.getContext('2d')!;

    // Background
    if (theme === 'navy') {
      const grad = ctx.createLinearGradient(0, 0, 1024, 384);
      grad.addColorStop(0, '#182254');
      grad.addColorStop(1, '#222D68');
      ctx.fillStyle = grad;
    } else {
      ctx.fillStyle = '#ffffff';
    }
    ctx.fillRect(0, 0, 1024, 384);

    // Top accent stripe
    ctx.fillStyle = '#0080CC';
    ctx.fillRect(0, 0, 1024, 14);
    ctx.fillStyle = '#FF6B35';
    ctx.fillRect(0, 0, 260, 14);

    // Brand emblem square
    ctx.fillStyle = theme === 'navy' ? '#ffffff' : '#222D68';
    ctx.beginPath();
    ctx.roundRect(56, 86, 150, 150, 34);
    ctx.fill();

    // Stylized orbital arc inside emblem
    ctx.strokeStyle = '#0080CC';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(146, 174, 52, Math.PI, Math.PI * 1.72);
    ctx.stroke();

    // Stylized 'A' mark inside emblem
    ctx.fillStyle = theme === 'navy' ? '#222D68' : '#ffffff';
    ctx.beginPath();
    ctx.moveTo(131, 114);
    ctx.lineTo(176, 204);
    ctx.lineTo(153, 204);
    ctx.lineTo(131, 158);
    ctx.lineTo(109, 204);
    ctx.lineTo(86, 204);
    ctx.closePath();
    ctx.fill();

    // Coral dot
    ctx.fillStyle = '#FF6B35';
    ctx.beginPath();
    ctx.arc(131, 194, 13, 0, Math.PI * 2);
    ctx.fill();

    // Wordmark "ajanta pharma"
    ctx.font = '800 84px "Plus Jakarta Sans", Inter, Arial, sans-serif';
    ctx.fillStyle = theme === 'navy' ? '#ffffff' : '#222D68';
    ctx.fillText('ajanta', 238, 166);
    const ajantaW = ctx.measureText('ajanta ').width;
    ctx.fillStyle = '#0080CC';
    ctx.fillText('pharma', 238 + ajantaW, 166);

    // Subtitle / facility label
    ctx.font = '700 38px "Plus Jakarta Sans", Inter, Arial, sans-serif';
    ctx.fillStyle = theme === 'navy' ? '#bae6fd' : '#475569';
    ctx.fillText(title, 238, 226);

    ctx.font = '600 28px "Plus Jakarta Sans", Inter, Arial, sans-serif';
    ctx.fillStyle = '#FF6B35';
    ctx.fillText(subtitle, 58, 320);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  private buildSkyDome() {
    const skyGeo = new THREE.SphereGeometry(90, 32, 24);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color('#bcd7f4') },
        bottomColor: { value: new THREE.Color('#f4f8fd') },
        offset: { value: 12 },
        exponent: { value: 0.7 },
      },
      vertexShader: `
        varying vec3 vWorldPosition;
        void main() {
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vWorldPosition = worldPosition.xyz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 bottomColor;
        uniform float offset;
        uniform float exponent;
        varying vec3 vWorldPosition;
        void main() {
          float h = normalize(vWorldPosition + offset).y;
          gl_FragColor = vec4(mix(bottomColor, topColor, max(pow(max(h, 0.0), exponent), 0.0)), 1.0);
        }
      `,
    });
    this.scene.add(new THREE.Mesh(skyGeo, skyMat));
  }

  private setupLighting() {
    const hemiLight = new THREE.HemisphereLight('#ffffff', '#94a3b8', 1.25);
    hemiLight.position.set(0, 26, 0);
    this.scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight('#fff9ee', 2.1);
    sunLight.position.set(17, 29, 19);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 75;
    const d = 23;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0005;
    this.scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight('#bae6fd', 0.75);
    fillLight.position.set(-18, 12, -14);
    this.scene.add(fillLight);
  }

  private createBox(
    w: number,
    h: number,
    d: number,
    color: string,
    options?: {
      metalness?: number;
      roughness?: number;
      transparent?: boolean;
      opacity?: number;
      emissive?: string;
      emissiveIntensity?: number;
    }
  ) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const mat = new THREE.MeshStandardMaterial({
      color,
      metalness: options?.metalness ?? 0.08,
      roughness: options?.roughness ?? 0.52,
      transparent: options?.transparent ?? false,
      opacity: options?.opacity ?? 1,
      emissive: options?.emissive ? new THREE.Color(options.emissive) : new THREE.Color('#000000'),
      emissiveIntensity: options?.emissiveIntensity ?? 0,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = !options?.transparent;
    mesh.receiveShadow = true;
    return mesh;
  }

  private buildCampusEnvironment() {
    // Crisp architectural base slab
    const base = this.createBox(40, 0.8, 30, '#eff4fa', { roughness: 0.82 });
    base.position.set(0, -0.42, 0);
    base.castShadow = false;
    this.scene.add(base);

    // Subtle campus border trim in Ajanta navy
    const borderTrim = this.createBox(40.3, 0.25, 30.3, '#222D68', { roughness: 0.4 });
    borderTrim.position.set(0, -0.7, 0);
    borderTrim.castShadow = false;
    this.scene.add(borderTrim);

    const gridHelper = new THREE.GridHelper(38, 38, '#cbd5e1', '#e0e7f1');
    gridHelper.position.y = 0.005;
    this.scene.add(gridHelper);

    // Main horizontal boulevard & cross road
    const roadMat = new THREE.MeshStandardMaterial({ color: '#2b3648', roughness: 0.82 });
    const mainRoad = new THREE.Mesh(new THREE.BoxGeometry(36, 0.04, 3.2), roadMat);
    mainRoad.position.set(0, 0.015, 5.2);
    mainRoad.receiveShadow = true;
    this.scene.add(mainRoad);

    const sideRoad = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.04, 18.5), roadMat);
    sideRoad.position.set(1.5, 0.015, -1.5);
    sideRoad.receiveShadow = true;
    this.scene.add(sideRoad);

    // Dashed white lane stripes
    const stripeMat = new THREE.MeshBasicMaterial({ color: '#f8fafc' });
    for (let x = -16; x <= 16; x += 2.2) {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.01, 0.14), stripeMat);
      stripe.position.set(x, 0.04, 5.2);
      this.scene.add(stripe);
    }

    // Green landscaped parks
    const lawnCoords: [number, number, number, number][] = [
      [-7.5, -0.5, 6.2, 3.2],
      [7.2, 8.8, 6.8, 2.8],
      [-12.2, 8.8, 5.5, 2.8],
      [12.0, -5.5, 5.2, 4.0],
    ];
    lawnCoords.forEach(([x, z, w, d]) => {
      const lawn = this.createBox(w, 0.06, d, '#86efac', { roughness: 0.9 });
      lawn.position.set(x, 0.02, z);
      lawn.castShadow = false;
      this.scene.add(lawn);
    });

    // Stylized low-poly trees with coral & emerald crowns
    const treePositions: [number, number, string, number][] = [
      [-10.5, -1.2, '#22c55e', 1.1],
      [-4.8, -0.6, '#FF6B35', 1.05],
      [-11.2, 3.2, '#16a34a', 0.95],
      [-3.2, 2.5, '#FF6B35', 0.85],
      [4.5, 8.5, '#22c55e', 1.05],
      [9.5, 8.6, '#FF6B35', 1.0],
      [11.8, -4.5, '#16a34a', 1.1],
      [12.8, -6.5, '#22c55e', 0.9],
      [-12.5, 8.5, '#FF6B35', 1.0],
      [-9.5, 9.2, '#22c55e', 0.9],
    ];

    treePositions.forEach(([x, z, crownColor, scale]) => {
      const tree = new THREE.Group();
      const trunk = this.createBox(0.22, 0.8, 0.22, '#78350f', { roughness: 0.9 });
      trunk.position.y = 0.4;
      tree.add(trunk);

      const crown = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.72, 1),
        new THREE.MeshStandardMaterial({
          color: crownColor,
          roughness: 0.72,
          flatShading: true,
        })
      );
      crown.position.y = 1.25;
      crown.castShadow = true;
      crown.receiveShadow = true;
      tree.add(crown);

      tree.position.set(x, 0, z);
      tree.scale.setScalar(scale);
      this.scene.add(tree);
    });
  }

  private buildBrandBillboardTotem() {
    // Sleek central Ajanta Pharma Brand Totem facing the boulevard
    const totemGroup = new THREE.Group();
    totemGroup.position.set(-2.5, 0, 1.4);

    const base = this.createBox(3.4, 0.35, 0.9, '#222D68', { metalness: 0.4 });
    base.position.y = 0.18;
    totemGroup.add(base);

    const frame = this.createBox(3.2, 1.45, 0.28, '#0f172a', { metalness: 0.5 });
    frame.position.y = 1.25;
    totemGroup.add(frame);

    const signTex = this.createBrandSignTexture(
      'SERVING GLOBAL HEALTHCARE',
      '34+ COUNTRIES  •  7 PLANTS  •  850+ SCIENTISTS',
      'navy'
    );
    const screenMat = new THREE.MeshBasicMaterial({ map: signTex });
    const frontScreen = new THREE.Mesh(new THREE.PlaneGeometry(3.02, 1.26), screenMat);
    frontScreen.position.set(0, 1.25, 0.15);
    totemGroup.add(frontScreen);

    const backScreen = new THREE.Mesh(new THREE.PlaneGeometry(3.02, 1.26), screenMat);
    backScreen.position.set(0, 1.25, -0.15);
    backScreen.rotation.y = Math.PI;
    totemGroup.add(backScreen);

    this.scene.add(totemGroup);
  }

  private buildRDZone() {
    const group = new THREE.Group();
    group.position.set(-7.5, 0, -4.5);

    const pad = this.createBox(7.4, 0.14, 6.4, '#dbeafe', { roughness: 0.7 });
    pad.position.y = 0.07;
    group.add(pad);

    // Main R&D glass building
    const core = this.createBox(4.5, 3.25, 3.3, '#ffffff', { roughness: 0.28 });
    core.position.set(-0.6, 1.72, -0.8);
    group.add(core);

    const glass = this.createBox(4.62, 2.2, 2.65, '#0080CC', {
      transparent: true,
      opacity: 0.42,
      metalness: 0.35,
      roughness: 0.1,
      emissive: '#0080CC',
      emissiveIntensity: 0.28,
    });
    glass.position.set(-0.6, 1.88, -0.8);
    group.add(glass);

    // Roof crown & solar array
    const roofTrim = this.createBox(4.8, 0.24, 3.55, '#222D68', { metalness: 0.4 });
    roofTrim.position.set(-0.6, 3.42, -0.8);
    group.add(roofTrim);

    // Rooftop Ajanta Pharma R&D Signboard
    const rdSignTex = this.createBrandSignTexture(
      'AJANTA RESEARCH CENTRE',
      'MUMBAI  •  100,000 SQ.FT.  •  850+ SCIENTISTS',
      'white'
    );
    const rdSign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.5, 1.25),
      new THREE.MeshBasicMaterial({ map: rdSignTex })
    );
    rdSign.position.set(-0.6, 4.18, 0.85);
    group.add(rdSign);

    const signBack = this.createBox(3.6, 1.35, 0.12, '#222D68');
    signBack.position.set(-0.6, 4.18, 0.78);
    group.add(signBack);

    for (let i = -1; i <= 1; i++) {
      const panel = this.createBox(1.1, 0.08, 1.35, '#1e3a8a', { metalness: 0.7, roughness: 0.2 });
      panel.position.set(-0.6 + i * 1.35, 3.65, -1.35);
      panel.rotation.x = 0.25;
      group.add(panel);
    }

    const rdLabAnchor = new THREE.Object3D();
    rdLabAnchor.position.set(-0.6, 4.95, -0.4);
    group.add(rdLabAnchor);
    this.anchors.set('rdLab', rdLabAnchor);

    // Courtyard Molecular DNA Helix Sculpture
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.18, 1.32, 0.35, 24),
      new THREE.MeshStandardMaterial({ color: '#222D68', roughness: 0.4 })
    );
    pedestal.position.set(1.9, 0.3, 1.3);
    pedestal.castShadow = true;
    group.add(pedestal);

    this.dnaGroup.position.set(1.9, 2.05, 1.3);
    const sphereGeo = new THREE.SphereGeometry(0.15, 14, 14);
    const matA = new THREE.MeshStandardMaterial({
      color: '#0080CC',
      emissive: '#0080CC',
      emissiveIntensity: 0.5,
      roughness: 0.2,
    });
    const matB = new THREE.MeshStandardMaterial({
      color: '#FF6B35',
      emissive: '#FF6B35',
      emissiveIntensity: 0.45,
      roughness: 0.2,
    });
    const rungMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.5 });

    for (let i = 0; i < 12; i++) {
      const angle = i * 0.6;
      const y = (i - 5.5) * 0.22;
      const r = 0.54;

      const s1 = new THREE.Mesh(sphereGeo, matA);
      s1.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
      this.dnaGroup.add(s1);

      const s2 = new THREE.Mesh(sphereGeo, matB);
      s2.position.set(Math.cos(angle + Math.PI) * r, y, Math.sin(angle + Math.PI) * r);
      this.dnaGroup.add(s2);

      const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, r * 2, 8), rungMat);
      rung.position.set(0, y, 0);
      rung.rotation.z = Math.PI / 2;
      rung.rotation.y = -angle;
      this.dnaGroup.add(rung);
    }

    for (let k = 0; k < 3; k++) {
      const atom = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 12, 12),
        new THREE.MeshStandardMaterial({
          color: '#38bdf8',
          emissive: '#38bdf8',
          emissiveIntensity: 0.95,
        })
      );
      this.orbitAtoms.push(atom);
      this.dnaGroup.add(atom);
    }
    group.add(this.dnaGroup);

    const helixAnchor = new THREE.Object3D();
    helixAnchor.position.set(1.9, 3.65, 1.3);
    group.add(helixAnchor);
    this.anchors.set('rdHelix', helixAnchor);

    this.scene.add(group);
  }

  private buildAPIZone() {
    const group = new THREE.Group();
    group.position.set(-1.5, 0, -5.5);

    const pad = this.createBox(5.6, 0.14, 5.2, '#e0f2fe', { roughness: 0.7 });
    pad.position.y = 0.07;
    group.add(pad);

    const steelMat = new THREE.MeshStandardMaterial({
      color: '#cbd5e1',
      metalness: 0.75,
      roughness: 0.22,
    });
    const ringMat = new THREE.MeshStandardMaterial({
      color: '#10b981',
      emissive: '#10b981',
      emissiveIntensity: 0.75,
    });

    const reactorOffsets = [-1.5, 0, 1.5];
    reactorOffsets.forEach((rx, idx) => {
      const rGroup = new THREE.Group();
      rGroup.position.set(rx, 0.14, -0.5);

      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 2.2 + idx * 0.2, 20), steelMat);
      tank.position.y = 1.1;
      tank.castShadow = true;
      tank.receiveShadow = true;
      rGroup.add(tank);

      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(0.55, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2),
        steelMat
      );
      dome.position.y = 2.2 + idx * 0.1;
      rGroup.add(dome);

      const glowRing = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.045, 10, 24), ringMat);
      glowRing.rotation.x = Math.PI / 2;
      glowRing.position.y = 1.65;
      rGroup.add(glowRing);

      group.add(rGroup);
    });

    const pipeMat = new THREE.MeshStandardMaterial({
      color: '#64748b',
      metalness: 0.65,
      roughness: 0.35,
    });
    const bridgePipe = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 7.0, 12), pipeMat);
    bridgePipe.rotation.z = Math.PI / 2;
    bridgePipe.position.set(2.0, 2.4, 0.8);
    group.add(bridgePipe);

    for (let i = 0; i < 4; i++) {
      const pulse = new THREE.Mesh(
        new THREE.SphereGeometry(0.17, 12, 12),
        new THREE.MeshStandardMaterial({
          color: '#0080CC',
          emissive: '#38bdf8',
          emissiveIntensity: 1.2,
        })
      );
      group.add(pulse);
      this.pipePulses.push({
        mesh: pulse,
        start: new THREE.Vector3(-1.4, 2.4, 0.8),
        end: new THREE.Vector3(5.4, 2.4, 0.8),
        offset: i * 0.25,
      });
    }

    const apiAnchor = new THREE.Object3D();
    apiAnchor.position.set(0, 3.4, -0.5);
    group.add(apiAnchor);
    this.anchors.set('apiReactor', apiAnchor);

    const pipeAnchor = new THREE.Object3D();
    pipeAnchor.position.set(2.4, 2.9, 0.8);
    group.add(pipeAnchor);
    this.anchors.set('apiPipes', pipeAnchor);

    this.scene.add(group);
  }

  private buildFormulationZone() {
    const group = new THREE.Group();
    group.position.set(5.5, 0, -2.5);

    const pad = this.createBox(7.2, 0.14, 5.8, '#e2e8f0', { roughness: 0.7 });
    pad.position.y = 0.07;
    group.add(pad);

    const backWall = this.createBox(6.6, 2.6, 0.25, '#ffffff', { roughness: 0.35 });
    backWall.position.set(0, 1.4, -2.4);
    group.add(backWall);

    const roofCanopy = this.createBox(6.6, 0.16, 3.8, '#bae6fd', {
      transparent: true,
      opacity: 0.42,
      metalness: 0.2,
      roughness: 0.1,
    });
    roofCanopy.position.set(0, 2.75, -0.6);
    group.add(roofCanopy);

    [
      [-3.1, -2.3],
      [3.1, -2.3],
      [-3.1, 1.1],
      [3.1, 1.1],
    ].forEach(([px, pz]) => {
      const col = this.createBox(0.22, 2.65, 0.22, '#222D68');
      col.position.set(px, 1.4, pz);
      group.add(col);
    });

    const beltBase = this.createBox(5.6, 0.55, 1.15, '#1e293b', { metalness: 0.4 });
    beltBase.position.set(0, 0.42, -0.4);
    group.add(beltBase);

    const beltTop = this.createBox(5.4, 0.08, 0.9, '#475569', { roughness: 0.8 });
    beltTop.position.set(0, 0.73, -0.4);
    group.add(beltTop);

    // Glossy two-tone capsules moving along belt
    const pillColors = ['#0080CC', '#FF6B35', '#10b981', '#222D68'];
    for (let i = 0; i < 8; i++) {
      const capGroup = new THREE.Group();
      const halfA = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.12, 0.16, 6, 12),
        new THREE.MeshStandardMaterial({
          color: pillColors[i % pillColors.length],
          roughness: 0.2,
          metalness: 0.1,
        })
      );
      halfA.rotation.z = Math.PI / 2;
      capGroup.add(halfA);
      capGroup.position.set(-2.4 + i * 0.7, 0.93, -0.4);
      group.add(capGroup);
      this.tabletItems.push({ mesh: capGroup, t: i / 8 });
    }

    this.robotArmBase.position.set(-0.2, 0.14, 0.9);
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.5, 0.65, 16),
      new THREE.MeshStandardMaterial({ color: '#222D68', metalness: 0.5 })
    );
    pedestal.position.y = 0.32;
    pedestal.castShadow = true;
    this.robotArmBase.add(pedestal);

    const arm1 = this.createBox(0.24, 1.35, 0.24, '#FF6B35', { metalness: 0.35 });
    arm1.position.y = 1.2;
    this.robotArmBase.add(arm1);

    this.robotUpperArm.position.set(0, 1.85, 0);
    const arm2 = this.createBox(0.2, 0.2, 1.35, '#fb923c', { metalness: 0.35 });
    arm2.position.set(0, 0, -0.58);
    this.robotUpperArm.add(arm2);

    const gripper = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.18, 0.25, 12),
      new THREE.MeshStandardMaterial({ color: '#0080CC', emissive: '#0080CC', emissiveIntensity: 0.5 })
    );
    gripper.position.set(0, -0.2, -1.2);
    this.robotUpperArm.add(gripper);

    this.robotArmBase.add(this.robotUpperArm);
    group.add(this.robotArmBase);

    const robotAnchor = new THREE.Object3D();
    robotAnchor.position.set(-0.2, 2.7, 0.5);
    group.add(robotAnchor);
    this.anchors.set('conveyorRobot', robotAnchor);

    const streamAnchor = new THREE.Object3D();
    streamAnchor.position.set(1.8, 1.6, -0.4);
    group.add(streamAnchor);
    this.anchors.set('tabletStream', streamAnchor);

    this.scene.add(group);
  }

  private buildSterileOphthalmicZone() {
    const group = new THREE.Group();
    group.position.set(7.2, 0, 3.8);

    const pad = this.createBox(5.2, 0.14, 4.6, '#ecfeff', { roughness: 0.7 });
    pad.position.y = 0.07;
    group.add(pad);

    const domeBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 1.85, 0.35, 24),
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.3 })
    );
    domeBase.position.y = 0.32;
    domeBase.receiveShadow = true;
    group.add(domeBase);

    const glassWall = new THREE.Mesh(
      new THREE.CylinderGeometry(1.68, 1.68, 1.75, 24, 1, true),
      new THREE.MeshStandardMaterial({
        color: '#a5f3fc',
        transparent: true,
        opacity: 0.32,
        side: THREE.DoubleSide,
        roughness: 0.1,
      })
    );
    glassWall.position.y = 1.35;
    group.add(glassWall);

    const topCap = new THREE.Mesh(
      new THREE.CylinderGeometry(1.78, 1.78, 0.2, 24),
      new THREE.MeshStandardMaterial({ color: '#222D68', metalness: 0.45 })
    );
    topCap.position.y = 2.28;
    group.add(topCap);

    this.sterileCarousel.position.y = 0.55;
    const bottleCount = 8;
    for (let i = 0; i < bottleCount; i++) {
      const a = (i / bottleCount) * Math.PI * 2;
      const r = 1.05;
      const bGroup = new THREE.Group();

      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.15, 0.48, 12),
        new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.25 })
      );
      body.position.y = 0.24;
      bGroup.add(body);

      const cap = new THREE.Mesh(
        new THREE.ConeGeometry(0.11, 0.24, 12),
        new THREE.MeshStandardMaterial({ color: '#0080CC', roughness: 0.3 })
      );
      cap.position.y = 0.58;
      bGroup.add(cap);

      bGroup.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      this.sterileCarousel.add(bGroup);
    }
    group.add(this.sterileCarousel);

    this.uvSweepBeam = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 1.4, 0.08),
      new THREE.MeshBasicMaterial({
        color: '#22d3ee',
        transparent: true,
        opacity: 0.35,
      })
    );
    this.uvSweepBeam.position.set(0.6, 1.2, 0);
    group.add(this.uvSweepBeam);

    const domeAnchor = new THREE.Object3D();
    domeAnchor.position.set(0, 2.8, 0);
    group.add(domeAnchor);
    this.anchors.set('sterileDome', domeAnchor);

    const trayAnchor = new THREE.Object3D();
    trayAnchor.position.set(1.2, 1.4, 1.1);
    group.add(trayAnchor);
    this.anchors.set('eyeDropTray', trayAnchor);

    this.scene.add(group);
  }

  private buildQualityGateZone() {
    const group = new THREE.Group();
    group.position.set(0.0, 0, 5.2);

    const leftPost = this.createBox(0.45, 2.9, 0.85, '#ffffff', { roughness: 0.3 });
    leftPost.position.set(-1.9, 1.45, 0);
    group.add(leftPost);

    const rightPost = this.createBox(0.45, 2.9, 0.85, '#ffffff', { roughness: 0.3 });
    rightPost.position.set(1.9, 1.45, 0);
    group.add(rightPost);

    const headerBeam = this.createBox(4.6, 0.95, 1.0, '#222D68', { metalness: 0.35 });
    headerBeam.position.set(0, 3.05, 0);
    group.add(headerBeam);

    // Branded QA Gantry Signboard
    const qaTex = this.createBrandSignTexture(
      'US FDA & WHO-GMP QA GATE',
      'PAITHAN  •  DAHEJ  •  SERIALIZED RELEASE',
      'navy'
    );
    const qaFront = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 0.85),
      new THREE.MeshBasicMaterial({ map: qaTex })
    );
    qaFront.position.set(0, 3.05, 0.52);
    group.add(qaFront);

    this.qcStatusLight = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.14, 1.06),
      new THREE.MeshStandardMaterial({
        color: '#10b981',
        emissive: '#10b981',
        emissiveIntensity: 0.85,
      })
    );
    this.qcStatusLight.position.set(0, 3.55, 0);
    group.add(this.qcStatusLight);

    this.qcLaserPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 2.3),
      new THREE.MeshBasicMaterial({
        color: '#34d399',
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
      })
    );
    this.qcLaserPlane.position.set(0, 1.35, 0);
    group.add(this.qcLaserPlane);

    this.qcBarrierArm.position.set(-1.6, 0.9, 1.35);
    const arm = this.createBox(3.1, 0.1, 0.1, '#FF6B35');
    arm.position.set(1.55, 0, 0);
    this.qcBarrierArm.add(arm);
    this.qcBarrierArm.rotation.z = this.barrierOpenTarget;
    group.add(this.qcBarrierArm);

    const gantryAnchor = new THREE.Object3D();
    gantryAnchor.position.set(0, 3.9, 0);
    group.add(gantryAnchor);
    this.anchors.set('qcGantry', gantryAnchor);

    const gateAnchor = new THREE.Object3D();
    gateAnchor.position.set(1.5, 1.8, 1.35);
    group.add(gateAnchor);
    this.anchors.set('qcGate', gateAnchor);

    this.scene.add(group);
  }

  private buildTherapeuticPlaza() {
    const group = new THREE.Group();
    group.position.set(-6.8, 0, 4.2);

    const pad = this.createBox(5.6, 0.14, 4.6, '#f1f5f9', { roughness: 0.7 });
    pad.position.y = 0.07;
    group.add(pad);

    const p1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 0.95, 0.4, 20),
      new THREE.MeshStandardMaterial({ color: '#222D68' })
    );
    p1.position.set(-1.2, 0.28, 0);
    group.add(p1);

    this.heartMesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.68, 1),
      new THREE.MeshStandardMaterial({
        color: '#FF6B35',
        emissive: '#ea580c',
        emissiveIntensity: 0.45,
        roughness: 0.2,
      })
    );
    this.heartMesh.position.set(-1.2, 1.55, 0);
    this.heartMesh.castShadow = true;
    group.add(this.heartMesh);

    const p2 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 0.95, 0.4, 20),
      new THREE.MeshStandardMaterial({ color: '#222D68' })
    );
    p2.position.set(1.3, 0.28, 0.2);
    group.add(p2);

    this.eyeRingGroup.position.set(1.3, 1.65, 0.2);
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.62, 0.09, 12, 28),
      new THREE.MeshStandardMaterial({
        color: '#0080CC',
        emissive: '#0080CC',
        emissiveIntensity: 0.45,
      })
    );
    this.eyeRingGroup.add(outerRing);

    const pupil = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 16, 16),
      new THREE.MeshStandardMaterial({
        color: '#222D68',
        metalness: 0.5,
        roughness: 0.1,
      })
    );
    this.eyeRingGroup.add(pupil);
    group.add(this.eyeRingGroup);

    const heartAnchor = new THREE.Object3D();
    heartAnchor.position.set(-1.2, 2.55, 0);
    group.add(heartAnchor);
    this.anchors.set('heartPillar', heartAnchor);

    const eyeAnchor = new THREE.Object3D();
    eyeAnchor.position.set(1.3, 2.6, 0.2);
    group.add(eyeAnchor);
    this.anchors.set('eyePillar', eyeAnchor);

    this.scene.add(group);
  }

  private buildGlobalSupplyZone() {
    const group = new THREE.Group();
    group.position.set(1.2, 0, 8.2);

    const hubBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.7, 1.95, 0.35, 28),
      new THREE.MeshStandardMaterial({ color: '#222D68', metalness: 0.35 })
    );
    hubBase.position.set(0, 0.2, 0.8);
    hubBase.receiveShadow = true;
    group.add(hubBase);

    // Stylized Earth Globe + Global Flight Arcs
    this.globeGroup.position.set(0, 1.85, 0.8);

    const globeMesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.18, 2),
      new THREE.MeshStandardMaterial({
        color: '#0080CC',
        emissive: '#0369a1',
        emissiveIntensity: 0.25,
        roughness: 0.35,
        flatShading: true,
      })
    );
    globeMesh.castShadow = true;
    this.globeGroup.add(globeMesh);

    // Stylized continents / land accents
    const landMat = new THREE.MeshStandardMaterial({ color: '#34d399', roughness: 0.6, flatShading: true });
    [
      [0.45, 0.5, 0.92, 0.38],
      [-0.65, 0.35, 0.8, 0.32],
      [0.15, -0.35, 1.02, 0.28],
      [-0.35, 0.72, -0.78, 0.35],
    ].forEach(([lx, ly, lz, s]) => {
      const patch = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), landMat);
      patch.position.set(lx, ly, lz);
      this.globeGroup.add(patch);
    });

    // Global trade flight arcs with glowing animated packets
    const arcTargets: [THREE.Vector3, THREE.Vector3][] = [
      [new THREE.Vector3(0.7, 0.4, 0.8), new THREE.Vector3(-0.85, 0.75, 0.55)],
      [new THREE.Vector3(0.7, 0.4, 0.8), new THREE.Vector3(0.15, -0.5, 1.05)],
      [new THREE.Vector3(0.7, 0.4, 0.8), new THREE.Vector3(0.95, 0.3, -0.6)],
    ];

    arcTargets.forEach(([start, end], idx) => {
      const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(1.95);
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 24, 0.025, 8, false),
        new THREE.MeshBasicMaterial({ color: '#FF6B35', transparent: true, opacity: 0.8 })
      );
      this.globeGroup.add(tube);

      const packet = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 10, 10),
        new THREE.MeshBasicMaterial({ color: '#ffffff' })
      );
      this.globeGroup.add(packet);
      this.arcPackets.push({ mesh: packet, curve, offset: idx * 0.33 });
    });

    group.add(this.globeGroup);

    const globeAnchor = new THREE.Object3D();
    globeAnchor.position.set(0, 3.45, 0.8);
    group.add(globeAnchor);
    this.anchors.set('globeHub', globeAnchor);

    // Stylized Cargo Jet orbiting above
    const fuselage = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.16, 0.85, 6, 12),
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.2 })
    );
    fuselage.rotation.z = Math.PI / 2;
    this.cargoPlaneGroup.add(fuselage);

    const wing = this.createBox(0.35, 0.04, 1.48, '#0080CC');
    this.cargoPlaneGroup.add(wing);

    const tail = this.createBox(0.22, 0.32, 0.05, '#FF6B35');
    tail.position.set(-0.42, 0.18, 0);
    this.cargoPlaneGroup.add(tail);

    this.cargoPlaneGroup.position.set(0, 5.2, 0);
    this.scene.add(this.cargoPlaneGroup);

    // Cold-Chain Delivery Truck with Ajanta Pharma side branding
    const cab = this.createBox(0.75, 0.68, 0.72, '#222D68');
    cab.position.set(0.7, 0.46, 0);
    this.truckGroup.add(cab);

    const trailer = this.createBox(1.75, 0.92, 0.8, '#ffffff');
    trailer.position.set(-0.55, 0.58, 0);
    this.truckGroup.add(trailer);

    const truckTex = this.createBrandSignTexture('COLD-CHAIN LOGISTICS', '34+ COUNTRIES', 'white');
    const truckMat = new THREE.MeshBasicMaterial({ map: truckTex });
    const truckSideA = new THREE.Mesh(new THREE.PlaneGeometry(1.62, 0.72), truckMat);
    truckSideA.position.set(-0.55, 0.6, 0.41);
    this.truckGroup.add(truckSideA);

    const truckSideB = new THREE.Mesh(new THREE.PlaneGeometry(1.62, 0.72), truckMat);
    truckSideB.position.set(-0.55, 0.6, -0.41);
    truckSideB.rotation.y = Math.PI;
    this.truckGroup.add(truckSideB);

    const wheelGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.86, 12);
    const wheelMat = new THREE.MeshStandardMaterial({ color: '#1e293b' });
    [-0.95, -0.2, 0.65].forEach((wx) => {
      const wheel = new THREE.Mesh(wheelGeo, wheelMat);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(wx, 0.16, 0);
      this.truckGroup.add(wheel);
    });

    this.truckGroup.position.set(-8, 0.03, 5.2);
    this.scene.add(this.truckGroup);

    const truckAnchor = new THREE.Object3D();
    truckAnchor.position.set(0, 1.55, 0);
    this.truckGroup.add(truckAnchor);
    this.anchors.set('cargoTruck', truckAnchor);

    this.scene.add(group);
  }

  /** Glowing campus pathway conduits connecting R&D -> API -> Formulation -> Sterile -> QA -> Globe */
  private buildSupplyFlowConduits() {
    const waypoints = [
      new THREE.Vector3(-5.6, 0.08, -3.2),
      new THREE.Vector3(-1.5, 0.08, -4.5),
      new THREE.Vector3(5.2, 0.08, -2.5),
      new THREE.Vector3(7.2, 0.08, 2.5),
      new THREE.Vector3(2.2, 0.08, 5.2),
      new THREE.Vector3(1.2, 0.08, 7.2),
    ];
    const curve = new THREE.CatmullRomCurve3(waypoints);
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 64, 0.055, 8, false),
      new THREE.MeshBasicMaterial({
        color: '#0080CC',
        transparent: true,
        opacity: 0.35,
      })
    );
    this.scene.add(tube);

    for (let i = 0; i < 6; i++) {
      const bead = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 10, 10),
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? '#38bdf8' : '#FF6B35' })
      );
      this.scene.add(bead);
      this.flowPackets.push({
        mesh: bead,
        curve,
        offset: i / 6,
        speed: 0.09,
      });
    }
  }

  private buildParticles() {
    const count = 150;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 34;
      positions[i * 3 + 1] = Math.random() * 8.5 + 0.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 26;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: '#0080CC',
      size: 0.11,
      transparent: true,
      opacity: 0.45,
    });
    this.ambientParticles = new THREE.Points(geo, mat);
    this.scene.add(this.ambientParticles);
  }

  private bindEvents() {
    const dom = this.renderer.domElement;

    const onPointerDown = (e: PointerEvent) => {
      this.isDragging = true;
      this.lastPointer = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!this.isDragging) return;
      const dx = e.clientX - this.lastPointer.x;
      const dy = e.clientY - this.lastPointer.y;
      this.lastPointer = { x: e.clientX, y: e.clientY };
      this.targetYaw = THREE.MathUtils.clamp(this.targetYaw - dx * 0.0045, -0.75, 0.75);
      this.targetPitch = THREE.MathUtils.clamp(this.targetPitch + dy * 0.003, -0.35, 0.35);
    };

    const onPointerUp = () => {
      this.isDragging = false;
    };

    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      const w = this.container.clientWidth || window.innerWidth;
      const h = this.container.clientHeight || window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    this.cleanupEvents = () => {
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
    };
  }

  private cleanupEvents = () => {};

  private animate = () => {
    this.rafId = requestAnimationFrame(this.animate);
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;

    this.dnaGroup.rotation.y = elapsed * 0.75;
    this.orbitAtoms.forEach((atom, idx) => {
      const angle = elapsed * 1.8 + idx * ((Math.PI * 2) / 3);
      atom.position.set(
        Math.cos(angle) * 0.95,
        Math.sin(elapsed * 2 + idx) * 0.65,
        Math.sin(angle) * 0.95
      );
    });

    this.pipePulses.forEach((p) => {
      const progress = (elapsed * 0.38 + p.offset) % 1;
      p.mesh.position.lerpVectors(p.start, p.end, progress);
    });

    this.flowPackets.forEach((fp) => {
      const t = (elapsed * fp.speed + fp.offset) % 1;
      fp.curve.getPointAt(t, fp.mesh.position);
    });

    this.tabletItems.forEach((item) => {
      item.t = (item.t + dt * 0.14) % 1;
      item.mesh.position.x = THREE.MathUtils.lerp(-2.5, 2.5, item.t);
      item.mesh.rotation.y += dt * 1.4;
    });
    this.robotArmBase.rotation.y = Math.sin(elapsed * 1.3) * 0.55;
    this.robotUpperArm.rotation.x = Math.sin(elapsed * 2.6) * 0.18;

    this.sterileCarousel.rotation.y = elapsed * 0.55;
    this.uvSweepBeam.rotation.y = elapsed * 1.6;

    this.qcLaserPlane.position.z = Math.sin(elapsed * 2.8) * 0.35;
    if (this.impulseTimer > 0) {
      this.impulseTimer -= dt;
      const pulse = 1.2 + Math.sin(elapsed * 16) * 0.5;
      (this.qcStatusLight.material as THREE.MeshStandardMaterial).emissiveIntensity = pulse;
      this.qcBarrierArm.rotation.z = THREE.MathUtils.lerp(this.qcBarrierArm.rotation.z, 1.22, dt * 6);
    } else {
      (this.qcStatusLight.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.8;
      this.qcBarrierArm.rotation.z = THREE.MathUtils.lerp(this.qcBarrierArm.rotation.z, 0.65, dt * 3);
    }

    const heartScale = 1 + Math.sin(elapsed * 3.8) * 0.08;
    this.heartMesh.scale.setScalar(heartScale);
    this.heartMesh.rotation.y = elapsed * 0.6;
    this.eyeRingGroup.rotation.y = elapsed * 0.9;
    this.eyeRingGroup.rotation.x = Math.sin(elapsed * 1.2) * 0.15;

    this.globeGroup.rotation.y = elapsed * 0.28;
    this.arcPackets.forEach((ap) => {
      const t = (elapsed * 0.45 + ap.offset) % 1;
      ap.curve.getPointAt(t, ap.mesh.position);
    });

    const planeAngle = elapsed * 0.45;
    this.cargoPlaneGroup.position.set(
      Math.cos(planeAngle) * 11.5,
      5.4 + Math.sin(elapsed * 1.4) * 0.35,
      Math.sin(planeAngle) * 7.5
    );
    this.cargoPlaneGroup.rotation.y = -planeAngle + Math.PI / 2;
    this.cargoPlaneGroup.rotation.x = 0.14;

    const truckT = (elapsed * 0.085) % 1;
    this.truckGroup.position.x = THREE.MathUtils.lerp(-14, 14, truckT);

    this.ambientParticles.rotation.y = elapsed * 0.025;

    // Smooth camera transition + subtle cinematic drone breathing
    this.dragOffsetYaw = THREE.MathUtils.lerp(this.dragOffsetYaw, this.targetYaw, dt * 5);
    this.dragOffsetPitch = THREE.MathUtils.lerp(this.dragOffsetPitch, this.targetPitch, dt * 5);
    this.currentLookAt.lerp(this.targetLookAt, dt * 3.2);

    const cinematicOrbit = Math.sin(elapsed * 0.35) * 0.065;
    const offsetVec = this.targetCameraPos.clone().sub(this.targetLookAt);
    offsetVec.applyAxisAngle(new THREE.Vector3(0, 1, 0), this.dragOffsetYaw + cinematicOrbit);
    const rightAxis = new THREE.Vector3().crossVectors(offsetVec, new THREE.Vector3(0, 1, 0)).normalize();
    offsetVec.applyAxisAngle(rightAxis, this.dragOffsetPitch);

    const desiredPos = this.currentLookAt.clone().add(offsetVec);
    this.camera.position.lerp(desiredPos, dt * 3.2);
    this.camera.lookAt(this.currentLookAt);

    this.renderer.render(this.scene, this.camera);

    if (this.onFrameCallback) {
      const width = this.container.clientWidth || window.innerWidth;
      const height = this.container.clientHeight || window.innerHeight;
      const projected: Record<string, ProjectedAnchor> = {};
      const tmp = new THREE.Vector3();

      this.anchors.forEach((obj, key) => {
        obj.getWorldPosition(tmp);
        tmp.project(this.camera);
        const visible = tmp.z < 1 && tmp.z > -1;
        projected[key] = {
          x: (tmp.x * 0.5 + 0.5) * width,
          y: (-tmp.y * 0.5 + 0.5) * height,
          visible,
        };
      });

      this.onFrameCallback(projected);
    }
  };

  public dispose() {
    cancelAnimationFrame(this.rafId);
    this.cleanupEvents();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}

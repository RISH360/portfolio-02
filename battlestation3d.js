/**
 * BATTLESTATION 3D // REAL-TIME WEBGL THREE.JS PROCEDURAL ROOM & CHARACTER
 * 10-Year Graphic Designer & UI/UX Designer Studio
 * Fully 3D Rendered - No Static Background Image!
 */

class Battlestation3DScene {
  constructor(canvasContainer) {
    this.container = canvasContainer;
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    // Three.js Core
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.clock = new THREE.Clock();
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();

    // 3D Objects & Hierarchy References
    this.roomGroup = new THREE.Group();

    // Chair Rig
    this.chairGroup = new THREE.Group();
    this.chairSwivelGroup = new THREE.Group();

    // Character Rig & Limbs
    this.boyGroup = new THREE.Group();
    this.pelvisGroup = new THREE.Group();
    this.waistGroup = new THREE.Group();
    this.torsoGroup = new THREE.Group();
    this.headGroup = new THREE.Group();
    this.glassesMesh = null;

    // Left Arm (Keyboard typing & reaching for books)
    this.leftShoulderGroup = new THREE.Group();
    this.leftUpperArm = null;
    this.leftElbowGroup = new THREE.Group();
    this.leftForearm = null;
    this.leftWristGroup = new THREE.Group();
    this.leftHandMesh = null;
    this.leftFingers = [];

    // Right Arm (Mouse navigation & clicking)
    this.rightShoulderGroup = new THREE.Group();
    this.rightUpperArm = null;
    this.rightElbowGroup = new THREE.Group();
    this.rightForearm = null;
    this.rightWristGroup = new THREE.Group();
    this.rightHandMesh = null;
    this.rightIndexFinger = null;

    // Peripherals
    this.mouseMesh = null;
    this.keyMatrixMesh = null;

    // Interactive 3D Meshes
    this.projectBooks = [];
    this.monitorScreenMesh = null;
    this.monitorCanvas = null;
    this.monitorTexture = null;
    this.pcFans = [];
    this.fanSpeed = 0.08;
    this.posters = [];
    this.neonSigns = [];

    // Lighting
    this.lights = {};

    // Camera preset targets
    this.cameraPresets = {
      overview: { pos: new THREE.Vector3(0, 4.8, 8.8), target: new THREE.Vector3(0, 3.5, -1.0) },
      monitor: { pos: new THREE.Vector3(0, 3.8, 0.4), target: new THREE.Vector3(0, 3.8, -2.5) },
      projects: { pos: new THREE.Vector3(-3.8, 3.8, 2.0), target: new THREE.Vector3(-5.2, 2.4, -2.0) },
      cpu: { pos: new THREE.Vector3(2.6, 3.6, 1.8), target: new THREE.Vector3(3.2, 3.6, -2.2) },
      art: { pos: new THREE.Vector3(0, 6.0, 4.2), target: new THREE.Vector3(0, 6.5, -4.9) },
      "cert-1": { pos: new THREE.Vector3(-9.45, 6.72, -1.85), target: new THREE.Vector3(-9.45, 6.72, -4.91) },
      "cert-2": { pos: new THREE.Vector3(-8.15, 6.72, -1.85), target: new THREE.Vector3(-8.15, 6.72, -4.91) },
      "cert-3": { pos: new THREE.Vector3(-6.85, 6.72, -1.85), target: new THREE.Vector3(-6.85, 6.72, -4.91) }
    };
    this.currentCameraTarget = this.cameraPresets.overview.target.clone();

    // Reaching & Live Animation States
    this.isReaching = false;
    this.targetGazeX = 0;
    this.targetGazeY = 0;
    this.currentGazeX = 0;
    this.currentGazeY = 0;
    this.gazeTimer = 0;
    this.workPhase = "typing"; // "typing", "mouse", "thinking"
    this.phaseTimer = 0;

    // Enhanced realism state
    this.blinkTimer = 0;
    this.nextBlinkAt = 3.2;
    this.isBlinking = false;
    this.blinkProgress = 0;
    this.eyeLidMeshes = [];
    this.shoulderBobPhase = 0;
    this.bodyWeightSide = 0; // -1=lean left, 0=center, 1=lean right
    this.bodyWeightTimer = 0;
    this.nextWeightShiftAt = 5.0;
    this.footTapTimer = 0;
    this.footTapSide = 0;
    this.leftFootMesh = null;
    this.rightFootMesh = null;
    this.leftShoulderBob = 0;
    this.rightShoulderBob = 0;
    this.neckStretchY = 0;
    this.targetNeckStretchY = 0;
    this.headTiltZ = 0;
    this.targetHeadTiltZ = 0;
    this.headTiltTimer = 0;
    this.nextHeadTiltAt = 4.5;
    this.thinkingPause = false;
    this.thinkingPauseDuration = 0;
    this.thinkingPauseTimer = 0;
    this.keyboardLedColors = [0xa855f7, 0x06b6d4, 0xec4899, 0x10b981, 0xfbbf24];
    this.keyboardLedIdx = 0;
    this.keyboardLedTimer = 0;
    this.dustParticles = [];
    this.particles = null;
    this.particlePositions = null;
    this.particleVelocities = [];
    this.deskReflectionMesh = null;
    this.monitorScanlineOffset = 0;
    this.activeApp = "portfolio";
    this.appCycleTimer = 0;
    this.forcedAppTransition = null;
    this.cameraBreathX = 0;
    this.cameraBreathY = 0;
    this.ambientSineA = Math.random() * Math.PI * 2;
    this.ambientSineB = Math.random() * Math.PI * 2;
    this.ambientSineC = Math.random() * Math.PI * 2;

    this.init();
  }

  init() {
    // 1. Scene Setup
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x06050b);
    this.scene.fog = new THREE.FogExp2(0x0a0614, 0.035);

    // 2. Camera Setup (adaptive FOV so full studio fits on mobile & desktop)
    const initAspect = this.width / Math.max(1, this.height);
    const initFov = initAspect < 1.3 ? Math.min(78, 48 / Math.max(initAspect * 0.88, 0.55)) : 48;
    this.camera = new THREE.PerspectiveCamera(initFov, initAspect, 0.1, 100);
    this.camera.position.copy(this.cameraPresets.overview.pos);
    this.camera.lookAt(this.currentCameraTarget);

    // 3. Renderer Setup
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.container.appendChild(this.renderer.domElement);

    // 4. Build Procedural 3D Battlestation Environment
    this.buildLights();
    this.buildRoomArchitecture();
    this.buildWallDecorAndNeon();
    this.buildLeftSideTableAndBooks();
    this.buildCenterDeskAndPeripherals();
    this.buildRightPcTower();
    this.buildGamingChair();
    this.buildAnimated3DBoy();
    this.buildDustParticles();
    this.buildDeskSurfaceReflection();
    this.buildExtraRoomDetails();
    this.buildRightStudioCornerRef();
    this.buildStudioCat();

    this.scene.add(this.roomGroup);

    // 5. Events
    window.addEventListener("resize", () => this.onWindowResize());
    window.addEventListener("mousemove", (e) => this.onMouseMove(e));

    // 6. Start Loop
    this.animate();
  }

  // ==========================================================================
  // LIGHTING SETUP (Atmospheric Studio Purple/Magenta Glow)
  // ==========================================================================
  buildLights() {
    // Subtle Ambient
    const ambient = new THREE.AmbientLight(0x2a1645, 0.9);
    this.scene.add(ambient);
    this.lights.ambient = ambient;

    // Soft Ceiling Key Light
    const ceilingKey = new THREE.DirectionalLight(0xd8b4fe, 0.85);
    ceilingKey.position.set(0, 10, 4);
    ceilingKey.castShadow = true;
    ceilingKey.shadow.mapSize.width = 2048;
    ceilingKey.shadow.mapSize.height = 2048;
    ceilingKey.shadow.bias = -0.0005;
    this.scene.add(ceilingKey);
    this.lights.ceilingKey = ceilingKey;

    // Intense Purple LED Backlight behind Desk against the Wall
    const deskLedGlow = new THREE.PointLight(0xa855f7, 4.5, 9, 1.4);
    deskLedGlow.position.set(0, 3.2, -3.8);
    this.scene.add(deskLedGlow);
    this.lights.deskLedGlow = deskLedGlow;

    // Left Neon Sign Light (Cyan Glow)
    const leftNeonLight = new THREE.PointLight(0x06b6d4, 3.2, 10, 1.5);
    leftNeonLight.position.set(-5.5, 7.8, -4.2);
    this.scene.add(leftNeonLight);
    this.lights.leftNeonLight = leftNeonLight;

    // Right Neon Sign Light (Neon Pink / Magenta)
    const rightNeonLight = new THREE.PointLight(0xec4899, 3.4, 10, 1.5);
    rightNeonLight.position.set(5.5, 7.8, -4.2);
    this.scene.add(rightNeonLight);
    this.lights.rightNeonLight = rightNeonLight;

    // Monitor Screen Glow casting light onto keyboard and boy
    const monitorLight = new THREE.PointLight(0x93c5fd, 2.2, 5, 1.6);
    monitorLight.position.set(0, 3.8, -1.8);
    this.scene.add(monitorLight);
    this.lights.monitorLight = monitorLight;

    // PC RGB Front Light
    const pcLight = new THREE.PointLight(0xa855f7, 2.0, 4.5, 1.8);
    pcLight.position.set(3.2, 3.6, -1.2);
    this.scene.add(pcLight);
    this.lights.pcLight = pcLight;
  }

  // ==========================================================================
  // ROOM ARCHITECTURE (Floor, Back Wall & Side Walls)
  // ==========================================================================
  buildRoomArchitecture() {
    // Floor: Dark Studio Parquet with soft reflectivity
    const floorGeo = new THREE.PlaneGeometry(26, 20);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x11121a,
      roughness: 0.35,
      metalness: 0.25
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.roomGroup.add(floor);

    // Back Wall: Studio Accent Wall
    const wallGeo = new THREE.PlaneGeometry(26, 14);
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0x161324,
      roughness: 0.75,
      metalness: 0.1
    });
    const backWall = new THREE.Mesh(wallGeo, wallMat);
    backWall.position.set(0, 7, -5.0);
    backWall.receiveShadow = true;
    this.roomGroup.add(backWall);

    // Left Wall
    const leftWallGeo = new THREE.PlaneGeometry(20, 14);
    const leftWallMat = new THREE.MeshStandardMaterial({ color: 0x120f1e, roughness: 0.8 });
    const leftWall = new THREE.Mesh(leftWallGeo, leftWallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-13, 7, 5);
    leftWall.receiveShadow = true;
    this.roomGroup.add(leftWall);

    // Right Wall
    const rightWall = new THREE.Mesh(leftWallGeo, leftWallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(13, 7, 5);
    rightWall.receiveShadow = true;
    this.roomGroup.add(rightWall);

    // Baseboard Trims
    const trimGeo = new THREE.BoxGeometry(26, 0.3, 0.15);
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x08080f, roughness: 0.5 });
    const baseboard = new THREE.Mesh(trimGeo, trimMat);
    baseboard.position.set(0, 0.15, -4.92);
    this.roomGroup.add(baseboard);
  }

  // ==========================================================================
  // WALL ART: HIGH-RESOLUTION POSTER CANVASES (GRAPHIC DESIGNER, UI/UX, MOTION)
  // ==========================================================================
  createGraphicDesignerPosterTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1536;
    const ctx = canvas.getContext("2d");

    // Deep studio carbon background
    const bgGrad = ctx.createLinearGradient(0, 0, 0, 1536);
    bgGrad.addColorStop(0, "#080712");
    bgGrad.addColorStop(1, "#100e1f");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1024, 1536);

    // Swiss modernist grid lines
    ctx.strokeStyle = "rgba(6, 182, 212, 0.08)";
    ctx.lineWidth = 1;
    for (let x = 64; x < 1024; x += 75) {
      ctx.beginPath();
      ctx.moveTo(x, 48);
      ctx.lineTo(x, 1488);
      ctx.stroke();
    }
    for (let y = 48; y < 1536; y += 80) {
      ctx.beginPath();
      ctx.moveTo(64, y);
      ctx.lineTo(960, y);
      ctx.stroke();
    }

    // Outer Poster Frame Border
    ctx.strokeStyle = "rgba(6, 182, 212, 0.4)";
    ctx.lineWidth = 3;
    ctx.strokeRect(48, 48, 928, 1440);

    // Precision Crosshairs at corners
    const crosshairs = [[48, 48], [976, 48], [48, 1488], [976, 1488]];
    ctx.strokeStyle = "#06b6d4";
    ctx.lineWidth = 2;
    crosshairs.forEach(([cx, cy]) => {
      ctx.beginPath();
      ctx.moveTo(cx - 16, cy); ctx.lineTo(cx + 16, cy);
      ctx.moveTo(cx, cy - 16); ctx.lineTo(cx, cy + 16);
      ctx.stroke();
    });

    // Top Header Specimen
    ctx.font = "700 20px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#06b6d4";
    ctx.fillText("01 // INTERNATIONAL TYPOGRAPHIC STYLE", 80, 95);
    ctx.textAlign = "right";
    ctx.fillStyle = "#94a3b8";
    ctx.fillText("ARCHIVE // 10 YEARS", 944, 95);
    ctx.textAlign = "left";

    // Divider Line
    ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(80, 115);
    ctx.lineTo(944, 115);
    ctx.stroke();

    // Giant Watermark "Ag"
    ctx.font = "900 320px 'Syne', sans-serif";
    ctx.fillStyle = "rgba(6, 182, 212, 0.05)";
    ctx.fillText("Ag", 380, 480);

    // Main Typography Headline
    ctx.font = "900 94px 'Syne', sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.fillText("GRAPHIC", 80, 240);

    ctx.fillStyle = "#06b6d4";
    ctx.shadowColor = "rgba(6, 182, 212, 0.65)";
    ctx.shadowBlur = 24;
    ctx.fillText("DESIGNER", 80, 340);
    ctx.shadowBlur = 0;

    // Sub-specimen
    ctx.font = "600 24px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#e2e8f0";
    ctx.fillText("VISUAL ARCHITECTURE • BRAND SYSTEMS • SWISS GRIDS", 80, 395);

    // Geometric Golden Ratio Artwork Section
    ctx.strokeStyle = "rgba(6, 182, 212, 0.35)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(512, 680, 210, 0, Math.PI * 2);
    ctx.stroke();

    ctx.save();
    ctx.translate(512, 680);
    ctx.rotate(Math.PI / 4);
    ctx.strokeStyle = "rgba(168, 85, 247, 0.5)";
    ctx.lineWidth = 2;
    ctx.strokeRect(-148, -148, 296, 296);
    ctx.restore();

    ctx.font = "900 130px 'Syne', sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText("FORM", 512, 700);

    ctx.font = "700 32px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#06b6d4";
    ctx.fillText("& CODE", 512, 750);
    ctx.textAlign = "left";

    // Typographic Cascade Scale Box
    ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
    ctx.fillRect(80, 960, 864, 210);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
    ctx.strokeRect(80, 960, 864, 210);

    ctx.font = "700 18px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#a855f7";
    ctx.fillText("TYPE SPECIMEN SCALE // BASE 16PT • MODULAR 1.25", 104, 1000);

    ctx.font = "700 38px 'Syne', sans-serif";
    ctx.fillStyle = "#f8fafc";
    ctx.fillText("Aa Bb Cc Dd Ee Ff Gg 12345", 104, 1055);

    ctx.font = "400 20px 'Outfit', sans-serif";
    ctx.fillStyle = "#94a3b8";
    ctx.fillText("Precision, restraint, and deliberate hierarchy create timeless digital monuments.", 104, 1105);
    ctx.fillText("Every mark carries mathematical intent and emotional clarity.", 104, 1135);

    // Pantone Swatches at Bottom
    ctx.font = "700 16px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#64748b";
    ctx.fillText("COLOR FOUNDATION // MASTER SYSTEM PALETTE", 80, 1220);

    const swatches = [
      { name: "PANTONE 312 C", color: "#06b6d4", hex: "#06B6D4" },
      { name: "PANTONE 2685 C", color: "#8b5cf6", hex: "#8B5CF6" },
      { name: "PANTONE 000 C", color: "#ffffff", hex: "#FFFFFF" },
      { name: "PANTONE BLACK", color: "#181824", hex: "#181824" }
    ];

    swatches.forEach((sw, idx) => {
      const sx = 80 + (idx * 222);
      ctx.fillStyle = sw.color;
      ctx.fillRect(sx, 1245, 200, 85);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
      ctx.lineWidth = 1;
      ctx.strokeRect(sx, 1245, 200, 85);

      ctx.fillStyle = idx === 2 ? "#000000" : "#ffffff";
      ctx.font = "700 14px 'JetBrains Mono', monospace";
      ctx.fillText(sw.name, sx + 12, 1290);
      ctx.font = "500 12px 'JetBrains Mono', monospace";
      ctx.fillText(sw.hex, sx + 12, 1312);
    });

    // Barcode & Footer Meta
    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 16px 'JetBrains Mono', monospace";
    ctx.fillText("[ 450+ IDENTITY MARKS • 10 YEARS OF CRAFT • AIGA 50 WINNER ]", 80, 1400);

    // Barcode Lines
    ctx.fillStyle = "#06b6d4";
    for (let b = 0; b < 48; b++) {
      const bw = (b % 3 === 0) ? 6 : (b % 5 === 0) ? 8 : 3;
      ctx.fillRect(80 + (b * 12), 1425, bw, 40);
    }
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 16px 'JetBrains Mono', monospace";
    ctx.fillText("SPEC-GD-2026 // RISHAN", 710, 1450);

    return new THREE.CanvasTexture(canvas);
  }

  createUiUxDesignerPosterTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1536;
    const ctx = canvas.getContext("2d");

    // Deep tech violet background
    const bgGrad = ctx.createLinearGradient(0, 0, 0, 1536);
    bgGrad.addColorStop(0, "#090717");
    bgGrad.addColorStop(1, "#140e28");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1024, 1536);

    // Blueprint grid
    ctx.strokeStyle = "rgba(236, 72, 153, 0.08)";
    ctx.lineWidth = 1;
    for (let x = 64; x < 1024; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 48);
      ctx.lineTo(x, 1488);
      ctx.stroke();
    }
    for (let y = 48; y < 1536; y += 64) {
      ctx.beginPath();
      ctx.moveTo(64, y);
      ctx.lineTo(960, y);
      ctx.stroke();
    }

    // Sleek device frame with rounded corners
    ctx.strokeStyle = "rgba(236, 72, 153, 0.4)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(48, 48, 928, 1440, 32);
    ctx.stroke();

    // Window Dots top left
    ctx.fillStyle = "#ef4444";
    ctx.beginPath(); ctx.arc(95, 95, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#eab308";
    ctx.beginPath(); ctx.arc(125, 95, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#22c55e";
    ctx.beginPath(); ctx.arc(155, 95, 10, 0, Math.PI * 2); ctx.fill();

    // Header Meta
    ctx.font = "700 20px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#ec4899";
    ctx.fillText("02 // SPATIAL INTERACTION ARCHITECTURE", 200, 102);
    ctx.textAlign = "right";
    ctx.fillStyle = "#94a3b8";
    ctx.fillText("WCAG AAA // TOKENS", 944, 102);
    ctx.textAlign = "left";

    // Divider Line
    ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(80, 125);
    ctx.lineTo(944, 125);
    ctx.stroke();

    // Big Headline
    ctx.font = "900 104px 'Syne', sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.fillText("UI / UX", 80, 245, 864);

    ctx.font = "900 96px 'Syne', sans-serif";
    ctx.fillStyle = "#ec4899";
    ctx.shadowColor = "rgba(236, 72, 153, 0.65)";
    ctx.shadowBlur = 24;
    ctx.fillText("DESIGNER", 80, 352, 864);
    ctx.shadowBlur = 0;

    ctx.font = "600 24px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#e2e8f0";
    ctx.fillText("SPATIAL OPERATING ENVIRONMENTS • DESIGN SYSTEMS", 80, 410);

    // Interactive Wireframe Window Schematic in the middle
    ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
    ctx.fillRect(80, 470, 864, 490);
    ctx.strokeStyle = "rgba(236, 72, 153, 0.4)";
    ctx.lineWidth = 2;
    ctx.strokeRect(80, 470, 864, 490);

    // Navigation Bar inside wireframe
    ctx.fillStyle = "rgba(236, 72, 153, 0.15)";
    ctx.fillRect(110, 500, 804, 50);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 18px 'JetBrains Mono', monospace";
    ctx.fillText("NEO_OS // SYSTEM_VIEWPORT [NODE #04]", 130, 532);

    // Wireframe Hero Card
    ctx.fillStyle = "rgba(168, 85, 247, 0.12)";
    ctx.fillRect(110, 575, 480, 220);
    ctx.strokeStyle = "#a855f7";
    ctx.strokeRect(110, 575, 480, 220);

    ctx.fillStyle = "#ec4899";
    ctx.font = "800 22px 'Syne', sans-serif";
    ctx.fillText("SPATIAL DESIGN SYSTEM v10.4", 135, 620);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "400 16px 'Outfit', sans-serif";
    ctx.fillText("• Variable monospaced typography with fluid optical sizing", 135, 660);
    ctx.fillText("• Atomic Figma token architecture synced to WebGL shaders", 135, 695);
    ctx.fillText("• Micro-interactions calibrated at 120 FPS latency", 135, 730);

    // Component Controls Widget on the right
    ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
    ctx.fillRect(620, 575, 294, 220);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
    ctx.strokeRect(620, 575, 294, 220);

    // Sliders & Toggles inside widget
    ctx.fillStyle = "#94a3b8";
    ctx.font = "700 14px 'JetBrains Mono', monospace";
    ctx.fillText("OPACITY [85%]", 640, 615);
    ctx.fillStyle = "#334155";
    ctx.fillRect(640, 630, 250, 10);
    ctx.fillStyle = "#ec4899";
    ctx.fillRect(640, 630, 212, 10);

    ctx.fillStyle = "#94a3b8";
    ctx.fillText("BLUR RADIUS [32px]", 640, 675);
    ctx.fillStyle = "#334155";
    ctx.fillRect(640, 690, 250, 10);
    ctx.fillStyle = "#a855f7";
    ctx.fillRect(640, 690, 180, 10);

    // Active Toggle Button
    ctx.fillStyle = "#10b981";
    ctx.beginPath();
    ctx.roundRect(640, 725, 70, 34, 17);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(692, 742, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "700 14px 'JetBrains Mono', monospace";
    ctx.fillText("REAL-TIME", 725, 748);

    // User Flow Vector Lines connecting nodes
    ctx.strokeStyle = "#ec4899";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(110, 860);
    ctx.bezierCurveTo(300, 820, 450, 920, 640, 860);
    ctx.lineTo(880, 860);
    ctx.stroke();

    // Node Points
    const nodes = [110, 360, 640, 880];
    nodes.forEach(nx => {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(nx, 860, 8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#ec4899";
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(nx, 860, 14, 0, Math.PI * 2); ctx.stroke();
    });

    // Token Code Chips
    const tokens = [
      "--radius-spatial: 24px;",
      "--elevation-glass: 48dp;",
      "--wcag-contrast: 21:1;",
      "--latency: < 6ms;"
    ];
    tokens.forEach((tk, idx) => {
      const tx = 80 + (idx % 2 * 440);
      const ty = 1000 + (Math.floor(idx / 2) * 60);
      ctx.fillStyle = "rgba(236, 72, 153, 0.1)";
      ctx.fillRect(tx, ty, 420, 46);
      ctx.strokeStyle = "rgba(236, 72, 153, 0.35)";
      ctx.strokeRect(tx, ty, 420, 46);

      ctx.font = "600 18px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#cbd5e1";
      ctx.fillText(tk, tx + 16, ty + 30);
    });

    // Big Impact Metrics Bar
    ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
    ctx.fillRect(80, 1160, 864, 150);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
    ctx.strokeRect(80, 1160, 864, 150);

    const metrics = [
      { num: "8.4M+", lbl: "ACTIVE USERS" },
      { num: "350+", lbl: "FIGMA COMPONENTS" },
      { num: "98%", lbl: "DESIGN CSAT" },
      { num: "120FPS", lbl: "PERFORMANCE" }
    ];
    metrics.forEach((m, idx) => {
      const mx = 80 + (idx * 216);
      ctx.font = "900 48px 'Syne', sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.fillText(m.num, mx + 24, 1230);
      ctx.font = "700 14px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#ec4899";
      ctx.fillText(m.lbl, mx + 24, 1270);
    });

    // Footer
    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 16px 'JetBrains Mono', monospace";
    ctx.fillText("HUMAN-CENTERED COGNITIVE & SPATIAL INTERFACES // MOHAMED RISHAN", 80, 1390);

    ctx.fillStyle = "#ec4899";
    ctx.font = "700 16px 'JetBrains Mono', monospace";
    ctx.fillText(">> ARCHITECTURE COMPLETE: 100% PRODUCTION READY", 80, 1445);

    return new THREE.CanvasTexture(canvas);
  }

  createMotionGraphicsPosterTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1536;
    const ctx = canvas.getContext("2d");

    // Deep kinetic carbon background
    const bgGrad = ctx.createLinearGradient(0, 0, 0, 1536);
    bgGrad.addColorStop(0, "#0a0614");
    bgGrad.addColorStop(1, "#180d26");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1024, 1536);

    // Filmstrip / Keyframe track border with tick marks
    ctx.strokeStyle = "rgba(245, 158, 11, 0.4)";
    ctx.lineWidth = 3;
    ctx.strokeRect(48, 48, 928, 1440);

    // Timecode ticks along left and right borders
    ctx.fillStyle = "#f59e0b";
    for (let y = 60; y < 1480; y += 36) {
      ctx.fillRect(52, y, 14, 3);
      ctx.fillRect(958, y, 14, 3);
    }

    // Header Timecode
    ctx.font = "700 20px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#f59e0b";
    ctx.fillText("03 // KINETIC DYNAMICS & TIME ARCHITECTURE", 90, 95);
    ctx.textAlign = "right";
    ctx.fillStyle = "#94a3b8";
    ctx.fillText("120 FPS // REAL-TIME 3D", 934, 95);
    ctx.textAlign = "left";

    // Divider Line
    ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(90, 115);
    ctx.lineTo(934, 115);
    ctx.stroke();

    // Kinetic Ghosting Typography Effect: "MOTION" repeating with offsets & alphas
    const ghostAlphas = [0.08, 0.18, 0.38, 1.0];
    const ghostOffsets = [-60, -40, -20, 0];
    ghostAlphas.forEach((alpha, idx) => {
      const ox = 90 + ghostOffsets[idx];
      const oy = 260 + (ghostOffsets[idx] * 0.4);
      ctx.font = "900 102px 'Syne', sans-serif";
      if (idx === 3) {
        ctx.fillStyle = "#ffffff";
        ctx.fillText("MOTION", ox, oy);
      } else {
        ctx.fillStyle = `rgba(245, 158, 11, ${alpha})`;
        ctx.fillText("MOTION", ox, oy);
      }
    });

    ctx.font = "900 86px 'Syne', sans-serif";
    ctx.fillStyle = "#f59e0b";
    ctx.shadowColor = "rgba(245, 158, 11, 0.65)";
    ctx.shadowBlur = 24;
    ctx.fillText("GRAPHICS", 90, 365);
    ctx.shadowBlur = 0;

    ctx.font = "600 24px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#e2e8f0";
    ctx.fillText("SPLINE MATHEMATICS • PROCEDURAL SHADERS • CINEMA 4D", 90, 420);

    // Bezier Motion Curve Interactive Diagram
    ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
    ctx.fillRect(90, 480, 844, 460);
    ctx.strokeStyle = "rgba(245, 158, 11, 0.35)";
    ctx.lineWidth = 2;
    ctx.strokeRect(90, 480, 844, 460);

    // Mathematical Grid inside Curve Box
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = 1;
    for (let gx = 130; gx < 900; gx += 80) {
      ctx.beginPath(); ctx.moveTo(gx, 500); ctx.lineTo(gx, 920); ctx.stroke();
    }
    for (let gy = 520; gy < 920; gy += 80) {
      ctx.beginPath(); ctx.moveTo(110, gy); ctx.lineTo(910, gy); ctx.stroke();
    }

    // Bezier Curve
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 5;
    ctx.shadowColor = "#f59e0b";
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.moveTo(130, 880);
    ctx.bezierCurveTo(340, 520, 620, 940, 890, 540);
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Tangent Handle Lines
    ctx.strokeStyle = "rgba(168, 85, 247, 0.7)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(130, 880); ctx.lineTo(340, 520); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(890, 540); ctx.lineTo(620, 940); ctx.stroke();

    // Keyframe Diamonds
    const keyframes = [[130, 880], [340, 520], [620, 940], [890, 540]];
    keyframes.forEach(([kx, ky], kidx) => {
      ctx.save();
      ctx.translate(kx, ky);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = kidx === 0 || kidx === 3 ? "#ffffff" : "#a855f7";
      ctx.fillRect(-10, -10, 20, 20);
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 2;
      ctx.strokeRect(-10, -10, 20, 20);
      ctx.restore();
    });

    // Spline Easing formula
    ctx.font = "700 20px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#a855f7";
    ctx.fillText("EASING: cubic-bezier(0.16, 1.0, 0.3, 1.0) // SPRING VELOCITY", 120, 535);

    // Keyframe Timeline Scrubber
    ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
    ctx.fillRect(90, 1220, 844, 90);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
    ctx.strokeRect(90, 1220, 844, 90);

    // Audio Waveform bars inside timeline
    for (let w = 0; w < 60; w++) {
      const wh = 10 + Math.sin(w * 0.4) * 25 + Math.cos(w * 0.8) * 15;
      ctx.fillStyle = w < 24 ? "#f59e0b" : "#475569";
      ctx.fillRect(110 + (w * 13.5), 1265 - (wh / 2), 6, wh);
    }

    // Scrubber Playhead Line
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(434, 1210, 4, 110);
    ctx.beginPath();
    ctx.moveTo(426, 1210); ctx.lineTo(446, 1210); ctx.lineTo(436, 1225); ctx.fill();

    ctx.font = "700 16px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#f59e0b";
    ctx.fillText("PLAYHEAD [ 00:00:01:24 ] // 120 FPS", 450, 1240);

    // Software suite tags
    ctx.font = "700 16px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#cbd5e1";
    ctx.fillText("SOFTWARE: CINEMA 4D • AFTER EFFECTS • BLENDER • THREE.JS / GLSL", 90, 1370);

    ctx.fillStyle = "#f59e0b";
    ctx.font = "700 16px 'JetBrains Mono', monospace";
    ctx.fillText(">> RENDER QUEUE: 100% COMPLETE // CANNES LIONS BRONZE WINNER", 90, 1430);

    return new THREE.CanvasTexture(canvas);
  }

  // ==========================================================================
  // WALL DECOR: POSTERS (GRAPHIC DESIGNER, UI/UX, MOTION) & SIDE NEONS
  // ==========================================================================
  buildWallDecorAndNeon() {
    // 1. NEON SIGN ON LEFT WALL: "STUDIO // LAB"
    const leftNeonCanvas = document.createElement("canvas");
    leftNeonCanvas.width = 1024;
    leftNeonCanvas.height = 256;
    const lctx = leftNeonCanvas.getContext("2d");
    lctx.clearRect(0, 0, 1024, 256);
    lctx.font = "900 64px 'Syne', sans-serif";
    lctx.textAlign = "center";
    lctx.textBaseline = "middle";
    lctx.fillStyle = "#ffffff";
    lctx.shadowColor = "#06b6d4";
    lctx.shadowBlur = 35;
    lctx.fillText("STUDIO // LAB", 512, 128);

    const leftNeonTex = new THREE.CanvasTexture(leftNeonCanvas);
    const leftNeonGeo = new THREE.PlaneGeometry(5.0, 1.25);
    const leftNeonMat = new THREE.MeshStandardMaterial({
      map: leftNeonTex,
      transparent: true,
      emissive: 0x06b6d4,
      emissiveIntensity: 1.8,
      roughness: 0.2
    });
    const leftNeonMesh = new THREE.Mesh(leftNeonGeo, leftNeonMat);
    leftNeonMesh.position.set(-5.5, 8.2, -4.92);
    this.roomGroup.add(leftNeonMesh);
    this.neonSigns.push(leftNeonMesh);

    // 2. NEON SIGN ON RIGHT WALL: "MOTION & CODE"
    const rightNeonCanvas = document.createElement("canvas");
    rightNeonCanvas.width = 1024;
    rightNeonCanvas.height = 256;
    const rctx = rightNeonCanvas.getContext("2d");
    rctx.clearRect(0, 0, 1024, 256);
    rctx.font = "900 64px 'Syne', sans-serif";
    rctx.textAlign = "center";
    rctx.textBaseline = "middle";
    rctx.fillStyle = "#ffffff";
    rctx.shadowColor = "#ec4899";
    rctx.shadowBlur = 40;
    rctx.fillText("MOTION & CODE", 512, 128);

    const rightNeonTex = new THREE.CanvasTexture(rightNeonCanvas);
    const rightNeonGeo = new THREE.PlaneGeometry(5.0, 1.25);
    const rightNeonMat = new THREE.MeshStandardMaterial({
      map: rightNeonTex,
      transparent: true,
      emissive: 0xec4899,
      emissiveIntensity: 1.9,
      roughness: 0.2
    });
    const rightNeonMesh = new THREE.Mesh(rightNeonGeo, rightNeonMat);
    rightNeonMesh.position.set(5.5, 8.2, -4.92);
    this.roomGroup.add(rightNeonMesh);
    this.neonSigns.push(rightNeonMesh);

    // 3. THREE MATCHING BLACK-FRAMED WALL POSTERS (Centered above desk)
    // Left: GRAPHIC DESIGNER | Center: UI/UX DESIGNER | Right: MOTION GRAPHICS
    const posterSpecs = [
      {
        x: -2.8,
        title: "GRAPHIC DESIGNER",
        sub: "SWISS MODERNISM // TYPOGRAPHY",
        type: "graphic",
        color: 0x06b6d4,
        getTexture: () => this.createGraphicDesignerPosterTexture()
      },
      {
        x: 0,
        title: "UI/UX DESIGNER",
        sub: "SPATIAL INTERFACES // DESIGN SYSTEMS",
        type: "uiux",
        color: 0xec4899,
        getTexture: () => this.createUiUxDesignerPosterTexture()
      },
      {
        x: 2.8,
        title: "MOTION GRAPHICS",
        sub: "KINETIC TIMELINES // 120 FPS",
        type: "motion",
        color: 0xf59e0b,
        getTexture: () => this.createMotionGraphicsPosterTexture()
      }
    ];

    posterSpecs.forEach(spec => {
      // Sleek Black Studio Frame
      const frameGeo = new THREE.BoxGeometry(2.32, 3.44, 0.08);
      const frameMat = new THREE.MeshStandardMaterial({
        color: 0x050508,
        roughness: 0.35,
        metalness: 0.7
      });
      const frame = new THREE.Mesh(frameGeo, frameMat);
      frame.position.set(spec.x, 6.2, -4.94);
      frame.castShadow = true;
      this.roomGroup.add(frame);

      // Frame Accent Edge Backlight (subtle ambient halo)
      const glowGeo = new THREE.PlaneGeometry(2.38, 3.5);
      const glowMat = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: 0.18
      });
      const glowMesh = new THREE.Mesh(glowGeo, glowMat);
      glowMesh.position.set(spec.x, 6.2, -4.96);
      this.roomGroup.add(glowMesh);

      // Poster High-DPI Canvas Art
      const pTex = spec.getTexture();
      pTex.generateMipmaps = true;
      pTex.minFilter = THREE.LinearMipmapLinearFilter;
      const artGeo = new THREE.PlaneGeometry(2.16, 3.28);
      const artMat = new THREE.MeshStandardMaterial({
        map: pTex,
        roughness: 0.3,
        metalness: 0.08
      });
      const artMesh = new THREE.Mesh(artGeo, artMat);
      artMesh.position.set(spec.x, 6.2, -4.89);
      artMesh.userData = { type: "poster", id: spec.type, title: spec.title };
      this.roomGroup.add(artMesh);
      this.posters.push(artMesh);
    });

    // 3 Distinctly Framed Certificates on Left Wall
    const certSpecs = [
      {
        id: "cert-1",
        x: -9.45,
        style: "walnut",
        badge: "1 YEAR EXPERIENCE",
        title: "GRAPHIC | UI/UX | MOTION",
        issuer: "FINNEST TECHNOLOGIES PVT. LTD.",
        year: "2025 - PRESENT",
        detail: "Brand Overhaul, Figma Systems & Motion Ads",
        accent: "#d97706"
      },
      {
        id: "cert-2",
        x: -8.15,
        style: "cyber",
        badge: "INTERNSHIP CERTIFICATE",
        title: "MACHINE LEARNING & AI",
        issuer: "ACUTRO TECHNOLOGIES",
        year: "2024",
        detail: "Python, TensorFlow, PyTorch & Data Dashboards",
        accent: "#06b6d4"
      },
      {
        id: "cert-3",
        x: -6.85,
        style: "academic",
        badge: "DEGREE CERTIFICATE",
        title: "B.E. COMPUTER SCIENCE",
        issuer: "ANNA UNIVERSITY",
        year: "2020 - 2024",
        detail: "Computer Science & Engg • First Class Honors",
        accent: "#e11d48"
      }
    ];

    certSpecs.forEach(c => {
      const certGroup = new THREE.Group();
      certGroup.position.set(c.x, 6.72, -4.91);

      if (c.style === "walnut") {
        // Style 1: Classic Dark Walnut + Gold Fillet + Top Brass Nameplate
        const outerFrame = new THREE.Mesh(
          new THREE.BoxGeometry(1.18, 1.50, 0.07),
          new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.45, metalness: 0.15 })
        );
        outerFrame.castShadow = true;
        const goldFillet = new THREE.Mesh(
          new THREE.BoxGeometry(1.06, 1.38, 0.076),
          new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.25, metalness: 0.9 })
        );
        const plaque = new THREE.Mesh(
          new THREE.BoxGeometry(0.46, 0.08, 0.082),
          new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.2, metalness: 0.95 })
        );
        plaque.position.set(0, -0.68, 0);
        certGroup.add(outerFrame, goldFillet, plaque);
      } else if (c.style === "cyber") {
        // Style 2: Brushed Titanium Frame + Glowing Cyan Corner Brackets
        const outerFrame = new THREE.Mesh(
          new THREE.BoxGeometry(1.14, 1.44, 0.06),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.25, metalness: 0.88 })
        );
        outerFrame.castShadow = true;
        certGroup.add(outerFrame);

        const cyanMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4 });
        [[-0.53, 0.68], [0.53, 0.68], [-0.53, -0.68], [0.53, -0.68]].forEach(([bx, by]) => {
          const corner = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.075), cyanMat);
          corner.position.set(bx, by, 0);
          certGroup.add(corner);
        });
      } else {
        // Style 3: Royal Obsidian & Crimson Velvet Mat + Brass Crest Bar
        const outerFrame = new THREE.Mesh(
          new THREE.BoxGeometry(1.20, 1.54, 0.065),
          new THREE.MeshStandardMaterial({ color: 0x090a0f, roughness: 0.3, metalness: 0.8 })
        );
        outerFrame.castShadow = true;
        const velvetMat = new THREE.Mesh(
          new THREE.BoxGeometry(1.08, 1.42, 0.072),
          new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.85, metalness: 0.05 })
        );
        const crestBar = new THREE.Mesh(
          new THREE.BoxGeometry(0.62, 0.09, 0.08),
          new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.22, metalness: 0.92 })
        );
        crestBar.position.set(0, 0.72, 0);
        certGroup.add(outerFrame, velvetMat, crestBar);
      }

      // Certificate Canvas Face
      const cTex = this.createCertificateTexture(c);
      const faceGeo = new THREE.PlaneGeometry(0.98, 1.30);
      const faceMat = new THREE.MeshStandardMaterial({
        map: cTex,
        roughness: 0.32,
        metalness: 0.05
      });
      const faceMesh = new THREE.Mesh(faceGeo, faceMat);
      faceMesh.position.z = 0.042;
      faceMesh.userData = { type: "certificate", certId: c.id, title: c.title };
      certGroup.add(faceMesh);

      this.roomGroup.add(certGroup);
      this.posters.push(faceMesh);
    });
  }

  createCertificateTexture(c) {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 680;
    const ctx = canvas.getContext("2d");

    if (c.style === "cyber") {
      // Dark Tech Certificate Theme (ML & AI Internship)
      const bg = ctx.createLinearGradient(0, 0, 0, 680);
      bg.addColorStop(0, "#090f1f");
      bg.addColorStop(1, "#111b33");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 512, 680);

      // Subtle grid
      ctx.strokeStyle = "rgba(6, 182, 212, 0.12)";
      ctx.lineWidth = 1;
      for (let x = 0; x < 512; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 680); ctx.stroke(); }
      for (let y = 0; y < 680; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke(); }

      ctx.strokeStyle = "#06b6d4";
      ctx.lineWidth = 5;
      ctx.strokeRect(22, 22, 468, 636);

      ctx.textAlign = "center";
      ctx.fillStyle = "#06b6d4";
      ctx.font = "800 17px 'JetBrains Mono', monospace";
      ctx.fillText(c.badge, 256, 92, 400);

      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 14px 'Outfit', sans-serif";
      ctx.fillText("AWARDED TO", 256, 155, 400);

      ctx.fillStyle = "#ffffff";
      ctx.font = "900 30px 'Syne', sans-serif";
      ctx.fillText("MOHAMED RISHAN", 256, 202, 410);

      ctx.fillStyle = "#06b6d4";
      ctx.font = "800 21px 'Syne', sans-serif";
      ctx.fillText(c.title, 256, 285, 400);

      ctx.fillStyle = "#e2e8f0";
      ctx.font = "700 16px 'JetBrains Mono', monospace";
      ctx.fillText(c.issuer, 256, 345, 400);

      ctx.fillStyle = "#94a3b8";
      ctx.font = "500 14px 'Outfit', sans-serif";
      ctx.fillText(c.detail, 256, 388, 400);

      ctx.beginPath();
      ctx.arc(256, 515, 42, 0, Math.PI * 2);
      ctx.fillStyle = "#06b6d4";
      ctx.fill();
      ctx.fillStyle = "#090f1f";
      ctx.font = "900 16px 'JetBrains Mono', monospace";
      ctx.fillText(c.year, 256, 521, 76);
    } else {
      // Parchment / Ivory Certificate Theme (Walnut Finnest & Academic Anna Univ)
      const bg = ctx.createLinearGradient(0, 0, 0, 680);
      bg.addColorStop(0, "#fdfbf7");
      bg.addColorStop(1, "#f2ebdc");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 512, 680);

      ctx.strokeStyle = c.style === "academic" ? "#991b1b" : "#b8860b";
      ctx.lineWidth = 8;
      ctx.strokeRect(22, 22, 468, 636);
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 2;
      ctx.strokeRect(34, 34, 444, 612);

      ctx.textAlign = "center";
      ctx.fillStyle = c.style === "academic" ? "#991b1b" : "#b8860b";
      ctx.font = "800 17px 'JetBrains Mono', monospace";
      ctx.fillText(c.badge, 256, 92, 400);

      ctx.fillStyle = c.accent;
      ctx.fillRect(156, 110, 200, 3);

      ctx.fillStyle = "#64748b";
      ctx.font = "600 14px 'Outfit', sans-serif";
      ctx.fillText("PROUDLY PRESENTED TO", 256, 160, 400);

      ctx.fillStyle = "#0f172a";
      ctx.font = "900 30px 'Syne', sans-serif";
      ctx.fillText("MOHAMED RISHAN", 256, 206, 410);

      ctx.fillStyle = "#334155";
      ctx.font = "600 13px 'Outfit', sans-serif";
      ctx.fillText("FOR COMPLETION & EXCELLENCE IN", 256, 260, 400);

      ctx.fillStyle = "#0f172a";
      ctx.font = "800 20px 'Syne', sans-serif";
      ctx.fillText(c.title, 256, 302, 400);

      ctx.fillStyle = c.accent;
      ctx.font = "800 15px 'JetBrains Mono', monospace";
      ctx.fillText(c.issuer, 256, 358, 400);

      ctx.fillStyle = "#475569";
      ctx.font = "500 14px 'Outfit', sans-serif";
      ctx.fillText(c.detail, 256, 398, 400);

      ctx.beginPath();
      ctx.arc(256, 515, 42, 0, Math.PI * 2);
      ctx.fillStyle = c.style === "academic" ? "#991b1b" : "#d4af37";
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#fbbf24";
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "800 12px 'JetBrains Mono', monospace";
      ctx.fillText(c.year, 256, 520, 74);
    }

    return new THREE.CanvasTexture(canvas);
  }

  // ==========================================================================
  // LEFT SIDE TABLE WITH 3D PROJECT BOOKS (REPLACES BED COMPLETELY)
  // ==========================================================================
  buildLeftSideTableAndBooks() {
    // 1. Modern Multi-Tier Studio Bookcase Shelf (books sit inside main shelf at y=2.39)
    const shelfWoodMat = new THREE.MeshStandardMaterial({
      color: 0x181424,
      roughness: 0.38,
      metalness: 0.18
    });
    const shelfTrimMat = new THREE.MeshStandardMaterial({
      color: 0x0b0c12,
      roughness: 0.3,
      metalness: 0.75
    });
    const shelfLedMat = new THREE.MeshBasicMaterial({ color: 0xa855f7 });

    // Left & Right Upright Side Panels
    [-7.45, -4.25].forEach(sx => {
      const sidePanel = new THREE.Mesh(new THREE.BoxGeometry(0.14, 4.0, 1.45), shelfWoodMat);
      sidePanel.position.set(sx, 2.0, -2.18);
      sidePanel.castShadow = true;
      sidePanel.receiveShadow = true;
      this.roomGroup.add(sidePanel);

      const frontFrame = new THREE.Mesh(new THREE.BoxGeometry(0.05, 4.0, 0.06), shelfTrimMat);
      frontFrame.position.set(sx, 2.0, -1.44);
      this.roomGroup.add(frontFrame);
    });

    // Recessed Back Panel
    const backPanel = new THREE.Mesh(new THREE.BoxGeometry(3.25, 3.95, 0.08), shelfTrimMat);
    backPanel.position.set(-5.85, 1.98, -2.86);
    backPanel.receiveShadow = true;
    this.roomGroup.add(backPanel);

    // 4 Horizontal Shelf Boards (main books shelf top is at y=2.39)
    [0.12, 1.22, 2.32, 3.93].forEach((sy, idx) => {
      const board = new THREE.Mesh(new THREE.BoxGeometry(3.26, 0.14, 1.44), shelfWoodMat);
      board.position.set(-5.85, sy, -2.18);
      board.castShadow = true;
      board.receiveShadow = true;
      this.roomGroup.add(board);

      // Subtle under-shelf LED strip lighting up the books compartment
      if (idx === 3 || idx === 2) {
        const led = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.025, 0.03), shelfLedMat);
        led.position.set(-5.85, sy - 0.08, -1.55);
        this.roomGroup.add(led);
      }
    });

    // Decorative stacked art books on lower shelf (y=1.29)
    const decoColors = [0x312e81, 0x831843, 0x0f172a];
    decoColors.forEach((col, i) => {
      const decoBook = new THREE.Mesh(
        new THREE.BoxGeometry(0.95 - i * 0.08, 0.16, 0.72),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.45 })
      );
      decoBook.position.set(-6.35, 1.37 + i * 0.165, -2.1);
      decoBook.rotation.y = (i - 1) * 0.08;
      decoBook.castShadow = true;
      this.roomGroup.add(decoBook);
    });

    // Minimalist geometric sculpture on lower shelf right
    const sculp = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.26, 0),
      new THREE.MeshStandardMaterial({ color: 0xa855f7, roughness: 0.25, metalness: 0.75 })
    );
    sculp.position.set(-4.95, 1.56, -2.1);
    sculp.castShadow = true;
    this.roomGroup.add(sculp);

    // 2. 3D Project Books Collection on Table (Realistic Hardcover Books)
    const pagesTex = this.createBookPagesTexture();
    const pagesMat = new THREE.MeshStandardMaterial({
      map: pagesTex,
      color: 0xf7f2e8,
      roughness: 0.85,
      metalness: 0.02
    });

    // Sleek matte-black metal bookend on the left
    const bookendGroup = new THREE.Group();
    const bookendMat = new THREE.MeshStandardMaterial({ color: 0x0b0c12, roughness: 0.35, metalness: 0.8 });
    const beVert = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.85, 0.72), bookendMat);
    beVert.position.set(-6.75, 2.39 + 0.425, -2.1);
    beVert.castShadow = true;
    const beBase = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.03, 0.72), bookendMat);
    beBase.position.set(-6.58, 2.39 + 0.015, -2.1);
    beBase.receiveShadow = true;
    bookendGroup.add(beVert, beBase);
    this.roomGroup.add(bookendGroup);

    const bookData = [
      { id: 1, title: "MOBILE", cat: "UI/UX APPS", vol: "01", color: 0x0e2a38, accent: "#06b6d4", x: -6.46, w: 0.30, h: 1.38, d: 0.96, leanZ: 0.0, rotY: 0.04 },
      { id: 2, title: "WEB", cat: "WEB PORTALS", vol: "02", color: 0x3b1228, accent: "#ec4899", x: -6.08, w: 0.25, h: 1.24, d: 0.90, leanZ: 0.0, rotY: -0.02 },
      { id: 3, title: "ADOBE", cat: "POSTER ART", vol: "03", color: 0x1e293b, accent: "#38bdf8", x: -5.70, w: 0.32, h: 1.34, d: 0.94, leanZ: 0.0, rotY: 0.03 },
      { id: 4, title: "VIDEOS", cat: "MOTION REELS", vol: "04", color: 0x2b1f0e, accent: "#f59e0b", x: -5.18, w: 0.26, h: 1.22, d: 0.90, leanZ: 0.26, rotY: -0.05 }
    ];

    bookData.forEach(b => {
      const bookGroup = new THREE.Group();
      const baseY = 2.39 + (b.h / 2) * Math.cos(b.leanZ);
      bookGroup.position.set(b.x, baseY, -2.1);

      const spineTex = this.createBookSpineTexture(b.title, b.cat, b.vol, b.color, b.accent);
      const coverTex = this.createBookCoverTexture(b.title, b.cat, b.vol, b.color, b.accent);

      const spineMat = new THREE.MeshStandardMaterial({
        map: spineTex,
        color: 0xffffff,
        roughness: 0.42,
        metalness: 0.18,
        emissive: new THREE.Color(b.accent),
        emissiveIntensity: 0.15
      });

      const coverBoardMat = new THREE.MeshStandardMaterial({
        map: coverTex,
        color: 0xffffff,
        roughness: 0.45,
        metalness: 0.15
      });

      const innerCoverMat = new THREE.MeshStandardMaterial({
        color: b.color,
        roughness: 0.55,
        metalness: 0.1
      });

      // Child[0]: Curved Spine (Cylinder half-shell facing +Z toward camera)
      const spineRadius = b.w / 2;
      const spineGeo = new THREE.CylinderGeometry(spineRadius, spineRadius, b.h, 16, 1, false, -Math.PI / 2, Math.PI);
      const spineMesh = new THREE.Mesh(spineGeo, spineMat);
      spineMesh.position.set(0, 0, b.d / 2 - 0.01);
      spineMesh.rotation.z = b.leanZ;
      spineMesh.rotation.y = b.rotY;
      spineMesh.castShadow = true;
      spineMesh.receiveShadow = true;
      spineMesh.userData = { type: "projectBook", bookId: b.id, title: b.title };
      bookGroup.add(spineMesh);

      // Build rest of book relative to spinePivot so leanZ & rotY align
      const bookPivot = new THREE.Group();
      bookPivot.rotation.z = b.leanZ;
      bookPivot.rotation.y = b.rotY;
      bookGroup.add(bookPivot);

      const boardThick = 0.032;
      const pageWidth = b.w - boardThick * 2;
      const pageHeight = b.h - 0.07;
      const pageDepth = b.d - 0.05;

      // Left & Right Hardcover Boards (with overhang around pages)
      const boardGeo = new THREE.BoxGeometry(boardThick, b.h, b.d);
      const leftBoard = new THREE.Mesh(boardGeo, coverBoardMat);
      leftBoard.position.set(-b.w / 2 + boardThick / 2, 0, 0);
      leftBoard.castShadow = true;
      leftBoard.receiveShadow = true;
      leftBoard.userData = { type: "projectBook", bookId: b.id, title: b.title };

      const rightBoard = new THREE.Mesh(boardGeo, innerCoverMat);
      rightBoard.position.set(b.w / 2 - boardThick / 2, 0, 0);
      rightBoard.castShadow = true;
      rightBoard.receiveShadow = true;
      rightBoard.userData = { type: "projectBook", bookId: b.id, title: b.title };

      // Recessed Ivory Page Block (clearly visible at top, bottom, and back fore-edge)
      const pagesGeo = new THREE.BoxGeometry(pageWidth, pageHeight, pageDepth);
      const pagesMesh = new THREE.Mesh(pagesGeo, pagesMat);
      pagesMesh.position.set(0, 0, -0.02);
      pagesMesh.castShadow = true;
      pagesMesh.receiveShadow = true;
      pagesMesh.userData = { type: "projectBook", bookId: b.id, title: b.title };

      // Raised Spine Headband & Tailband Ribs
      const bandGeo = new THREE.CylinderGeometry(spineRadius + 0.008, spineRadius + 0.008, 0.035, 16, 1, false, -Math.PI / 2, Math.PI);
      const bandMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(b.accent), roughness: 0.3, metalness: 0.6 });
      const topBand = new THREE.Mesh(bandGeo, bandMat);
      topBand.position.set(0, b.h / 2 - 0.12, b.d / 2 - 0.01);
      const botBand = new THREE.Mesh(bandGeo, bandMat);
      botBand.position.set(0, -b.h / 2 + 0.12, b.d / 2 - 0.01);

      // Silk Bookmark Ribbon peeking out the top
      const ribbonGeo = new THREE.BoxGeometry(0.025, 0.14, 0.006);
      const ribbonMesh = new THREE.Mesh(ribbonGeo, bandMat);
      ribbonMesh.position.set(0.01, b.h / 2 + 0.02, 0.1);
      ribbonMesh.rotation.x = 0.25;

      bookPivot.add(leftBoard, rightBoard, pagesMesh, topBand, botBand, ribbonMesh);
      bookGroup.userData = { type: "projectBook", bookId: b.id, title: b.title, basePos: bookGroup.position.clone() };

      this.roomGroup.add(bookGroup);
      this.projectBooks.push(bookGroup);
    });

    // Decorative Succulent Plant on Left Table
    const potGeo = new THREE.CylinderGeometry(0.25, 0.18, 0.35, 16);
    const potMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.5 });
    const pot = new THREE.Mesh(potGeo, potMat);
    pot.position.set(-7.1, 2.55, -2.2);
    pot.castShadow = true;
    this.roomGroup.add(pot);

    const plantGeo = new THREE.DodecahedronGeometry(0.22, 1);
    const plantMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.4 });
    const plant = new THREE.Mesh(plantGeo, plantMat);
    plant.position.set(-7.1, 2.8, -2.2);
    this.roomGroup.add(plant);

    // 3. Studio Printer on Top of Bookcase Shelf (y=4.00) — Click to Print & Download CV
    this.buildPrinterAboveShelf();
  }

  buildPrinterAboveShelf() {
    this.printerGroup = new THREE.Group();
    this.printerGroup.position.set(-5.85, 4.00, -2.10);
    this.printerGroup.rotation.y = 0.16;

    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x181a28, roughness: 0.35, metalness: 0.25 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x0b0c14, roughness: 0.3, metalness: 0.7 });
    const accentMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4 });

    // Main Printer Chassis
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.52, 1.02), bodyMat);
    body.position.set(0, 0.26, 0);
    body.castShadow = true;
    body.receiveShadow = true;
    body.userData = { type: "printer" };
    this.printerGroup.add(body);

    // Top Scanner Lid
    const lid = new THREE.Mesh(new THREE.BoxGeometry(1.50, 0.08, 0.94), accentMat);
    lid.position.set(0, 0.55, 0);
    lid.castShadow = true;
    lid.userData = { type: "printer" };
    this.printerGroup.add(lid);

    // Rear Paper Input Tray + Blank Paper Stack
    const rearTray = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.38, 0.06), trimMat);
    rearTray.position.set(0, 0.62, -0.36);
    rearTray.rotation.x = -0.22;
    this.printerGroup.add(rearTray);

    const paperStack = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.34, 0.05),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85 })
    );
    paperStack.position.set(0, 0.64, -0.33);
    paperStack.rotation.x = -0.22;
    this.printerGroup.add(paperStack);

    // Front Output Slot & Tray Lip
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.09, 0.12), trimMat);
    slot.position.set(0, 0.22, 0.48);
    this.printerGroup.add(slot);

    const outTray = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.03, 0.42), trimMat);
    outTray.position.set(0, 0.14, 0.68);
    outTray.rotation.x = 0.08;
    outTray.userData = { type: "printer" };
    this.printerGroup.add(outTray);

    // Front Control Panel + Glowing "PRINT CV" Button
    const panelCanvas = document.createElement("canvas");
    panelCanvas.width = 256;
    panelCanvas.height = 64;
    const pctx = panelCanvas.getContext("2d");
    pctx.fillStyle = "#090d16";
    pctx.fillRect(0, 0, 256, 64);
    pctx.strokeStyle = "#10b981";
    pctx.lineWidth = 3;
    pctx.strokeRect(4, 4, 248, 56);
    pctx.fillStyle = "#10b981";
    pctx.font = "800 22px 'JetBrains Mono', monospace";
    pctx.textAlign = "center";
    pctx.fillText("PRINT CV", 128, 40);

    const panelTex = new THREE.CanvasTexture(panelCanvas);
    const panel = new THREE.Mesh(
      new THREE.PlaneGeometry(0.52, 0.13),
      new THREE.MeshBasicMaterial({ map: panelTex })
    );
    panel.position.set(0.38, 0.41, 0.515);
    panel.userData = { type: "printer" };
    this.printerGroup.add(panel);

    this.printerLedMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
    const ledDot = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 10), this.printerLedMat);
    ledDot.position.set(-0.56, 0.41, 0.515);
    ledDot.userData = { type: "printer" };
    this.printerGroup.add(ledDot);

    // Animated Printed Resume Paper Sheet (slides out when clicked!)
    const resumeTex = this.createMiniResumeTexture();
    const paperGeo = new THREE.PlaneGeometry(0.72, 0.92);
    paperGeo.translate(0, 0, 0);
    this.printedResumeMesh = new THREE.Mesh(
      paperGeo,
      new THREE.MeshStandardMaterial({
        map: resumeTex,
        side: THREE.DoubleSide,
        roughness: 0.75
      })
    );
    this.printedResumeMesh.rotation.x = -Math.PI / 2 + 0.18;
    this.printedResumeMesh.position.set(0, 0.21, 0.22);
    this.printedResumeMesh.scale.set(1, 0.05, 1);
    this.printedResumeMesh.visible = false;
    this.printerGroup.add(this.printedResumeMesh);

    this.isPrinting = false;
    this.roomGroup.add(this.printerGroup);
  }

  createMiniResumeTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 340;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 256, 340);

    // Header bar
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, 256, 62);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 18px 'Syne', sans-serif";
    ctx.fillText("MOHAMED RISHAN", 16, 28);
    ctx.fillStyle = "#38bdf8";
    ctx.font = "700 9px 'JetBrains Mono', monospace";
    ctx.fillText("GRAPHIC | UI/UX | MOTION", 16, 46);

    // Resume lines
    const sections = [
      { y: 86, title: "EXPERIENCE" },
      { y: 158, title: "EDUCATION" },
      { y: 224, title: "SKILLS & TOOLS" }
    ];
    sections.forEach(s => {
      ctx.fillStyle = "#0284c7";
      ctx.font = "800 10px 'JetBrains Mono', monospace";
      ctx.fillText(s.title, 16, s.y);
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(16, s.y + 10, 210, 5);
      ctx.fillRect(16, s.y + 22, 185, 5);
      ctx.fillRect(16, s.y + 34, 198, 5);
    });

    return new THREE.CanvasTexture(canvas);
  }

  triggerPrinterPrintCv(onDone) {
    if (this.isPrinting || !this.printedResumeMesh) return;
    this.isPrinting = true;

    this.printedResumeMesh.visible = true;
    this.printedResumeMesh.position.set(0, 0.21, 0.25);
    this.printedResumeMesh.scale.set(1, 0.05, 1);

    const tl = gsap.timeline();

    // Status LED flashes cyan while printing + subtle mechanical nudge
    tl.add(() => {
      if (this.printerLedMat) this.printerLedMat.color.setHex(0x06b6d4);
    });
    tl.to(this.printerGroup.position, {
      y: 4.015,
      duration: 0.08,
      repeat: 5,
      yoyo: true,
      ease: "sine.inOut"
    });

    // Paper slides smoothly out of the printer front tray
    tl.to(this.printedResumeMesh.position, {
      z: 0.82,
      y: 0.17,
      duration: 1.15,
      ease: "power2.out"
    }, "<0.1");

    tl.to(this.printedResumeMesh.scale, {
      y: 1.0,
      duration: 1.15,
      ease: "power2.out"
    }, "<");

    // Trigger Resume PDF download once printed!
    tl.add(() => {
      if (this.printerLedMat) this.printerLedMat.color.setHex(0x10b981);
      if (onDone) onDone();
    });

    // Keep printed paper visible briefly, then tuck back cleanly
    tl.to(this.printedResumeMesh.position, {
      z: 0.25,
      y: 0.21,
      duration: 0.5,
      delay: 1.6,
      ease: "power2.in"
    });
    tl.to(this.printedResumeMesh.scale, {
      y: 0.05,
      duration: 0.5,
      ease: "power2.in"
    }, "<");

    tl.add(() => {
      this.printedResumeMesh.visible = false;
      this.isPrinting = false;
    });
  }

  createBookPagesTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#f5f0e6";
    ctx.fillRect(0, 0, 256, 256);

    for (let i = 0; i < 256; i += 3) {
      ctx.fillStyle = i % 6 === 0 ? "rgba(180, 165, 140, 0.35)" : "rgba(255, 255, 255, 0.5)";
      ctx.fillRect(i, 0, 1, 256);
    }
    for (let j = 0; j < 256; j += 14) {
      ctx.fillStyle = "rgba(160, 145, 120, 0.14)";
      ctx.fillRect(0, j, 256, 1);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  createBookSpineTexture(title, cat, vol, bgHex, accentHex) {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    const color = new THREE.Color(bgHex);
    ctx.fillStyle = `#${color.getHexString()}`;
    ctx.fillRect(0, 0, 256, 512);

    // Subtle linen/cloth grain
    ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
    for (let y = 0; y < 512; y += 4) {
      ctx.fillRect(0, y, 256, 1);
    }

    // Accent foil strips
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 44, 256, 8);
    ctx.fillRect(0, 460, 256, 8);

    // Volume badge at top
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 32px 'Orbitron', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(vol, 128, 102);

    // Vertical spine title
    ctx.save();
    ctx.translate(128, 276);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 38px 'Syne', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(title, 0, -10);

    ctx.fillStyle = accentHex;
    ctx.font = "700 15px 'JetBrains Mono', monospace";
    ctx.fillText(cat, 0, 22);
    ctx.restore();

    // Bottom monogram
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    ctx.font = "700 14px 'JetBrains Mono', monospace";
    ctx.fillText("RISHAN", 128, 494);

    return new THREE.CanvasTexture(canvas);
  }

  createBookCoverTexture(title, cat, vol, bgHex, accentHex) {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 768;
    const ctx = canvas.getContext("2d");

    const color = new THREE.Color(bgHex);
    ctx.fillStyle = `#${color.getHexString()}`;
    ctx.fillRect(0, 0, 512, 768);

    // Frame border
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 4;
    ctx.strokeRect(28, 28, 456, 712);

    // Top metadata
    ctx.fillStyle = accentHex;
    ctx.font = "700 20px 'JetBrains Mono', monospace";
    ctx.fillText(`VOL // ${vol}`, 56, 84);
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    ctx.fillText(cat, 56, 114);

    // Main title
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 62px 'Syne', sans-serif";
    ctx.fillText(title, 56, 260);

    // Graphic accent bars
    ctx.fillStyle = accentHex;
    ctx.fillRect(56, 300, 140, 10);
    ctx.fillStyle = "rgba(255,255,255,0.2)";
    ctx.fillRect(56, 324, 240, 4);

    // Footer
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.font = "600 18px 'JetBrains Mono', monospace";
    ctx.fillText("MOHAMED RISHAN // ARCHIVE", 56, 700);

    return new THREE.CanvasTexture(canvas);
  }

  // ==========================================================================
  // CENTER GAMING DESK, MONITOR (NAME & ABOUT ME INSIDE), KEYBOARD & CLOCK
  // ==========================================================================
  buildCenterDeskAndPeripherals() {
    // 1. Dark Walnut Gaming Desk
    const deskTopGeo = new THREE.BoxGeometry(7.7, 0.16, 2.8);
    const deskMat = new THREE.MeshStandardMaterial({
      color: 0x12101a,
      roughness: 0.3,
      metalness: 0.25
    });
    const deskTop = new THREE.Mesh(deskTopGeo, deskMat);
    deskTop.position.set(0.55, 2.7, -2.2);
    deskTop.castShadow = true;
    deskTop.receiveShadow = true;
    this.roomGroup.add(deskTop);

    // Desk Legs
    const deskLegGeo = new THREE.CylinderGeometry(0.08, 0.08, 2.7, 16);
    const deskLegMat = new THREE.MeshStandardMaterial({ color: 0x08070d, roughness: 0.3, metalness: 0.8 });
    const dLegs = [
      [-3.0, 1.35, -3.3],
      [4.05, 1.35, -3.3],
      [-3.0, 1.35, -1.1],
      [4.05, 1.35, -1.1]
    ];
    dLegs.forEach(p => {
      const leg = new THREE.Mesh(deskLegGeo, deskLegMat);
      leg.position.set(p[0], p[1], p[2]);
      leg.castShadow = true;
      this.roomGroup.add(leg);
    });

    // Under-desk LED Neon Strip (Glowing Violet)
    const ledStripGeo = new THREE.BoxGeometry(7.5, 0.04, 0.04);
    const ledStripMat = new THREE.MeshBasicMaterial({ color: 0xa855f7 });
    const ledStrip = new THREE.Mesh(ledStripGeo, ledStripMat);
    ledStrip.position.set(0.55, 2.68, -3.5);
    this.roomGroup.add(ledStrip);

    // 2. Widescreen Desktop Monitor on Stand
    const baseGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.06, 24);
    const standMat = new THREE.MeshStandardMaterial({ color: 0x1e202e, metalness: 0.8, roughness: 0.3 });
    const standBase = new THREE.Mesh(baseGeo, standMat);
    standBase.position.set(0, 2.81, -2.8);
    standBase.castShadow = true;
    this.roomGroup.add(standBase);

    const poleGeo = new THREE.BoxGeometry(0.18, 1.2, 0.12);
    const standPole = new THREE.Mesh(poleGeo, standMat);
    standPole.position.set(0, 3.4, -2.8);
    this.roomGroup.add(standPole);

    // Monitor Bevel Frame
    const monitorFrameGeo = new THREE.BoxGeometry(4.2, 2.4, 0.12);
    const monitorFrameMat = new THREE.MeshStandardMaterial({ color: 0x0c0d16, roughness: 0.4, metalness: 0.6 });
    const monitorFrame = new THREE.Mesh(monitorFrameGeo, monitorFrameMat);
    monitorFrame.position.set(0, 4.2, -2.6);
    monitorFrame.castShadow = true;
    this.roomGroup.add(monitorFrame);

    // MONITOR DISPLAY SCREEN: NAME, TITLE, ABOUT ME & STATS DIRECTLY INSIDE!
    this.monitorCanvas = document.createElement("canvas");
    this.monitorCanvas.width = 1024;
    this.monitorCanvas.height = 576;
    this.updateMonitorScreenCanvas();

    this.monitorTexture = new THREE.CanvasTexture(this.monitorCanvas);
    const screenGeo = new THREE.PlaneGeometry(4.0, 2.2);
    const screenMat = new THREE.MeshStandardMaterial({
      map: this.monitorTexture,
      emissiveMap: this.monitorTexture,
      emissive: 0xffffff,
      emissiveIntensity: 0.95,
      roughness: 0.2
    });
    this.monitorScreenMesh = new THREE.Mesh(screenGeo, screenMat);
    this.monitorScreenMesh.position.set(0, 4.2, -2.53);
    this.monitorScreenMesh.userData = { type: "monitor" };
    this.roomGroup.add(this.monitorScreenMesh);

    // 3. Real Mechanical RGB Keyboard (Anodized Frame + Individual Keycaps + Wrist Rest)
    const kbGroup = new THREE.Group();
    kbGroup.position.set(-0.2, 2.81, -1.8);
    kbGroup.rotation.x = 0.05;

    const kbFrame = new THREE.Mesh(
      new THREE.BoxGeometry(1.86, 0.06, 0.72),
      new THREE.MeshStandardMaterial({ color: 0x11131d, roughness: 0.3, metalness: 0.7 })
    );
    kbFrame.castShadow = true;
    kbGroup.add(kbFrame);

    // Ergonomic padded wrist rest
    const wristRest = new THREE.Mesh(
      new THREE.BoxGeometry(1.84, 0.04, 0.24),
      new THREE.MeshStandardMaterial({ color: 0x181a28, roughness: 0.75 })
    );
    wristRest.position.set(0, -0.01, 0.50);
    kbGroup.add(wristRest);

    // Glowing RGB Backlight Plate under keycaps
    const keysMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xa855f7,
      emissiveIntensity: 0.9
    });
    this.keyMatrixMesh = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.02, 0.62), keysMat);
    this.keyMatrixMesh.position.set(0, 0.032, 0);
    kbGroup.add(this.keyMatrixMesh);

    // Individual Sculpted 3D Keycaps (5 staggered rows + Spacebar + Accent Esc)
    const keycapMat = new THREE.MeshStandardMaterial({ color: 0x1b1e2c, roughness: 0.42, metalness: 0.15 });
    const escMat = new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.35, emissive: 0xec4899, emissiveIntensity: 0.25 });
    const keyGeo = new THREE.BoxGeometry(0.088, 0.036, 0.088);

    for (let r = 0; r < 5; r++) {
      const kz = -0.23 + r * 0.115;
      const cols = r === 4 ? 10 : 14;
      for (let c = 0; c < cols; c++) {
        if (r === 4 && c >= 3 && c <= 6) {
          if (c === 3) {
            const spacebar = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.036, 0.088), keycapMat);
            spacebar.position.set(-0.04, 0.055, kz);
            kbGroup.add(spacebar);
          }
          continue;
        }
        const kx = -0.76 + c * 0.116 + (r % 2 === 1 ? 0.02 : 0);
        const isEsc = (r === 0 && c === 0);
        const cap = new THREE.Mesh(keyGeo, isEsc ? escMat : keycapMat);
        cap.position.set(kx, 0.055, kz);
        kbGroup.add(cap);
      }
    }
    this.roomGroup.add(kbGroup);

    // Desk Mousepad + Real Sculpted Ergonomic Gaming Mouse
    const mousepad = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.014, 1.15),
      new THREE.MeshStandardMaterial({ color: 0x0b0d14, roughness: 0.85 })
    );
    mousepad.position.set(0.18, 2.785, -1.78);
    mousepad.receiveShadow = true;
    this.roomGroup.add(mousepad);

    this.mouseMesh = new THREE.Group();
    this.mouseMesh.position.set(0.95, 2.795, -1.78);

    const mouseShellMat = new THREE.MeshStandardMaterial({ color: 0x131622, roughness: 0.28, metalness: 0.25 });
    const mouseRgbMat = new THREE.MeshStandardMaterial({ color: 0xec4899, emissive: 0xec4899, emissiveIntensity: 0.85 });

    // Ergonomic sculpted dome body
    const mouseBody = new THREE.Mesh(new THREE.SphereGeometry(0.135, 18, 14), mouseShellMat);
    mouseBody.scale.set(0.95, 0.52, 1.52);
    mouseBody.position.set(0, 0.045, 0.02);
    mouseBody.castShadow = true;
    this.mouseMesh.add(mouseBody);

    // Left & Right Click Paddles
    [-0.055, 0.055].forEach(px => {
      const paddle = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.02, 0.17), mouseShellMat);
      paddle.position.set(px, 0.082, -0.09);
      paddle.rotation.x = 0.22;
      this.mouseMesh.add(paddle);
    });

    // Ribbed Glowing Scroll Wheel
    const scrollWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.022, 14), mouseRgbMat);
    scrollWheel.rotation.z = Math.PI / 2;
    scrollWheel.position.set(0, 0.095, -0.10);
    this.mouseMesh.add(scrollWheel);

    // Subtle RGB Underglow Base Rim
    const mouseRim = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.012, 20), mouseRgbMat);
    mouseRim.scale.set(0.95, 1, 1.5);
    mouseRim.position.set(0, 0.008, 0.02);
    this.mouseMesh.add(mouseRim);

    this.roomGroup.add(this.mouseMesh);

    // 5. Digital LED Clock on Left of Desk
    const clockBodyGeo = new THREE.BoxGeometry(0.8, 0.35, 0.3);
    const clockBodyMat = new THREE.MeshStandardMaterial({ color: 0x090a12, roughness: 0.4 });
    const clockBody = new THREE.Mesh(clockBodyGeo, clockBodyMat);
    clockBody.position.set(-2.2, 2.95, -2.4);
    this.roomGroup.add(clockBody);

    // Clock LED Face
    const clockFaceCanvas = document.createElement("canvas");
    clockFaceCanvas.width = 256;
    clockFaceCanvas.height = 128;
    this.clockCanvas = clockFaceCanvas;
    this.clockTexture = new THREE.CanvasTexture(clockFaceCanvas);
    this.updateClockTexture();

    const clockFaceGeo = new THREE.PlaneGeometry(0.72, 0.28);
    const clockFaceMat = new THREE.MeshBasicMaterial({ map: this.clockTexture });
    const clockFace = new THREE.Mesh(clockFaceGeo, clockFaceMat);
    clockFace.position.set(0, 0, 0.155);
    clockBody.add(clockFace);
  }

  // Update dynamic Monitor Canvas Texture with User's Name, About Me, Skills & Scrolling Portfolio
  updateMonitorScreenCanvas(scrollY = 0) {
    const ctx = this.monitorCanvas.getContext("2d");
    const w = this.monitorCanvas.width;
    const h = this.monitorCanvas.height;

    // Dark Cyberpunk Desktop OS Background
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, "#080614");
    bgGrad.addColorStop(1, "#150d28");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Grid Matrix Background
    ctx.strokeStyle = "rgba(168, 85, 247, 0.15)";
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Scrollable Portfolio Content Area (clipped below top OS bar)
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 44, w, h - 44);
    ctx.clip();
    ctx.translate(0, -scrollY);

    // Profile Card Header: NAME & TITLE
    ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
    ctx.fillRect(40, 64, w - 80, 110);
    ctx.strokeStyle = "rgba(168, 85, 247, 0.4)";
    ctx.lineWidth = 2;
    ctx.strokeRect(40, 64, w - 80, 110);

    // Glowing Name Header
    ctx.font = "900 48px 'Syne', sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "#a855f7";
    ctx.shadowBlur = 15;
    ctx.fillText("MOHAMED RISHAN", 64, 120);
    ctx.shadowBlur = 0;

    // Subtitle
    ctx.font = "600 20px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#a855f7";
    ctx.fillText("Graphic Designer | UI/UX Designer | Motion Graphics", 64, 152);

    // About Me Section
    ctx.font = "800 18px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#06b6d4";
    ctx.fillText("01 // ABOUT ME & CRAFT PHILOSOPHY", 40, 210);

    ctx.font = "400 18px 'Outfit', sans-serif";
    ctx.fillStyle = "#e2e8f0";
    const bioLine1 = "Energetic Graphic Designer, UI/UX Specialist & Motion Artist (B.E. CSE, Anna University).";
    const bioLine2 = "Crafting impactful visual identities, interactive Figma digital products, and cinematic";
    const bioLine3 = "kinetic video campaigns at Finnest Technologies & 50+ completed freelance works.";
    ctx.fillText(bioLine1, 40, 242);
    ctx.fillText(bioLine2, 40, 270);
    ctx.fillText(bioLine3, 40, 298);

    // Core Skills Metric Bars
    ctx.font = "800 18px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#ec4899";
    ctx.fillText("02 // CORE ARSENAL & SKILLS", 40, 350);

    const skills = [
      { name: "Adobe Photoshop & Visual Art", pct: 96 },
      { name: "Adobe Illustrator & Figma UI/UX", pct: 95 },
      { name: "Premiere Pro & After Effects", pct: 92 },
      { name: "HTML / CSS / JS & Canva Pro", pct: 88 }
    ];

    skills.forEach((s, idx) => {
      const y = 384 + (idx * 34);
      ctx.font = "600 15px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#cbd5e1";
      ctx.fillText(s.name, 40, y);
      ctx.fillStyle = "#a855f7";
      ctx.fillText(`${s.pct}%`, 380, y);

      // Bar Track
      ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
      ctx.fillRect(440, y - 12, 480, 14);

      // Bar Fill
      const fillW = (480 * s.pct) / 100;
      const bGrad = ctx.createLinearGradient(440, 0, 440 + fillW, 0);
      bGrad.addColorStop(0, "#ec4899");
      bGrad.addColorStop(1, "#a855f7");
      ctx.fillStyle = bGrad;
      ctx.fillRect(440, y - 12, fillW, 14);
    });

    // Bottom Action Hint + Featured Portfolio Section (visible when scrolling down!)
    ctx.fillStyle = "#10b981";
    ctx.font = "700 16px 'JetBrains Mono', monospace";
    ctx.fillText(">> STATUS: OPEN FOR FREELANCE & FULL-TIME ROLES", 40, 540);

    ctx.font = "800 18px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#06b6d4";
    ctx.fillText("03 // FEATURED PORTFOLIO WORKS", 40, 595);

    const portfolioItems = [
      { tag: "MOBILE UI", name: "KickOff Sports & Cookies Express", color: "#06b6d4" },
      { tag: "WEB DESIGN", name: "Arsenal FC Matchday & KickOff Portal", color: "#ec4899" },
      { tag: "ADOBE SUITE", name: "139+ Posters, Branding & 21+ Video Reels", color: "#f59e0b" }
    ];
    portfolioItems.forEach((p, idx) => {
      const py = 618 + idx * 62;
      ctx.fillStyle = "rgba(255,255,255,0.05)";
      ctx.fillRect(40, py, w - 96, 50);
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(40, py, w - 96, 50);

      ctx.font = "700 14px 'JetBrains Mono', monospace";
      ctx.fillStyle = p.color;
      ctx.fillText(p.tag, 58, py + 30);

      ctx.font = "600 18px 'Outfit', sans-serif";
      ctx.fillStyle = "#f8fafc";
      ctx.fillText(p.name, 200, py + 31);
    });

    ctx.restore();

    // Fixed Top OS Bar (drawn over scrolled content)
    ctx.fillStyle = "#121024";
    ctx.fillRect(0, 0, w, 44);
    ctx.fillStyle = "#10b981";
    ctx.beginPath();
    ctx.arc(32, 22, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = "700 18px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#a855f7";
    ctx.fillText("CREATIVE_OS // MOHAMED_RISHAN.dossier", 52, 28);
    ctx.fillStyle = "#94a3b8";
    ctx.fillText("LIVE PRO RIG // 120 FPS", w - 240, 28);

    // Live Scrollbar Track & Thumb on Right Edge
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.fillRect(w - 14, 52, 6, h - 64);
    const scrollRatio = Math.min(1, Math.max(0, scrollY / 260));
    const thumbY = 52 + scrollRatio * (h - 64 - 90);
    ctx.fillStyle = "#a855f7";
    ctx.fillRect(w - 14, thumbY, 6, 90);
  }

  drawPhotoshopScreen(t) {
    const ctx = this.monitorCanvas.getContext("2d");
    const w = this.monitorCanvas.width;
    const h = this.monitorCanvas.height;

    // Dark Adobe Photoshop Workspace
    ctx.fillStyle = "#1e1e1e";
    ctx.fillRect(0, 0, w, h);

    // Top Menu Bar
    ctx.fillStyle = "#2b2b2b";
    ctx.fillRect(0, 0, w, 38);
    ctx.fillStyle = "#31a8ff";
    ctx.fillRect(14, 7, 24, 24);
    ctx.fillStyle = "#001e36";
    ctx.font = "900 14px 'Outfit', sans-serif";
    ctx.fillText("Ps", 18, 24);

    ctx.fillStyle = "#cccccc";
    ctx.font = "600 13px 'JetBrains Mono', monospace";
    ctx.fillText("Adobe Photoshop 2026  —  poster_cyber_wave.psd @ 100% (RGB/8)", 52, 24);

    // Left Toolbar
    ctx.fillStyle = "#262626";
    ctx.fillRect(0, 38, 48, h - 38);
    const activeTool = Math.floor(t * 0.8) % 6;
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i === activeTool ? "#31a8ff" : "#3a3a3a";
      ctx.fillRect(10, 56 + i * 44, 28, 28);
    }

    // Right Layers Panel
    ctx.fillStyle = "#252525";
    ctx.fillRect(w - 230, 38, 230, h - 38);
    ctx.fillStyle = "#333333";
    ctx.fillRect(w - 230, 38, 230, 32);
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "700 13px 'JetBrains Mono', monospace";
    ctx.fillText("LAYERS", w - 212, 59);

    const layers = [
      { name: "Neon_Typography_FX", col: "#ec4899" },
      { name: "Cyber_Glow_Rim", col: "#31a8ff" },
      { name: "Vector_Subject_Art", col: "#a855f7" },
      { name: "Color_Lookup_LUT", col: "#10b981" },
      { name: "Dark_Grid_BG", col: "#64748b" }
    ];
    layers.forEach((ly, idx) => {
      const lyY = 82 + idx * 46;
      const isSel = idx === (Math.floor(t * 0.5) % layers.length);
      ctx.fillStyle = isSel ? "#383838" : "#2c2c2c";
      ctx.fillRect(w - 220, lyY, 210, 38);
      ctx.fillStyle = ly.col;
      ctx.fillRect(w - 212, lyY + 8, 22, 22);
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "500 12px 'JetBrains Mono', monospace";
      ctx.fillText(ly.name, w - 180, lyY + 23);
    });

    // Center Poster Artboard (live designing!)
    const artX = 270;
    const artY = 66;
    const artW = 310;
    const artH = 445;
    const pGrad = ctx.createLinearGradient(artX, artY, artX + artW, artY + artH);
    pGrad.addColorStop(0, "#09061a");
    pGrad.addColorStop(1, "#2a0845");
    ctx.fillStyle = pGrad;
    ctx.fillRect(artX, artY, artW, artH);
    ctx.strokeStyle = "#31a8ff";
    ctx.lineWidth = 2;
    ctx.strokeRect(artX, artY, artW, artH);

    // Animated Poster Elements appearing & pulsing
    const pulse = Math.sin(t * 3.0) * 14;
    ctx.beginPath();
    ctx.arc(artX + 155, artY + 190, 82 + pulse * 0.3, 0, Math.PI * 2);
    ctx.strokeStyle = "#06b6d4";
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(artX + 155, artY + 190, 54, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(236, 72, 153, 0.75)";
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = "900 32px 'Syne', sans-serif";
    ctx.fillText("CYBER WAVE", artX + 36, artY + 345);
    ctx.fillStyle = "#31a8ff";
    ctx.font = "700 14px 'JetBrains Mono', monospace";
    ctx.fillText("DESIGN BY MOHAMED RISHAN", artX + 42, artY + 375);

    // Moving Pen/Brush Cursor on Poster
    const cx = artX + 155 + Math.cos(t * 2.2) * 75;
    const cy = artY + 190 + Math.sin(t * 2.8) * 75;
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  drawAfterEffectsScreen(t) {
    const ctx = this.monitorCanvas.getContext("2d");
    const w = this.monitorCanvas.width;
    const h = this.monitorCanvas.height;

    // Dark Adobe After Effects Workspace
    ctx.fillStyle = "#16161d";
    ctx.fillRect(0, 0, w, h);

    // Top Bar
    ctx.fillStyle = "#23232e";
    ctx.fillRect(0, 0, w, 38);
    ctx.fillStyle = "#9999ff";
    ctx.fillRect(14, 7, 24, 24);
    ctx.fillStyle = "#00005b";
    ctx.font = "900 14px 'Outfit', sans-serif";
    ctx.fillText("Ae", 17, 24);

    ctx.fillStyle = "#d4d4e8";
    ctx.font = "600 13px 'JetBrains Mono', monospace";
    ctx.fillText("Adobe After Effects 2026  —  commercial_motion_reel.aep", 52, 24);

    // Left Effect Controls Panel
    ctx.fillStyle = "#1d1d26";
    ctx.fillRect(0, 38, 220, 310);
    ctx.fillStyle = "#9999ff";
    ctx.font = "700 12px 'JetBrains Mono', monospace";
    ctx.fillText("EFFECT CONTROLS", 14, 62);
    ["Motion_Blur: ON", "Glow_Radius: 48px", "Kinetic_Scale: 112%", "Audio_Sync: 60FPS"].forEach((ef, i) => {
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "500 12px 'JetBrains Mono', monospace";
      ctx.fillText(ef, 14, 96 + i * 32);
    });

    // Center Composition Viewport (live animated video preview)
    const compX = 240;
    const compY = 52;
    const compW = 540;
    const compH = 285;
    ctx.fillStyle = "#080514";
    ctx.fillRect(compX, compY, compW, compH);
    ctx.strokeStyle = "#9999ff";
    ctx.lineWidth = 2;
    ctx.strokeRect(compX, compY, compW, compH);

    // Kinetic Motion Graphics Preview inside Composition
    const midX = compX + compW / 2;
    const midY = compY + compH / 2;
    for (let r = 0; r < 3; r++) {
      ctx.beginPath();
      const rad = 40 + r * 30 + Math.sin(t * 4 + r) * 10;
      ctx.arc(midX, midY, rad, t * (r + 1), t * (r + 1) + Math.PI * 1.3);
      ctx.strokeStyle = r === 0 ? "#06b6d4" : r === 1 ? "#ec4899" : "#9999ff";
      ctx.lineWidth = 4;
      ctx.stroke();
    }
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 28px 'Syne', sans-serif";
    ctx.fillText("RISHAN MOTION", midX, midY + 8);
    ctx.textAlign = "left";

    // Bottom Timeline & Keyframes Panel
    const tlY = 354;
    ctx.fillStyle = "#1b1b24";
    ctx.fillRect(0, tlY, w, h - tlY);
    ctx.fillStyle = "#282836";
    ctx.fillRect(0, tlY, w, 28);
    ctx.fillStyle = "#9999ff";
    ctx.font = "700 12px 'JetBrains Mono', monospace";
    ctx.fillText("TIMELINE // 00:00:04:18 (60 FPS)", 16, tlY + 19);

    const trackColors = ["#ec4899", "#06b6d4", "#a855f7", "#f59e0b"];
    trackColors.forEach((tc, i) => {
      const ty = tlY + 42 + i * 40;
      ctx.fillStyle = "#262632";
      ctx.fillRect(16, ty, 200, 28);
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "600 11px 'JetBrains Mono', monospace";
      ctx.fillText(`Layer_0${i + 1}_Motion`, 26, ty + 18);

      // Timeline bar
      ctx.fillStyle = tc;
      ctx.fillRect(230 + i * 45, ty + 4, 520 - i * 40, 20);
    });

    // Moving Red/Cyan Playhead scrubbing across timeline
    const playX = 230 + ((t * 95) % (w - 260));
    ctx.strokeStyle = "#ef4444";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(playX, tlY + 28);
    ctx.lineTo(playX, h);
    ctx.stroke();
  }

  drawAppTransitionScreen(label) {
    const ctx = this.monitorCanvas.getContext("2d");
    const w = this.monitorCanvas.width;
    const h = this.monitorCanvas.height;

    ctx.fillStyle = "#080614";
    ctx.fillRect(0, 0, w, h);

    ctx.textAlign = "center";
    ctx.fillStyle = "#a855f7";
    ctx.font = "800 26px 'JetBrains Mono', monospace";
    ctx.fillText(label, w / 2, h / 2 - 10);

    ctx.fillStyle = "#64748b";
    ctx.font = "600 14px 'JetBrains Mono', monospace";
    ctx.fillText("CREATIVE_OS // TASK SWITCHER", w / 2, h / 2 + 26);
    ctx.textAlign = "left";
  }

  switchMonitorToPortfolio(onReady) {
    if (this.activeApp === "portfolio") {
      this.appCycleTimer = 0;
      if (onReady) onReady();
      return;
    }
    const prevName = this.activeApp === "photoshop" ? "PHOTOSHOP" : "AFTER EFFECTS";
    this.forcedAppTransition = `CLOSING ${prevName}  →  OPENING PORTFOLIO...`;
    setTimeout(() => {
      this.forcedAppTransition = null;
      this.activeApp = "portfolio";
      this.appCycleTimer = 0;
      this.updateMonitorScreenCanvas(0);
      if (this.monitorTexture) this.monitorTexture.needsUpdate = true;
      if (onReady) onReady();
    }, 550);
  }

  updateClockTexture() {
    const ctx = this.clockCanvas.getContext("2d");
    ctx.fillStyle = "#0a0b12";
    ctx.fillRect(0, 0, 256, 128);

    const now = new Date();
    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    const s = String(now.getSeconds()).padStart(2, "0");

    ctx.font = "700 52px 'Orbitron', monospace";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "#a855f7";
    ctx.shadowBlur = 12;
    ctx.fillText(`${h}:${m}:${s}`, 128, 64);
  }

  // ==========================================================================
  // RIGHT SIDE LIQUID-COOLED PC TOWER WITH 3 ROTATING FRONT RGB FANS
  // ==========================================================================
  buildRightPcTower() {
    const pcGroup = new THREE.Group();
    pcGroup.position.set(3.2, 2.78, -2.2);

    // Chassis Box
    const caseGeo = new THREE.BoxGeometry(1.2, 2.2, 2.2);
    const caseMat = new THREE.MeshStandardMaterial({
      color: 0x07080e,
      roughness: 0.35,
      metalness: 0.8
    });
    const pcCase = new THREE.Mesh(caseGeo, caseMat);
    pcCase.position.set(0, 1.1, 0);
    pcCase.castShadow = true;
    pcCase.receiveShadow = true;
    pcCase.userData = { type: "cpu" };
    pcGroup.add(pcCase);

    // Tempered Glass Side Panel (Left side facing boy, etched with Experience Details)
    const expGlassTex = this.createCpuGlassExperienceTexture();
    const glassGeo = new THREE.BoxGeometry(0.04, 2.0, 2.0);
    const glassSideMat = new THREE.MeshPhysicalMaterial({
      map: expGlassTex,
      emissive: 0xffffff,
      emissiveMap: expGlassTex,
      emissiveIntensity: 0.7,
      transparent: true,
      opacity: 0.9,
      roughness: 0.08,
      metalness: 0.12
    });
    const glassDarkMat = new THREE.MeshPhysicalMaterial({
      color: 0x160f28,
      transparent: true,
      opacity: 0.55,
      roughness: 0.1
    });
    const glassMats = [glassDarkMat, glassSideMat, glassDarkMat, glassDarkMat, glassDarkMat, glassDarkMat];
    const glass = new THREE.Mesh(glassGeo, glassMats);
    glass.position.set(-0.62, 1.1, 0);
    glass.userData = { type: "cpuPanel" };
    pcGroup.add(glass);

    // 3 Front Circular RGB Fans with Visible 7-Blade Fan Wheels
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.25,
      metalness: 0.7,
      emissive: 0x3b0764,
      emissiveIntensity: 0.35
    });
    const hubMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: 0xa855f7,
      emissiveIntensity: 0.8,
      roughness: 0.2,
      metalness: 0.8
    });

    for (let i = 0; i < 3; i++) {
      const fy = 0.45 + (i * 0.65);
      const fanRingGeo = new THREE.TorusGeometry(0.25, 0.028, 16, 32);
      const fanRingMat = new THREE.MeshBasicMaterial({ color: 0xa855f7 });
      const fanRing = new THREE.Mesh(fanRingGeo, fanRingMat);
      fanRing.position.set(0, fy, 1.13);
      fanRing.userData = { type: "cpu" };
      pcGroup.add(fanRing);

      // Visible 7-Blade Fan Wheel
      const fanWheelGroup = new THREE.Group();
      fanWheelGroup.position.set(0, fy, 1.12);
      fanWheelGroup.userData = { type: "cpu" };

      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.04, 16), hubMat);
      hub.rotation.x = Math.PI / 2;
      fanWheelGroup.add(hub);

      const bladeGeo = new THREE.BoxGeometry(0.055, 0.17, 0.014);
      for (let b = 0; b < 7; b++) {
        const ang = (b / 7) * Math.PI * 2;
        const blade = new THREE.Mesh(bladeGeo, bladeMat);
        blade.position.set(Math.cos(ang) * 0.13, Math.sin(ang) * 0.13, 0);
        blade.rotation.z = ang - Math.PI / 2;
        blade.rotation.y = 0.35;
        fanWheelGroup.add(blade);
      }

      pcGroup.add(fanWheelGroup);
      this.pcFans.push(fanWheelGroup);
    }

    // Internal Glowing GPU & Liquid Cooling Tube
    const gpuGeo = new THREE.BoxGeometry(0.4, 0.14, 1.2);
    const gpuMat = new THREE.MeshStandardMaterial({
      color: 0x181226,
      emissive: 0xec4899,
      emissiveIntensity: 0.6
    });
    const gpu = new THREE.Mesh(gpuGeo, gpuMat);
    gpu.position.set(0, 0.85, 0);
    pcGroup.add(gpu);

    this.roomGroup.add(pcGroup);
  }

  createCpuGlassExperienceTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    // Translucent dark tinted glass background
    ctx.fillStyle = "rgba(12, 10, 26, 0.72)";
    ctx.fillRect(0, 0, 512, 512);

    // Etched glass border
    ctx.strokeStyle = "rgba(6, 182, 212, 0.75)";
    ctx.lineWidth = 4;
    ctx.strokeRect(16, 16, 480, 480);

    // Header
    ctx.fillStyle = "#06b6d4";
    ctx.font = "800 18px 'JetBrains Mono', monospace";
    ctx.fillText("EXPERIENCE // MOHAMED RISHAN", 36, 58);

    ctx.fillStyle = "rgba(168, 85, 247, 0.6)";
    ctx.fillRect(36, 72, 440, 2);

    const items = [
      { yr: "2025 - PRESENT", role: "Graphic | UI/UX | Motion", org: "Finnest Technologies Pvt. Ltd.", col: "#a855f7" },
      { yr: "2024 - 2025", role: "UI/UX & Graphic Designer", org: "Freelance & Client Projects", col: "#06b6d4" },
      { yr: "2024", role: "ML & AI Internship", org: "Acutro Technologies", col: "#ec4899" },
      { yr: "2020 - 2024", role: "B.E. Computer Science", org: "Anna University (First Class)", col: "#10b981" }
    ];

    items.forEach((it, idx) => {
      const y = 104 + idx * 86;
      ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
      ctx.fillRect(36, y, 440, 72);
      ctx.fillStyle = it.col;
      ctx.fillRect(36, y, 5, 72);

      ctx.font = "700 13px 'JetBrains Mono', monospace";
      ctx.fillStyle = it.col;
      ctx.fillText(it.yr, 54, y + 22);

      ctx.font = "800 18px 'Syne', sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.fillText(it.role, 54, y + 45);

      ctx.font = "500 13px 'Outfit', sans-serif";
      ctx.fillStyle = "#cbd5e1";
      ctx.fillText(it.org, 54, y + 64);
    });

    ctx.fillStyle = "#10b981";
    ctx.font = "700 14px 'JetBrains Mono', monospace";
    ctx.fillText(">> CLICK PANEL TO INSPECT ARCHIVE", 36, 474);

    return new THREE.CanvasTexture(canvas);
  }

  // ==========================================================================
  // ERGONOMIC BUCKET RACING GAMING CHAIR WITH SWIVEL ASSEMBLY
  // ==========================================================================
  buildGamingChair() {
    this.chairGroup = new THREE.Group();
    this.chairGroup.position.set(0, 0, -0.6);

    // 1. 5-Star Sculpted Aluminum Base with Dual-Wheel Casters
    const baseHubMat = new THREE.MeshStandardMaterial({ color: 0x10121a, roughness: 0.3, metalness: 0.85 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.15, metalness: 0.95 });

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.16, 20), baseHubMat);
    hub.position.set(0, 0.24, 0);
    this.chairGroup.add(hub);

    for (let a = 0; a < 5; a++) {
      const angle = (a / 5) * Math.PI * 2;
      const legGroup = new THREE.Group();
      legGroup.rotation.y = -angle;

      // Tapered angled star arm
      const armGeo = new THREE.BoxGeometry(0.76, 0.06, 0.09);
      const arm = new THREE.Mesh(armGeo, baseHubMat);
      arm.position.set(0.42, 0.16, 0);
      arm.rotation.z = -0.14;
      arm.castShadow = true;
      legGroup.add(arm);

      // Dual caster wheels
      const wheelMat = new THREE.MeshStandardMaterial({ color: 0x05060a, roughness: 0.35, metalness: 0.2 });
      const wheelGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.035, 16);
      const w1 = new THREE.Mesh(wheelGeo, wheelMat);
      w1.rotation.x = Math.PI / 2;
      w1.position.set(0.76, 0.065, -0.03);
      const w2 = new THREE.Mesh(wheelGeo, wheelMat);
      w2.rotation.x = Math.PI / 2;
      w2.position.set(0.76, 0.065, 0.03);
      legGroup.add(w1, w2);

      this.chairGroup.add(legGroup);
    }

    // Hydraulic Gas Lift Cylinder + Telescoping Shroud
    const shroud = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.56, 16), baseHubMat);
    shroud.position.set(0, 0.6, 0);
    const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.58, 16), chromeMat);
    piston.position.set(0, 1.05, 0);
    this.chairGroup.add(shroud, piston);

    // SWIVEL ASSEMBLY: Ergonomic Racing Seat, Contoured Backrest, Pillows & 4D Armrests
    this.chairSwivelGroup = new THREE.Group();
    this.chairSwivelGroup.position.set(0, 1.38, 0);

    const leatherMat = new THREE.MeshStandardMaterial({ color: 0x0d0f18, roughness: 0.42, metalness: 0.18 });
    const suedeMat = new THREE.MeshStandardMaterial({ color: 0x171a29, roughness: 0.68, metalness: 0.08 });
    const accentTrimMat = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0xa855f7,
      emissiveIntensity: 0.35,
      roughness: 0.3
    });

    // Under-seat tilt mechanism
    const mech = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.1, 0.55), baseHubMat);
    mech.position.set(0, 0.0, 0.05);
    this.chairSwivelGroup.add(mech);

    // Contoured Seat Cushion (rounded cylinder-scaled core + front waterfall edge)
    const seatCore = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.18, 1.42), leatherMat);
    seatCore.position.set(0, 0.12, 0.02);
    seatCore.castShadow = true;
    seatCore.receiveShadow = true;
    this.chairSwivelGroup.add(seatCore);

    const frontWaterfall = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.24, 16), leatherMat);
    frontWaterfall.rotation.z = Math.PI / 2;
    frontWaterfall.position.set(0, 0.1, -0.68);
    this.chairSwivelGroup.add(frontWaterfall);

    // Angled Side Thigh Bolsters
    [-1, 1].forEach(side => {
      const thighBolster = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 1.38, 14), suedeMat);
      thighBolster.rotation.x = Math.PI / 2;
      thighBolster.rotation.z = side * -0.18;
      thighBolster.position.set(side * 0.68, 0.2, 0.02);
      thighBolster.castShadow = true;
      this.chairSwivelGroup.add(thighBolster);

      const seam = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.04, 1.32), accentTrimMat);
      seam.position.set(side * 0.63, 0.28, 0.02);
      this.chairSwivelGroup.add(seam);
    });

    // Ergonomic Racing Backrest Assembly (reclined 8 deg)
    const backAssembly = new THREE.Group();
    backAssembly.position.set(0, 0.2, 0.68);
    backAssembly.rotation.x = 0.12;

    // Lower spine + mid-back shell
    const lowerBack = new THREE.Mesh(new THREE.BoxGeometry(1.12, 1.1, 0.16), leatherMat);
    lowerBack.position.set(0, 0.6, 0);
    lowerBack.castShadow = true;
    backAssembly.add(lowerBack);

    // Upper shoulder wing panel (tapered racing shape)
    const upperBack = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.72, 0.16), leatherMat);
    upperBack.position.set(0, 1.48, 0.02);
    upperBack.castShadow = true;
    backAssembly.add(upperBack);

    // Sculpted Headrest Crown
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.48, 0.16, 20), leatherMat);
    crown.rotation.x = Math.PI / 2;
    crown.position.set(0, 2.02, 0.03);
    crown.castShadow = true;
    backAssembly.add(crown);

    // Side Shoulder & Waist Racing Bolsters (Curved Cylinders)
    [-1, 1].forEach(side => {
      const waistBolster = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 1.15, 14), suedeMat);
      waistBolster.position.set(side * 0.6, 0.62, -0.04);
      waistBolster.rotation.z = side * -0.06;
      backAssembly.add(waistBolster);

      const shoulderWing = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.75, 14), suedeMat);
      shoulderWing.position.set(side * 0.68, 1.48, -0.05);
      shoulderWing.rotation.z = side * 0.12;
      shoulderWing.rotation.x = -0.1;
      backAssembly.add(shoulderWing);

      // Subtle glowing piping along outer edge
      const piping = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.75, 8), accentTrimMat);
      piping.position.set(side * 0.66, 1.02, -0.12);
      backAssembly.add(piping);
    });

    // Contoured Lumbar Support Cushion
    const lumbar = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.78, 16), suedeMat);
    lumbar.rotation.z = Math.PI / 2;
    lumbar.scale.set(0.75, 1, 0.65);
    lumbar.position.set(0, 0.44, -0.12);
    backAssembly.add(lumbar);

    // Contoured Neck / Headrest Pillow
    const neckPillow = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.64, 16), suedeMat);
    neckPillow.rotation.z = Math.PI / 2;
    neckPillow.scale.set(0.85, 1, 0.7);
    neckPillow.position.set(0, 1.88, -0.11);
    backAssembly.add(neckPillow);

    this.chairSwivelGroup.add(backAssembly);

    // 4D Adjustable Armrests
    const armrestPadMat = new THREE.MeshStandardMaterial({ color: 0x181a26, roughness: 0.35, metalness: 0.2 });
    [-1, 1].forEach(side => {
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.62, 12), baseHubMat);
      stalk.position.set(side * 0.84, 0.38, -0.02);
      this.chairSwivelGroup.add(stalk);

      const pad = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.07, 0.66), armrestPadMat);
      pad.position.set(side * 0.84, 0.72, -0.06);
      pad.castShadow = true;
      this.chairSwivelGroup.add(pad);

      const padFront = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.22, 12), armrestPadMat);
      padFront.rotation.z = Math.PI / 2;
      padFront.position.set(side * 0.84, 0.72, -0.39);
      this.chairSwivelGroup.add(padFront);
    });

    this.chairGroup.add(this.chairSwivelGroup);
    this.roomGroup.add(this.chairGroup);
  }

  createOrganicLimb(startVec, endVec, rStart, rEnd, mat, bulge = 1.12) {
    const dir = new THREE.Vector3().subVectors(endVec, startVec);
    const len = dir.length();
    const pts = [
      new THREE.Vector2(rStart * 0.85, 0),
      new THREE.Vector2(rStart, len * 0.12),
      new THREE.Vector2((rStart + rEnd) * 0.5 * bulge, len * 0.45),
      new THREE.Vector2(rEnd * 1.04, len * 0.82),
      new THREE.Vector2(rEnd, len)
    ];
    const geo = new THREE.LatheGeometry(pts, 18);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(startVec);
    if (len > 0.0001) {
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    }
    mesh.castShadow = true;
    return mesh;
  }

  createSculptedHand(isRight, skinMat) {
    const handGroup = new THREE.Group();
    const fingers = [];
    const sign = isRight ? 1 : -1;

    // Tapered organic palm
    const palmGeo = new THREE.SphereGeometry(0.068, 16, 14);
    const palm = new THREE.Mesh(palmGeo, skinMat);
    palm.scale.set(1.12, 0.36, 1.32);
    palm.position.set(0, 0, -0.04);
    palm.castShadow = true;
    handGroup.add(palm);

    // Opposable Thumb (2 segments)
    const thumbPivot = new THREE.Group();
    thumbPivot.position.set(-sign * 0.055, -0.005, -0.02);
    const tSeg1 = this.createOrganicLimb(
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-sign * 0.04, -0.012, -0.045),
      0.016, 0.014, skinMat, 1.05
    );
    const tSeg2 = this.createOrganicLimb(
      new THREE.Vector3(-sign * 0.04, -0.012, -0.045),
      new THREE.Vector3(-sign * 0.055, -0.022, -0.085),
      0.014, 0.011, skinMat, 1.05
    );
    thumbPivot.add(tSeg1, tSeg2);
    handGroup.add(thumbPivot);

    // 4 Articulated 2-Joint Curved Fingers
    const fSpecs = [
      { x: -0.045, len1: 0.052, len2: 0.042, r: 0.013 },
      { x: -0.015, len1: 0.058, len2: 0.046, r: 0.0135 },
      { x:  0.015, len1: 0.054, len2: 0.042, r: 0.013 },
      { x:  0.044, len1: 0.042, len2: 0.034, r: 0.011 }
    ];
    fSpecs.forEach(spec => {
      const fPivot = new THREE.Group();
      fPivot.position.set(spec.x, 0.002, -0.095);

      const knuckle = new THREE.Mesh(new THREE.SphereGeometry(spec.r * 1.05, 8, 8), skinMat);
      fPivot.add(knuckle);

      const p1End = new THREE.Vector3(0, -0.01, -spec.len1);
      const p2End = new THREE.Vector3(0, -0.034, -(spec.len1 + spec.len2));
      const seg1 = this.createOrganicLimb(new THREE.Vector3(0, 0, 0), p1End, spec.r, spec.r * 0.88, skinMat, 1.04);
      const seg2 = this.createOrganicLimb(p1End, p2End, spec.r * 0.88, spec.r * 0.72, skinMat, 1.04);
      const tip = new THREE.Mesh(new THREE.SphereGeometry(spec.r * 0.72, 8, 8), skinMat);
      tip.position.copy(p2End);

      fPivot.add(seg1, seg2, tip);
      handGroup.add(fPivot);
      fingers.push(fPivot);
    });

    return { handGroup, fingers };
  }

  // ==========================================================================
  // ARTICULATED 3D BOY RIG (SCULPTED ANATOMY, HOODIE, HAIR, GLASSES & HEADSET)
  // Sits directly on the swiveling chair assembly!
  // ==========================================================================
  buildAnimated3DBoy() {
    this.boyGroup.position.set(0, 0.64, 0);

    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x111320, roughness: 0.75 });
    const hoodieMat = new THREE.MeshStandardMaterial({ color: 0x181c30, roughness: 0.68 });
    const hoodieDarkMat = new THREE.MeshStandardMaterial({ color: 0x111424, roughness: 0.72 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xe8bfa0, roughness: 0.52 });
    const shoesWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.42 });
    const shoesDarkMat = new THREE.MeshStandardMaterial({ color: 0x1e2235, roughness: 0.55 });

    // 1. Pelvis / Seated Hips
    const pelvisGeo = new THREE.CylinderGeometry(0.42, 0.46, 0.28, 18);
    const pelvisMesh = new THREE.Mesh(pelvisGeo, pantsMat);
    pelvisMesh.scale.set(1.05, 1, 0.78);
    pelvisMesh.position.set(0, 0.1, 0.05);
    this.pelvisGroup.add(pelvisMesh);

    // 2. Seated Legs: Rounded Thighs, Knees, Shins & Sculpted Sneakers grounded at floor
    const thighGeo = new THREE.CylinderGeometry(0.155, 0.13, 0.84, 16);
    [-1, 1].forEach(side => {
      const thigh = new THREE.Mesh(thighGeo, pantsMat);
      thigh.rotation.x = Math.PI / 2;
      thigh.position.set(side * 0.27, 0.08, -0.42);
      thigh.castShadow = true;
      this.pelvisGroup.add(thigh);

      const knee = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 14), pantsMat);
      knee.position.set(side * 0.27, 0.08, -0.84);
      this.pelvisGroup.add(knee);

      const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.095, 1.78, 16), pantsMat);
      shin.position.set(side * 0.27, -0.84, -0.84);
      shin.castShadow = true;
      this.pelvisGroup.add(shin);
    });

    // Sculpted Modern Sneakers resting on the floor (world y ≈ 0.07)
    const soleGeo = new THREE.BoxGeometry(0.26, 0.1, 0.52);
    const upperGeo = new THREE.CylinderGeometry(0.11, 0.125, 0.44, 14);
    const toeGeo = new THREE.SphereGeometry(0.12, 14, 14);
    this.footBaseY = -1.92;

    // Left Sneaker
    const leftSole = new THREE.Mesh(soleGeo, shoesWhiteMat);
    leftSole.position.set(-0.27, this.footBaseY, -0.9);
    this.pelvisGroup.add(leftSole);
    this.leftFootMesh = leftSole;

    const leftUpper = new THREE.Mesh(upperGeo, shoesDarkMat);
    leftUpper.rotation.x = Math.PI / 2;
    leftUpper.position.set(-0.27, this.footBaseY + 0.11, -0.88);
    this.pelvisGroup.add(leftUpper);
    const leftToe = new THREE.Mesh(toeGeo, shoesDarkMat);
    leftToe.scale.set(1, 0.75, 1.15);
    leftToe.position.set(-0.27, this.footBaseY + 0.09, -1.1);
    this.pelvisGroup.add(leftToe);

    // Right Sneaker
    const rightSole = new THREE.Mesh(soleGeo, shoesWhiteMat);
    rightSole.position.set(0.27, this.footBaseY, -0.9);
    this.pelvisGroup.add(rightSole);
    this.rightFootMesh = rightSole;

    const rightUpper = new THREE.Mesh(upperGeo, shoesDarkMat);
    rightUpper.rotation.x = Math.PI / 2;
    rightUpper.position.set(0.27, this.footBaseY + 0.11, -0.88);
    this.pelvisGroup.add(rightUpper);
    const rightToe = new THREE.Mesh(toeGeo, shoesDarkMat);
    rightToe.scale.set(1, 0.75, 1.15);
    rightToe.position.set(0.27, this.footBaseY + 0.09, -1.1);
    this.pelvisGroup.add(rightToe);

    this.boyGroup.add(this.pelvisGroup);

    // 3. Lower Spine & Waist
    this.waistGroup.position.set(0, 0.22, 0.08);

    // 4. Upper Torso & Tapered Hoodie
    const torsoGeo = new THREE.CylinderGeometry(0.49, 0.41, 1.08, 20);
    const torso = new THREE.Mesh(torsoGeo, hoodieMat);
    torso.scale.set(1.05, 1, 0.68);
    torso.position.set(0, 0.58, 0);
    torso.castShadow = true;
    this.torsoGroup.add(torso);

    // Rounded Shoulder Caps
    [-1, 1].forEach(side => {
      const shCap = new THREE.Mesh(new THREE.SphereGeometry(0.19, 16, 16), hoodieMat);
      shCap.position.set(side * 0.46, 0.98, 0.02);
      this.torsoGroup.add(shCap);
    });

    // Hoodie Pocket & Ribbed Hem
    const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.28, 0.1), hoodieDarkMat);
    pocket.position.set(0, 0.34, -0.28);
    this.torsoGroup.add(pocket);

    const hem = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.43, 0.12, 20), hoodieDarkMat);
    hem.scale.set(1.06, 1, 0.7);
    hem.position.set(0, 0.1, 0);
    this.torsoGroup.add(hem);

    // Subtle Accent Drawstrings
    const stringMat = new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0xa855f7, emissiveIntensity: 0.4 });
    [-0.08, 0.08].forEach(dx => {
      const str = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.32, 8), stringMat);
      str.position.set(dx, 0.9, -0.29);
      this.torsoGroup.add(str);
    });

    // Hoodie Cowl / Collar around neck
    const cowl = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.1, 16, 24), hoodieDarkMat);
    cowl.rotation.x = Math.PI / 2;
    cowl.position.set(0, 1.12, 0);
    this.torsoGroup.add(cowl);

    // 5. Head Group (Neck, Sculpted Face, Eyes/Brows, Modern Glasses, Hair & Headset)
    this.headGroup.position.set(0, 1.2, 0.02);

    // Neck
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.145, 0.26, 16), skinMat);
    neck.position.set(0, 0.12, 0);
    this.headGroup.add(neck);

    // Sculpted Head + Jawline
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 24, 24), skinMat);
    head.scale.set(0.92, 1.06, 0.96);
    head.position.set(0, 0.43, 0);
    head.castShadow = true;
    this.headGroup.add(head);

    // Ears
    [-1, 1].forEach(side => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), skinMat);
      ear.scale.set(0.5, 1.1, 0.7);
      ear.position.set(side * 0.29, 0.41, 0.02);
      this.headGroup.add(ear);
    });

    // Eyes (Sclera + Iris), Eyebrows, Nose & Mouth
    const scleraMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 });
    const irisMat = new THREE.MeshStandardMaterial({ color: 0x1e1b2e, roughness: 0.15 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x151320, roughness: 0.78 });
    [-0.095, 0.095].forEach(ex => {
      const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 12), scleraMat);
      sclera.scale.set(1.15, 0.85, 0.65);
      sclera.position.set(ex, 0.44, -0.278);
      this.headGroup.add(sclera);

      const iris = new THREE.Mesh(new THREE.SphereGeometry(0.021, 10, 10), irisMat);
      iris.position.set(ex, 0.44, -0.296);
      this.headGroup.add(iris);

      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.018, 0.025), hairMat);
      brow.position.set(ex, 0.505, -0.285);
      this.headGroup.add(brow);
    });
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.08, 8), skinMat);
    nose.rotation.x = -Math.PI / 2;
    nose.position.set(0, 0.39, -0.32);
    this.headGroup.add(nose);

    // Subtle Mouth
    const lipMat = new THREE.MeshStandardMaterial({ color: 0xc28570, roughness: 0.6 });
    const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.014, 0.02), lipMat);
    mouth.position.set(0, 0.31, -0.295);
    this.headGroup.add(mouth);

    // Sleek Modern Designer Glasses (Frames + Bridge)
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.85, roughness: 0.2 });
    const lensMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.25,
      transparent: true,
      opacity: 0.45,
      roughness: 0.05
    });
    this.glassesLensMat = lensMat;
    this.glassesMesh = new THREE.Group();
    [-0.105, 0.105].forEach(lx => {
      const lens = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.09, 0.02), lensMat);
      lens.position.set(lx, 0.44, -0.325);
      const rim = new THREE.Mesh(new THREE.BoxGeometry(0.165, 0.105, 0.015), frameMat);
      rim.position.set(lx, 0.44, -0.32);
      this.glassesMesh.add(rim, lens);
    });
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.018, 0.02), frameMat);
    bridge.position.set(0, 0.45, -0.325);
    this.glassesMesh.add(bridge);
    this.headGroup.add(this.glassesMesh);

    // Sculpted Modern Swept Hair
    const hairTop = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 20), hairMat);
    hairTop.scale.set(0.98, 0.85, 1.02);
    hairTop.position.set(0, 0.56, 0.02);
    this.headGroup.add(hairTop);

    const hairBack = new THREE.Mesh(new THREE.SphereGeometry(0.31, 16, 16), hairMat);
    hairBack.scale.set(0.92, 0.95, 0.75);
    hairBack.position.set(0, 0.46, 0.12);
    this.headGroup.add(hairBack);

    // Swept front hair locks
    for (let f = -1; f <= 1; f++) {
      const lock = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 12), hairMat);
      lock.scale.set(1.2, 0.65, 1.4);
      lock.position.set(f * 0.11, 0.67, -0.2);
      lock.rotation.x = 0.35;
      lock.rotation.y = f * -0.25;
      this.headGroup.add(lock);
    }

    // Over-Ear Studio Gaming Headset (Headband properly arching OVER top of head!)
    const hpMat = new THREE.MeshStandardMaterial({ color: 0x0b0d14, metalness: 0.75, roughness: 0.3 });
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.036, 14, 28, Math.PI), hpMat);
    band.position.set(0, 0.46, 0.02);
    this.headGroup.add(band);

    const cupRgbMat = new THREE.MeshStandardMaterial({
      color: 0x11131f,
      emissive: 0xa855f7,
      emissiveIntensity: 0.85,
      roughness: 0.25
    });
    [-1, 1].forEach(side => {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.09, 20), hpMat);
      cup.rotation.z = Math.PI / 2;
      cup.position.set(side * 0.34, 0.42, 0.02);
      this.headGroup.add(cup);

      const cupRing = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.012, 10, 20), cupRgbMat);
      cupRing.rotation.y = Math.PI / 2;
      cupRing.position.set(side * 0.39, 0.42, 0.02);
      this.headGroup.add(cupRing);
    });

    this.torsoGroup.add(this.headGroup);

    // ========================================================================
    // 6. ARTICULATED LEFT ARM (CONNECTED SHOULDER -> ELBOW -> WRIST -> HAND)
    // ========================================================================
    this.leftShoulderGroup.position.set(-0.52, 1.04, 0.02);

    const leftElbowLocal = new THREE.Vector3(-0.08, -0.44, -0.42);
    const leftWristLocal = new THREE.Vector3(0.32, 0.09, -0.82);

    // Organic tapered upper-arm sleeve (shoulder -> elbow)
    this.leftUpperArm = this.createOrganicLimb(
      new THREE.Vector3(0, 0, 0),
      leftElbowLocal,
      0.125, 0.095, hoodieMat, 1.12
    );
    this.leftShoulderGroup.add(this.leftUpperArm);

    // Elbow Pivot
    this.leftElbowGroup.position.copy(leftElbowLocal);
    const leftElbowCap = new THREE.Mesh(new THREE.SphereGeometry(0.094, 14, 14), hoodieMat);
    this.leftElbowGroup.add(leftElbowCap);

    // Organic tapered forearm sleeve (elbow -> cuff)
    const leftCuffEnd = leftWristLocal.clone().multiplyScalar(0.86);
    this.leftForearm = this.createOrganicLimb(
      new THREE.Vector3(0, 0, 0),
      leftCuffEnd,
      0.094, 0.072, hoodieMat, 1.14
    );
    this.leftElbowGroup.add(this.leftForearm);

    // Ribbed cuff & skin wrist (cuff -> wrist)
    const leftCuff = this.createOrganicLimb(
      leftCuffEnd.clone().multiplyScalar(0.92),
      leftCuffEnd,
      0.074, 0.068, hoodieDarkMat, 1.05
    );
    const leftSkinWrist = this.createOrganicLimb(
      leftCuffEnd,
      leftWristLocal,
      0.048, 0.046, skinMat, 1.0
    );
    this.leftElbowGroup.add(leftCuff, leftSkinWrist);

    // Wrist Pivot & Sculpted Human Hand (resting right on keyboard!)
    this.leftWristGroup.position.copy(leftWristLocal);
    this.leftWristBasePos = this.leftWristGroup.position.clone();
    const leftHand = this.createSculptedHand(false, skinMat);
    this.leftWristGroup.add(leftHand.handGroup);
    this.leftFingers = leftHand.fingers;

    this.leftElbowGroup.add(this.leftWristGroup);
    this.leftShoulderGroup.add(this.leftElbowGroup);
    this.torsoGroup.add(this.leftShoulderGroup);

    // ========================================================================
    // 7. ARTICULATED RIGHT ARM (CONNECTED SHOULDER -> ELBOW -> WRIST -> HAND)
    // ========================================================================
    this.rightShoulderGroup.position.set(0.52, 1.04, 0.02);

    const rightElbowLocal = new THREE.Vector3(0.18, -0.44, -0.42);
    const rightWristLocal = new THREE.Vector3(0.25, 0.13, -0.80);

    this.rightUpperArm = this.createOrganicLimb(
      new THREE.Vector3(0, 0, 0),
      rightElbowLocal,
      0.125, 0.095, hoodieMat, 1.12
    );
    this.rightShoulderGroup.add(this.rightUpperArm);

    // Elbow Pivot
    this.rightElbowGroup.position.copy(rightElbowLocal);
    const rightElbowCap = new THREE.Mesh(new THREE.SphereGeometry(0.094, 14, 14), hoodieMat);
    this.rightElbowGroup.add(rightElbowCap);

    const rightCuffEnd = rightWristLocal.clone().multiplyScalar(0.86);
    this.rightForearm = this.createOrganicLimb(
      new THREE.Vector3(0, 0, 0),
      rightCuffEnd,
      0.094, 0.072, hoodieMat, 1.14
    );
    this.rightElbowGroup.add(this.rightForearm);

    const rightCuff = this.createOrganicLimb(
      rightCuffEnd.clone().multiplyScalar(0.92),
      rightCuffEnd,
      0.074, 0.068, hoodieDarkMat, 1.05
    );
    const rightSkinWrist = this.createOrganicLimb(
      rightCuffEnd,
      rightWristLocal,
      0.048, 0.046, skinMat, 1.0
    );
    this.rightElbowGroup.add(rightCuff, rightSkinWrist);

    // Wrist Pivot & Sculpted Human Hand (resting right on mouse!)
    this.rightWristGroup.position.copy(rightWristLocal);
    this.rightWristBasePos = this.rightWristGroup.position.clone();
    const rightHand = this.createSculptedHand(true, skinMat);
    this.rightWristGroup.add(rightHand.handGroup);
    this.rightFingers = rightHand.fingers;
    this.rightIndexFinger = this.rightFingers[0];

    this.rightElbowGroup.add(this.rightWristGroup);
    this.rightShoulderGroup.add(this.rightElbowGroup);
    this.torsoGroup.add(this.rightShoulderGroup);

    this.waistGroup.add(this.torsoGroup);
    this.boyGroup.add(this.waistGroup);
    this.boyGroup.userData = { type: "boy" };

    // Attach character to swiveling chair cushion
    this.chairSwivelGroup.add(this.boyGroup);
  }

  // ==========================================================================
  // REALISTIC CINEMATIC REACHING FOR A 3D BOOK (CALLED WHEN BOOK CLICKED!)
  // ==========================================================================
  triggerBoyReachForBook(bookId, callback) {
    if (this.isReaching) return;
    this.isReaching = true;

    // Find target book object
    const targetBook = this.projectBooks.find(b => b.userData.bookId == bookId) || this.projectBooks[0];

    // Master GSAP Timeline with fluid kinematics
    const tl = gsap.timeline();

    // Phase 1: Anticipation & Eye Focus (Chair swivels LEFT toward -X books table!)
    tl.to(this.chairSwivelGroup.rotation, {
      y: 0.42,
      duration: 0.45,
      ease: "power2.out"
    });

    tl.to(this.headGroup.rotation, {
      y: 0.58,
      x: 0.12,
      duration: 0.4,
      ease: "power2.out"
    }, "<");

    tl.to(this.torsoGroup.rotation, {
      y: 0.44,
      x: 0.08,
      z: 0.08,
      duration: 0.5,
      ease: "power2.out"
    }, "<0.05");

    tl.to(this.torsoGroup.position, {
      x: -0.16,
      duration: 0.5,
      ease: "power2.out"
    }, "<");

    // Phase 2: Arm Articulation Extension Chain (Lifting HIGH above desk & reaching LEFT toward books)
    tl.to(this.leftShoulderGroup.rotation, {
      x: 0.62,
      y: 0.68,
      z: -0.35,
      duration: 0.55,
      ease: "power3.out"
    }, "<0.1");

    tl.to(this.leftElbowGroup.rotation, {
      x: 0.28,
      y: 0.15,
      z: 0.0,
      duration: 0.55,
      ease: "power3.out"
    }, "<");

    tl.to(this.leftWristGroup.rotation, {
      x: 0.15,
      z: -0.05,
      duration: 0.5,
      ease: "power2.out"
    }, "<0.1");

    // Phase 3: Book Levitation & Inspection
    tl.to(targetBook.position, {
      y: 3.48,
      z: -1.35,
      duration: 0.5,
      ease: "back.out(1.8)"
    }, "-=0.2");

    tl.to(targetBook.rotation, {
      y: -0.68,
      z: 0.3,
      duration: 0.5,
      ease: "power2.out"
    }, "<");

    tl.to(targetBook.children[0].material, {
      emissiveIntensity: 0.85,
      duration: 0.3
    }, "<");

    // Callback opens project case study modal
    tl.add(() => {
      if (callback) callback();
    });

    // Phase 4: Smooth Recoil & Return
    tl.to(targetBook.position, {
      x: targetBook.userData.basePos.x,
      y: targetBook.userData.basePos.y,
      z: targetBook.userData.basePos.z,
      duration: 0.55,
      ease: "power2.inOut",
      delay: 0.45
    });

    tl.to(targetBook.rotation, {
      x: 0,
      y: 0,
      z: 0,
      duration: 0.55,
      ease: "power2.inOut"
    }, "<");

    tl.to(targetBook.children[0].material, {
      emissiveIntensity: 0.15,
      duration: 0.4
    }, "<");

    tl.to(this.leftShoulderGroup.rotation, {
      x: 0,
      y: 0,
      z: 0,
      duration: 0.65,
      ease: "power2.inOut"
    }, "<");

    tl.to(this.leftElbowGroup.rotation, {
      x: 0,
      y: 0,
      z: 0,
      duration: 0.65,
      ease: "power2.inOut"
    }, "<");

    tl.to(this.leftWristGroup.rotation, {
      x: 0,
      z: 0,
      duration: 0.5,
      ease: "power2.inOut"
    }, "<");

    tl.to(this.torsoGroup.position, {
      x: 0,
      duration: 0.6,
      ease: "power2.inOut"
    }, "<");

    tl.to(this.torsoGroup.rotation, {
      x: 0,
      y: 0,
      z: 0,
      duration: 0.6,
      ease: "power2.inOut"
    }, "<");

    tl.to(this.chairSwivelGroup.rotation, {
      y: 0,
      duration: 0.6,
      ease: "power2.inOut"
    }, "<");

    tl.to(this.headGroup.rotation, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "power2.inOut"
    }, "<");

    tl.add(() => {
      this.isReaching = false;
    });
  }

  // ==========================================================================
  // BOY TURNS RIGHT & REACHES HAND NEAR CPU GLASS PANEL
  // ==========================================================================
  triggerBoyReachForCpu(callback) {
    if (this.isReaching) return;
    this.isReaching = true;

    const tl = gsap.timeline();

    // Phase 1: Swivel chair & head RIGHT toward CPU (+X)
    tl.to(this.chairSwivelGroup.rotation, {
      y: -0.45,
      duration: 0.45,
      ease: "power2.out"
    });

    tl.to(this.headGroup.rotation, {
      y: -0.58,
      x: 0.08,
      duration: 0.4,
      ease: "power2.out"
    }, "<");

    tl.to(this.torsoGroup.rotation, {
      y: -0.42,
      x: 0.06,
      z: -0.06,
      duration: 0.5,
      ease: "power2.out"
    }, "<0.05");

    // Phase 2: Right arm lifts & reaches toward CPU glass panel
    tl.to(this.rightShoulderGroup.rotation, {
      x: 0.52,
      y: -0.65,
      z: 0.25,
      duration: 0.55,
      ease: "power3.out"
    }, "<0.1");

    tl.to(this.rightElbowGroup.rotation, {
      x: 0.22,
      y: -0.12,
      z: 0.0,
      duration: 0.55,
      ease: "power3.out"
    }, "<");

    tl.add(() => {
      if (callback) callback();
    });

    // Phase 3: Smooth return to desk
    tl.to(this.rightShoulderGroup.rotation, {
      x: 0,
      y: 0,
      z: 0,
      duration: 0.65,
      ease: "power2.inOut",
      delay: 0.45
    });

    tl.to(this.rightElbowGroup.rotation, {
      x: 0,
      y: 0,
      z: 0,
      duration: 0.65,
      ease: "power2.inOut"
    }, "<");

    tl.to(this.torsoGroup.rotation, {
      x: 0,
      y: 0,
      z: 0,
      duration: 0.6,
      ease: "power2.inOut"
    }, "<");

    tl.to(this.chairSwivelGroup.rotation, {
      y: 0,
      duration: 0.6,
      ease: "power2.inOut"
    }, "<");

    tl.to(this.headGroup.rotation, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "power2.inOut"
    }, "<");

    tl.add(() => {
      this.isReaching = false;
    });
  }

  // ==========================================================================
  // DUST MOTE PARTICLE SYSTEM (Lit by monitor + neon glow)
  // ==========================================================================
  buildDustParticles() {
    const COUNT = 280;
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const sizes = new Float32Array(COUNT);
    this.particleVelocities = [];

    for (let i = 0; i < COUNT; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = Math.random() * 6.5 + 0.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;

      // Tinted dust: mix of monitor blue-white + purple neon
      const tint = Math.random();
      if (tint < 0.45) {
        colors[i * 3] = 0.58; colors[i * 3 + 1] = 0.78; colors[i * 3 + 2] = 1.0;
      } else if (tint < 0.75) {
        colors[i * 3] = 0.66; colors[i * 3 + 1] = 0.33; colors[i * 3 + 2] = 0.97;
      } else {
        colors[i * 3] = 0.93; colors[i * 3 + 1] = 0.29; colors[i * 3 + 2] = 0.60;
      }

      sizes[i] = 0.025 + Math.random() * 0.045;

      this.particleVelocities.push({
        x: (Math.random() - 0.5) * 0.004,
        y: (Math.random() - 0.5) * 0.003 + 0.001,
        z: (Math.random() - 0.5) * 0.003
      });
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

    const mat = new THREE.PointsMaterial({
      vertexColors: true,
      size: 0.045,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    this.particles = new THREE.Points(geo, mat);
    this.particlePositions = positions;
    this.roomGroup.add(this.particles);
  }

  // ==========================================================================
  // DESK SURFACE REFLECTION PLANE (Glossy desk top reflection)
  // ==========================================================================
  buildDeskSurfaceReflection() {
    // Semi-transparent mirror plane on desk surface to simulate monitor reflection
    const reflGeo = new THREE.PlaneGeometry(6.4, 2.6);
    const reflMat = new THREE.MeshBasicMaterial({
      color: 0x4a3070,
      transparent: true,
      opacity: 0.08,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const refl = new THREE.Mesh(reflGeo, reflMat);
    refl.rotation.x = -Math.PI / 2;
    refl.position.set(0, 2.72, -2.3);
    this.deskReflectionMesh = refl;
    this.roomGroup.add(refl);

    // Floor reflection shimmer strip (neon LED under-desk bounce)
    const floorGlowGeo = new THREE.PlaneGeometry(6.4, 1.4);
    const floorGlowMat = new THREE.MeshBasicMaterial({
      color: 0x7c3aed,
      transparent: true,
      opacity: 0.06,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const floorGlow = new THREE.Mesh(floorGlowGeo, floorGlowMat);
    floorGlow.rotation.x = -Math.PI / 2;
    floorGlow.position.set(0, 0.01, -1.2);
    this.roomGroup.add(floorGlow);
  }

  // ==========================================================================
  // EXTRA ROOM DETAILS (Coffee mug, headphone stand, cable management, posters glow)
  // ==========================================================================
  buildExtraRoomDetails() {
    // Ceramic Coffee Mug Group on desk (right of mousepad, within reach)
    this.coffeeMugBasePos = new THREE.Vector3(1.58, 2.91, -1.82);
    this.coffeeMugGroup = new THREE.Group();
    this.coffeeMugGroup.position.copy(this.coffeeMugBasePos);

    const mugBodyGeo = new THREE.CylinderGeometry(0.10, 0.09, 0.24, 20);
    const mugMat = new THREE.MeshStandardMaterial({ color: 0x18192a, roughness: 0.45, metalness: 0.08 });
    const mug = new THREE.Mesh(mugBodyGeo, mugMat);
    mug.castShadow = true;
    this.coffeeMugGroup.add(mug);

    // Mug Handle
    const handleGeo = new THREE.TorusGeometry(0.065, 0.016, 10, 18, Math.PI);
    const handle = new THREE.Mesh(handleGeo, mugMat);
    handle.rotation.z = -Math.PI / 2;
    handle.position.set(0.095, 0, 0);
    this.coffeeMugGroup.add(handle);

    // Mug Inner Glow (hot liquid)
    const mugTopGeo = new THREE.CircleGeometry(0.085, 16);
    const mugTopMat = new THREE.MeshBasicMaterial({ color: 0x4a280a, transparent: true, opacity: 0.95 });
    const mugTop = new THREE.Mesh(mugTopGeo, mugTopMat);
    mugTop.rotation.x = -Math.PI / 2;
    mugTop.position.set(0, 0.121, 0);
    this.coffeeMugGroup.add(mugTop);

    // Steam particle wisps above mug (hot coffee!)
    for (let s = 0; s < 3; s++) {
      const steamGeo = new THREE.PlaneGeometry(0.06, 0.12);
      const steamMat = new THREE.MeshBasicMaterial({
        color: 0xc0cde8,
        transparent: true,
        opacity: 0.18,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending
      });
      const steam = new THREE.Mesh(steamGeo, steamMat);
      steam.position.set((s - 1) * 0.04, 0.16 + s * 0.07, 0);
      steam.rotation.y = Math.random() * Math.PI;
      steam.userData = { type: "steam", idx: s, baseY: 0.16 + s * 0.07 };
      this.coffeeMugGroup.add(steam);
      this.dustParticles.push(steam);
    }

    this.roomGroup.add(this.coffeeMugGroup);
    this.coffeeTimer = 10.0;
  }

  // ==========================================================================
  // RIGHT STUDIO CORNER (Plant, Media Cabinet, Speaker, Camera, Tablet, Hex Wall & Floor Lamp)
  // ==========================================================================
  buildRightStudioCorner() {
    // Corner Accent Lights so the right studio area is clearly illuminated
    const rightCornerLight = new THREE.PointLight(0xec4899, 3.2, 14);
    rightCornerLight.position.set(6.5, 5.2, -0.8);
    this.roomGroup.add(rightCornerLight);

    const rightFillLight = new THREE.PointLight(0x06b6d4, 2.2, 12);
    rightFillLight.position.set(5.2, 3.6, 0.5);
    this.roomGroup.add(rightFillLight);

    // 1. Tall Potted Studio Plant right next to the desk (x=4.85)
    const planterMat = new THREE.MeshStandardMaterial({ color: 0x1e2030, roughness: 0.4, metalness: 0.3 });
    const planter = new THREE.Mesh(new THREE.CylinderGeometry(0.40, 0.30, 0.9, 20), planterMat);
    planter.position.set(4.85, 0.45, -2.15);
    planter.castShadow = true;
    planter.receiveShadow = true;
    this.roomGroup.add(planter);

    const soil = new THREE.Mesh(
      new THREE.CylinderGeometry(0.37, 0.37, 0.04, 18),
      new THREE.MeshStandardMaterial({ color: 0x1f140e, roughness: 0.95 })
    );
    soil.position.set(4.85, 0.89, -2.15);
    this.roomGroup.add(soil);

    const leafMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.42, metalness: 0.05 });
    const leafDarkMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.48 });
    for (let i = 0; i < 11; i++) {
      const ang = (i / 11) * Math.PI * 2;
      const tier = i % 2;
      const stemH = 0.75 + tier * 0.45;
      const leafGroup = new THREE.Group();
      leafGroup.position.set(4.85, 0.9, -2.15);
      leafGroup.rotation.y = ang;
      leafGroup.rotation.z = -(0.28 + tier * 0.14);

      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.015, 0.022, stemH, 8),
        leafDarkMat
      );
      stem.position.set(0, stemH / 2, 0);
      leafGroup.add(stem);

      const leaf = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 12, 10),
        i % 3 === 0 ? leafDarkMat : leafMat
      );
      leaf.scale.set(1.2, 0.12, 0.75);
      leaf.position.set(0.14, stemH, 0);
      leaf.rotation.z = -0.35;
      leaf.castShadow = true;
      leafGroup.add(leaf);

      this.roomGroup.add(leafGroup);
    }

    // 2. Modern Studio Side Cabinet / Pedestal (x=6.45, z=-2.15)
    const cabMat = new THREE.MeshStandardMaterial({ color: 0x1a1729, roughness: 0.38, metalness: 0.22 });
    const cabTrimMat = new THREE.MeshStandardMaterial({ color: 0x0b0c14, roughness: 0.3, metalness: 0.75 });
    const cabBody = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.95, 1.35), cabMat);
    cabBody.position.set(6.45, 1.08, -2.15);
    cabBody.castShadow = true;
    cabBody.receiveShadow = true;
    this.roomGroup.add(cabBody);

    // Cabinet legs
    [[-0.95, -0.55], [0.95, -0.55], [-0.95, 0.55], [0.95, 0.55]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.18, 12), cabTrimMat);
      leg.position.set(6.45 + lx, 0.09, -2.15 + lz);
      this.roomGroup.add(leg);
    });

    // Cabinet drawer accents + subtle LED strip
    [0.7, 1.45].forEach(dy => {
      const seam = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.025, 0.02), cabTrimMat);
      seam.position.set(6.45, dy, -1.47);
      this.roomGroup.add(seam);
    });
    const cabLed = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.03, 0.03),
      new THREE.MeshBasicMaterial({ color: 0xec4899 })
    );
    cabLed.position.set(6.45, 2.04, -1.48);
    this.roomGroup.add(cabLed);

    // 3. Studio Monitor Speaker on Cabinet (left side of cabinet)
    const spkGroup = new THREE.Group();
    spkGroup.position.set(5.8, 2.42, -2.2);
    spkGroup.rotation.y = -0.35;
    const spkBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.72, 0.52),
      new THREE.MeshStandardMaterial({ color: 0x10121c, roughness: 0.4, metalness: 0.3 })
    );
    spkBox.castShadow = true;
    const woofer = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.16, 0.04, 24),
      new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.35, metalness: 0.6 })
    );
    woofer.rotation.x = Math.PI / 2;
    woofer.position.set(0, -0.1, 0.26);
    const tweeter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 0.03, 18),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x06b6d4, emissiveIntensity: 0.6 })
    );
    tweeter.rotation.x = Math.PI / 2;
    tweeter.position.set(0, 0.18, 0.26);
    spkGroup.add(spkBox, woofer, tweeter);
    this.roomGroup.add(spkGroup);

    // 4. Graphics Drawing Tablet & Stylus (center of cabinet)
    const tablet = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.04, 0.52),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.25, metalness: 0.6 })
    );
    tablet.position.set(6.55, 2.09, -1.9);
    tablet.rotation.x = 0.14;
    const tabScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.64, 0.42),
      new THREE.MeshBasicMaterial({ color: 0x162238 })
    );
    tabScreen.rotation.x = -Math.PI / 2 + 0.14;
    tabScreen.position.set(6.55, 2.115, -1.9);
    const stylus = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.01, 0.32, 10),
      new THREE.MeshStandardMaterial({ color: 0xa855f7, metalness: 0.7, roughness: 0.2 })
    );
    stylus.rotation.z = Math.PI / 2;
    stylus.rotation.y = 0.4;
    stylus.position.set(6.6, 2.13, -1.7);
    this.roomGroup.add(tablet, tabScreen, stylus);

    // 5. Cinema / DSLR Camera on Mini Tripod (right side of cabinet)
    const camGroup = new THREE.Group();
    camGroup.position.set(7.2, 2.06, -2.2);
    camGroup.rotation.y = -0.45;
    const camBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.20, 0.18),
      new THREE.MeshStandardMaterial({ color: 0x161926, roughness: 0.35, metalness: 0.7 })
    );
    camBody.position.set(0, 0.26, 0);
    const camLens = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.08, 0.22, 18),
      new THREE.MeshStandardMaterial({ color: 0x263248, roughness: 0.2, metalness: 0.85 })
    );
    camLens.rotation.x = Math.PI / 2;
    camLens.position.set(0, 0.26, 0.16);
    const lensGlass = new THREE.Mesh(
      new THREE.CircleGeometry(0.06, 16),
      new THREE.MeshBasicMaterial({ color: 0x06b6d4 })
    );
    lensGlass.position.set(0, 0.26, 0.272);
    camGroup.add(camBody, camLens, lensGlass);

    for (let t = 0; t < 3; t++) {
      const a = (t / 3) * Math.PI * 2;
      const tLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.01, 0.22, 8), cabTrimMat);
      tLeg.position.set(Math.cos(a) * 0.08, 0.09, Math.sin(a) * 0.08);
      tLeg.rotation.z = Math.cos(a) * 0.35;
      tLeg.rotation.x = -Math.sin(a) * 0.35;
      camGroup.add(tLeg);
    }
    this.roomGroup.add(camGroup);

    // 6. Hexagonal RGB Acoustic Wall Panels on Right Wall
    const hexCoords = [
      [5.55, 6.2], [6.4, 6.2], [7.25, 6.2],
      [5.98, 5.45], [6.83, 5.45], [7.68, 5.45],
      [6.4, 4.7], [7.25, 4.7]
    ];
    const hexColors = [0x06b6d4, 0xa855f7, 0xec4899, 0xa855f7, 0x06b6d4, 0xec4899, 0xec4899, 0xa855f7];
    hexCoords.forEach(([hx, hy], idx) => {
      const hex = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.42, 0.06, 6),
        new THREE.MeshStandardMaterial({ color: 0x16192a, roughness: 0.75 })
      );
      hex.rotation.x = Math.PI / 2;
      hex.position.set(hx, hy, -4.93);
      this.roomGroup.add(hex);

      const hexRim = new THREE.Mesh(
        new THREE.TorusGeometry(0.40, 0.018, 6, 6),
        new THREE.MeshBasicMaterial({ color: hexColors[idx] })
      );
      hexRim.position.set(hx, hy, -4.89);
      this.roomGroup.add(hexRim);
    });

    // 7. Minimalist Vertical RGB Studio Floor Lamp (far right corner)
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.06, 20), cabTrimMat);
    lampBase.position.set(8.05, 0.03, -2.35);
    const lampPole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.038, 0.038, 4.6, 12),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xec4899, emissiveIntensity: 1.5 })
    );
    lampPole.position.set(8.05, 2.33, -2.35);
    this.roomGroup.add(lampBase, lampPole);
  }

  // ==========================================================================
  // RIGHT STUDIO CORNER (Matches Reference: Shelf w/ Hanging Plant, Astronaut,
  // Moon Lamp, "Design Build Innovate" Neon & White Floor Plant)
  // ==========================================================================
  buildRightStudioCornerRef() {
    const rightCornerLight = new THREE.PointLight(0xd946ef, 1.4, 11);
    rightCornerLight.position.set(7.75, 5.2, -1.2);
    this.roomGroup.add(rightCornerLight);

    const moonLight = new THREE.PointLight(0xe9d5ff, 1.6, 8);
    moonLight.position.set(8.85, 6.45, -4.1);
    this.roomGroup.add(moonLight);

    // 1. Floating Wall Shelf with Purple Under-LED Strip (shifted right to x=7.75)
    const shelfW = 3.4;
    const shelf = new THREE.Mesh(
      new THREE.BoxGeometry(shelfW, 0.14, 0.85),
      new THREE.MeshStandardMaterial({ color: 0x161424, roughness: 0.38, metalness: 0.2 })
    );
    shelf.position.set(7.75, 6.05, -4.55);
    shelf.castShadow = true;
    shelf.receiveShadow = true;
    this.roomGroup.add(shelf);

    const shelfLed = new THREE.Mesh(
      new THREE.BoxGeometry(shelfW - 0.08, 0.04, 0.05),
      new THREE.MeshBasicMaterial({ color: 0xd946ef })
    );
    shelfLed.position.set(7.75, 5.96, -4.14);
    this.roomGroup.add(shelfLed);

    const shelfLeafTex = this.createBotanicalLeafTexture();
    const shelfLeafMat = new THREE.MeshStandardMaterial({
      map: shelfLeafTex,
      alphaTest: 0.35,
      side: THREE.DoubleSide,
      roughness: 0.38,
      metalness: 0.04
    });

    // 2. Hanging Potted Plant on Left of Shelf (x=6.60) with real veined cascading leaves
    const smallPot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.21, 0.16, 0.28, 18),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4 })
    );
    smallPot.position.set(6.60, 6.26, -4.45);
    this.roomGroup.add(smallPot);

    // Lush crown leaves
    const crownLeafGeo = new THREE.PlaneGeometry(0.18, 0.36);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const cLeaf = new THREE.Mesh(crownLeafGeo, shelfLeafMat);
      cLeaf.position.set(6.60 + Math.cos(a) * 0.14, 6.42 + (i % 2) * 0.05, -4.45 + Math.sin(a) * 0.12);
      cLeaf.rotation.y = -a + Math.PI / 2;
      cLeaf.rotation.x = 0.55;
      this.roomGroup.add(cLeaf);
    }

    // Cascading trailing vine stems + veined leaves hanging down below shelf
    const vineLeafGeo = new THREE.PlaneGeometry(0.14, 0.26);
    [6.44, 6.60, 6.76].forEach((vx, vIdx) => {
      const count = vIdx === 1 ? 6 : 4;
      for (let k = 0; k < count; k++) {
        const vLeaf = new THREE.Mesh(vineLeafGeo, shelfLeafMat);
        vLeaf.position.set(vx + Math.sin(k * 1.1) * 0.04, 6.18 - k * 0.18, -4.08 + Math.cos(k) * 0.03);
        vLeaf.rotation.x = -0.35 + Math.sin(k) * 0.15;
        vLeaf.rotation.y = (k % 2 === 0 ? 0.35 : -0.35);
        vLeaf.rotation.z = Math.PI + (vIdx - 1) * 0.14;
        this.roomGroup.add(vLeaf);
      }
    });

    // 3. Detailed Seated Astronaut Figurine in Center of Shelf (x=7.75)
    const astroGroup = new THREE.Group();
    astroGroup.position.set(7.75, 6.12, -4.32);

    const suitMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, metalness: 0.1 });
    const trimDarkMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.5 });
    const goldVisorMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0x78350f,
      emissiveIntensity: 0.35,
      roughness: 0.06,
      metalness: 0.95
    });
    const packMat = new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.4 });

    // Torso, Chest Control Module & Backpack
    const astroTorso = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.135, 0.27, 16), suitMat);
    astroTorso.position.set(0, 0.17, 0);
    const chestBox = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.10, 0.04), packMat);
    chestBox.position.set(0, 0.19, 0.12);
    const btnRed = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, 0.015), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    btnRed.position.set(-0.035, 0.19, 0.142);
    const btnCyan = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, 0.015), new THREE.MeshBasicMaterial({ color: 0x06b6d4 }));
    btnCyan.position.set(0.035, 0.19, 0.142);
    const astroPack = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, 0.12), packMat);
    astroPack.position.set(0, 0.18, -0.12);

    // Helmet, Comms Pods & Gold Reflective Visor
    const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.155, 20, 20), suitMat);
    helmet.position.set(0, 0.40, 0.01);
    const visor = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), goldVisorMat);
    visor.scale.set(1.02, 0.84, 0.62);
    visor.position.set(0, 0.40, 0.095);
    [-0.15, 0.15].forEach(cx => {
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.03, 12), trimDarkMat);
      pod.rotation.z = Math.PI / 2;
      pod.position.set(cx, 0.40, 0.01);
      astroGroup.add(pod);
    });

    // Sitting Legs with Knee Pads & Boots dangling over shelf edge
    [-0.068, 0.068].forEach(lx => {
      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.044, 0.19, 12), suitMat);
      thigh.rotation.x = Math.PI / 2;
      thigh.position.set(lx, 0.04, 0.10);
      const knee = new THREE.Mesh(new THREE.SphereGeometry(0.046, 10, 10), trimDarkMat);
      knee.position.set(lx, 0.04, 0.19);
      const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.038, 0.19, 12), suitMat);
      shin.position.set(lx, -0.06, 0.19);
      const boot = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.055, 0.12), trimDarkMat);
      boot.position.set(lx, -0.15, 0.21);
      astroGroup.add(thigh, knee, shin, boot);
    });

    // Articulated Arms & Gloves
    [-0.15, 0.15].forEach((ax, idx) => {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.034, 0.20, 10), suitMat);
      arm.position.set(ax, 0.16, 0.07);
      arm.rotation.x = -0.7;
      arm.rotation.z = idx === 0 ? 0.22 : -0.22;
      const glove = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 10), trimDarkMat);
      glove.position.set(ax * 0.92, 0.08, 0.14);
      astroGroup.add(arm, glove);
    });

    astroGroup.add(astroTorso, chestBox, btnRed, btnCyan, astroPack, helmet, visor);
    this.roomGroup.add(astroGroup);

    // 4. Glowing World Map Globe Lamp on Right of Shelf (x=8.85)
    const globeStandMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.28, metalness: 0.85 });
    const moonBase = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.06, 18), globeStandMat);
    moonBase.position.set(8.85, 6.15, -4.42);

    const globeArc = new THREE.Mesh(new THREE.TorusGeometry(0.30, 0.015, 10, 24, Math.PI), globeStandMat);
    globeArc.rotation.z = -Math.PI / 2 + 0.35;
    globeArc.position.set(8.85, 6.46, -4.42);

    const worldTex = this.createWorldMapLampTexture();
    const moonLamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.27, 28, 28),
      new THREE.MeshStandardMaterial({
        map: worldTex,
        emissiveMap: worldTex,
        emissive: 0xf5d0fe,
        emissiveIntensity: 1.15,
        roughness: 0.35
      })
    );
    moonLamp.position.set(8.85, 6.46, -4.42);
    moonLamp.rotation.y = -0.6;
    moonLamp.rotation.z = 0.22;

    // Soft outer light-violet/pink glow halo around the globe
    const globeHalo = new THREE.Mesh(
      new THREE.SphereGeometry(0.33, 24, 24),
      new THREE.MeshBasicMaterial({
        color: 0xe9d5ff,
        transparent: true,
        opacity: 0.12,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    globeHalo.position.set(8.85, 6.46, -4.42);
    this.roomGroup.add(moonBase, globeArc, moonLamp, globeHalo);

    // 5. "Design / Build / Innovate" Neon Wall Sign Below Shelf (x=6.15, y=4.15)
    const quoteCanvas = document.createElement("canvas");
    quoteCanvas.width = 768;
    quoteCanvas.height = 512;
    const qctx = quoteCanvas.getContext("2d");
    qctx.clearRect(0, 0, 768, 512);

    qctx.font = "italic 900 84px 'Outfit', sans-serif";
    qctx.textAlign = "left";
    // Crisp, sharp white text (no heavy blur)
    qctx.shadowColor = "rgba(0, 0, 0, 0.5)";
    qctx.shadowBlur = 4;
    qctx.fillStyle = "#ffffff";
    qctx.fillText("Design", 70, 125);
    qctx.fillText("Build", 70, 225);
    qctx.fillText("Innovate", 70, 325);

    qctx.strokeStyle = "#ffffff";
    qctx.lineWidth = 9;
    qctx.lineCap = "round";
    qctx.beginPath();
    qctx.moveTo(72, 375);
    qctx.quadraticCurveTo(260, 348, 455, 368);
    qctx.stroke();

    const quoteTex = new THREE.CanvasTexture(quoteCanvas);
    const quoteMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 2.8),
      new THREE.MeshBasicMaterial({ map: quoteTex, transparent: true })
    );
    quoteMesh.position.set(8.65, 3.85, -4.90);
    this.roomGroup.add(quoteMesh);

    // 6. Tall Potted Plant in Clean White Cylinder Pot on Floor (x=7.45, z=-2.45)
    const whitePot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.36, 0.92, 24),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.08 })
    );
    whitePot.position.set(7.45, 0.46, -2.45);
    whitePot.castShadow = true;
    whitePot.receiveShadow = true;
    this.roomGroup.add(whitePot);

    const floorSoil = new THREE.Mesh(
      new THREE.CylinderGeometry(0.39, 0.39, 0.04, 18),
      new THREE.MeshStandardMaterial({ color: 0x1f140e, roughness: 0.95 })
    );
    floorSoil.position.set(7.45, 0.91, -2.45);
    this.roomGroup.add(floorSoil);

    const leafTex = this.createBotanicalLeafTexture();
    const floorLeafMat = new THREE.MeshStandardMaterial({
      map: leafTex,
      alphaTest: 0.35,
      side: THREE.DoubleSide,
      roughness: 0.38,
      metalness: 0.04
    });
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.55 });

    // 14 natural arched stems & veined tropical leaves (inner upright + outer drooping)
    for (let i = 0; i < 14; i++) {
      const ang = (i / 14) * Math.PI * 2 + (i % 2) * 0.18;
      const isInner = i % 3 === 0;
      const stemH = isInner ? 1.15 + (i % 2) * 0.25 : 0.72 + (i % 3) * 0.22;
      const lGroup = new THREE.Group();
      lGroup.position.set(7.45, 0.90, -2.45);
      lGroup.rotation.y = ang;

      // Curved stem
      const stemTilt = isInner ? 0.14 : 0.34;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.022, stemH, 8), stemMat);
      stem.position.set(Math.sin(stemTilt) * (stemH * 0.45), Math.cos(stemTilt) * (stemH * 0.45), 0);
      stem.rotation.z = -stemTilt;
      lGroup.add(stem);

      // Arched 3D Leaf Blade (curved vertices along length)
      const leafW = isInner ? 0.34 : 0.40;
      const leafH = isInner ? 0.76 : 0.88;
      const leafGeo = new THREE.PlaneGeometry(leafW, leafH, 4, 10);
      const posAttr = leafGeo.attributes.position;
      for (let v = 0; v < posAttr.count; v++) {
        const lx = posAttr.getX(v);
        const ly = posAttr.getY(v); // -leafH/2 to +leafH/2
        const t = (ly + leafH / 2) / leafH; // 0 at stem base -> 1 at leaf tip
        // Arch outward & droop gracefully near tip + subtle V-fold across width
        const archZ = Math.pow(t, 1.7) * 0.24 - Math.abs(lx) * 0.16;
        posAttr.setZ(v, archZ);
      }
      leafGeo.computeVertexNormals();

      const blade = new THREE.Mesh(leafGeo, floorLeafMat);
      blade.position.set(Math.sin(stemTilt) * stemH, Math.cos(stemTilt) * stemH + leafH * 0.34, 0);
      blade.rotation.y = Math.PI / 2;
      blade.rotation.x = isInner ? 0.28 : 0.56;
      blade.castShadow = true;
      lGroup.add(blade);

    this.roomGroup.add(lGroup);
    }
  }

  // ==========================================================================
  // ANIMATED 3D STUDIO CAT (Walks in on floor, looks up at monitor, then leaves)
  // ==========================================================================
  // ==========================================================================
  // ANIMATED 3D STUDIO CAT (Sculpted feline anatomy + sniff, sit, watch & stretch)
  // ==========================================================================
  buildStudioCat() {
    this.catGroup = new THREE.Group();
    this.catGroup.position.set(-9.5, 0, 2.6);
    this.catGroup.scale.set(1.22, 1.22, 1.22);
    this.catGroup.visible = false;

    // Shared lightweight materials (no dynamic PointLight for better GPU performance)
    const furMat = new THREE.MeshStandardMaterial({ color: 0xf4a261, emissive: 0x3b1d06, emissiveIntensity: 0.22, roughness: 0.65 });
    const stripeMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, emissive: 0x260c03, emissiveIntensity: 0.15, roughness: 0.72 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, emissive: 0x1e293b, emissiveIntensity: 0.18, roughness: 0.55 });
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.65, roughness: 0.1 });
    const slitMat = new THREE.MeshStandardMaterial({ color: 0x020617, roughness: 0.1 });
    const noseMat = new THREE.MeshStandardMaterial({ color: 0xf472b6, emissive: 0x831843, emissiveIntensity: 0.2, roughness: 0.35 });
    const earInnerMat = new THREE.MeshStandardMaterial({ color: 0xfbcfe8, roughness: 0.55 });
    const collarMat = new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0xa855f7, emissiveIntensity: 0.5 });
    const bellMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.55, metalness: 0.85, roughness: 0.2 });

    this.catBodyGroup = new THREE.Group();
    this.catGroup.add(this.catBodyGroup);

    // Flexible Spine: Front Shoulder Group & Rear Hip Group for realistic twist/stretch
    this.catFrontTorso = new THREE.Group();
    this.catRearTorso = new THREE.Group();
    this.catBodyGroup.add(this.catFrontTorso, this.catRearTorso);

    // Sculpted Feline Torso (leaner waist, muscular shoulders & rounded haunches)
    const torsoPts = [
      new THREE.Vector2(0.01, -0.35),
      new THREE.Vector2(0.135, -0.30),
      new THREE.Vector2(0.155, -0.18),
      new THREE.Vector2(0.118, -0.02),
      new THREE.Vector2(0.145, 0.17),
      new THREE.Vector2(0.125, 0.29),
      new THREE.Vector2(0.01, 0.33)
    ];
    const bodyGeo = new THREE.LatheGeometry(torsoPts, 14);
    const body = new THREE.Mesh(bodyGeo, furMat);
    body.rotation.z = -Math.PI / 2;
    body.scale.set(0.92, 1.0, 0.82);
    body.position.set(0, 0.36, 0);
    body.castShadow = true;
    this.catBodyGroup.add(body);

    // Tabby Back Stripes (shared geometry)
    const stripeGeo = new THREE.TorusGeometry(0.132, 0.016, 5, 12, Math.PI);
    [-0.15, -0.03, 0.09].forEach(sx => {
      const stripe = new THREE.Mesh(stripeGeo, stripeMat);
      stripe.rotation.y = Math.PI / 2;
      stripe.position.set(sx, 0.37, 0);
      this.catBodyGroup.add(stripe);
    });

    // White Chest Bib
    const chest = new THREE.Mesh(new THREE.SphereGeometry(0.125, 10, 10), whiteMat);
    chest.scale.set(0.88, 1.15, 0.78);
    chest.position.set(0.24, 0.34, 0);
    this.catFrontTorso.add(chest);

    // Graceful Arched Neck
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.108, 0.22, 10), furMat);
    neck.position.set(0.28, 0.47, 0);
    neck.rotation.z = -0.40;
    this.catFrontTorso.add(neck);

    // Collar & Gold Bell
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.016, 6, 14), collarMat);
    collar.rotation.y = Math.PI / 2;
    collar.rotation.x = 0.35;
    collar.position.set(0.28, 0.46, 0);
    this.catFrontTorso.add(collar);

    const bell = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), bellMat);
    bell.position.set(0.37, 0.38, 0);
    this.catFrontTorso.add(bell);

    // Sculpted Feline Head with animated ears & blinkable eyes
    this.catHead = new THREE.Group();
    this.catHead.position.set(0.34, 0.59, 0);

    const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), furMat);
    cranium.scale.set(1.02, 0.90, 1.06);
    cranium.castShadow = true;
    this.catHead.add(cranium);

    // Forehead tabby 'M' marking
    const browMark = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.01, 0.06), stripeMat);
    browMark.position.set(0.11, 0.085, 0);
    browMark.rotation.z = -0.35;
    this.catHead.add(browMark);

    this.catEars = [];
    this.catEyes = [];
    const cheekGeo = new THREE.SphereGeometry(0.072, 8, 8);
    const padGeo = new THREE.SphereGeometry(0.045, 8, 8);
    const eyeGeo = new THREE.SphereGeometry(0.028, 10, 8);
    const slitGeo = new THREE.BoxGeometry(0.011, 0.036, 0.009);
    const earGeo = new THREE.ConeGeometry(0.062, 0.16, 4);
    const earInGeo = new THREE.ConeGeometry(0.036, 0.105, 4);
    const whiskerGeo = new THREE.BoxGeometry(0.004, 0.004, 0.145);

    [-1, 1].forEach(side => {
      const cz = side * 0.082;
      const cheek = new THREE.Mesh(cheekGeo, furMat);
      cheek.scale.set(0.85, 0.76, 1.1);
      cheek.position.set(0.03, -0.04, cz);
      this.catHead.add(cheek);

      const pad = new THREE.Mesh(padGeo, whiteMat);
      pad.position.set(0.122, -0.044, cz * 0.45);
      this.catHead.add(pad);

      // Eye group for natural blinking
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(0.115, 0.034, side * 0.066);
      const eye = new THREE.Mesh(eyeGeo, eyeMat);
      eye.scale.set(0.8, 1.0, 1.1);
      const slit = new THREE.Mesh(slitGeo, slitMat);
      slit.position.set(0.022, 0, 0);
      eyeGroup.add(eye, slit);
      this.catHead.add(eyeGroup);
      this.catEyes.push(eyeGroup);

      // Articulated Ear group for ear twitches
      const earGroup = new THREE.Group();
      earGroup.position.set(-0.01, 0.12, side * 0.075);
      earGroup.rotation.x = side * 0.28;
      const ear = new THREE.Mesh(earGeo, furMat);
      ear.position.set(0, 0.055, 0);
      ear.rotation.y = Math.PI / 4;
      const earIn = new THREE.Mesh(earInGeo, earInnerMat);
      earIn.position.set(0.016, 0.045, 0);
      earIn.rotation.y = Math.PI / 4;
      earGroup.add(ear, earIn);
      this.catHead.add(earGroup);
      this.catEars.push(earGroup);

      // Whiskers
      [-0.013, 0.011].forEach(wy => {
        const whisker = new THREE.Mesh(whiskerGeo, whiteMat);
        whisker.position.set(0.132, -0.044 + wy, side * 0.112);
        whisker.rotation.y = side * -0.22;
        this.catHead.add(whisker);
      });
    });

    // Pink Triangle Nose
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.020, 0.020, 3), noseMat);
    nose.rotation.x = Math.PI;
    nose.rotation.z = -Math.PI / 2;
    nose.position.set(0.162, -0.015, 0);
    this.catHead.add(nose);

    this.catFrontTorso.add(this.catHead);

    // 4 Articulated Feline Legs (Front: shoulder+forearm; Hind: angled thigh+hock+paw)
    this.catLegs = [];
    const frontUpperGeo = new THREE.CylinderGeometry(0.038, 0.028, 0.15, 8);
    const frontLowerGeo = new THREE.CylinderGeometry(0.026, 0.022, 0.14, 8);
    const hindThighGeo = new THREE.CylinderGeometry(0.052, 0.034, 0.16, 8);
    const hindShinGeo = new THREE.CylinderGeometry(0.028, 0.022, 0.15, 8);
    const pawGeo = new THREE.SphereGeometry(0.033, 8, 8);

    [
      { x: 0.20, z: 0.078, isFront: true },
      { x: 0.20, z: -0.078, isFront: true },
      { x: -0.21, z: 0.084, isFront: false },
      { x: -0.21, z: -0.084, isFront: false }
    ].forEach(({ x, z, isFront }) => {
      const legPivot = new THREE.Group();
      legPivot.position.set(x, 0.30, z);

      const upperMesh = new THREE.Mesh(isFront ? frontUpperGeo : hindThighGeo, furMat);
      upperMesh.position.set(isFront ? 0 : -0.02, -0.075, 0);
      if (!isFront) upperMesh.rotation.z = -0.28; // Feline thigh angle
      upperMesh.castShadow = true;

      const lowerPivot = new THREE.Group();
      lowerPivot.position.set(isFront ? 0 : -0.04, -0.145, 0);

      const lowerMesh = new THREE.Mesh(isFront ? frontLowerGeo : hindShinGeo, furMat);
      lowerMesh.position.set(isFront ? 0 : 0.02, -0.07, 0);
      if (!isFront) lowerMesh.rotation.z = 0.22; // Feline hock angle

      const paw = new THREE.Mesh(pawGeo, whiteMat);
      paw.scale.set(1.32, 0.52, 0.92);
      paw.position.set(isFront ? 0.02 : 0.04, -0.14, 0);
      lowerPivot.add(lowerMesh, paw);

      legPivot.add(upperMesh, lowerPivot);
      legPivot.userData = { lowerPivot, isFront };
      this.catBodyGroup.add(legPivot);
      this.catLegs.push(legPivot);
    });

    // Hierarchical 3-Segment Whip Tail (wave propagates from base -> mid -> tip)
    this.catTailBase = new THREE.Group();
    this.catTailBase.position.set(-0.32, 0.41, 0);
    const t1 = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.030, 0.20, 8), furMat);
    t1.position.set(-0.07, 0.07, 0);
    t1.rotation.z = 0.80;
    this.catTailBase.add(t1);

    this.catTailMid = new THREE.Group();
    this.catTailMid.position.set(-0.14, 0.14, 0);
    const t2 = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.024, 0.20, 8), stripeMat);
    t2.position.set(-0.04, 0.09, 0);
    t2.rotation.z = 0.35;
    this.catTailMid.add(t2);

    this.catTailTip = new THREE.Group();
    this.catTailTip.position.set(-0.07, 0.18, 0);
    const t3 = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.020, 0.16, 8), furMat);
    t3.position.set(0.02, 0.075, 0);
    t3.rotation.z = -0.32;
    const tTip = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), whiteMat);
    tTip.position.set(0.045, 0.15, 0);
    this.catTailTip.add(t3, tTip);

    this.catTailMid.add(this.catTailTip);
    this.catTailBase.add(this.catTailMid);
    this.catRearTorso.add(this.catTailBase);

    // Soft dynamic contact shadow on the floor directly beneath the cat
    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sctx = shadowCanvas.getContext("2d");
    const sgrad = sctx.createRadialGradient(64, 64, 6, 64, 64, 62);
    sgrad.addColorStop(0, "rgba(2, 4, 14, 0.72)");
    sgrad.addColorStop(0.55, "rgba(2, 4, 14, 0.34)");
    sgrad.addColorStop(1, "rgba(2, 4, 14, 0)");
    sctx.fillStyle = sgrad;
    sctx.fillRect(0, 0, 128, 128);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    this.catShadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.85
    });
    this.catShadow = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.52), this.catShadowMat);
    this.catShadow.rotation.x = -Math.PI / 2;
    this.catShadow.position.set(0.02, 0.008, 0);
    this.catGroup.add(this.catShadow);

    this.roomGroup.add(this.catGroup);
    this.catVisiting = false;
    this.catWalking = false;
    this.catSitting = false;
    this.catRolling = false;
    this.catJumping = false;
    this.catPawing = false;
    this.catCreeping = false;
    this.catShaking = false;
    this.boyLookingAtCat = false;
    this.catWalkPhase = 0;
    this.catWalkSpeed = 0;
    this.catBlinkTimer = 2.0;
    this.catTimer = 0.0;
  }

  // Helper to steer the cat smoothly along a curved Catmull-Rom path (never a straight car line)
  animateCatAlongCurve(tl, points, duration, ease = "sine.inOut") {
    const curve = new THREE.CatmullRomCurve3(points);
    const state = { t: 0, prevT: 0 };
    const totalLen = curve.getLength();

    tl.to(state, {
      t: 1,
      duration,
      ease,
      onStart: () => { this.catWalking = true; },
      onUpdate: () => {
        const pos = curve.getPointAt(state.t);
        const tan = curve.getTangentAt(state.t);
        this.catGroup.position.copy(pos);

        // Smoothly steer body yaw toward tangent direction
        const targetYaw = Math.atan2(-tan.z, tan.x);
        let diff = targetYaw - this.catGroup.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.catGroup.rotation.y += diff * 0.22;

        // Drive leg speed from actual distance traveled so paws never skate
        const dt = Math.max(0, state.t - state.prevT);
        state.prevT = state.t;
        const stepDist = dt * totalLen;
        this.catWalkPhase += stepDist * 7.8;
        this.catWalkSpeed = Math.min(1.4, stepDist * 45.0);
      },
      onComplete: () => {
        this.catWalking = false;
        this.catWalkSpeed = 0;
      }
    });
  }

  triggerCatVisit() {
    if (this.catVisiting || !this.catGroup) return;
    this.catVisiting = true;
    this.catWalking = false;
    this.catSitting = false;
    this.catRolling = false;
    this.catJumping = false;
    this.catPawing = false;
    this.catCreeping = true;
    this.catShaking = false;
    this.catWalkPhase = 0;
    this.catWalkSpeed = 0;

    this.catGroup.visible = true;
    this.catGroup.position.set(-9.5, 0, -0.6);
    this.catGroup.rotation.set(0, 0.15, 0);
    this.catBodyGroup.rotation.set(0, 0, 0);
    this.catBodyGroup.position.set(0, -0.06, 0); // Crouched low, afraid posture
    this.catFrontTorso.position.set(0, 0, 0);
    this.catFrontTorso.rotation.set(0, 0, 0);
    this.catRearTorso.position.set(0, 0, 0);
    this.catRearTorso.rotation.set(0, 0, 0);
    this.catHead.rotation.set(0, 0, 0);

    const tl = gsap.timeline();

    // 1. Stealthy, cautious feline stalk toward the bookshelf's last empty row (no shaking)
    this.animateCatAlongCurve(tl, [
      new THREE.Vector3(-9.5, 0, -0.6),
      new THREE.Vector3(-8.2, 0, -1.05),
      new THREE.Vector3(-7.1, 0, -1.30)
    ], 3.4, "power1.inOut");

    // Natural stalker pause: freeze silently & scan left-right before continuing
    tl.to(this.catHead.rotation, { y: 0.32, z: -0.08, duration: 0.42, ease: "sine.out" });
    tl.to(this.catHead.rotation, { y: -0.28, z: -0.06, duration: 0.50, ease: "sine.inOut" });
    tl.to(this.catHead.rotation, { y: 0.05, z: -0.10, duration: 0.30, ease: "sine.out" });

    // Creep slowly right up to the bottom empty row of the bookshelf (x=-5.7, z=-1.38)
    this.animateCatAlongCurve(tl, [
      new THREE.Vector3(-7.1, 0, -1.30),
      new THREE.Vector3(-6.35, 0, -1.36),
      new THREE.Vector3(-5.7, 0, -1.38)
    ], 2.6, "power1.inOut");

    // Peek curiously into the last empty row before the boy notices
    tl.to(this.catHead.rotation, { y: 0.45, z: -0.08, duration: 0.45, ease: "sine.inOut" });

    // 2. Boy turns ONLY his head toward the bookshelf first; 0.18s later cat notices, shocks & jumps back!
    tl.add(() => {
      if (!this.isReaching) {
        this.boyLookingAtCat = true;
        gsap.to(this.headGroup.rotation, { y: 0.85, x: -0.18, z: 0.06, duration: 0.32, ease: "power2.out" });
      }
    });

    tl.add(() => {
      this.catCreeping = false;
      this.catWalking = false;
      this.catShaking = true;
      this.catJumping = true;
    }, "+=0.18");

    // Startled crouch then spring backward in panic away from the bookshelf!
    tl.to(this.catBodyGroup.position, { y: -0.07, duration: 0.09, ease: "power2.in" });
    tl.to(this.catBodyGroup.position, { y: 0.24, duration: 0.16, ease: "power2.out" });
    tl.to(this.catGroup.position, { x: -6.25, z: -0.45, duration: 0.30, ease: "power2.out" }, "<");
    tl.to(this.catBodyGroup.rotation, { z: 0.18, duration: 0.14, ease: "power2.out" }, "<");
    tl.to(this.catBodyGroup.position, { y: 0, duration: 0.15, ease: "power2.in" });
    tl.to(this.catBodyGroup.rotation, { z: 0, duration: 0.16, ease: "power2.out" }, "<");

    // Land & tremble with panic for a moment while staring at the boy
    tl.add(() => { this.catJumping = false; });
    tl.to(this.catHead.rotation, { z: 0.22, y: -0.28, duration: 0.25, ease: "power2.out" });
    tl.to(this.catHead.rotation, { z: 0.18, y: -0.22, duration: 0.55 });
    tl.add(() => {
      this.catShaking = false;
      this.catHead.rotation.set(0, 0, 0);
    });

    // 3. Boy turns his head back to the monitor; cat calms down & approaches the monitor
    tl.add(() => {
      if (this.boyLookingAtCat) {
        gsap.to(this.headGroup.rotation, {
          y: 0, x: 0, z: 0, duration: 0.45, ease: "power2.inOut",
          onComplete: () => { this.boyLookingAtCat = false; }
        });
      }
    });

    this.animateCatAlongCurve(tl, [
      new THREE.Vector3(-6.25, 0, -0.45),
      new THREE.Vector3(-4.2, 0, 0.95),
      new THREE.Vector3(-1.65, 0, 1.50)
    ], 2.2, "sine.inOut");

    // 4. Sit beside the chair and look up curiously at the monitor for ~6.5 seconds
    tl.add(() => { this.catSitting = true; });
    tl.to(this.catGroup.rotation, { y: 1.08, duration: 0.42, ease: "power2.out" });
    tl.to(this.catBodyGroup.rotation, { z: 0.36, duration: 0.42, ease: "power2.out" }, "<0.05");
    tl.to(this.catBodyGroup.position, { y: -0.09, duration: 0.42, ease: "power2.out" }, "<");

    tl.to(this.catHead.rotation, { z: 0.36, x: 0.14, y: 0.16, duration: 0.5, ease: "power2.out" }, "<0.1");
    tl.to(this.catHead.rotation, { z: 0.38, x: -0.18, y: -0.14, duration: 1.4, delay: 0.6, ease: "sine.inOut" });
    tl.add(() => { this.catPawing = true; });
    tl.to(this.catHead.rotation, { z: 0.34, x: 0.16, y: 0.18, duration: 1.3, ease: "sine.inOut" });
    tl.add(() => { this.catPawing = false; });
    tl.to(this.catHead.rotation, { z: 0.40, x: -0.12, y: -0.08, duration: 1.4, delay: 0.5, ease: "sine.inOut" });
    tl.to(this.catHead.rotation, { z: 0.35, x: 0.05, y: 0.10, duration: 0.9, ease: "sine.inOut" });

    // 5. Stand up & stretch, then walk away along a curved path
    tl.add(() => { this.catSitting = false; });
    tl.to(this.catHead.rotation, { z: 0, x: 0, y: 0, duration: 0.30, delay: 0.2, ease: "power2.inOut" });
    tl.to(this.catBodyGroup.rotation, { z: 0, duration: 0.30, ease: "power2.inOut" }, "<");
    tl.to(this.catBodyGroup.position, { y: 0, duration: 0.30, ease: "power2.inOut" }, "<");
    tl.to(this.catGroup.rotation, { y: -0.18, duration: 0.30, ease: "power2.inOut" }, "<");

    tl.to(this.catFrontTorso.position, { y: -0.13, x: 0.04, duration: 0.35, ease: "power2.out" });
    tl.to(this.catBodyGroup.rotation, { z: -0.16, duration: 0.35, ease: "power2.out" }, "<");
    tl.to(this.catFrontTorso.position, { y: 0, x: 0, duration: 0.32, delay: 0.35, ease: "power2.inOut" });
    tl.to(this.catBodyGroup.rotation, { z: 0, duration: 0.32, ease: "power2.inOut" }, "<");

    this.animateCatAlongCurve(tl, [
      new THREE.Vector3(-1.65, 0, 1.50),
      new THREE.Vector3(0.2, 0, 2.40),
      new THREE.Vector3(2.8, 0, 2.70),
      new THREE.Vector3(5.8, 0, 2.05),
      new THREE.Vector3(9.8, 0, 2.60)
    ], 4.2, "sine.inOut");

    tl.add(() => {
      this.catWalking = false;
      this.catVisiting = false;
      this.catCreeping = false;
      this.catShaking = false;
      this.boyLookingAtCat = false;
      this.catGroup.visible = false;
    });
  }

  createBotanicalLeafTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, 256, 512);

    // Pointed tropical leaf silhouette
    ctx.beginPath();
    ctx.moveTo(128, 498);
    ctx.bezierCurveTo(32, 410, 14, 210, 128, 18);
    ctx.bezierCurveTo(242, 210, 224, 410, 128, 498);
    ctx.closePath();

    const grad = ctx.createLinearGradient(0, 18, 256, 498);
    grad.addColorStop(0, "#4ade80");
    grad.addColorStop(0.35, "#22c55e");
    grad.addColorStop(0.75, "#15803d");
    grad.addColorStop(1, "#065f46");
    ctx.fillStyle = grad;
    ctx.fill();

    // Sunlit variegated highlight patch on left lobe
    ctx.fillStyle = "rgba(163, 230, 53, 0.28)";
    ctx.beginPath();
    ctx.ellipse(98, 220, 34, 110, -0.15, 0, Math.PI * 2);
    ctx.fill();

    // Central midrib vein
    ctx.strokeStyle = "#bef264";
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(128, 492);
    ctx.lineTo(128, 36);
    ctx.stroke();

    // Lateral feather veins
    ctx.strokeStyle = "rgba(190, 242, 100, 0.58)";
    ctx.lineWidth = 2.2;
    for (let y = 90; y <= 430; y += 36) {
      const span = Math.sin(((y - 20) / 470) * Math.PI) * 86;
      ctx.beginPath();
      ctx.moveTo(128, y);
      ctx.quadraticCurveTo(128 - span * 0.5, y - 14, 128 - span, y - 26);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(128, y);
      ctx.quadraticCurveTo(128 + span * 0.5, y - 14, 128 + span, y - 26);
      ctx.stroke();
    }

    return new THREE.CanvasTexture(canvas);
  }

  createWorldMapLampTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");

    // Bright Light-Pink / Light-Violet Glowing Oceans
    const ocean = ctx.createLinearGradient(0, 0, 0, 256);
    ocean.addColorStop(0, "#fdf4ff");
    ocean.addColorStop(0.5, "#f5d0fe");
    ocean.addColorStop(1, "#ddd6fe");
    ctx.fillStyle = ocean;
    ctx.fillRect(0, 0, 512, 256);

    // Subtle latitude & longitude grid
    ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
    ctx.lineWidth = 1;
    for (let x = 0; x < 512; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 256); ctx.stroke(); }
    for (let y = 0; y < 256; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke(); }

    // Distinct Deep-Violet Continents so the World Map stands out clearly
    ctx.fillStyle = "#6b21a8";
    const blobs = [
      // North America
      [[75, 62], [135, 50], [160, 88], [130, 122], [95, 112]],
      // South America
      [[135, 132], [170, 146], [162, 198], [140, 212], [126, 165]],
      // Europe
      [[238, 52], [290, 48], [302, 82], [250, 90]],
      // Africa
      [[244, 98], [302, 98], [312, 148], [282, 192], [256, 152]],
      // Asia
      [[305, 42], [415, 48], [435, 98], [385, 128], [322, 116]],
      // Australia
      [[400, 158], [448, 162], [444, 196], [398, 190]],
      // Greenland
      [[165, 22], [206, 20], [198, 46], [168, 44]]
    ];
    blobs.forEach(pts => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
      ctx.fill();
    });

    return new THREE.CanvasTexture(canvas);
  }

  triggerDrinkCoffee() {
    if (this.isReaching || !this.coffeeMugGroup) return;
    this.isReaching = true;

    const tl = gsap.timeline();

    // 1. Reach right hand over to the coffee mug
    tl.to(this.chairSwivelGroup.rotation, { y: -0.14, duration: 0.4, ease: "power2.out" });
    tl.to(this.headGroup.rotation, { y: -0.16, x: 0.08, duration: 0.4, ease: "power2.out" }, "<");
    tl.to(this.rightShoulderGroup.rotation, { x: 0.08, y: -0.24, z: 0.06, duration: 0.45, ease: "power2.out" }, "<");
    tl.to(this.rightElbowGroup.rotation, { x: 0.12, y: -0.08, duration: 0.45, ease: "power2.out" }, "<");

    // 2. Lift mug & right hand up to mouth for a sip
    tl.to(this.rightShoulderGroup.rotation, { x: 0.45, y: 0.25, z: -0.18, duration: 0.6, ease: "power2.inOut" });
    tl.to(this.rightElbowGroup.rotation, { x: 0.62, y: 0.32, duration: 0.6, ease: "power2.inOut" }, "<");
    tl.to(this.coffeeMugGroup.position, { x: 0.22, y: 3.68, z: -0.96, duration: 0.6, ease: "power2.inOut" }, "<");
    tl.to(this.coffeeMugGroup.rotation, { x: 0.42, duration: 0.6, ease: "power2.inOut" }, "<");
    tl.to(this.headGroup.rotation, { x: 0.16, y: -0.06, duration: 0.5, ease: "power2.out" }, "<0.1");

    // 3. Hold sip briefly, then place mug back down on desk
    tl.to(this.coffeeMugGroup.position, {
      x: this.coffeeMugBasePos.x,
      y: this.coffeeMugBasePos.y,
      z: this.coffeeMugBasePos.z,
      duration: 0.6,
      ease: "power2.inOut",
      delay: 0.75
    });
    tl.to(this.coffeeMugGroup.rotation, { x: 0, duration: 0.5, ease: "power2.inOut" }, "<");
    tl.to(this.rightShoulderGroup.rotation, { x: 0.08, y: -0.24, z: 0.06, duration: 0.55, ease: "power2.inOut" }, "<");
    tl.to(this.rightElbowGroup.rotation, { x: 0.12, y: -0.08, duration: 0.55, ease: "power2.inOut" }, "<");

    // 4. Return right hand smoothly back to mouse
    tl.to(this.rightShoulderGroup.rotation, { x: 0, y: 0, z: 0, duration: 0.5, ease: "power2.out" });
    tl.to(this.rightElbowGroup.rotation, { x: 0, y: 0, z: 0, duration: 0.5, ease: "power2.out" }, "<");
    tl.to(this.chairSwivelGroup.rotation, { y: 0, duration: 0.5, ease: "power2.out" }, "<");
    tl.to(this.headGroup.rotation, { x: 0, y: 0, duration: 0.45, ease: "power2.out" }, "<");

    tl.add(() => {
      this.isReaching = false;
    });

    // Headphone Stand (desk, between keyboard and PC)
    const standBaseGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.04, 16);
    const standMat = new THREE.MeshStandardMaterial({ color: 0x090a11, roughness: 0.3, metalness: 0.8 });
    const hpBase = new THREE.Mesh(standBaseGeo, standMat);
    hpBase.position.set(2.4, 2.84, -2.5);
    this.roomGroup.add(hpBase);

    const standPoleGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.55, 12);
    const hpPole = new THREE.Mesh(standPoleGeo, standMat);
    hpPole.position.set(2.4, 3.12, -2.5);
    this.roomGroup.add(hpPole);

    // USB Hub on desk
    const hubGeo = new THREE.BoxGeometry(0.32, 0.065, 0.12);
    const hubMat = new THREE.MeshStandardMaterial({ color: 0x0c0c18, roughness: 0.35 });
    const hub = new THREE.Mesh(hubGeo, hubMat);
    hub.position.set(-1.6, 2.85, -1.55);
    this.roomGroup.add(hub);

    // USB port glows
    for (let u = 0; u < 3; u++) {
      const portGeo = new THREE.BoxGeometry(0.028, 0.022, 0.01);
      const portMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4 });
      const port = new THREE.Mesh(portGeo, portMat);
      port.position.set(-1.72 + u * 0.10, 2.858, -1.49);
      this.roomGroup.add(port);
    }

    // Cable management: a few dark cable bundles near the desk back
    const cableColors = [0x0e0f18, 0x14101e, 0x0a0a14];
    [[-1.0, 2.71, -3.1], [0.5, 2.71, -3.1], [1.8, 2.71, -3.1]].forEach((pos, i) => {
      const cableGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.45, 8);
      const cableMat = new THREE.MeshStandardMaterial({ color: cableColors[i], roughness: 0.9 });
      const cable = new THREE.Mesh(cableGeo, cableMat);
      cable.position.set(...pos);
      cable.rotation.z = Math.PI / 2;
      this.roomGroup.add(cable);
    });

    // Neon LED strip along back of desk (wall-touching edge glow effect)
    const ledBarGeo = new THREE.BoxGeometry(6.2, 0.035, 0.035);
    const ledBarMat = new THREE.MeshBasicMaterial({ color: 0xa855f7 });
    const ledBar = new THREE.Mesh(ledBarGeo, ledBarMat);
    ledBar.position.set(0, 2.71, -3.58);
    this.roomGroup.add(ledBar);

    // Ceiling Softbox (subtle secondary fill)
    const softboxGeo = new THREE.PlaneGeometry(4.5, 2.0);
    const softboxMat = new THREE.MeshBasicMaterial({
      color: 0x9370db,
      transparent: true,
      opacity: 0.04,
      side: THREE.BackSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const softbox = new THREE.Mesh(softboxGeo, softboxMat);
    softbox.rotation.x = -Math.PI / 2;
    softbox.position.set(0, 9.8, -1.5);
    this.roomGroup.add(softbox);

    // Wall poster glow halos (subtle colored light behind each poster)
    [
      { x: -2.8, color: 0x06b6d4 },
      { x: 0.0, color: 0xec4899 },
      { x: 2.8, color: 0xf59e0b }
    ].forEach(p => {
      const haloGeo = new THREE.PlaneGeometry(2.4, 3.6);
      const haloMat = new THREE.MeshBasicMaterial({
        color: p.color,
        transparent: true,
        opacity: 0.07,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.set(p.x, 6.2, -4.98);
      this.roomGroup.add(halo);
    });
  }

  // ==========================================================================
  // CAMERA SMOOTH TRANSITIONS
  // ==========================================================================
  transitionCamera(viewName) {
    const preset = this.cameraPresets[viewName] || this.cameraPresets.overview;

    gsap.to(this.camera.position, {
      x: preset.pos.x,
      y: preset.pos.y,
      z: preset.pos.z,
      duration: 1.1,
      ease: "power3.inOut"
    });

    gsap.to(this.currentCameraTarget, {
      x: preset.target.x,
      y: preset.target.y,
      z: preset.target.z,
      duration: 1.1,
      ease: "power3.inOut",
      onUpdate: () => {
        this.camera.lookAt(this.currentCameraTarget);
      }
    });
  }

  // ==========================================================================
  // EVENT LISTENERS & RAYCASTING
  // ==========================================================================
  onWindowResize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    const aspect = this.width / Math.max(1, this.height);
    this.camera.aspect = aspect;
    this.camera.fov = aspect < 1.3 ? Math.min(78, 48 / Math.max(aspect * 0.88, 0.55)) : 48;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(this.width, this.height);
  }

  onMouseMove(e) {
    this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }

  // ==========================================================================
  // RENDER LOOP — ULTRA-REALISTIC ORGANIC ANIMATION ENGINE
  // ==========================================================================
  animate() {
    requestAnimationFrame(() => this.animate());

    const delta = Math.min(this.clock.getDelta(), 0.05); // cap delta
    const elapsedTime = this.clock.getElapsedTime();

    // ──────────────────────────────────────────────────────────────────────────
    // 1. PC RGB FANS
    // ──────────────────────────────────────────────────────────────────────────
    this.pcFans.forEach((fan, i) => {
      fan.rotation.z += this.fanSpeed + Math.sin(elapsedTime * 3 + i) * 0.002;
    });

    // ──────────────────────────────────────────────────────────────────────────
    // 2. PHYSIOLOGICAL BREATHING — 3-harmonic compound cycle (realistic 14 BPM)
    // ──────────────────────────────────────────────────────────────────────────
    if (this.torsoGroup && !this.isReaching) {
      const br = elapsedTime * 1.48;
      const primary   = Math.sin(br);                        // main inhale/exhale
      const secondary = Math.sin(br * 2.0 + 0.4) * 0.18;   // ribcage cross-harmonic
      const tertiary  = Math.sin(br * 0.5 + 1.2) * 0.08;   // slow sigh variation
      const breath    = primary + secondary + tertiary;

      // Torso rises + expands on inhale
      this.torsoGroup.position.y = breath * 0.018;
      this.torsoGroup.scale.set(
        1 + breath * 0.011,
        1 + breath * 0.019,
        1 + breath * 0.013
      );
      // Slight forward hunch on exhale (spinal flex)
      this.torsoGroup.rotation.x = breath * 0.007 - 0.04;

      // Shoulder bobbing (asymmetric, like real breathing, preserving y=1.04 shoulder height)
      if (this.leftShoulderGroup)  this.leftShoulderGroup.position.y  = 1.04 + breath * 0.01;
      if (this.rightShoulderGroup) this.rightShoulderGroup.position.y = 1.04 + breath * 0.008;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 3. IDLE BODY WEIGHT SHIFTING (every 5-9 s, lean left/right naturally)
    // ──────────────────────────────────────────────────────────────────────────
    if (!this.isReaching) {
      this.bodyWeightTimer += delta;
      if (this.bodyWeightTimer >= this.nextWeightShiftAt) {
        this.bodyWeightTimer = 0;
        this.nextWeightShiftAt = 5 + Math.random() * 4;
        this.bodyWeightSide = [-1, 0, 0, 1][Math.floor(Math.random() * 4)];
      }
      if (this.waistGroup) {
        this.waistGroup.rotation.z += (this.bodyWeightSide * 0.03 - this.waistGroup.rotation.z) * 0.025;
        this.waistGroup.position.x += (this.bodyWeightSide * 0.06 - this.waistGroup.position.x) * 0.025;
      }
      if (this.pelvisGroup) {
        this.pelvisGroup.rotation.z += (-this.bodyWeightSide * 0.02 - this.pelvisGroup.rotation.z) * 0.02;
      }
      // Chair swivel follows body weight gently
      if (this.chairSwivelGroup && !this.isReaching) {
        const chairDrift = Math.sin(elapsedTime * 0.45) * 0.022 + this.bodyWeightSide * 0.012;
        this.chairSwivelGroup.rotation.y += (chairDrift - this.chairSwivelGroup.rotation.y) * 0.018;
      }
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 4. HEAD TILT — thinking tilt every 4-8 s
    // ──────────────────────────────────────────────────────────────────────────
    if (!this.isReaching) {
      this.headTiltTimer += delta;
      if (this.headTiltTimer >= this.nextHeadTiltAt) {
        this.headTiltTimer = 0;
        this.nextHeadTiltAt = 4 + Math.random() * 4;
        this.targetHeadTiltZ = (Math.random() - 0.5) * 0.12;
        this.targetNeckStretchY = (Math.random() - 0.5) * 0.04;
      }
      this.headTiltZ += (this.targetHeadTiltZ - this.headTiltZ) * 0.03;
      this.neckStretchY += (this.targetNeckStretchY - this.neckStretchY) * 0.03;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 5. EYE BLINK — natural random interval 2–6 s, duration ~150 ms
    // ──────────────────────────────────────────────────────────────────────────
    if (!this.isReaching) {
      this.blinkTimer += delta;
      if (!this.isBlinking && this.blinkTimer >= this.nextBlinkAt) {
        this.isBlinking = true;
        this.blinkProgress = 0;
        this.nextBlinkAt = 2.5 + Math.random() * 3.5;
        this.blinkTimer = 0;
      }
      if (this.isBlinking) {
        this.blinkProgress += delta / 0.14; // 140 ms blink
        if (this.blinkProgress >= 1) {
          this.isBlinking = false;
          this.blinkProgress = 0;
        }
        // Animate eye-lid scale (glasses lens opacity subtle pulse on blink)
        if (this.glassesMesh && this.glassesLensMat) {
          const bv = Math.sin(this.blinkProgress * Math.PI);
          this.glassesLensMat.opacity = 0.45 - bv * 0.25;
        }
      } else {
        if (this.glassesMesh && this.glassesLensMat) {
          this.glassesLensMat.opacity += (0.45 - this.glassesLensMat.opacity) * 0.15;
        }
      }
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 6. GAZE TRACKING — saccade to monitor focal regions + user cursor
    // ──────────────────────────────────────────────────────────────────────────
    if (!this.isReaching && !this.boyLookingAtCat) {
      this.gazeTimer += delta;
      if (this.gazeTimer >= 2.2 + Math.random() * 2.5) {
        this.gazeTimer = 0;
        const focals = [-0.55, -0.2, 0.0, 0.2, 0.55];
        this.targetGazeX = focals[Math.floor(Math.random() * focals.length)];
        this.targetGazeY = (Math.random() - 0.5) * 0.14;
      }
      const lerpRate = 0.035;
      this.currentGazeX += (this.targetGazeX - this.currentGazeX) * lerpRate;
      this.currentGazeY += (this.targetGazeY - this.currentGazeY) * lerpRate;

      if (this.headGroup) {
        // Compound: autonomous gaze + cursor parallax + breathing tilt + weight tilt
        this.headGroup.rotation.y = this.currentGazeX * 0.18 + this.mouse.x * 0.12;
        this.headGroup.rotation.x = this.currentGazeY * 0.1  - this.mouse.y * 0.07;
        this.headGroup.rotation.z = this.headTiltZ;
        this.headGroup.position.y = 1.25 + this.neckStretchY;
      }
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 7. WORK CADENCE — Typing / Mouse / Thinking phases with micro-physics
    // ──────────────────────────────────────────────────────────────────────────
    if (!this.isReaching) {
      this.phaseTimer += delta;
      const phaseDur = 8.0; // total cycle duration
      if (this.phaseTimer > phaseDur) this.phaseTimer = 0;

      // ── Phase A: Browsing & Scrolling Portfolio Up & Down (0–5.0 s) ────────
      if (this.phaseTimer < 5.0) {
        const t = elapsedTime;
        // Smooth scroll-wheel flicks on right index finger
        const scrollWave = Math.sin(t * 2.2);
        const fingerFlick = Math.sin(t * 9.0) * 0.22;

        if (this.rightIndexFinger) {
          this.rightIndexFinger.rotation.x = fingerFlick;
        }
        if (this.rightWristGroup && this.rightWristBasePos) {
          this.rightWristGroup.position.x = this.rightWristBasePos.x + Math.sin(t * 0.9) * 0.04;
          this.rightWristGroup.position.z = this.rightWristBasePos.z + scrollWave * 0.03;
          this.rightWristGroup.rotation.z = -Math.sin(t * 0.9) * 0.05;
        }
        if (this.mouseMesh) {
          this.mouseMesh.position.x = 0.95 + Math.sin(t * 0.9) * 0.04;
          this.mouseMesh.position.z = -1.78 + scrollWave * 0.03;
        }

        // Head & eyes gently read up and down as portfolio scrolls
        if (this.headGroup) {
          this.headGroup.rotation.x += (scrollWave * 0.09 - this.headGroup.rotation.x) * 0.08;
        }

        // Left hand rests lightly on keyboard with occasional shortcut taps
        if (this.leftWristGroup && this.leftWristBasePos) {
          this.leftWristGroup.position.x = this.leftWristBasePos.x + Math.sin(t * 1.4) * 0.012;
          this.leftWristGroup.rotation.x = -0.04 + Math.sin(t * 6.0) * 0.025;
        }
        this.leftFingers.forEach((f, idx) => {
          const tap = Math.max(0, Math.sin(t * (7 + idx * 2) + idx)) * 0.14;
          f.rotation.x = tap;
        });

        // RGB keyboard breathing through color temperature
        if (this.keyMatrixMesh) {
          const wave = 0.82 + Math.sin(t * 11) * 0.18;
          this.keyMatrixMesh.material.emissiveIntensity = wave;
        }
        this.keyboardLedTimer += delta;
        if (this.keyboardLedTimer > 3.5) {
          this.keyboardLedTimer = 0;
          this.keyboardLedIdx = (this.keyboardLedIdx + 1) % this.keyboardLedColors.length;
          if (this.keyMatrixMesh) {
            this.keyMatrixMesh.material.emissive.setHex(this.keyboardLedColors[this.keyboardLedIdx]);
          }
        }
      }

      // ── Phase B: Mouse navigation & clicking (5.0–6.8 s) ──────────────────
      else if (this.phaseTimer < 6.8) {
        const norm = (this.phaseTimer - 5.0) / 1.8;

        const mx = Math.sin(norm * Math.PI * 1.8) * 0.12 + Math.sin(norm * 5.2) * 0.03;
        const mz = Math.cos(norm * Math.PI * 1.4) * 0.07 + Math.cos(norm * 3.8) * 0.02;

        if (this.mouseMesh) {
          this.mouseMesh.position.x = 0.95 + mx;
          this.mouseMesh.position.z = -1.78 + mz;
          this.mouseMesh.rotation.z = mx * 0.25;
        }
        if (this.rightForearm) {
          this.rightForearm.rotation.z = -0.28 - mx * 0.25;
        }
        if (this.rightWristGroup && this.rightWristBasePos) {
          this.rightWristGroup.position.x = this.rightWristBasePos.x + mx;
          this.rightWristGroup.position.z = this.rightWristBasePos.z + mz;
          this.rightWristGroup.rotation.z = -mx * 0.12;
        }
        if (this.rightIndexFinger) {
          const clickPulse = Math.max(0, Math.sin(norm * Math.PI * 4) - 0.72) * 3.5;
          this.rightIndexFinger.rotation.x = clickPulse * 0.28;
        }
        if (this.leftWristGroup && this.leftWristBasePos) {
          this.leftWristGroup.position.x += (this.leftWristBasePos.x - this.leftWristGroup.position.x) * 0.1;
          this.leftWristGroup.rotation.x += (-0.04 - this.leftWristGroup.rotation.x) * 0.1;
        }
        this.leftFingers.forEach(f => {
          f.rotation.x += (-f.rotation.x) * 0.1;
        });
      }

      // ── Phase C: Thinking / review pause (6.8–8.0 s) ─────────────────────
      else {
        if (this.leftWristGroup && this.leftWristBasePos) {
          this.leftWristGroup.rotation.x += (-0.02 - this.leftWristGroup.rotation.x) * 0.06;
          this.leftWristGroup.rotation.z += (-this.leftWristGroup.rotation.z) * 0.06;
          this.leftWristGroup.position.x += (this.leftWristBasePos.x - this.leftWristGroup.position.x) * 0.06;
        }
        if (this.rightWristGroup && this.rightWristBasePos) {
          this.rightWristGroup.position.x += (this.rightWristBasePos.x - this.rightWristGroup.position.x) * 0.06;
          this.rightWristGroup.position.z += (this.rightWristBasePos.z - this.rightWristGroup.position.z) * 0.06;
        }
        if (this.rightIndexFinger) {
          this.rightIndexFinger.rotation.x += (-this.rightIndexFinger.rotation.x) * 0.1;
        }
        if (this.mouseMesh) {
          this.mouseMesh.position.x += (0.95 - this.mouseMesh.position.x) * 0.08;
          this.mouseMesh.position.z += (-1.78 - this.mouseMesh.position.z) * 0.08;
          this.mouseMesh.rotation.z += (-this.mouseMesh.rotation.z) * 0.08;
        }
        if (this.headGroup && !this.isReaching) {
          this.headGroup.rotation.x += (-0.05 - this.headGroup.rotation.x) * 0.04;
        }
      }
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 8. FOOT TAP — subtle idle foot bounce every few seconds
    // ──────────────────────────────────────────────────────────────────────────
    if (!this.isReaching && this.leftFootMesh && this.rightFootMesh) {
      this.footTapTimer += delta;
      const baseFootY = this.footBaseY !== undefined ? this.footBaseY : -1.52;
      const footBounce = Math.max(0, Math.sin(elapsedTime * 2.8 - 1)) * 0.015;
      this.leftFootMesh.position.y  = baseFootY + footBounce * (Math.sin(elapsedTime * 1.1) > 0 ? 1 : 0);
      this.rightFootMesh.position.y = baseFootY + footBounce * (Math.sin(elapsedTime * 1.1) < 0 ? 1 : 0);
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 9. DUST PARTICLE SYSTEM — float upward, lit by neon & monitor
    // ──────────────────────────────────────────────────────────────────────────
    if (this.particles && this.particlePositions) {
      const pos = this.particlePositions;
      const count = pos.length / 3;
      for (let i = 0; i < count; i++) {
        const v = this.particleVelocities[i];
        pos[i * 3 + 0] += v.x + Math.sin(elapsedTime * 0.4 + i * 0.15) * 0.0006;
        pos[i * 3 + 1] += v.y;
        pos[i * 3 + 2] += v.z;

        // Wrap particles back into room bounds
        if (pos[i * 3 + 1] > 8.0) { pos[i * 3 + 1] = 0.3; }
        if (pos[i * 3 + 0] >  7)  { pos[i * 3 + 0] = -7; }
        if (pos[i * 3 + 0] < -7)  { pos[i * 3 + 0] =  7; }
        if (pos[i * 3 + 2] >  3)  { pos[i * 3 + 2] = -5; }
        if (pos[i * 3 + 2] < -6)  { pos[i * 3 + 2] =  2; }
      }
      this.particles.geometry.attributes.position.needsUpdate = true;

      // Pulse particle opacity with monitor glow
      this.particles.material.opacity = 0.42 + Math.sin(elapsedTime * 1.8) * 0.10;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 10. STEAM WISPS above coffee mug
    // ──────────────────────────────────────────────────────────────────────────
    this.dustParticles.forEach(s => {
      if (s.userData.type === "steam") {
        s.position.y += 0.0012;
        s.rotation.y += 0.018;
        s.material.opacity = 0.08 + Math.sin(elapsedTime * 2 + s.userData.idx) * 0.06;
        if (s.position.y > s.userData.baseY + 0.28) {
          s.position.y = s.userData.baseY;
        }
      }
    });

    // ──────────────────────────────────────────────────────────────────────────
    // 11. DESK SURFACE REFLECTION — ripple with monitor color change
    // ──────────────────────────────────────────────────────────────────────────
    if (this.deskReflectionMesh) {
      this.deskReflectionMesh.material.opacity = 0.06 + Math.sin(elapsedTime * 2.2) * 0.025;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 12. NEON LIGHTS — organic buzz / flicker with non-periodic variation
    // ──────────────────────────────────────────────────────────────────────────
    if (this.lights.leftNeonLight && this.lights.rightNeonLight) {
      // Intentional irregular neon buzz (not perfectly periodic — more realistic)
      const buzzL = Math.sin(elapsedTime * 11.3) * 0.14 + Math.sin(elapsedTime * 47.1) * 0.04;
      const buzzR = Math.cos(elapsedTime * 13.7) * 0.13 + Math.cos(elapsedTime * 59.3) * 0.04;
      this.lights.leftNeonLight.intensity  = 3.15 + buzzL;
      this.lights.rightNeonLight.intensity = 3.35 + buzzR;
    }

    // Monitor glow heartbeat (simulates screen refresh ripple)
    if (this.lights.monitorLight) {
      this.lights.monitorLight.intensity = 2.2 + Math.sin(elapsedTime * 60) * 0.03;
    }

    // PC RGB case light cycles color slowly
    if (this.lights.pcLight) {
      const hue = (elapsedTime * 0.06) % 1;
      const col = new THREE.Color().setHSL(hue, 1.0, 0.5);
      this.lights.pcLight.color.lerp(col, 0.02);
      this.lights.pcLight.intensity = 1.8 + Math.sin(elapsedTime * 4.2) * 0.25;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 13. SUBTLE CAMERA BREATHE — camera gently oscillates as if handheld
    // ──────────────────────────────────────────────────────────────────────────
    if (!this.isReaching) {
      const camBX = Math.sin(elapsedTime * 0.21 + this.ambientSineA) * 0.018;
      const camBY = Math.sin(elapsedTime * 0.17 + this.ambientSineB) * 0.012;
      const camBZ = Math.sin(elapsedTime * 0.13 + this.ambientSineC) * 0.008;
      this.camera.position.x += (camBX - this.cameraBreathX) * 0.04;
      this.camera.position.y += (camBY - this.cameraBreathY) * 0.04;
      this.camera.position.z += camBZ * 0.04;
      this.cameraBreathX = camBX;
      this.cameraBreathY = camBY;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 14. MONITOR APP CYCLE (15s Portfolio -> 15s Photoshop -> 15s After Effects)
    // ──────────────────────────────────────────────────────────────────────────
    this.monitorScanlineOffset = (this.monitorScanlineOffset + delta * 60) % this.monitorCanvas.height;
    this.appCycleTimer = (this.appCycleTimer + delta) % 45.0;
    this.monitorScrollTimer = (this.monitorScrollTimer || 0) + delta;

    if (this.monitorScrollTimer >= 0.065) {
      this.monitorScrollTimer = 0;
      if (this.forcedAppTransition) {
        this.drawAppTransitionScreen(this.forcedAppTransition);
      } else {
        const ct = this.appCycleTimer;
        if (ct < 14.3) {
          this.activeApp = "portfolio";
          const scrollY = (Math.sin(elapsedTime * 0.9 - Math.PI / 2) * 0.5 + 0.5) * 260;
          this.updateMonitorScreenCanvas(scrollY);
        } else if (ct < 15.0) {
          this.drawAppTransitionScreen("CLOSING PORTFOLIO  →  OPENING PHOTOSHOP...");
        } else if (ct < 29.3) {
          this.activeApp = "photoshop";
          this.drawPhotoshopScreen(elapsedTime);
        } else if (ct < 30.0) {
          this.drawAppTransitionScreen("CLOSING PHOTOSHOP  →  OPENING AFTER EFFECTS...");
        } else if (ct < 44.3) {
          this.activeApp = "aftereffects";
          this.drawAfterEffectsScreen(elapsedTime);
        } else {
          this.drawAppTransitionScreen("CLOSING AFTER EFFECTS  →  OPENING PORTFOLIO...");
        }
      }
      if (this.monitorTexture) this.monitorTexture.needsUpdate = true;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 15. DIGITAL CLOCK UPDATE (every second)
    // ──────────────────────────────────────────────────────────────────────────
    if (Math.floor(elapsedTime) !== Math.floor(elapsedTime - delta)) {
      this.updateClockTexture();
      if (this.clockTexture) this.clockTexture.needsUpdate = true;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 15B. BOOK ATTENTION HIGHLIGHT (cascading wave every 3s, 0.1s delay per book)
    // ──────────────────────────────────────────────────────────────────────────
    if (!this.isReaching && this.projectBooks.length > 0) {
      const cyclePos = elapsedTime % 3.0;
      const pulseDur = 0.45;

      this.projectBooks.forEach((book, idx) => {
        const startT = idx * 0.1;
        const localT = cyclePos - startT;
        const pulse = (localT >= 0 && localT <= pulseDur) ? Math.sin((localT / pulseDur) * Math.PI) : 0;

        const base = book.userData.basePos;
        const spine = book.children[0];
        if (pulse > 0) {
          if (spine && spine.material) spine.material.emissiveIntensity = 0.15 + pulse * 0.95;
          if (base) {
            book.position.z = base.z + pulse * 0.10;
            book.position.y = base.y + pulse * 0.04;
          }
        } else {
          if (spine && spine.material) spine.material.emissiveIntensity += (0.15 - spine.material.emissiveIntensity) * 0.15;
          if (base) {
            book.position.z += (base.z - book.position.z) * 0.15;
            book.position.y += (base.y - book.position.y) * 0.15;
          }
        }
      });
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 15C. OCCASIONAL COFFEE SIP (every ~22 seconds when idle)
    // ──────────────────────────────────────────────────────────────────────────
    if (!this.isReaching) {
      this.coffeeTimer = (this.coffeeTimer || 0) + delta;
      if (this.coffeeTimer >= 22.0) {
        this.coffeeTimer = 0;
        this.triggerDrinkCoffee();
      }
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 15D. STUDIO CAT VISIT (curved path gait, traveling tail wave, blink & sit)
    // ──────────────────────────────────────────────────────────────────────────
    if (!this.catVisiting) {
      this.catTimer = (this.catTimer || 0) + delta;
      if (this.catTimer >= 60.0) {
        this.catTimer = 0;
        this.triggerCatVisit();
      }
    } else if (this.catGroup) {
      // Dynamic contact shadow: softens & shrinks when jumping, widens when crouching/sitting
      if (this.catShadow && this.catBodyGroup) {
        const h = Math.max(0, this.catBodyGroup.position.y);
        const crouch = this.catBodyGroup.position.y < 0 ? 1.08 : 1.0;
        const s = Math.max(0.55, crouch - h * 1.4);
        this.catShadow.scale.set(s, s, 1);
        this.catShadowMat.opacity = Math.max(0.32, 0.85 - h * 1.8);
      }

      // Traveling S-wave along hierarchical 3-segment tail (tucked low when creeping, puffed up on panic)
      if (this.catTailBase) {
        const tailBaseZ = this.catCreeping ? -0.65 : (this.catShaking ? 0.38 : Math.cos(elapsedTime * 2.2) * 0.06);
        this.catTailBase.rotation.z += (tailBaseZ - this.catTailBase.rotation.z) * 0.18;
        this.catTailBase.rotation.y = Math.sin(elapsedTime * (this.catShaking ? 14.0 : 3.8)) * (this.catCreeping ? 0.12 : 0.28);
        if (this.catTailMid) this.catTailMid.rotation.y = Math.sin(elapsedTime * 3.8 - 0.9) * 0.34;
        if (this.catTailTip) this.catTailTip.rotation.y = Math.sin(elapsedTime * 3.8 - 1.8) * 0.42;
      }

      // Body shaking / trembling effect when afraid or startled
      if (this.catBodyGroup) {
        if (this.catShaking) {
          this.catBodyGroup.position.x = Math.sin(elapsedTime * 48.0) * 0.018;
          this.catBodyGroup.position.z = Math.cos(elapsedTime * 42.0) * 0.018;
        } else {
          this.catBodyGroup.position.x *= 0.8;
          this.catBodyGroup.position.z *= 0.8;
        }
      }

      // Natural blinking & ear posture (flattened back when afraid/startled, twitching otherwise)
      this.catBlinkTimer = (this.catBlinkTimer || 2.5) - delta;
      if (this.catEyes) {
        const isBlinking = this.catBlinkTimer <= 0.14;
        const eyeScaleY = isBlinking ? 0.12 : 1.0;
        for (let i = 0; i < this.catEyes.length; i++) {
          this.catEyes[i].scale.y += (eyeScaleY - this.catEyes[i].scale.y) * 0.4;
        }
        if (this.catBlinkTimer <= 0) this.catBlinkTimer = 2.4 + Math.random() * 2.6;
      }
      if (this.catEars) {
        const earBack = (this.catCreeping || this.catShaking) ? -0.45 : 0;
        const twitch = Math.sin(elapsedTime * 11.0) > 0.96 ? 0.22 : 0;
        this.catEars[0].rotation.z += ((earBack + twitch) - this.catEars[0].rotation.z) * 0.2;
        this.catEars[1].rotation.z += (earBack - this.catEars[1].rotation.z) * 0.2;
      }

      if (this.catJumping && this.catLegs) {
        // Mid-air startled jump pose: front legs reach forward, hind legs push back
        for (let idx = 0; idx < this.catLegs.length; idx++) {
          const leg = this.catLegs[idx];
          const targetU = leg.userData.isFront ? 0.65 : -0.75;
          const targetL = leg.userData.isFront ? -0.45 : 0.35;
          leg.rotation.z += (targetU - leg.rotation.z) * 0.28;
          if (leg.userData.lowerPivot) {
            leg.userData.lowerPivot.rotation.z += (targetL - leg.userData.lowerPivot.rotation.z) * 0.28;
          }
        }
      } else if (this.catRolling && this.catLegs) {
        // Playful back-roll: paws curl & wiggle in the air
        for (let idx = 0; idx < this.catLegs.length; idx++) {
          const leg = this.catLegs[idx];
          leg.rotation.z = Math.sin(elapsedTime * 9.0 + idx * 1.4) * 0.45 + 0.25;
          if (leg.userData.lowerPivot) {
            leg.userData.lowerPivot.rotation.z = -0.65 + Math.cos(elapsedTime * 8.0 + idx) * 0.25;
          }
        }
      } else if (this.catWalking && this.catLegs) {
        // 4-beat feline walk driven by actual distance phase (paws never skate)
        const phases = [0, Math.PI, Math.PI * 0.72, Math.PI * 1.72];
        const amp = Math.min(1, this.catWalkSpeed || 0.8);
        for (let idx = 0; idx < this.catLegs.length; idx++) {
          const leg = this.catLegs[idx];
          const p = (this.catWalkPhase || 0) + phases[idx];
          const swing = Math.sin(p);
          const lift = Math.max(0, Math.cos(p));
          leg.rotation.z = swing * 0.46 * amp;
          if (leg.userData.lowerPivot) {
            leg.userData.lowerPivot.rotation.z = leg.userData.isFront
              ? -lift * 0.52 * amp
              : lift * 0.48 * amp;
          }
        }
        if (this.catBodyGroup) {
          const baseY = this.catCreeping ? -0.06 : 0;
          this.catBodyGroup.position.y = baseY + Math.abs(Math.sin(this.catWalkPhase || 0)) * (this.catCreeping ? 0.01 : 0.022) * amp;
          this.catBodyGroup.rotation.x = Math.sin(this.catWalkPhase || 0) * 0.045 * amp;
        }
      } else if (this.catSitting && this.catLegs) {
        // Fold hind legs & keep front legs planted upright while sitting (or bat playfully with front-left paw)
        for (let idx = 0; idx < this.catLegs.length; idx++) {
          const leg = this.catLegs[idx];
          if (this.catPawing && idx === 0) {
            leg.rotation.z = 0.65 + Math.sin(elapsedTime * 10.0) * 0.35;
            if (leg.userData.lowerPivot) leg.userData.lowerPivot.rotation.z = -0.35 + Math.cos(elapsedTime * 10.0) * 0.25;
            continue;
          }
          const targetUpper = leg.userData.isFront ? -0.28 : 0.75;
          const targetLower = leg.userData.isFront ? -0.05 : -1.15;
          leg.rotation.z += (targetUpper - leg.rotation.z) * 0.16;
          if (leg.userData.lowerPivot) {
            leg.userData.lowerPivot.rotation.z += (targetLower - leg.userData.lowerPivot.rotation.z) * 0.16;
          }
        }
      } else if (this.catLegs) {
        for (let idx = 0; idx < this.catLegs.length; idx++) {
          const leg = this.catLegs[idx];
          leg.rotation.z *= 0.84;
          if (leg.userData.lowerPivot) leg.userData.lowerPivot.rotation.z *= 0.84;
        }
        if (this.catBodyGroup) this.catBodyGroup.rotation.x *= 0.84;
      }
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 16. RENDER
    // ──────────────────────────────────────────────────────────────────────────
    this.camera.lookAt(this.currentCameraTarget);
    this.renderer.render(this.scene, this.camera);
  }
}

// Export for app.js
window.Battlestation3DScene = Battlestation3DScene;

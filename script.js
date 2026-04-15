import * as THREE from "three";

const cursorGlow = document.getElementById("cursorGlow");
const portalShell = document.getElementById("portalShell");
const portalStage = document.getElementById("portalStage");
const portalCanvas = document.getElementById("portalCanvas");
const webglFallback = document.getElementById("webglFallback");
const openPortalButton = document.getElementById("openPortal");
const revealItems = document.querySelectorAll(".reveal");
const ritualCards = document.querySelectorAll(".ritual-card");
const roomButtons = document.querySelectorAll("[data-room-trigger]");
const cameraButtons = document.querySelectorAll("[data-camera]");
const materialButtons = document.querySelectorAll("[data-material]");
const paletteButtons = document.querySelectorAll("[data-palette]");
const experienceShell = document.getElementById("experienceShell");
const moodSlider = document.getElementById("moodSlider");
const moodValue = document.getElementById("moodValue");
const projectCards = document.querySelectorAll(".project-card");
const projectSelectButtons = document.querySelectorAll("[data-project-select]");
const projectPaletteButtons = document.querySelectorAll("[data-project-palette]");
const projectMaterialButtons = document.querySelectorAll("[data-project-material]");
const projectLayoutButtons = document.querySelectorAll("[data-project-layout]");
const projectOverlay = document.getElementById("projectOverlay");
const overlayClose = document.getElementById("overlayClose");
const overlayVisual = document.getElementById("overlayVisual");
const projectLabVisual = document.getElementById("projectLabVisual");
const projectLabCategory = document.getElementById("projectLabCategory");
const projectLabTitle = document.getElementById("projectLabTitle");
const projectLabSummary = document.getElementById("projectLabSummary");
const projectLabMaterial = document.getElementById("projectLabMaterial");
const projectLabLayout = document.getElementById("projectLabLayout");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const roomContent = {
  foyer: {
    eyebrow: "Arrival Sequence",
    title: "Gallery-like entrance with a sculpted oak console.",
    name: "Foyer Narrative",
    description:
      "A quiet threshold that frames the rest of the home. Low lighting, stone flooring, and a single dramatic joinery piece create a sense of ceremony from the first step.",
    lighting: "Indirect wall wash with bronze sconces",
    palette: "Limestone, oat linen, smoked oak",
    feeling: "Grounded, ceremonial, warm",
    materials: ["Travertine", "Oak", "Linen"],
    colors: ["#e6d3bd", "#a47f64", "#4f3d31"],
  },
  lounge: {
    eyebrow: "Living Room Mood",
    title: "Low, lounge-like seating under a wide wash of afternoon light.",
    name: "Lounge Composition",
    description:
      "This chapter is about softness and conversation. Curved upholstery, concealed storage, and warm wall tones create a calm social center without visual noise.",
    lighting: "Filtered daylight with layered floor lamps",
    palette: "Camel velvet, caramel oak, plaster beige",
    feeling: "Relaxed, social, elegant",
    materials: ["Velvet", "Walnut", "Brushed brass"],
    colors: ["#dfc9b4", "#9c765d", "#433329"],
  },
  suite: {
    eyebrow: "Private Retreat",
    title: "A suite designed like a boutique hotel, but quieter.",
    name: "Suite Experience",
    description:
      "The bedroom sequence introduces shadow and softness. Upholstered panels, smoked mirrors, and muted stone bring hospitality calm into a private residence.",
    lighting: "Headboard glow with dimmable bedside lighting",
    palette: "Rose taupe, smoked bronze, chalk stone",
    feeling: "Restful, intimate, cocooned",
    materials: ["Boucle", "Bronze glass", "Limewash"],
    colors: ["#d6c1ba", "#8f6e65", "#342722"],
  },
  atelier: {
    eyebrow: "Material Laboratory",
    title: "The studio table where finishes become atmosphere.",
    name: "Material Lab",
    description:
      "Here the designer tests proportion, color temperature, edge detail, and how each finish lives beside the next. It is less selection, more choreography.",
    lighting: "Neutral daylight for true material reading",
    palette: "Stone white, umber oak, raw textile",
    feeling: "Precise, tactile, editorial",
    materials: ["Marble", "Oak veneer", "Raw cotton"],
    colors: ["#e7dfd6", "#a9886f", "#58463c"],
  },
};

const projectContent = {
  canal: {
    category: "Residential",
    title: "Canal House Residence",
    description:
      "Designed for a young family, this home uses curved oak thresholds to soften movement between public and private zones. Skylit dining, low modular seating, and restrained detailing keep the architecture calm but memorable.",
    signature: "Curved oak threshold wall",
    materials: "Travertine, oak, brushed bronze",
    atmosphere: "Soft luxury with daylight control",
    background:
      "linear-gradient(180deg, rgba(24, 18, 14, 0.12), rgba(24, 18, 14, 0.26)), linear-gradient(135deg, #dcc5af, #a37d63 52%, #594137)",
    summary: "Calm family living with curved oak thresholds and skylit warmth.",
    layouts: {
      open: "Open flow with softened circulation thresholds",
      gallery: "Gallery framing that slows movement and edits the sightlines",
      intimate: "Layered seating pockets designed for quieter family rituals",
    },
    palettes: {
      original:
        "linear-gradient(180deg, rgba(24, 18, 14, 0.12), rgba(24, 18, 14, 0.26)), linear-gradient(135deg, #dcc5af, #a37d63 52%, #594137)",
      evening:
        "linear-gradient(180deg, rgba(18, 13, 11, 0.18), rgba(18, 13, 11, 0.34)), linear-gradient(135deg, #b58f76, #7a5649 56%, #342723)",
      editorial:
        "linear-gradient(180deg, rgba(22, 18, 15, 0.1), rgba(22, 18, 15, 0.3)), linear-gradient(135deg, #ebe2d8, #b59f8c 54%, #5f4a42)",
    },
    materialModes: {
      signature: "Travertine, oak, brushed bronze",
      soft: "Boucle, pale oak, honed limestone",
      bold: "Dark timber, bronze, shadowed stone",
    },
  },
  maison: {
    category: "Retail",
    title: "Maison Form Studio",
    description:
      "A concept boutique imagined as a quiet gallery. Monolithic display blocks and grazing light place attention on silhouette and material, turning retail into a slower, more spatial experience.",
    signature: "Floating stone display monoliths",
    materials: "Plaster, limestone composite, smoked mirror",
    atmosphere: "Editorial, sculptural, refined",
    background:
      "linear-gradient(180deg, rgba(24, 18, 14, 0.08), rgba(24, 18, 14, 0.26)), linear-gradient(135deg, #eadac8, #b28b6d 48%, #6c5446)",
    summary: "Retail turned into an editorial gallery with monolithic displays.",
    layouts: {
      open: "Open retail path with slow reveal merchandising islands",
      gallery: "Symmetrical gallery procession with focal pedestals",
      intimate: "Layered boutique niches with close-up material moments",
    },
    palettes: {
      original:
        "linear-gradient(180deg, rgba(24, 18, 14, 0.08), rgba(24, 18, 14, 0.26)), linear-gradient(135deg, #eadac8, #b28b6d 48%, #6c5446)",
      evening:
        "linear-gradient(180deg, rgba(16, 12, 10, 0.18), rgba(16, 12, 10, 0.36)), linear-gradient(135deg, #c8aa8d, #84604d 50%, #342720)",
      editorial:
        "linear-gradient(180deg, rgba(24, 18, 14, 0.08), rgba(24, 18, 14, 0.22)), linear-gradient(135deg, #f3ece4, #c7b4a5 50%, #766155)",
    },
    materialModes: {
      signature: "Plaster, limestone composite, smoked mirror",
      soft: "Chalk plaster, parchment fabric, pale stone",
      bold: "Ink mirror, walnut, patinated brass",
    },
  },
  aster: {
    category: "Hospitality",
    title: "Aster Lobby Lounge",
    description:
      "This lobby proposal uses ribbed plaster walls and seating islands to make arrival feel ceremonial rather than transactional. Every line is intended to slow guests down and make the first impression tactile.",
    signature: "Custom seating islands beneath sculpted lighting",
    materials: "Ribbed plaster, walnut, patinated metal",
    atmosphere: "Welcoming, cinematic, layered",
    background:
      "linear-gradient(180deg, rgba(24, 18, 14, 0.08), rgba(24, 18, 14, 0.28)), linear-gradient(135deg, #d8bf9e, #967258 52%, #4a362b)",
    summary: "A ceremonial hospitality arrival with custom lounge islands.",
    layouts: {
      open: "Open lobby composition with visible central lounge islands",
      gallery: "Reception sequence that reads like a sculptural salon",
      intimate: "More enclosed seating clusters for boutique hotel calm",
    },
    palettes: {
      original:
        "linear-gradient(180deg, rgba(24, 18, 14, 0.08), rgba(24, 18, 14, 0.28)), linear-gradient(135deg, #d8bf9e, #967258 52%, #4a362b)",
      evening:
        "linear-gradient(180deg, rgba(16, 12, 10, 0.18), rgba(16, 12, 10, 0.38)), linear-gradient(135deg, #b78f6f, #6e4f3f 56%, #2f241f)",
      editorial:
        "linear-gradient(180deg, rgba(24, 18, 14, 0.06), rgba(24, 18, 14, 0.24)), linear-gradient(135deg, #f0e3d3, #baa18a 52%, #645046)",
    },
    materialModes: {
      signature: "Ribbed plaster, walnut, patinated metal",
      soft: "Limewash, camel upholstery, soft oak",
      bold: "Charred timber, dark bronze, sculpted stone",
    },
  },
};

const roomEyebrow = document.getElementById("roomEyebrow");
const roomTitle = document.getElementById("roomTitle");
const roomName = document.getElementById("roomName");
const roomDescription = document.getElementById("roomDescription");
const roomLighting = document.getElementById("roomLighting");
const roomPalette = document.getElementById("roomPalette");
const roomFeeling = document.getElementById("roomFeeling");
const materialTags = document.getElementById("materialTags");
const overlayCategory = document.getElementById("overlayCategory");
const overlayTitle = document.getElementById("overlayTitle");
const overlayDescription = document.getElementById("overlayDescription");
const overlaySignature = document.getElementById("overlaySignature");
const overlayMaterials = document.getElementById("overlayMaterials");
const overlayAtmosphere = document.getElementById("overlayAtmosphere");
const roomStage = document.getElementById("roomStage");
const roomStageWindow = document.querySelector(".room-stage__window");
const roomStageBench = document.querySelector(".room-stage__bench");
const roomStageTable = document.querySelector(".room-stage__table");
const roomStageTall = document.querySelector(".room-stage__object--tall");
const roomStageWide = document.querySelector(".room-stage__object--wide");

const portalMotion = {
  currentX: 0,
  currentY: 0,
  targetX: 0,
  targetY: 0,
  open: 0,
  openTarget: 0,
};

const roomCustomizer = {
  roomKey: "foyer",
  material: "stone",
  palette: "sand",
  mood: 28,
};

const projectCustomizer = {
  key: "canal",
  palette: "original",
  material: "signature",
  layout: "open",
};

const sceneState = {
  ready: false,
  cameraPreset: "wide",
  materials: {},
  lights: {},
  objects: {},
  renderer: null,
  camera: null,
};

const lerp = (start, end, amount) => start + (end - start) * amount;

const setActiveButton = (buttons, activeValue, attributeName) => {
  buttons.forEach((button) => {
    const isActive = button.dataset[attributeName] === activeValue;
    button.classList.toggle("is-active", isActive);
  });
};

const moodLabels = [
  { limit: 25, label: "Soft Morning" },
  { limit: 55, label: "Golden Hour" },
  { limit: 80, label: "Evening Glow" },
  { limit: 100, label: "After Dark" },
];

const getMoodLabel = (value) => moodLabels.find((item) => value <= item.limit)?.label || "Soft Morning";

const paletteStyles = {
  sand: {
    room: ["#e6d3bd", "#a47f64", "#4f3d31"],
    bench: "linear-gradient(135deg, rgba(247, 238, 230, 0.86), rgba(171, 132, 102, 0.72))",
    table: "linear-gradient(135deg, rgba(107, 80, 62, 0.95), rgba(55, 37, 28, 0.92))",
    window: "linear-gradient(180deg, rgba(255, 255, 255, 0.84), rgba(238, 228, 214, 0.42)), linear-gradient(135deg, #f8f0e6, #d8c1a7)",
  },
  terracotta: {
    room: ["#ddb39a", "#9f5f4c", "#432b26"],
    bench: "linear-gradient(135deg, rgba(245, 220, 205, 0.88), rgba(166, 93, 72, 0.78))",
    table: "linear-gradient(135deg, rgba(137, 72, 54, 0.95), rgba(64, 31, 26, 0.9))",
    window: "linear-gradient(180deg, rgba(255, 241, 230, 0.88), rgba(228, 188, 169, 0.45)), linear-gradient(135deg, #f2d0bc, #c78a6f)",
  },
  olive: {
    room: ["#d7d0b7", "#8b8660", "#434438"],
    bench: "linear-gradient(135deg, rgba(236, 235, 216, 0.84), rgba(132, 132, 92, 0.74))",
    table: "linear-gradient(135deg, rgba(97, 97, 63, 0.94), rgba(46, 48, 33, 0.92))",
    window: "linear-gradient(180deg, rgba(252, 252, 240, 0.86), rgba(220, 224, 197, 0.44)), linear-gradient(135deg, #dfe4c9, #aab38a)",
  },
  charcoal: {
    room: ["#cbc3bf", "#736764", "#2e2a29"],
    bench: "linear-gradient(135deg, rgba(234, 228, 226, 0.84), rgba(109, 96, 92, 0.76))",
    table: "linear-gradient(135deg, rgba(84, 74, 72, 0.94), rgba(33, 30, 30, 0.92))",
    window: "linear-gradient(180deg, rgba(249, 247, 245, 0.84), rgba(206, 200, 198, 0.42)), linear-gradient(135deg, #dfd8d4, #9c928f)",
  },
};

const materialStyles = {
  stone: {
    benchRadius: "18px",
    benchTransform: "scale(1)",
    tallOpacity: "1",
    wideOpacity: "1",
  },
  wood: {
    benchRadius: "28px",
    benchTransform: "scale(1.03)",
    tallOpacity: "0.92",
    wideOpacity: "0.95",
  },
  contrast: {
    benchRadius: "12px",
    benchTransform: "scale(0.98)",
    tallOpacity: "1",
    wideOpacity: "0.82",
  },
};

const scenePaletteStyles = {
  sand: {
    wall: 0xe7d8ca,
    sofa: 0xe6d8cb,
    wood: 0x725341,
    stone: 0xcfbaa8,
    glow: 0xffe5c1,
  },
  terracotta: {
    wall: 0xe4c7b8,
    sofa: 0xe7c3b2,
    wood: 0x845140,
    stone: 0xc48b74,
    glow: 0xffcca0,
  },
  olive: {
    wall: 0xd8d6c2,
    sofa: 0xd7d3bb,
    wood: 0x68684a,
    stone: 0xb0ab88,
    glow: 0xf0e2be,
  },
  charcoal: {
    wall: 0xd1c9c5,
    sofa: 0xcfc7c1,
    wood: 0x544944,
    stone: 0xa69b95,
    glow: 0xf3e6d7,
  },
};

const applySceneCustomization = () => {
  if (!sceneState.ready) {
    return;
  }

  const palette = scenePaletteStyles[roomCustomizer.palette];
  const mood = roomCustomizer.mood / 100;

  sceneState.materials.wall.color.setHex(palette.wall);
  sceneState.materials.sofa.color.setHex(palette.sofa);
  sceneState.materials.wood.color.setHex(palette.wood);
  sceneState.materials.stone.color.setHex(palette.stone);
  sceneState.materials.glow.color.setHex(palette.glow);

  if (roomCustomizer.material === "stone") {
    sceneState.materials.wood.roughness = 0.72;
    sceneState.materials.stone.roughness = 0.92;
    sceneState.objects.slatGroup.visible = false;
  } else if (roomCustomizer.material === "wood") {
    sceneState.materials.wood.roughness = 0.56;
    sceneState.materials.stone.roughness = 0.84;
    sceneState.objects.slatGroup.visible = true;
  } else {
    sceneState.materials.wood.roughness = 0.36;
    sceneState.materials.stone.roughness = 0.62;
    sceneState.objects.slatGroup.visible = true;
  }

  sceneState.lights.ambient.intensity = 0.95 + mood * 0.55;
  sceneState.lights.hemi.intensity = 1 + mood * 0.4;
  sceneState.lights.window.intensity = 2.2 + mood * 1.6;
  sceneState.lights.directional.intensity = 1 + mood * 0.6;
  sceneState.renderer.toneMappingExposure = 0.94 + mood * 0.4;
};

const applyRoomCustomization = () => {
  const palette = paletteStyles[roomCustomizer.palette];
  const material = materialStyles[roomCustomizer.material];
  const mood = roomCustomizer.mood / 100;
  const brightness = 0.68 + mood * 0.5;

  if (!palette || !roomStage || !roomStageWindow || !roomStageBench || !roomStageTable || !roomStageTall || !roomStageWide) {
    return;
  }

  document.documentElement.style.setProperty("--room-a", palette.room[0]);
  document.documentElement.style.setProperty("--room-b", palette.room[1]);
  document.documentElement.style.setProperty("--room-c", palette.room[2]);

  roomStage.style.filter = `saturate(${0.95 + mood * 0.25}) brightness(${brightness})`;
  roomStageWindow.style.background = palette.window;
  roomStageBench.style.background = palette.bench;
  roomStageTable.style.background = palette.table;
  roomStageBench.style.borderRadius = material.benchRadius;
  roomStageBench.style.transform = `${material.benchTransform} translateY(${mood * -8}px)`;
  roomStageTable.style.transform = `scale(${0.96 + mood * 0.08})`;
  roomStageTall.style.opacity = material.tallOpacity;
  roomStageWide.style.opacity = material.wideOpacity;
  roomStageWide.style.transform = `scaleX(${1 + mood * 0.08})`;

  if (moodValue) {
    moodValue.textContent = getMoodLabel(roomCustomizer.mood);
  }

  setActiveButton(materialButtons, roomCustomizer.material, "material");
  setActiveButton(paletteButtons, roomCustomizer.palette, "palette");
  if (moodSlider) {
    moodSlider.value = String(roomCustomizer.mood);
  }

  applySceneCustomization();
};

const applyProjectCustomization = () => {
  const project = projectContent[projectCustomizer.key];

  if (!project || !projectLabVisual) {
    return;
  }

  projectLabVisual.style.background = project.palettes[projectCustomizer.palette];
  projectLabVisual.dataset.layout = projectCustomizer.layout;
  projectLabVisual.dataset.material = projectCustomizer.material;
  projectLabCategory.textContent = project.category;
  projectLabTitle.textContent = project.title;
  projectLabSummary.textContent = project.summary;
  projectLabMaterial.textContent = project.materialModes[projectCustomizer.material];
  projectLabLayout.textContent = project.layouts[projectCustomizer.layout];

  setActiveButton(projectSelectButtons, projectCustomizer.key, "projectSelect");
  setActiveButton(projectPaletteButtons, projectCustomizer.palette, "projectPalette");
  setActiveButton(projectMaterialButtons, projectCustomizer.material, "projectMaterial");
  setActiveButton(projectLayoutButtons, projectCustomizer.layout, "projectLayout");

  projectCards.forEach((card) => {
    const isMatch = card.dataset.project === projectCustomizer.key;
    card.classList.toggle("is-active-project", isMatch);
  });
};

const supportsWebGL = () => {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
};

const setPortalOpen = () => {
  portalMotion.openTarget = 1;

  if (portalShell) {
    portalShell.classList.add("is-open");
  }
};

const setRoom = (roomKey) => {
  const room = roomContent[roomKey];

  if (!room || !experienceShell) {
    return;
  }

  experienceShell.dataset.room = roomKey;
  document.documentElement.style.setProperty("--room-a", room.colors[0]);
  document.documentElement.style.setProperty("--room-b", room.colors[1]);
  document.documentElement.style.setProperty("--room-c", room.colors[2]);

  roomEyebrow.textContent = room.eyebrow;
  roomTitle.textContent = room.title;
  roomName.textContent = room.name;
  roomDescription.textContent = room.description;
  roomLighting.textContent = room.lighting;
  roomPalette.textContent = room.palette;
  roomFeeling.textContent = room.feeling;
  materialTags.innerHTML = room.materials.map((item) => `<li>${item}</li>`).join("");
  roomCustomizer.roomKey = roomKey;

  roomButtons.forEach((button) => {
    const isActive = button.dataset.roomTrigger === roomKey;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  applyRoomCustomization();
};

const openProjectOverlay = (projectKey) => {
  const project = projectContent[projectKey];

  if (!project || !projectOverlay) {
    return;
  }

  overlayCategory.textContent = project.category;
  overlayTitle.textContent = project.title;
  overlayDescription.textContent = project.description;
  overlaySignature.textContent = project.signature;
  overlayMaterials.textContent = project.materials;
  overlayAtmosphere.textContent = project.atmosphere;
  overlayVisual.style.background = project.background;

  projectOverlay.classList.add("is-visible");
  projectOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

const closeProjectOverlay = () => {
  if (!projectOverlay) {
    return;
  }

  projectOverlay.classList.remove("is-visible");
  projectOverlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

const updatePortalTilt = (event) => {
  if (!portalStage) {
    return;
  }

  const bounds = portalStage.getBoundingClientRect();
  const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
  const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;

  portalMotion.targetX = offsetX;
  portalMotion.targetY = offsetY;

  portalStage.style.transform = `rotateX(${(-offsetY * 8).toFixed(2)}deg) rotateY(${(
    offsetX * 12
  ).toFixed(2)}deg)`;
};

const resetPortalTilt = () => {
  portalMotion.targetX = 0;
  portalMotion.targetY = 0;

  if (portalStage) {
    portalStage.style.transform = "rotateX(0deg) rotateY(0deg)";
  }
};

const initPortalScene = () => {
  if (!portalCanvas || !portalStage || !supportsWebGL()) {
    if (webglFallback) {
      webglFallback.textContent = "WebGL is not available here. The portfolio still works without 3D.";
    }
    return;
  }

  try {
    const renderer = new THREE.WebGLRenderer({
      canvas: portalCanvas,
      alpha: true,
      antialias: true,
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    if ("outputColorSpace" in renderer) {
      renderer.outputColorSpace = THREE.SRGBColorSpace;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xeadfd2, 8, 22);

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
    camera.position.set(0, 2.35, 9.1);

    const roomGroup = new THREE.Group();
    roomGroup.position.y = -0.15;
    scene.add(roomGroup);

    const ambientLight = new THREE.AmbientLight(0xfff0df, 1.1);
    const hemiLight = new THREE.HemisphereLight(0xfff4e6, 0x735746, 1.25);
    const directionalLight = new THREE.DirectionalLight(0xffe0bd, 1.35);
    directionalLight.position.set(4.5, 7, 4);
    const windowLight = new THREE.PointLight(0xffd2a6, 2.8, 20, 2.2);
    windowLight.position.set(4.2, 2.8, -3.8);

    scene.add(ambientLight, hemiLight, directionalLight, windowLight);

    const floorMaterial = new THREE.MeshStandardMaterial({
      color: 0xbba48f,
      roughness: 0.95,
      metalness: 0.02,
    });
    const wallMaterial = new THREE.MeshStandardMaterial({
      color: 0xe7d8ca,
      roughness: 0.92,
    });
    const woodMaterial = new THREE.MeshStandardMaterial({
      color: 0x725341,
      roughness: 0.7,
      metalness: 0.08,
    });
    const sofaMaterial = new THREE.MeshStandardMaterial({
      color: 0xe6d8cb,
      roughness: 0.96,
    });
    const stoneMaterial = new THREE.MeshStandardMaterial({
      color: 0xcfbaa8,
      roughness: 0.9,
    });
    const bronzeMaterial = new THREE.MeshStandardMaterial({
      color: 0x9f7a5b,
      roughness: 0.38,
      metalness: 0.68,
    });
    const glassMaterial = new THREE.MeshStandardMaterial({
      color: 0xf9f3ea,
      roughness: 0.08,
      metalness: 0.04,
      transparent: true,
      opacity: 0.72,
    });
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0xfff1d5,
      transparent: true,
      opacity: 0.82,
    });

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(22, 18), floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.08;
    roomGroup.add(floor);

    const rug = new THREE.Mesh(new THREE.CircleGeometry(2.35, 48), new THREE.MeshStandardMaterial({
      color: 0xd7beaa,
      roughness: 0.95,
    }));
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(0.8, -1.05, 0.3);
    roomGroup.add(rug);

    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(16, 8), wallMaterial);
    backWall.position.set(0, 2.4, -5.6);
    roomGroup.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(14, 8), wallMaterial);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-7.2, 2.4, -0.4);
    roomGroup.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(14, 8), wallMaterial);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(7.2, 2.4, -0.4);
    roomGroup.add(rightWall);

    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(16, 14), new THREE.MeshStandardMaterial({
      color: 0xf2e8dd,
      roughness: 0.92,
    }));
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, 6.1, -0.4);
    roomGroup.add(ceiling);

    const slatGroup = new THREE.Group();
    for (let index = 0; index < 12; index += 1) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.15, 4.7, 0.18), woodMaterial);
      slat.position.set(-4.9 + index * 0.42, 1.4, -5.45);
      slatGroup.add(slat);
    }
    roomGroup.add(slatGroup);

    const windowGlow = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 4.1), glowMaterial);
    windowGlow.position.set(4.4, 2.75, -5.48);
    roomGroup.add(windowGlow);

    const windowGlass = new THREE.Mesh(new THREE.PlaneGeometry(2.75, 3.7), glassMaterial);
    windowGlass.position.set(4.4, 2.75, -5.44);
    roomGroup.add(windowGlass);

    const frameTop = new THREE.Mesh(new THREE.BoxGeometry(3.35, 0.16, 0.16), woodMaterial);
    frameTop.position.set(4.4, 4.67, -5.35);
    const frameBottom = frameTop.clone();
    frameBottom.position.y = 0.83;
    const frameLeft = new THREE.Mesh(new THREE.BoxGeometry(0.16, 4.1, 0.16), woodMaterial);
    frameLeft.position.set(2.78, 2.75, -5.35);
    const frameRight = frameLeft.clone();
    frameRight.position.x = 6.02;
    roomGroup.add(frameTop, frameBottom, frameLeft, frameRight);

    const sofaGroup = new THREE.Group();
    const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.62, 1.65), sofaMaterial);
    sofaBase.position.set(-1.25, -0.48, -0.55);
    const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(3.7, 1.04, 0.3), sofaMaterial);
    sofaBack.position.set(-1.25, 0.12, -1.22);
    const sofaArmLeft = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.82, 1.45), sofaMaterial);
    sofaArmLeft.position.set(-3.02, -0.2, -0.55);
    const sofaArmRight = sofaArmLeft.clone();
    sofaArmRight.position.x = 0.52;
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.2, 1.1), new THREE.MeshStandardMaterial({
      color: 0xf0e4d8,
      roughness: 0.98,
    }));
    cushion.position.set(-2.15, -0.08, -0.35);
    const cushionTwo = cushion.clone();
    cushionTwo.position.x = -1.0;
    const cushionThree = cushion.clone();
    cushionThree.position.x = 0.1;
    sofaGroup.add(sofaBase, sofaBack, sofaArmLeft, sofaArmRight, cushion, cushionTwo, cushionThree);
    roomGroup.add(sofaGroup);

    const chair = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.56, 1.05), new THREE.MeshStandardMaterial({
      color: 0xd9c2aa,
      roughness: 0.94,
    }));
    chair.position.set(2.7, -0.42, -0.6);
    const chairBack = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.92, 0.24), new THREE.MeshStandardMaterial({
      color: 0xd9c2aa,
      roughness: 0.94,
    }));
    chairBack.position.set(2.7, 0.08, -1.02);
    roomGroup.add(chair, chairBack);

    const tableBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.6, 18), bronzeMaterial);
    tableBase.position.set(1.05, -0.76, 0.12);
    const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.92, 0.12, 40), stoneMaterial);
    tableTop.position.set(1.05, -0.42, 0.12);
    roomGroup.add(tableBase, tableTop);

    const sideTable = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.4, 0.56, 18), woodMaterial);
    sideTable.position.set(3.55, -0.72, -1.0);
    roomGroup.add(sideTable);

    const consoleTop = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.18, 0.75), woodMaterial);
    consoleTop.position.set(-4.0, -0.2, 1.7);
    const consoleLegLeft = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.1, 0.18), woodMaterial);
    consoleLegLeft.position.set(-5.15, -0.73, 1.7);
    const consoleLegRight = consoleLegLeft.clone();
    consoleLegRight.position.x = -2.85;
    roomGroup.add(consoleTop, consoleLegLeft, consoleLegRight);

    const sculpture = new THREE.Mesh(new THREE.SphereGeometry(0.3, 20, 20), stoneMaterial);
    sculpture.scale.set(1, 1.4, 0.8);
    sculpture.position.set(-4.2, 0.15, 1.72);
    roomGroup.add(sculpture);

    const plantPot = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.28, 0.62, 20), stoneMaterial);
    plantPot.position.set(-2.92, -0.72, 1.75);
    roomGroup.add(plantPot);

    for (let index = 0; index < 5; index += 1) {
      const leaf = new THREE.Mesh(
        new THREE.SphereGeometry(0.28, 18, 18),
        new THREE.MeshStandardMaterial({ color: 0x6b7a52, roughness: 0.86 })
      );
      leaf.scale.set(0.6, 1.4, 0.45);
      leaf.position.set(-2.92 + (index % 2) * 0.18 - 0.08, -0.05 + index * 0.22, 1.7 + (index % 3) * 0.06);
      roomGroup.add(leaf);
    }

    const artFrame = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.65, 0.08), woodMaterial);
    artFrame.position.set(-2.2, 2.65, -5.3);
    const artCanvas = new THREE.Mesh(
      new THREE.PlaneGeometry(2.05, 1.35),
      new THREE.MeshStandardMaterial({ color: 0xf0dfd0, roughness: 0.92 })
    );
    artCanvas.position.set(-2.2, 2.65, -5.23);
    roomGroup.add(artFrame, artCanvas);

    const pendantGroup = new THREE.Group();
    const makePendant = (x, y, z, bulbScale) => {
      const pendant = new THREE.Group();
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, y - 2.5, 12), bronzeMaterial);
      cord.position.set(0, -(y - 2.5) / 2, 0);
      const shade = new THREE.Mesh(
        new THREE.SphereGeometry(0.28 * bulbScale, 24, 24),
        new THREE.MeshStandardMaterial({
          color: 0xffedcf,
          emissive: 0xe1b783,
          emissiveIntensity: 0.8,
          roughness: 0.28,
        })
      );
      shade.position.set(0, -(y - 2.5), 0);
      const light = new THREE.PointLight(0xffc98b, 1.9, 10, 2);
      light.position.copy(shade.position);
      pendant.add(cord, shade, light);
      pendant.position.set(x, y, z);
      return { pendant, light };
    };

    const pendantOne = makePendant(0.6, 4.85, 0.5, 1);
    const pendantTwo = makePendant(2.15, 5.15, 0.1, 0.82);
    pendantGroup.add(pendantOne.pendant, pendantTwo.pendant);
    roomGroup.add(pendantGroup);

    const dustGeometry = new THREE.BufferGeometry();
    const dustCount = 180;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let index = 0; index < dustCount; index += 1) {
      dustPositions[index * 3] = (Math.random() - 0.5) * 12;
      dustPositions[index * 3 + 1] = Math.random() * 6.8;
      dustPositions[index * 3 + 2] = Math.random() * -9 + 2;
    }
    dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dust = new THREE.Points(
      dustGeometry,
      new THREE.PointsMaterial({
        color: 0xffefd8,
        size: 0.045,
        transparent: true,
        opacity: 0.34,
        sizeAttenuation: true,
      })
    );
    scene.add(dust);

    const resizeScene = () => {
      const width = portalStage.clientWidth;
      const height = portalStage.clientHeight;

      if (!width || !height) {
        return;
      }

      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    resizeScene();

    if ("ResizeObserver" in window) {
      const resizeObserver = new ResizeObserver(resizeScene);
      resizeObserver.observe(portalStage);
    } else {
      window.addEventListener("resize", resizeScene);
    }

    if (portalShell) {
      portalShell.classList.add("is-webgl-ready");
    }

    const clock = new THREE.Clock();

    sceneState.ready = true;
    sceneState.renderer = renderer;
    sceneState.camera = camera;
    sceneState.materials = {
      wall: wallMaterial,
      sofa: sofaMaterial,
      wood: woodMaterial,
      stone: stoneMaterial,
      glow: glowMaterial,
    };
    sceneState.lights = {
      ambient: ambientLight,
      hemi: hemiLight,
      directional: directionalLight,
      window: windowLight,
      pendantOne: pendantOne.light,
      pendantTwo: pendantTwo.light,
    };
    sceneState.objects = {
      roomGroup,
      slatGroup,
    };

    applySceneCustomization();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const easing = prefersReducedMotion ? 0.12 : 0.06;

      portalMotion.currentX = lerp(portalMotion.currentX, portalMotion.targetX, 0.05);
      portalMotion.currentY = lerp(portalMotion.currentY, portalMotion.targetY, 0.05);
      portalMotion.open = lerp(portalMotion.open, portalMotion.openTarget, easing);

      roomGroup.rotation.y = portalMotion.currentX * 0.18;
      roomGroup.rotation.x = portalMotion.currentY * 0.04;

      const presets = {
        wide: { x: 0, y: 2.35, z: 9.1, lookX: 0, lookY: 0.8, lookZ: -0.9 },
        focus: { x: 1.1, y: 2.1, z: 7.1, lookX: 0.8, lookY: 0.55, lookZ: -0.4 },
        lounge: { x: -1.2, y: 2.0, z: 6.6, lookX: -0.3, lookY: 0.45, lookZ: -0.2 },
      };
      const preset = presets[sceneState.cameraPreset] || presets.wide;

      camera.position.x = preset.x + portalMotion.currentX * 0.95 + portalMotion.open * 0.28;
      camera.position.y = preset.y + portalMotion.currentY * 0.4 - portalMotion.open * 0.22;
      camera.position.z = preset.z - portalMotion.open * 2.2;
      camera.lookAt(
        preset.lookX + portalMotion.currentX * 1.2,
        preset.lookY - portalMotion.currentY * 0.2 + portalMotion.open * 0.1,
        preset.lookZ - portalMotion.open * 0.9
      );

      pendantOne.pendant.position.y = 4.85 + Math.sin(elapsed * 1.2) * 0.04;
      pendantTwo.pendant.position.y = 5.15 + Math.cos(elapsed * 1.05) * 0.03;
      pendantOne.light.intensity = 1.9 + Math.sin(elapsed * 1.4) * 0.08;
      pendantTwo.light.intensity = 1.75 + Math.cos(elapsed * 1.2) * 0.06;
      windowLight.intensity = 2.8 + Math.sin(elapsed * 0.8) * 0.18;
      dust.rotation.y = elapsed * 0.03;
      dust.rotation.x = elapsed * 0.015;

      renderer.render(scene, camera);
      window.requestAnimationFrame(animate);
    };

    animate();
  } catch (error) {
    if (webglFallback) {
      webglFallback.textContent =
        "3D preview could not load here. The rest of the portfolio still works normally.";
    }

    console.error(error);
  }
};

if (cursorGlow) {
  window.addEventListener("mousemove", (event) => {
    cursorGlow.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
  });
}

if (portalStage) {
  portalStage.addEventListener("mousemove", updatePortalTilt);
  portalStage.addEventListener("mouseleave", resetPortalTilt);
  portalStage.addEventListener("click", setPortalOpen);
}

if (openPortalButton) {
  openPortalButton.addEventListener("click", () => {
    setPortalOpen();
    document.getElementById("storyworld")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

roomButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setRoom(button.dataset.roomTrigger);
  });
});

cameraButtons.forEach((button) => {
  button.addEventListener("click", () => {
    sceneState.cameraPreset = button.dataset.camera;
    setActiveButton(cameraButtons, sceneState.cameraPreset, "camera");
  });
});

materialButtons.forEach((button) => {
  button.addEventListener("click", () => {
    roomCustomizer.material = button.dataset.material;
    applyRoomCustomization();
  });
});

paletteButtons.forEach((button) => {
  button.addEventListener("click", () => {
    roomCustomizer.palette = button.dataset.palette;
    applyRoomCustomization();
  });
});

if (moodSlider) {
  moodSlider.addEventListener("input", () => {
    roomCustomizer.mood = Number(moodSlider.value);
    applyRoomCustomization();
  });
}

projectCards.forEach((card) => {
  const openCard = () => {
    projectCustomizer.key = card.dataset.project;
    applyProjectCustomization();
    openProjectOverlay(card.dataset.project);
  };

  card.addEventListener("click", openCard);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openCard();
    }
  });

  card.addEventListener("mousemove", (event) => {
    const bounds = card.getBoundingClientRect();
    const offsetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 10;
    const offsetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * -8;
    card.style.transform = `perspective(1200px) rotateX(${offsetY}deg) rotateY(${offsetX}deg) translateY(-10px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

projectSelectButtons.forEach((button) => {
  button.addEventListener("click", () => {
    projectCustomizer.key = button.dataset.projectSelect;
    applyProjectCustomization();
  });
});

projectPaletteButtons.forEach((button) => {
  button.addEventListener("click", () => {
    projectCustomizer.palette = button.dataset.projectPalette;
    applyProjectCustomization();
  });
});

projectMaterialButtons.forEach((button) => {
  button.addEventListener("click", () => {
    projectCustomizer.material = button.dataset.projectMaterial;
    applyProjectCustomization();
  });
});

projectLayoutButtons.forEach((button) => {
  button.addEventListener("click", () => {
    projectCustomizer.layout = button.dataset.projectLayout;
    applyProjectCustomization();
  });
});

if (projectOverlay) {
  projectOverlay.addEventListener("click", (event) => {
    if (event.target instanceof HTMLElement && event.target.hasAttribute("data-close-overlay")) {
      closeProjectOverlay();
    }
  });
}

if (overlayClose) {
  overlayClose.addEventListener("click", closeProjectOverlay);
}

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeProjectOverlay();
  }
});

ritualCards.forEach((card) => {
  card.addEventListener("click", () => {
    ritualCards.forEach((item) => item.classList.remove("is-open"));
    card.classList.add("is-open");
  });
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

window.addEventListener(
  "scroll",
  () => {
    if (window.scrollY > 140) {
      setPortalOpen();
    }
  },
  { passive: true }
);

setRoom("foyer");
applyProjectCustomization();
initPortalScene();

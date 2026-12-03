// 3D Boutique Renderer powered by Three.js with real-time lighting, shadows, and raycasting

window.Boutique3D = (() => {
  let scene, camera, renderer, raycaster;
  let floorPlane;
  const interactiveMeshes = [];
  const objectGroups = {};
  const clientGroups = new Map();
  let playerGroup = null;
  let targetRing = null;
  let chandelierGroup = null;
  let loungeGroup = null;
  let runwayGroup = null;
  let rackGarmentsGroup = null;
  let mannequinDressMesh = null;
  let boxesGroup = null;
  let plantGroup = null;
  let signBoardMesh = null;
  let dustPoints = null;

  const FLOOR_BOUNDS = { minX: -6.8, maxX: 6.8, minZ: -3.6, maxZ: 4.6 };

  function init(canvas) {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xefe4da);
    scene.fog = new THREE.Fog(0xefe4da, 18, 34);

    camera = new THREE.PerspectiveCamera(42, canvas.width / canvas.height, 0.1, 60);
    camera.position.set(0, 8.6, 12.2);
    camera.lookAt(0, 0.9, -0.4);

    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(canvas.width, canvas.height, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    raycaster = new THREE.Raycaster();
    floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

    setupLights();
    buildArchitecture();
    buildStations();
    buildUpgrades();
    buildPlayer();
    buildTargetRing();
    buildDustParticles();
  }

  function setupLights() {
    scene.add(new THREE.AmbientLight(0xfff5ec, 0.78));
    scene.add(new THREE.HemisphereLight(0xfff2e6, 0xc9ab94, 0.55));

    const sun = new THREE.DirectionalLight(0xffe6cc, 1.05);
    sun.position.set(6, 12, 7);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 1024;
    sun.shadow.mapSize.height = 1024;
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 30;
    sun.shadow.camera.left = -9;
    sun.shadow.camera.right = 9;
    sun.shadow.camera.top = 8;
    sun.shadow.camera.bottom = -8;
    scene.add(sun);
  }

  function buildArchitecture() {
    // Parquet floor
    const floorMat = new THREE.MeshStandardMaterial({ color: 0xd9bfa8, roughness: 0.65, metalness: 0.05 });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 12), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Central velvet rug + gold border
    const rugBorder = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 0.03, 4.4),
      new THREE.MeshStandardMaterial({ color: 0xc99e63, roughness: 0.4, metalness: 0.5 })
    );
    rugBorder.position.set(0, 0.015, 0.5);
    rugBorder.receiveShadow = true;
    scene.add(rugBorder);

    const rug = new THREE.Mesh(
      new THREE.BoxGeometry(6.5, 0.04, 4.1),
      new THREE.MeshStandardMaterial({ color: 0xf6ebe2, roughness: 0.9 })
    );
    rug.position.set(0, 0.02, 0.5);
    rug.receiveShadow = true;
    scene.add(rug);

    // Back wall
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf4eae0, roughness: 0.85 });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(18, 5.2, 0.3), wallMat);
    backWall.position.set(0, 2.6, -5.2);
    backWall.receiveShadow = true;
    scene.add(backWall);

    // Wainscoting trim
    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(18, 1.3, 0.36),
      new THREE.MeshStandardMaterial({ color: 0xead8c8, roughness: 0.8 })
    );
    trim.position.set(0, 0.65, -5.18);
    scene.add(trim);

    // Side walls
    [-8.9, 8.9].forEach((x) => {
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.3, 5.2, 12), wallMat);
      side.position.set(x, 2.6, 0.8);
      side.receiveShadow = true;
      scene.add(side);
    });

    // Two Parisian arched windows
    [-4.8, 4.8].forEach((wx) => {
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(2.1, 2.8, 0.14),
        new THREE.MeshStandardMaterial({ color: 0xfdf8f2, roughness: 0.5 })
      );
      frame.position.set(wx, 2.7, -5.02);
      scene.add(frame);

      const glass = new THREE.Mesh(
        new THREE.PlaneGeometry(1.75, 2.45),
        new THREE.MeshBasicMaterial({ color: 0xfce1cb })
      );
      glass.position.set(wx, 2.7, -4.94);
      scene.add(glass);
    });

    // Boutique Wall Sign ("ATELIER ÉCLAT")
    const signBack = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 1.05, 0.18),
      new THREE.MeshStandardMaterial({ color: 0x2b1f21, roughness: 0.4 })
    );
    signBack.position.set(0, 3.65, -5.0);
    scene.add(signBack);

    const signGold = new THREE.Mesh(
      new THREE.BoxGeometry(4.35, 1.18, 0.12),
      new THREE.MeshStandardMaterial({ color: 0xc99e63, metalness: 0.65, roughness: 0.3 })
    );
    signGold.position.set(0, 3.65, -5.04);
    scene.add(signGold);
  }

  function tagInteractive(group, id, label, hint) {
    group.userData = { interactId: id, label, hint };
    group.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        child.userData.interactId = id;
        child.userData.label = label;
        child.userData.hint = hint;
        interactiveMeshes.push(child);
      }
    });
    objectGroups[id] = group;
    scene.add(group);
  }

  function buildStations() {
    // 1. Boxes / Plant (left front)
    const boxesContainer = new THREE.Group();
    boxesContainer.position.set(-5.2, 0, 2.5);

    boxesGroup = new THREE.Group();
    const b1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.75, 0.9),
      new THREE.MeshStandardMaterial({ color: 0xd9b596, roughness: 0.8 })
    );
    b1.position.set(-0.2, 0.375, 0);
    const b2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.58, 0.68),
      new THREE.MeshStandardMaterial({ color: 0xe8b4b8, roughness: 0.6 })
    );
    b2.position.set(0.18, 0.85, 0.1);
    b2.rotation.y = 0.25;
    boxesGroup.add(b1, b2);
    boxesContainer.add(boxesGroup);

    plantGroup = new THREE.Group();
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.26, 0.55, 16),
      new THREE.MeshStandardMaterial({ color: 0xd8c3b2, roughness: 0.7 })
    );
    pot.position.y = 0.275;
    plantGroup.add(pot);
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x4d7c5b, roughness: 0.6 });
    [
      [0, 0.95, 0, 0.36],
      [-0.22, 0.78, 0.14, 0.24],
      [0.24, 0.82, -0.1, 0.25]
    ].forEach(([lx, ly, lz, r]) => {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), leafMat);
      leaf.position.set(lx, ly, lz);
      plantGroup.add(leaf);
    });
    plantGroup.visible = false;
    boxesContainer.add(plantGroup);
    tagInteractive(boxesContainer, "boxes", "Cajas de Apertura", "Clic izquierdo para seleccionar");

    // 2. Mannequin (left-back)
    const manGroup = new THREE.Group();
    manGroup.position.set(-2.7, 0, -2.5);
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 1.0, 10),
      new THREE.MeshStandardMaterial({ color: 0x6e4e3d, roughness: 0.6 })
    );
    pole.position.y = 0.5;
    const base = new THREE.Mesh(
      new THREE.ConeGeometry(0.34, 0.18, 12),
      new THREE.MeshStandardMaterial({ color: 0x6e4e3d, roughness: 0.6 })
    );
    base.position.y = 0.09;
    const torso = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.18, 0.72, 16),
      new THREE.MeshStandardMaterial({ color: 0xf2dfd3, roughness: 0.7 })
    );
    torso.position.y = 1.28;
    mannequinDressMesh = new THREE.Mesh(
      new THREE.ConeGeometry(0.38, 0.85, 18),
      new THREE.MeshStandardMaterial({ color: 0xd9929b, roughness: 0.45 })
    );
    mannequinDressMesh.position.y = 0.98;
    mannequinDressMesh.visible = false;
    manGroup.add(pole, base, torso, mannequinDressMesh);
    tagInteractive(manGroup, "mannequin", "Maniquí de Vitrina", "Clic izquierdo para seleccionar");

    // 3. Entrance Sign (right front)
    const signGroup = new THREE.Group();
    signGroup.position.set(5.3, 0, 2.8);
    const stand = new THREE.Mesh(
      new THREE.BoxGeometry(0.82, 1.15, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x3b262a, roughness: 0.5 })
    );
    stand.position.y = 0.58;
    stand.rotation.y = -0.35;
    signBoardMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.64, 0.8, 0.16),
      new THREE.MeshStandardMaterial({ color: 0xd4c3b8, roughness: 0.5 })
    );
    signBoardMesh.position.y = 0.62;
    signBoardMesh.rotation.y = -0.35;
    signGroup.add(stand, signBoardMesh);
    tagInteractive(signGroup, "sign", "Letrero de Entrada", "Clic izquierdo para seleccionar");

    // 4. Atelier Design Table (left mid)
    const tableGroup = new THREE.Group();
    tableGroup.position.set(-4.6, 0, -0.4);
    const top = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.12, 1.15),
      new THREE.MeshStandardMaterial({ color: 0xf7efe7, roughness: 0.4 })
    );
    top.position.y = 0.86;
    tableGroup.add(top);
    [
      [-0.88, 0.42, -0.45],
      [0.88, 0.42, -0.45],
      [-0.88, 0.42, 0.45],
      [0.88, 0.42, 0.45]
    ].forEach(([lx, ly, lz]) => {
      const leg = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 0.84, 0.1),
        new THREE.MeshStandardMaterial({ color: 0x6e4c3b })
      );
      leg.position.set(lx, ly, lz);
      tableGroup.add(leg);
    });
    // Fabric rolls on table
    [
      [-0.55, 0xd9929b],
      [-0.2, 0x2f6e5c],
      [0.25, 0xd8b989]
    ].forEach(([rx, col]) => {
      const roll = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.1, 0.55, 12),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.5 })
      );
      roll.rotation.z = Math.PI / 2;
      roll.position.set(rx, 1.0, 0);
      tableGroup.add(roll);
    });
    tagInteractive(tableGroup, "designTable", "Mesa de Diseño", "Clic izquierdo para diseñar");

    // 5. Gold Clothing Rack (center-back)
    const rackGroup = new THREE.Group();
    rackGroup.position.set(0, 0, -3.1);
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xc99e63, metalness: 0.75, roughness: 0.25 });
    const barTop = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.3, 10), goldMat);
    barTop.rotation.z = Math.PI / 2;
    barTop.position.y = 1.65;
    [-1.1, 1.1].forEach((px) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.65, 10), goldMat);
      post.position.set(px, 0.825, 0);
      rackGroup.add(post);
    });
    rackGroup.add(barTop);
    rackGarmentsGroup = new THREE.Group();
    rackGroup.add(rackGarmentsGroup);
    tagInteractive(rackGroup, "rack", "Perchero de Colección", "Clic izquierdo para ver colección");

    // 6. Instagram Studio Corner (right-back)
    const instaGroup = new THREE.Group();
    instaGroup.position.set(4.5, 0, -2.5);
    const backdrop = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 2.1, 0.14),
      new THREE.MeshStandardMaterial({ color: 0xe8b4b8, roughness: 0.65 })
    );
    backdrop.position.set(-0.2, 1.05, -0.2);
    const tripod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 1.5, 8),
      new THREE.MeshStandardMaterial({ color: 0x2c1e20 })
    );
    tripod.position.set(0.65, 0.75, 0.35);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.04, 12, 24),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    ring.position.set(0.65, 1.62, 0.35);
    instaGroup.add(backdrop, tripod, ring);
    tagInteractive(instaGroup, "instagramCorner", "Rincón Instagram", "Clic izquierdo para crear campaña");

    // 7. Checkout & Expansion Counter (right mid)
    const counterGroup = new THREE.Group();
    counterGroup.position.set(3.9, 0, 0.8);
    const cBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 0.95, 0.85),
      new THREE.MeshStandardMaterial({ color: 0x3b262a, roughness: 0.45 })
    );
    cBody.position.y = 0.475;
    const cTop = new THREE.Mesh(
      new THREE.BoxGeometry(2.12, 0.1, 0.96),
      new THREE.MeshStandardMaterial({ color: 0xf9f4ef, roughness: 0.2 })
    );
    cTop.position.y = 0.98;
    const tablet = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 0.28, 0.04),
      goldMat
    );
    tablet.position.set(0, 1.15, 0);
    tablet.rotation.x = -0.35;
    counterGroup.add(cBody, cTop, tablet);
    tagInteractive(counterGroup, "counter", "Mostrador & Expansión", "Clic izquierdo para expandir");
  }

  function buildUpgrades() {
    // Chandelier
    chandelierGroup = new THREE.Group();
    chandelierGroup.position.set(0, 4.4, -0.5);
    const chGold = new THREE.Mesh(
      new THREE.TorusGeometry(0.65, 0.05, 10, 24),
      new THREE.MeshStandardMaterial({ color: 0xd8b989, metalness: 0.8, roughness: 0.2 })
    );
    chGold.rotation.x = Math.PI / 2;
    const chLight = new THREE.PointLight(0xffe6b3, 1.2, 12);
    chLight.position.y = -0.2;
    chandelierGroup.add(chGold, chLight);
    chandelierGroup.visible = false;
    scene.add(chandelierGroup);

    // VIP Lounge Sofa
    loungeGroup = new THREE.Group();
    loungeGroup.position.set(-5.2, 0, -2.5);
    const sofaBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.45, 0.85),
      new THREE.MeshStandardMaterial({ color: 0xb85d6f, roughness: 0.7 })
    );
    sofaBase.position.y = 0.225;
    sofaBase.castShadow = true;
    const sofaBack = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.55, 0.22),
      new THREE.MeshStandardMaterial({ color: 0xd9929b, roughness: 0.7 })
    );
    sofaBack.position.set(0, 0.55, -0.32);
    sofaBack.castShadow = true;
    loungeGroup.add(sofaBase, sofaBack);
    loungeGroup.visible = false;
    scene.add(loungeGroup);

    // Mini Runway Podium
    runwayGroup = new THREE.Group();
    runwayGroup.position.set(0, 0, -1.2);
    const podium = new THREE.Mesh(
      new THREE.CylinderGeometry(1.35, 1.45, 0.16, 28),
      new THREE.MeshStandardMaterial({ color: 0xf9f4ef, roughness: 0.25 })
    );
    podium.position.y = 0.08;
    podium.receiveShadow = true;
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(1.38, 0.04, 10, 32),
      new THREE.MeshStandardMaterial({ color: 0xc99e63, metalness: 0.8, roughness: 0.2 })
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.16;
    runwayGroup.add(podium, rim);
    runwayGroup.visible = false;
    scene.add(runwayGroup);
  }

  function createCharacterMesh({ dressColor, skinColor, hairColor, isPlayer }) {
    const group = new THREE.Group();
    const skinMat = new THREE.MeshStandardMaterial({ color: skinColor || 0xecc3aa, roughness: 0.65 });
    const hairMat = new THREE.MeshStandardMaterial({ color: hairColor || 0x3a221d, roughness: 0.6 });
    const dressMat = new THREE.MeshStandardMaterial({ color: dressColor || 0xb85d6f, roughness: 0.45 });

    // Legs
    const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.55, 8), skinMat);
    legL.position.set(-0.1, 0.28, 0);
    const legR = legL.clone();
    legR.position.x = 0.1;

    // Flared Skirt / Dress
    const skirt = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.72, 16), dressMat);
    skirt.position.y = 0.75;

    // Top / Blouse
    const top = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.15, 0.42, 12),
      new THREE.MeshStandardMaterial({ color: isPlayer ? 0xf9f4ef : dressColor, roughness: 0.5 })
    );
    top.position.y = 1.18;

    // Head
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 14), skinMat);
    head.position.y = 1.56;

    // Hair
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.215, 16, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), hairMat);
    hair.position.y = 1.59;
    hair.rotation.x = -0.15;

    group.add(legL, legR, skirt, top, head, hair);

    if (isPlayer) {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), hairMat);
      bun.position.set(0, 1.76, -0.12);
      group.add(bun);
    }

    group.traverse((c) => {
      if (c.isMesh) {
        c.castShadow = true;
        c.receiveShadow = true;
      }
    });

    group.userData.legs = [legL, legR];
    return group;
  }

  function buildPlayer() {
    playerGroup = createCharacterMesh({ dressColor: 0xb85d6f, skinColor: 0xecc3aa, hairColor: 0x3a221d, isPlayer: true });
    playerGroup.position.set(0, 0, 1.2);
    scene.add(playerGroup);
  }

  function buildTargetRing() {
    targetRing = new THREE.Mesh(
      new THREE.RingGeometry(0.24, 0.32, 24),
      new THREE.MeshBasicMaterial({ color: 0xc99e63, side: THREE.DoubleSide, transparent: true, opacity: 0.7 })
    );
    targetRing.rotation.x = -Math.PI / 2;
    targetRing.position.y = 0.03;
    scene.add(targetRing);
  }

  function buildDustParticles() {
    const count = 45;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = 0.4 + Math.random() * 3.5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 9;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    dustPoints = new THREE.Points(
      geo,
      new THREE.PointsMaterial({ color: 0xf7e3c6, size: 0.08, transparent: true, opacity: 0.6 })
    );
    scene.add(dustPoints);
  }

  function syncStateToScene(state) {
    // Player transform & walk animation
    playerGroup.position.x = state.player.x;
    playerGroup.position.z = state.player.z;
    playerGroup.rotation.y = state.player.rotY;

    const now = performance.now();
    const [legL, legR] = playerGroup.userData.legs;
    if (state.player.moving) {
      const swing = Math.sin(now * 0.014) * 0.45;
      legL.rotation.x = swing;
      legR.rotation.x = -swing;
      playerGroup.position.y = Math.abs(Math.sin(now * 0.014)) * 0.05;
    } else {
      legL.rotation.x = 0;
      legR.rotation.x = 0;
      playerGroup.position.y = 0;
    }

    targetRing.position.x = state.targetPos.x;
    targetRing.position.z = state.targetPos.z;

    // Flags
    boxesGroup.visible = !state.flags.boxesUnpacked;
    plantGroup.visible = state.flags.boxesUnpacked;
    signBoardMesh.material.color.setHex(state.flags.shopOpen ? 0xb85d6f : 0xd4c3b8);

    // Mannequin latest garment
    if (state.collection.length > 0) {
      const latest = state.collection[state.collection.length - 1];
      const col = GAME_DATA.colors.find((c) => c.id === latest.colorId);
      mannequinDressMesh.visible = true;
      mannequinDressMesh.material.color.set(col ? col.hex : "#d9929b");
    }

    // Rack garments (up to 4 latest)
    if (rackGarmentsGroup.userData.count !== state.collection.length) {
      rackGarmentsGroup.userData.count = state.collection.length;
      while (rackGarmentsGroup.children.length) rackGarmentsGroup.remove(rackGarmentsGroup.children[0]);
      const items = state.collection.slice(-4);
      items.forEach((g, idx) => {
        const col = GAME_DATA.colors.find((c) => c.id === g.colorId);
        const mesh = new THREE.Mesh(
          new THREE.ConeGeometry(0.22, 0.82, 12),
          new THREE.MeshStandardMaterial({ color: col ? col.hex : "#d9929b", roughness: 0.45 })
        );
        mesh.position.set((idx - (items.length - 1) / 2) * 0.5, 1.15, 0);
        mesh.castShadow = true;
        rackGarmentsGroup.add(mesh);
      });
    }

    // Upgrades
    chandelierGroup.visible = state.upgrades.includes("chandelier");
    loungeGroup.visible = state.upgrades.includes("lounge");
    runwayGroup.visible = state.upgrades.includes("runway");

    // Clients sync
    const activeIds = new Set(state.clients.map((c) => c.id));
    for (const [id, grp] of clientGroups.entries()) {
      if (!activeIds.has(id)) {
        scene.remove(grp);
        clientGroups.delete(id);
      }
    }
    state.clients.forEach((cl) => {
      if (!clientGroups.has(cl.id)) {
        const grp = createCharacterMesh({
          dressColor: cl.dressColor,
          skinColor: cl.skin,
          hairColor: cl.hair,
          isPlayer: false
        });
        grp.position.set(cl.x, 0, cl.z);
        grp.traverse((ch) => {
          if (ch.isMesh) {
            ch.userData.clientId = cl.id;
            ch.userData.label = cl.profile.name;
            ch.userData.hint = "Clic izquierdo para asesorar";
          }
        });
        scene.add(grp);
        clientGroups.set(cl.id, grp);
      }
    });

    // Subtle dust animation
    if (dustPoints) {
      dustPoints.rotation.y += 0.0005;
    }
  }

  function raycastFloor(ndcX, ndcY) {
    raycaster.setFromCamera({ x: ndcX, y: ndcY }, camera);
    const hit = new THREE.Vector3();
    if (raycaster.ray.intersectPlane(floorPlane, hit)) {
      return {
        x: Math.max(FLOOR_BOUNDS.minX, Math.min(FLOOR_BOUNDS.maxX, hit.x)),
        z: Math.max(FLOOR_BOUNDS.minZ, Math.min(FLOOR_BOUNDS.maxZ, hit.z))
      };
    }
    return null;
  }

  function raycastInteractive(ndcX, ndcY) {
    raycaster.setFromCamera({ x: ndcX, y: ndcY }, camera);
    const targets = [...interactiveMeshes];
    clientGroups.forEach((grp) => {
      grp.traverse((c) => {
        if (c.isMesh) targets.push(c);
      });
    });

    const hits = raycaster.intersectObjects(targets, false);
    if (hits.length > 0) {
      const ud = hits[0].object.userData;
      if (ud.clientId) {
        return { type: "client", id: ud.clientId, label: ud.label, hint: ud.hint };
      }
      if (ud.interactId) {
        return { type: "object", id: ud.interactId, label: ud.label, hint: ud.hint };
      }
    }
    return null;
  }

  function render(state) {
    syncStateToScene(state);
    renderer.render(scene, camera);
  }

  return { init, render, raycastFloor, raycastInteractive };
})();

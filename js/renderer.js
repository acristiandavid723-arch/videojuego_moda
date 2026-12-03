// Stylized 2.5D Boutique Renderer with depth scaling, Y-sorting, lighting, and garment art

window.BoutiqueRenderer = (() => {
  const WIDTH = 1200;
  const HEIGHT = 700;
  const FLOOR_TOP = 250;

  function depthScale(y) {
    const t = Math.max(0, Math.min(1, (y - FLOOR_TOP) / (HEIGHT - FLOOR_TOP)));
    return 0.78 + t * 0.34;
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // Shared garment illustrator used in Boutique racks, Design Studio, and Instagram preview
  function drawGarmentIllustration(ctx, garment, cx, cy, scale = 1) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    const colorObj = GAME_DATA.colors.find((c) => c.id === garment.colorId) || GAME_DATA.colors[0];
    const main = colorObj.hex;
    const accent = colorObj.accent;

    // Soft shadow behind garment
    ctx.fillStyle = "rgba(44, 30, 32, 0.1)";
    ctx.beginPath();
    ctx.ellipse(0, 76, 36, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    // Hanger hook
    ctx.strokeStyle = "#c99e63";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, -68, 6, Math.PI, 0);
    ctx.lineTo(0, -56);
    ctx.stroke();

    // Hanger bar
    ctx.beginPath();
    ctx.moveTo(-28, -46);
    ctx.lineTo(0, -58);
    ctx.lineTo(28, -46);
    ctx.stroke();

    if (garment.typeId === "dress") {
      // Bodice
      ctx.fillStyle = main;
      ctx.beginPath();
      ctx.moveTo(-18, -46);
      ctx.lineTo(18, -46);
      ctx.lineTo(14, -8);
      ctx.lineTo(-14, -8);
      ctx.closePath();
      ctx.fill();

      // Flowing midi skirt
      const grad = ctx.createLinearGradient(0, -8, 0, 64);
      grad.addColorStop(0, main);
      grad.addColorStop(1, accent);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(-14, -8);
      ctx.lineTo(14, -8);
      ctx.quadraticCurveTo(36, 32, 34, 64);
      ctx.quadraticCurveTo(0, 70, -34, 64);
      ctx.quadraticCurveTo(-36, 32, -14, -8);
      ctx.closePath();
      ctx.fill();

      // Gold belt
      ctx.fillStyle = "#d4af77";
      ctx.fillRect(-15, -11, 30, 4);
    } else if (garment.typeId === "blazer") {
      // Tailored blazer
      ctx.fillStyle = main;
      ctx.beginPath();
      ctx.moveTo(-26, -46);
      ctx.lineTo(26, -46);
      ctx.lineTo(34, 14);
      ctx.lineTo(22, 16);
      ctx.lineTo(18, -18);
      ctx.lineTo(20, 42);
      ctx.lineTo(-20, 42);
      ctx.lineTo(-18, -18);
      ctx.lineTo(-22, 16);
      ctx.lineTo(-34, 14);
      ctx.closePath();
      ctx.fill();

      // Lapels
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.moveTo(-12, -46);
      ctx.lineTo(0, -14);
      ctx.lineTo(-16, -24);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(12, -46);
      ctx.lineTo(0, -14);
      ctx.lineTo(16, -24);
      ctx.closePath();
      ctx.fill();

      // Gold buttons
      ctx.fillStyle = "#d4af77";
      ctx.beginPath();
      ctx.arc(-4, 6, 2.5, 0, Math.PI * 2);
      ctx.arc(4, 6, 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (garment.typeId === "silkset") {
      // Silk camisole top
      ctx.fillStyle = main;
      ctx.beginPath();
      ctx.moveTo(-16, -42);
      ctx.lineTo(16, -42);
      ctx.lineTo(19, -4);
      ctx.lineTo(-19, -4);
      ctx.closePath();
      ctx.fill();

      // Wide-leg palazzo trousers
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.moveTo(-17, 2);
      ctx.lineTo(17, 2);
      ctx.lineTo(26, 64);
      ctx.lineTo(4, 64);
      ctx.lineTo(0, 22);
      ctx.lineTo(-4, 64);
      ctx.lineTo(-26, 64);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = main;
      ctx.fillRect(-18, 0, 36, 5);
    } else {
      // Pleated skirt + chic top
      ctx.fillStyle = "#f9f4ef";
      ctx.beginPath();
      ctx.moveTo(-16, -44);
      ctx.lineTo(16, -44);
      ctx.lineTo(14, -10);
      ctx.lineTo(-14, -10);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = main;
      ctx.beginPath();
      ctx.moveTo(-15, -10);
      ctx.lineTo(15, -10);
      ctx.lineTo(32, 56);
      ctx.lineTo(-32, 56);
      ctx.closePath();
      ctx.fill();

      // Pleat lines
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.5;
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(i * 5, -8);
        ctx.lineTo(i * 11, 55);
        ctx.stroke();
      }
    }

    // Subtle fabric shimmer
    if (garment.fabricId === "silk" || garment.fabricId === "velvet") {
      ctx.fillStyle = "rgba(255,255,255,0.22)";
      ctx.beginPath();
      ctx.ellipse(-6, 12, 4, 22, 0.15, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawEnvironment(ctx, state, time) {
    // Wall background
    const wallGrad = ctx.createLinearGradient(0, 0, 0, FLOOR_TOP);
    wallGrad.addColorStop(0, "#f5ebe2");
    wallGrad.addColorStop(1, "#e8d7ca");
    ctx.fillStyle = wallGrad;
    ctx.fillRect(0, 0, WIDTH, FLOOR_TOP);

    // Wainscoting panels
    ctx.fillStyle = "#efe2d7";
    ctx.fillRect(0, 175, WIDTH, 75);
    ctx.strokeStyle = "#d5bfa9";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 175);
    ctx.lineTo(WIDTH, 175);
    ctx.stroke();

    for (let x = 40; x < WIDTH; x += 140) {
      ctx.strokeStyle = "rgba(195, 168, 142, 0.5)";
      ctx.strokeRect(x, 186, 110, 52);
    }

    // Arched Parisian windows
    [220, 980].forEach((wx) => {
      ctx.save();
      ctx.fillStyle = "#fdf8f2";
      ctx.beginPath();
      ctx.arc(wx, 95, 58, Math.PI, 0);
      ctx.lineTo(wx + 58, 175);
      ctx.lineTo(wx - 58, 175);
      ctx.closePath();
      ctx.fill();

      // Sky & sunlit cityscape silhouette
      const skyGrad = ctx.createLinearGradient(0, 35, 0, 175);
      skyGrad.addColorStop(0, "#fce6d2");
      skyGrad.addColorStop(1, "#f7c9b6");
      ctx.fillStyle = skyGrad;
      ctx.beginPath();
      ctx.arc(wx, 95, 50, Math.PI, 0);
      ctx.lineTo(wx + 50, 170);
      ctx.lineTo(wx - 50, 170);
      ctx.closePath();
      ctx.fill();

      // Window panes
      ctx.strokeStyle = "#cbb098";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(wx, 45);
      ctx.lineTo(wx, 170);
      ctx.moveTo(wx - 50, 110);
      ctx.lineTo(wx + 50, 110);
      ctx.stroke();
      ctx.restore();
    });

    // Boutique Wall Sign
    ctx.save();
    drawRoundedRect(ctx, 450, 44, 300, 66, 12);
    ctx.fillStyle = "#2b1f21";
    ctx.fill();
    ctx.strokeStyle = "#c99e63";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = "#ebd5b3";
    ctx.font = "700 26px 'Cormorant Garamond', Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("ATELIER ÉCLAT", 600, 82);
    ctx.font = "600 10px 'Plus Jakarta Sans', sans-serif";
    ctx.fillStyle = "#d9929b";
    ctx.fillText("HAUTE COUTURE & BOUTIQUE", 600, 99);
    ctx.restore();

    // Perspective Wooden Floor
    const floorGrad = ctx.createLinearGradient(0, FLOOR_TOP, 0, HEIGHT);
    floorGrad.addColorStop(0, "#dcc6b3");
    floorGrad.addColorStop(1, "#c7ab94");
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, FLOOR_TOP, WIDTH, HEIGHT - FLOOR_TOP);

    // Perspective floorboards converging toward vanishing point (600, 90)
    ctx.strokeStyle = "rgba(130, 96, 72, 0.16)";
    ctx.lineWidth = 1.5;
    for (let i = -8; i <= 8; i++) {
      const topX = 600 + i * 75;
      const botX = 600 + i * 165;
      ctx.beginPath();
      ctx.moveTo(topX, FLOOR_TOP);
      ctx.lineTo(botX, HEIGHT);
      ctx.stroke();
    }
    for (let y = FLOOR_TOP + 35; y < HEIGHT; y += 58) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(WIDTH, y);
      ctx.stroke();
    }

    // Center Velvet & Gold Rug (perspective trapezoid)
    ctx.save();
    ctx.fillStyle = "rgba(246, 232, 224, 0.72)";
    ctx.strokeStyle = "#c99e63";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(390, 360);
    ctx.lineTo(810, 360);
    ctx.lineTo(900, 585);
    ctx.lineTo(300, 585);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Sunlight beams from windows
    [220, 980].forEach((wx) => {
      const beam = ctx.createLinearGradient(wx, 120, wx + 80, 560);
      beam.addColorStop(0, "rgba(255, 240, 215, 0.28)");
      beam.addColorStop(1, "rgba(255, 240, 215, 0)");
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(wx - 45, 175);
      ctx.lineTo(wx + 45, 175);
      ctx.lineTo(wx + 180, 560);
      ctx.lineTo(wx - 80, 560);
      ctx.closePath();
      ctx.fill();
    });

    // Upgrade: Chandelier
    if (state.upgrades.includes("chandelier")) {
      ctx.save();
      const sway = Math.sin(time * 0.0015) * 2;
      ctx.strokeStyle = "#c99e63";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(600, 0);
      ctx.lineTo(600 + sway, 28);
      ctx.stroke();

      const glow = ctx.createRadialGradient(600 + sway, 38, 4, 600 + sway, 38, 110);
      glow.addColorStop(0, "rgba(255, 236, 185, 0.55)");
      glow.addColorStop(1, "rgba(255, 236, 185, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(600 + sway, 38, 110, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#f5d79b";
      ctx.beginPath();
      ctx.arc(600 + sway, 32, 10, 0, Math.PI * 2);
      ctx.arc(582 + sway, 36, 6, 0, Math.PI * 2);
      ctx.arc(618 + sway, 36, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawInteractiveObject(ctx, obj, state, isHovered, time) {
    const s = depthScale(obj.y);
    ctx.save();
    ctx.translate(obj.x, obj.y);
    ctx.scale(s, s);

    // Highlight ring if hovered or highlighted by current mission
    if (isHovered || obj.pulse) {
      const pulseAlpha = isHovered ? 0.85 : 0.35 + Math.sin(time * 0.006) * 0.25;
      ctx.strokeStyle = `rgba(201, 158, 99, ${pulseAlpha})`;
      ctx.lineWidth = isHovered ? 3.5 : 2.5;
      ctx.beginPath();
      ctx.ellipse(0, 6, obj.rx || 52, 16, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Drop shadow
    ctx.fillStyle = "rgba(38, 28, 29, 0.16)";
    ctx.beginPath();
    ctx.ellipse(0, 6, (obj.rx || 48) * 0.9, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    if (obj.id === "boxes") {
      if (!state.flags.boxesUnpacked) {
        // Stack of chic gift/atelier boxes
        ctx.fillStyle = "#d9b596";
        ctx.fillRect(-34, -42, 46, 44);
        ctx.strokeStyle = "#b38764";
        ctx.strokeRect(-34, -42, 46, 44);

        ctx.fillStyle = "#e8b4b8";
        ctx.fillRect(-10, -70, 38, 34);
        ctx.strokeStyle = "#b85d6f";
        ctx.strokeRect(-10, -70, 38, 34);

        // Ribbon
        ctx.fillStyle = "#c99e63";
        ctx.fillRect(6, -70, 6, 34);
      } else {
        // Potted olive/fiddle leaf plant after unpacking
        ctx.fillStyle = "#d8c3b2";
        ctx.beginPath();
        ctx.moveTo(-18, -32);
        ctx.lineTo(18, -32);
        ctx.lineTo(14, 2);
        ctx.lineTo(-14, 2);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#4d7c5b";
        [-14, 0, 14].forEach((lx, i) => {
          ctx.beginPath();
          ctx.ellipse(lx, -52 - (i === 1 ? 10 : 0), 12, 22, lx * 0.03, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    } else if (obj.id === "mannequin") {
      // Wooden tripod stand
      ctx.strokeStyle = "#6e4e3d";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, -35);
      ctx.lineTo(0, 4);
      ctx.moveTo(-16, 4);
      ctx.lineTo(0, -14);
      ctx.lineTo(16, 4);
      ctx.stroke();

      // Mannequin torso
      ctx.fillStyle = state.flags.mannequinReady ? "#f2dfd3" : "#d8c8be";
      ctx.beginPath();
      ctx.moveTo(-16, -92);
      ctx.lineTo(16, -92);
      ctx.lineTo(10, -56);
      ctx.lineTo(15, -34);
      ctx.lineTo(-15, -34);
      ctx.lineTo(-10, -56);
      ctx.closePath();
      ctx.fill();

      // If collection has garments, display latest garment on mannequin!
      if (state.collection.length > 0) {
        const latest = state.collection[state.collection.length - 1];
        drawGarmentIllustration(ctx, latest, 0, -52, 0.72);
      } else if (state.flags.mannequinReady) {
        // Gold measuring tape scarf
        ctx.strokeStyle = "#c99e63";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-8, -94);
        ctx.quadraticCurveTo(0, -68, 10, -45);
        ctx.stroke();
      }
    } else if (obj.id === "sign") {
      // Boutique A-frame entrance sign
      ctx.fillStyle = "#3b262a";
      ctx.beginPath();
      ctx.moveTo(-24, 4);
      ctx.lineTo(-16, -68);
      ctx.lineTo(18, -68);
      ctx.lineTo(26, 4);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = state.flags.shopOpen ? "#fdf5ec" : "#d4c3b8";
      ctx.fillRect(-13, -60, 28, 38);
      ctx.fillStyle = state.flags.shopOpen ? "#b85d6f" : "#5e4c4f";
      ctx.font = "700 8px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(state.flags.shopOpen ? "ABIERTO" : "CERRADO", 1, -38);
    } else if (obj.id === "designTable") {
      // Chic Atelier Design Table
      ctx.fillStyle = "#6e4c3b";
      ctx.fillRect(-62, -40, 12, 42);
      ctx.fillRect(50, -40, 12, 42);

      ctx.fillStyle = "#f7efe7";
      drawRoundedRect(ctx, -74, -54, 148, 22, 6);
      ctx.fill();
      ctx.strokeStyle = "#c99e63";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Fabric rolls & sketchbook on table
      ctx.fillStyle = "#d9929b";
      ctx.fillRect(-52, -66, 28, 12);
      ctx.fillStyle = "#2f6e5c";
      ctx.fillRect(-20, -64, 24, 10);
      ctx.fillStyle = "#fff";
      ctx.fillRect(16, -64, 34, 10);
    } else if (obj.id === "rack") {
      // Gold Clothing Rack
      ctx.strokeStyle = "#c99e63";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-64, 2);
      ctx.lineTo(-64, -108);
      ctx.lineTo(64, -108);
      ctx.lineTo(64, 2);
      ctx.stroke();

      const items = state.collection.slice(-3);
      if (items.length === 0) {
        ctx.fillStyle = "rgba(118,98,101,0.5)";
        ctx.font = "600 11px 'Plus Jakarta Sans', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Perchero vacío", 0, -56);
      } else {
        items.forEach((g, idx) => {
          const gx = (idx - (items.length - 1) / 2) * 38;
          drawGarmentIllustration(ctx, g, gx, -58, 0.62);
        });
      }
    } else if (obj.id === "instagramCorner") {
      // Ring light + velvet backdrop
      ctx.fillStyle = "#e8b4b8";
      drawRoundedRect(ctx, -40, -110, 80, 110, 14);
      ctx.fill();
      ctx.strokeStyle = "#c99e63";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Tripod & Ring light
      ctx.strokeStyle = "#2c1e20";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(34, 4);
      ctx.lineTo(34, -76);
      ctx.stroke();

      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(34, -92, 16, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
      ctx.beginPath();
      ctx.arc(34, -92, 24, 0, Math.PI * 2);
      ctx.fill();
    } else if (obj.id === "counter") {
      // Boutique Checkout & Expansion Counter
      ctx.fillStyle = "#3b262a";
      drawRoundedRect(ctx, -64, -52, 128, 54, 8);
      ctx.fill();
      ctx.strokeStyle = "#c99e63";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Marble top
      ctx.fillStyle = "#f9f4ef";
      ctx.fillRect(-68, -58, 136, 10);

      // Gold tablet / register
      ctx.fillStyle = "#d8b989";
      ctx.fillRect(-16, -74, 32, 16);
    }

    // Floating label on hover
    if (isHovered) {
      ctx.fillStyle = "rgba(38, 28, 29, 0.88)";
      drawRoundedRect(ctx, -58, -135, 116, 22, 11);
      ctx.fill();
      ctx.fillStyle = "#ebd5b3";
      ctx.font = "600 11px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(obj.label, 0, -120);
    }

    ctx.restore();
  }

  function drawUpgradesProps(ctx, state) {
    if (state.upgrades.includes("lounge")) {
      // Velvet blush sofa on the left-back
      ctx.save();
      ctx.translate(185, 360);
      ctx.scale(depthScale(360), depthScale(360));
      ctx.fillStyle = "rgba(38,28,29,0.15)";
      ctx.beginPath();
      ctx.ellipse(0, 6, 56, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#b85d6f";
      drawRoundedRect(ctx, -52, -48, 104, 48, 14);
      ctx.fill();
      ctx.fillStyle = "#d9929b";
      drawRoundedRect(ctx, -44, -28, 88, 26, 8);
      ctx.fill();
      ctx.restore();
    }

    if (state.upgrades.includes("runway")) {
      // Illuminated mini runway podium in center-back
      ctx.save();
      ctx.translate(600, 325);
      ctx.scale(depthScale(325), depthScale(325));
      ctx.fillStyle = "#f7efe6";
      ctx.strokeStyle = "#c99e63";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(0, 0, 72, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawCharacter(ctx, char, isPlayer, isHovered, time) {
    const s = depthScale(char.y);
    ctx.save();
    ctx.translate(char.x, char.y);
    ctx.scale(s * (char.facing || 1), s);

    const walkBob = char.moving ? Math.abs(Math.sin(time * 0.015)) * 4 : Math.sin(time * 0.003) * 1.2;
    const legSwing = char.moving ? Math.sin(time * 0.015) * 9 : 0;

    // Shadow
    ctx.fillStyle = "rgba(38, 28, 29, 0.2)";
    ctx.beginPath();
    ctx.ellipse(0, 4, 20, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    if (isHovered && !isPlayer) {
      ctx.strokeStyle = "#c99e63";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(0, 4, 28, 10, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.translate(0, -walkBob);

    // Legs
    ctx.strokeStyle = char.skin || "#ecc3aa";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-6, -24);
    ctx.lineTo(-6 + legSwing * 0.6, 0);
    ctx.moveTo(6, -24);
    ctx.lineTo(6 - legSwing * 0.6, 0);
    ctx.stroke();

    // Dress / Outfit
    ctx.fillStyle = isPlayer ? "#b85d6f" : char.dressColor || "#2f6e5c";
    ctx.beginPath();
    ctx.moveTo(-11, -66);
    ctx.lineTo(11, -66);
    ctx.lineTo(18, -20);
    ctx.lineTo(-18, -20);
    ctx.closePath();
    ctx.fill();

    // Chic blazer / belt accent for protagonist Valeria
    if (isPlayer) {
      ctx.fillStyle = "#f9f4ef";
      ctx.fillRect(-10, -66, 20, 22);
      ctx.fillStyle = "#c99e63";
      ctx.fillRect(-12, -45, 24, 4);
    }

    // Head
    ctx.fillStyle = char.skin || "#ecc3aa";
    ctx.beginPath();
    ctx.arc(0, -82, 13, 0, Math.PI * 2);
    ctx.fill();

    // Hair
    ctx.fillStyle = isPlayer ? "#3a221d" : char.hair || "#2d1d1a";
    ctx.beginPath();
    ctx.arc(0, -86, 14, Math.PI, 0);
    ctx.lineTo(14, -74);
    ctx.quadraticCurveTo(0, -78, -14, -74);
    ctx.closePath();
    ctx.fill();

    if (isPlayer) {
      // Stylish bun
      ctx.beginPath();
      ctx.arc(-10, -94, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Eyes
    ctx.fillStyle = "#261c1d";
    ctx.beginPath();
    ctx.arc(4, -82, 1.5, 0, Math.PI * 2);
    ctx.arc(9, -82, 1.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // Client speech bubble (unflipped)
    if (!isPlayer && char.bubble) {
      ctx.save();
      ctx.translate(char.x, char.y - 115 * s);
      ctx.fillStyle = "#fff";
      ctx.strokeStyle = "#c99e63";
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, -44, -26, 88, 24, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#2c1e20";
      ctx.font = "600 10.5px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(char.bubble, 0, -10);
      ctx.restore();
    }
  }

  function renderFrame(ctx, state, time) {
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    drawEnvironment(ctx, state, time);
    drawUpgradesProps(ctx, state);

    // Draw mouse target ring on floor
    if (state.targetPos) {
      ctx.save();
      ctx.strokeStyle = "rgba(201, 158, 99, 0.45)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(state.targetPos.x, state.targetPos.y, 14, 5, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Collect Y-sortable entities
    const renderList = [];
    state.objects.forEach((obj) => {
      renderList.push({
        y: obj.y,
        draw: () => drawInteractiveObject(ctx, obj, state, state.hoveredId === obj.id, time)
      });
    });

    state.clients.forEach((cl) => {
      renderList.push({
        y: cl.y,
        draw: () => drawCharacter(ctx, cl, false, state.hoveredId === cl.id, time)
      });
    });

    renderList.push({
      y: state.player.y,
      draw: () => drawCharacter(ctx, state.player, true, false, time)
    });

    renderList.sort((a, b) => a.y - b.y);
    renderList.forEach((item) => item.draw());

    // Ambient floating dust motes & interaction sparkles
    state.particles.forEach((p) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color || "#ebd5b3";
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Floating "+$220" / "+Prestigio" popups
    state.floatingTexts.forEach((ft) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, ft.alpha);
      ctx.font = "700 15px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#261c1d";
      ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
      ctx.fillStyle = ft.color || "#c99e63";
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    });
  }

  return {
    WIDTH,
    HEIGHT,
    FLOOR_TOP,
    depthScale,
    renderFrame,
    drawGarmentIllustration
  };
})();

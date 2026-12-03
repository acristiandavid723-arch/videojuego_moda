// 2D Garment Illustration helper for Design Studio & Instagram preview canvases

window.GarmentArt = (() => {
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

    // Hanger hook & bar
    ctx.strokeStyle = "#c99e63";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, -68, 6, Math.PI, 0);
    ctx.lineTo(0, -56);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-28, -46);
    ctx.lineTo(0, -58);
    ctx.lineTo(28, -46);
    ctx.stroke();

    switch (garment.typeId) {
      case "dress": {
        ctx.fillStyle = main;
        ctx.beginPath();
        ctx.moveTo(-18, -46);
        ctx.lineTo(18, -46);
        ctx.lineTo(14, -8);
        ctx.lineTo(-14, -8);
        ctx.closePath();
        ctx.fill();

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

        ctx.fillStyle = "#d4af77";
        ctx.fillRect(-15, -11, 30, 4);
        break;
      }

      case "gown": {
        // Strapless / sweetheart evening gown
        ctx.fillStyle = main;
        ctx.beginPath();
        ctx.moveTo(-17, -42);
        ctx.quadraticCurveTo(0, -34, 17, -42);
        ctx.lineTo(14, -10);
        ctx.lineTo(-14, -10);
        ctx.closePath();
        ctx.fill();

        const grad = ctx.createLinearGradient(0, -10, 0, 74);
        grad.addColorStop(0, main);
        grad.addColorStop(1, accent);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(-14, -10);
        ctx.lineTo(14, -10);
        ctx.quadraticCurveTo(44, 38, 42, 74);
        ctx.quadraticCurveTo(0, 82, -42, 74);
        ctx.quadraticCurveTo(-44, 38, -14, -10);
        ctx.closePath();
        ctx.fill();

        // Sparkle sash
        ctx.fillStyle = "#ebd5b3";
        ctx.fillRect(-15, -12, 30, 5);
        break;
      }

      case "blazer": {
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

        ctx.fillStyle = "#d4af77";
        ctx.beginPath();
        ctx.arc(-4, 6, 2.5, 0, Math.PI * 2);
        ctx.arc(4, 6, 2.5, 0, Math.PI * 2);
        ctx.fill();
        break;
      }

      case "trench": {
        ctx.fillStyle = main;
        ctx.beginPath();
        ctx.moveTo(-26, -46);
        ctx.lineTo(26, -46);
        ctx.lineTo(36, 22);
        ctx.lineTo(24, 24);
        ctx.lineTo(20, -16);
        ctx.lineTo(28, 62);
        ctx.lineTo(-28, 62);
        ctx.lineTo(-20, -16);
        ctx.lineTo(-24, 24);
        ctx.lineTo(-36, 22);
        ctx.closePath();
        ctx.fill();

        // Trench belt & collar
        ctx.fillStyle = accent;
        ctx.fillRect(-22, -4, 44, 6);
        ctx.fillStyle = "#c99e63";
        ctx.fillRect(-4, -5, 8, 8);
        break;
      }

      case "silkset": {
        ctx.fillStyle = main;
        ctx.beginPath();
        ctx.moveTo(-16, -42);
        ctx.lineTo(16, -42);
        ctx.lineTo(19, -4);
        ctx.lineTo(-19, -4);
        ctx.closePath();
        ctx.fill();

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
        break;
      }

      case "jumpsuit": {
        ctx.fillStyle = main;
        ctx.beginPath();
        ctx.moveTo(-19, -46);
        ctx.lineTo(19, -46);
        ctx.lineTo(15, -6);
        ctx.lineTo(24, 66);
        ctx.lineTo(4, 66);
        ctx.lineTo(0, 18);
        ctx.lineTo(-4, 66);
        ctx.lineTo(-24, 66);
        ctx.lineTo(-15, -6);
        ctx.closePath();
        ctx.fill();

        // V-neckline & belt
        ctx.fillStyle = "#f6ece4";
        ctx.beginPath();
        ctx.moveTo(-8, -46);
        ctx.lineTo(0, -24);
        ctx.lineTo(8, -46);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = accent;
        ctx.fillRect(-16, -8, 32, 5);
        break;
      }

      case "corsetset": {
        // Sculpted corset
        ctx.fillStyle = main;
        ctx.beginPath();
        ctx.moveTo(-16, -40);
        ctx.quadraticCurveTo(0, -34, 16, -40);
        ctx.lineTo(13, -6);
        ctx.lineTo(-13, -6);
        ctx.closePath();
        ctx.fill();

        // Boning lines
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.5;
        [-6, 0, 6].forEach((bx) => {
          ctx.beginPath();
          ctx.moveTo(bx, -36);
          ctx.lineTo(bx, -7);
          ctx.stroke();
        });

        // Flowing palazzo
        ctx.fillStyle = main;
        ctx.beginPath();
        ctx.moveTo(-15, -3);
        ctx.lineTo(15, -3);
        ctx.lineTo(30, 66);
        ctx.lineTo(3, 66);
        ctx.lineTo(0, 20);
        ctx.lineTo(-3, 66);
        ctx.lineTo(-30, 66);
        ctx.closePath();
        ctx.fill();
        break;
      }

      default: {
        // Pleated skirt + top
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

        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.5;
        for (let i = -2; i <= 2; i++) {
          ctx.beginPath();
          ctx.moveTo(i * 5, -8);
          ctx.lineTo(i * 11, 55);
          ctx.stroke();
        }
      }
    }

    // Fabric texture / shimmer
    if (garment.fabricId === "silk" || garment.fabricId === "velvet" || garment.fabricId === "satin") {
      ctx.fillStyle = "rgba(255,255,255,0.26)";
      ctx.beginPath();
      ctx.ellipse(-6, 12, 4, 22, 0.15, 0, Math.PI * 2);
      ctx.fill();
    } else if (garment.fabricId === "lace") {
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      for (let i = -12; i <= 12; i += 8) {
        ctx.beginPath();
        ctx.arc(i, 22, 2, 0, Math.PI * 2);
        ctx.arc(i + 4, 34, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  return { drawGarmentIllustration };
})();

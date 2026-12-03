// Core Game Controller (3D Edition): Mouse-movement 3D navigation, left-click 3D raycasting, 5-chapter progression

(() => {
  const canvas = document.getElementById("game-canvas");

  const state = {
    chapterIndex: 0,
    money: 500,
    prestige: 10,
    followers: 120,
    collection: [],
    upgrades: [],
    clientsServed: 0,
    instaPosts: 0,
    flags: {
      boxesUnpacked: false,
      mannequinReady: false,
      shopOpen: false
    },
    player: {
      x: 0,
      z: 1.2,
      rotY: 0,
      moving: false
    },
    targetPos: { x: 0, z: 1.2 },
    hoveredHit: null,
    activeClient: null,
    clients: []
  };

  const designDraft = {
    typeId: GAME_DATA.garmentTypes[0].id,
    colorId: GAME_DATA.colors[0].id,
    fabricId: GAME_DATA.fabrics[0].id
  };

  const instaDraft = {
    garmentIndex: 0,
    filterId: GAME_DATA.instaFilters[0].id,
    campaignId: GAME_DATA.instaCampaigns[0].id
  };

  let modalOpen = false;
  let lastTime = performance.now();

  // --- Helpers ---
  function toast(msg) {
    const container = document.getElementById("toast-container");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  function currentChapter() {
    return GAME_DATA.chapters[state.chapterIndex];
  }

  function completeTask(taskId) {
    const ch = currentChapter();
    if (!ch) return;
    const task = ch.tasks.find((t) => t.id === taskId);
    if (task && !task.done) {
      task.done = true;
      SoundFX.success();
      updateHUD();
      checkChapterCompletion();
    }
  }

  function checkChapterCompletion() {
    const ch = currentChapter();
    if (!ch) return;
    const allDone = ch.tasks.every((t) => t.done);
    if (!allDone) return;

    if (state.chapterIndex < GAME_DATA.chapters.length - 1) {
      state.chapterIndex += 1;
      SoundFX.chapterUp();
      updateHUD();
      setTimeout(() => showStoryModal(currentChapter()), 450);

      if (state.chapterIndex >= 2 && state.clients.length === 0) {
        spawnClient();
        setTimeout(spawnClient, 1500);
      }
    } else if (!state.flags.empireCompleted) {
      state.flags.empireCompleted = true;
      SoundFX.chapterUp();
      showStoryModal({
        id: "FINAL",
        title: "¡Fashion Empire Consagrado!",
        story:
          "Atelier Éclat es ahora una casa de moda referente en 3D. Tus colecciones marcan tendencia, tu comunidad en Instagram crece cada día y tu boutique brilla con luz propia.",
        quote: "«Gracias por construir este sueño. Puedes seguir diseñando, atendiendo clientas y creando campañas en modo libre.»"
      });
    }
  }

  // --- HUD & Modals ---
  function updateHUD() {
    const ch = currentChapter();
    document.getElementById("chapter-badge").textContent = ch.badge;
    document.getElementById("stat-money").textContent = `$${state.money}`;
    document.getElementById("stat-rep").textContent = state.prestige;
    document.getElementById("stat-followers").textContent = state.followers;
    document.getElementById("stat-collection").textContent = state.collection.length;

    document.getElementById("mission-title").textContent = ch.missionTitle;
    document.getElementById("mission-desc").textContent = ch.missionDesc;

    const doneCount = ch.tasks.filter((t) => t.done).length;
    document.getElementById("mission-progress-text").textContent = `${doneCount}/${ch.tasks.length}`;

    const list = document.getElementById("mission-checklist");
    list.innerHTML = "";
    ch.tasks.forEach((t) => {
      const li = document.createElement("li");
      if (t.done) li.classList.add("done");
      li.innerHTML = `<span class="check-dot">${t.done ? "✓" : ""}</span><span>${t.label}</span>`;
      list.appendChild(li);
    });
  }

  function openModal(id) {
    modalOpen = true;
    document.getElementById(id).classList.remove("hidden");
  }

  function closeModal(id) {
    modalOpen = false;
    document.getElementById(id).classList.add("hidden");
  }

  function showStoryModal(ch) {
    document.getElementById("story-eyebrow").textContent =
      ch.id === "FINAL" ? "GRAN FINAL" : `CAPÍTULO ${ch.id} DE 5`;
    document.getElementById("story-title").textContent = ch.title;
    document.getElementById("story-text").textContent = ch.story;
    document.getElementById("story-quote").textContent = ch.quote;
    openModal("modal-story");
  }

  // --- Clients ---
  function spawnClient() {
    if (state.clients.length >= 2) return;
    const profile = GAME_DATA.clientProfiles[Math.floor(Math.random() * GAME_DATA.clientProfiles.length)];
    const colorChoices = ["#2f6e5c", "#c26b4e", "#6d4c5d", "#24345a", "#7a263a"];
    const slotX = state.clients.length === 0 ? -1.4 : 1.5;
    state.clients.push({
      id: "client_" + Date.now() + Math.floor(Math.random() * 100),
      profile,
      x: slotX,
      z: 0.2 + Math.random() * 1.1,
      skin: profile.skin,
      hair: profile.hair,
      dressColor: colorChoices[Math.floor(Math.random() * colorChoices.length)]
    });
  }

  // --- Interactive Object Actions ---
  function interactWithObject(objId) {
    if (objId === "boxes") {
      if (!state.flags.boxesUnpacked) {
        state.flags.boxesUnpacked = true;
        state.prestige += 10;
        toast("¡Cajas desempacadas! La boutique luce fresca con su nueva planta (+10 Prestigio).");
        completeTask("c1_boxes");
      } else {
        toast("La planta decorativa da un toque orgánico al atelier.");
      }
      return;
    }

    if (objId === "mannequin") {
      if (!state.flags.mannequinReady) {
        state.flags.mannequinReady = true;
        toast("Has ajustado el maniquí estrella de tu vitrina.");
        completeTask("c1_mannequin");
      } else if (state.collection.length > 0) {
        toast(`Exhibiendo: ${state.collection[state.collection.length - 1].name}`);
      } else {
        toast("El maniquí está listo para lucir tu primera colección.");
      }
      return;
    }

    if (objId === "sign") {
      if (!state.flags.shopOpen) {
        state.flags.shopOpen = true;
        toast("¡Atelier Éclat abre sus puertas oficialmente!");
        completeTask("c1_sign");
      } else {
        toast("El letrero anuncia: ABIERTO ✨");
      }
      return;
    }

    if (objId === "designTable") {
      if (state.chapterIndex < 1) {
        toast("Primero termina de preparar tu boutique en el Capítulo 1.");
        return;
      }
      openDesignStudio();
      return;
    }

    if (objId === "rack") {
      openWardrobeModal();
      return;
    }

    if (objId === "instagramCorner") {
      if (state.chapterIndex < 3) {
        toast("El Rincón Instagram se activa en el Capítulo 4.");
        return;
      }
      if (state.collection.length === 0) {
        toast("Diseña al menos una prenda primero para fotografiarla.");
        return;
      }
      openInstagramModal();
      return;
    }

    if (objId === "counter") {
      if (state.chapterIndex < 4) {
        toast("Podrás expandir tu imperio en el Capítulo 5 (o sigue atendiendo clientas).");
        return;
      }
      openEmpireModal();
    }
  }

  // --- Design Studio Modal ---
  function openDesignStudio() {
    renderDesignOptions();
    renderDesignPreview();
    openModal("modal-design");
  }

  function renderDesignOptions() {
    const typeList = document.getElementById("garment-type-list");
    typeList.innerHTML = "";
    GAME_DATA.garmentTypes.forEach((gt) => {
      const btn = document.createElement("button");
      btn.className = "pill-btn" + (designDraft.typeId === gt.id ? " active" : "");
      btn.textContent = gt.name;
      btn.onclick = () => {
        SoundFX.click();
        designDraft.typeId = gt.id;
        renderDesignOptions();
        renderDesignPreview();
      };
      typeList.appendChild(btn);
    });

    const colorList = document.getElementById("garment-color-list");
    colorList.innerHTML = "";
    GAME_DATA.colors.forEach((c) => {
      const sw = document.createElement("button");
      sw.className = "swatch-btn" + (designDraft.colorId === c.id ? " active" : "");
      sw.style.background = c.hex;
      sw.title = c.name;
      sw.onclick = () => {
        SoundFX.click();
        designDraft.colorId = c.id;
        renderDesignOptions();
        renderDesignPreview();
      };
      colorList.appendChild(sw);
    });

    const fabricList = document.getElementById("garment-fabric-list");
    fabricList.innerHTML = "";
    GAME_DATA.fabrics.forEach((f) => {
      const btn = document.createElement("button");
      btn.className = "pill-btn" + (designDraft.fabricId === f.id ? " active" : "");
      btn.textContent = f.name;
      btn.onclick = () => {
        SoundFX.click();
        designDraft.fabricId = f.id;
        renderDesignOptions();
        renderDesignPreview();
      };
      fabricList.appendChild(btn);
    });

    const gt = GAME_DATA.garmentTypes.find((g) => g.id === designDraft.typeId);
    document.getElementById("design-cost").textContent = `$${gt.cost}`;
  }

  function renderDesignPreview() {
    const pCanvas = document.getElementById("design-preview-canvas");
    const pCtx = pCanvas.getContext("2d");
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);

    GarmentArt.drawGarmentIllustration(pCtx, designDraft, 130, 155, 1.85);

    const col = GAME_DATA.colors.find((c) => c.id === designDraft.colorId);
    const fab = GAME_DATA.fabrics.find((f) => f.id === designDraft.fabricId);
    document.getElementById("design-harmony-label").textContent = `${col.mood} · ${fab.name} ✦✦✦`;
  }

  document.getElementById("btn-create-garment").onclick = () => {
    const gt = GAME_DATA.garmentTypes.find((g) => g.id === designDraft.typeId);
    const col = GAME_DATA.colors.find((c) => c.id === designDraft.colorId);
    const fab = GAME_DATA.fabrics.find((f) => f.id === designDraft.fabricId);

    if (state.money < gt.cost) {
      toast("No tienes fondos suficientes para esta confección.");
      return;
    }

    const customName = document.getElementById("garment-name-input").value.trim();
    const garment = {
      id: "g_" + Date.now(),
      name: customName || `${gt.name} ${col.name}`,
      typeId: gt.id,
      colorId: col.id,
      fabricId: fab.id,
      price: gt.basePrice + fab.bonus,
      tags: [...gt.tags, col.mood, fab.tag]
    };

    state.money -= gt.cost;
    state.prestige += 6;
    state.collection.push(garment);
    document.getElementById("garment-name-input").value = "";

    SoundFX.success();
    closeModal("modal-design");
    toast(`Prenda «${garment.name}» añadida a tu colección.`);

    if (state.collection.length >= 1) completeTask("c2_design1");
    if (state.collection.length >= 2) completeTask("c2_design2");
    if (state.collection.length >= 3) completeTask("c2_design3");
    updateHUD();
  };

  // --- Client Styling Modal ---
  function openClientModal(client) {
    state.activeClient = client;
    const p = client.profile;
    document.getElementById("client-modal-name").textContent = p.name;
    document.getElementById("client-avatar-emoji").textContent = p.emoji;
    document.getElementById("client-occasion-tag").textContent = p.occasion;
    document.getElementById("client-request-text").textContent = `«${p.quote}»`;
    document.getElementById("client-budget-val").textContent = `$${p.budget}`;

    const tagsEl = document.getElementById("client-desired-tags");
    tagsEl.innerHTML = "";
    p.desiredTags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "tag-chip";
      span.textContent = tag;
      tagsEl.appendChild(span);
    });

    const grid = document.getElementById("client-garment-grid");
    grid.innerHTML = "";
    if (state.collection.length === 0) {
      grid.innerHTML = `<p style="font-size:0.85rem;color:#766265;">Aún no tienes prendas. Ve a tu Mesa de Diseño.</p>`;
    } else {
      state.collection.forEach((g) => {
        const col = GAME_DATA.colors.find((c) => c.id === g.colorId);
        const card = document.createElement("div");
        card.className = "garment-card";
        card.innerHTML = `
          <div class="garment-swatch-dot" style="background:${col.hex}"></div>
          <h4>${g.name}</h4>
          <small>${g.tags.slice(0, 2).join(" · ")}</small>
          <div class="garment-price">$${g.price}</div>
        `;
        card.onclick = () => styleClientWithGarment(client, g);
        grid.appendChild(card);
      });
    }

    openModal("modal-client");
  }

  function styleClientWithGarment(client, garment) {
    const p = client.profile;
    const tagMatches = garment.tags.filter((t) => p.desiredTags.includes(t)).length;
    const colorMatch = p.preferredColors.includes(garment.colorId) ? 1 : 0;
    const vipBonus = state.upgrades.includes("lounge") ? 35 : 0;
    const tip = tagMatches * 35 + colorMatch * 30 + vipBonus;
    const totalEarned = Math.min(p.budget + 60, garment.price + tip);
    const repGain = 8 + tagMatches * 4 + colorMatch * 3;

    state.money += totalEarned;
    state.prestige += repGain;
    state.clientsServed += 1;

    SoundFX.cash();
    closeModal("modal-client");

    const qualityMsg =
      tagMatches >= 1 || colorMatch
        ? `¡${p.name.split(" ")[0]} quedó fascinada! +$${totalEarned} (+${repGain} Prestigio)`
        : `${p.name.split(" ")[0]} compró la prenda. +$${totalEarned}`;
    toast(qualityMsg);

    state.clients = state.clients.filter((c) => c.id !== client.id);
    setTimeout(() => {
      if (state.chapterIndex >= 2) spawnClient();
    }, 2000);

    if (state.clientsServed >= 1) completeTask("c3_client1");
    if (state.clientsServed >= 2) completeTask("c3_client2");
    if (state.clientsServed >= 3) completeTask("c3_client3");
    updateHUD();
  }

  // --- Instagram Modal ---
  function openInstagramModal() {
    const sel = document.getElementById("insta-garment-select");
    sel.innerHTML = "";
    state.collection.forEach((g, idx) => {
      const opt = document.createElement("option");
      opt.value = idx;
      opt.textContent = g.name;
      sel.appendChild(opt);
    });
    sel.value = Math.min(instaDraft.garmentIndex, state.collection.length - 1);
    sel.onchange = () => {
      instaDraft.garmentIndex = Number(sel.value);
      renderInstagramPreview();
    };

    const fList = document.getElementById("insta-filter-list");
    fList.innerHTML = "";
    GAME_DATA.instaFilters.forEach((f) => {
      const btn = document.createElement("button");
      btn.className = "pill-btn" + (instaDraft.filterId === f.id ? " active" : "");
      btn.textContent = f.name;
      btn.onclick = () => {
        SoundFX.click();
        instaDraft.filterId = f.id;
        openInstagramModal();
      };
      fList.appendChild(btn);
    });

    const cList = document.getElementById("insta-campaign-list");
    cList.innerHTML = "";
    GAME_DATA.instaCampaigns.forEach((c) => {
      const btn = document.createElement("button");
      btn.className = "pill-btn" + (instaDraft.campaignId === c.id ? " active" : "");
      btn.textContent = c.name;
      btn.onclick = () => {
        SoundFX.click();
        instaDraft.campaignId = c.id;
        openInstagramModal();
      };
      cList.appendChild(btn);
    });

    renderInstagramPreview();
    openModal("modal-instagram");
  }

  function renderInstagramPreview() {
    const iCanvas = document.getElementById("insta-preview-canvas");
    const iCtx = iCanvas.getContext("2d");
    iCtx.clearRect(0, 0, iCanvas.width, iCanvas.height);

    const g = state.collection[instaDraft.garmentIndex] || state.collection[0];
    const filter = GAME_DATA.instaFilters.find((f) => f.id === instaDraft.filterId);
    const camp = GAME_DATA.instaCampaigns.find((c) => c.id === instaDraft.campaignId);

    document.getElementById("insta-photo-frame").style.filter = filter.cssFilter;
    document.getElementById("insta-caption-preview").textContent = camp.caption;

    if (g) {
      GarmentArt.drawGarmentIllustration(iCtx, g, 110, 120, 1.45);
    }
  }

  document.getElementById("btn-publish-insta").onclick = () => {
    if (state.money < 120) {
      toast("Necesitas $120 para impulsar esta campaña.");
      return;
    }
    const filter = GAME_DATA.instaFilters.find((f) => f.id === instaDraft.filterId);
    const camp = GAME_DATA.instaCampaigns.find((c) => c.id === instaDraft.campaignId);

    const newFollowers = filter.followerBonus + camp.followers;
    state.money -= 120;
    state.followers += newFollowers;
    state.prestige += camp.rep;
    state.instaPosts += 1;

    SoundFX.shutter();
    closeModal("modal-instagram");
    toast(`¡Campaña publicada! Ganaste +${newFollowers} seguidoras nuevas.`);

    if (state.instaPosts >= 1) completeTask("c4_post1");
    if (state.instaPosts >= 2) completeTask("c4_post2");
    if (state.followers >= 500) completeTask("c4_followers");
    updateHUD();
  };

  // --- Boutique Expansion / Empire Modal ---
  function openEmpireModal() {
    const grid = document.getElementById("upgrades-grid");
    grid.innerHTML = "";
    GAME_DATA.upgrades.forEach((up) => {
      const owned = state.upgrades.includes(up.id);
      const card = document.createElement("div");
      card.className = "upgrade-card" + (owned ? " owned" : "");
      card.innerHTML = `
        <div>
          <div class="upgrade-icon">${up.icon}</div>
          <h4>${up.name}</h4>
          <p>${up.desc}</p>
        </div>
        <button class="primary-btn" ${owned ? "disabled" : ""}>
          ${owned ? "Instalado ✓" : `Construir · $${up.cost}`}
        </button>
      `;
      if (!owned) {
        card.querySelector("button").onclick = () => buyUpgrade(up);
      }
      grid.appendChild(card);
    });
    openModal("modal-empire");
  }

  function buyUpgrade(up) {
    if (state.money < up.cost) {
      toast("Aún te faltan fondos. ¡Atiende más clientas!");
      return;
    }
    state.money -= up.cost;
    state.prestige += up.repGain;
    state.upgrades.push(up.id);

    SoundFX.chapterUp();
    toast(`¡Has expandido tu boutique con: ${up.name}!`);

    if (state.upgrades.length >= 1) completeTask("c5_upgrade1");
    if (state.upgrades.length >= 2) completeTask("c5_upgrade2");
    if (state.upgrades.length >= 3 && state.prestige >= 80) completeTask("c5_empire");

    openEmpireModal();
    updateHUD();
  }

  // --- Wardrobe Modal ---
  function openWardrobeModal() {
    const grid = document.getElementById("wardrobe-full-grid");
    grid.innerHTML = "";
    if (state.collection.length === 0) {
      grid.innerHTML = `<p style="color:#766265;">Tu perchero está vacío. Visita la Mesa de Diseño para crear tu primera prenda.</p>`;
    } else {
      state.collection.forEach((g) => {
        const col = GAME_DATA.colors.find((c) => c.id === g.colorId);
        const card = document.createElement("div");
        card.className = "garment-card";
        card.innerHTML = `
          <div class="garment-swatch-dot" style="background:${col.hex}"></div>
          <h4>${g.name}</h4>
          <small>${g.tags.slice(0, 3).join(" · ")}</small>
          <div class="garment-price">$${g.price}</div>
        `;
        grid.appendChild(card);
      });
    }
    openModal("modal-wardrobe");
  }

  // --- Mouse Raycasting (3D Floor Movement & Left-Click Selection) ---
  function getNDC(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      ndcX: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      ndcY: -((e.clientY - rect.top) / rect.height) * 2 + 1,
      localX: e.clientX - rect.left,
      localY: e.clientY - rect.top
    };
  }

  canvas.addEventListener("mousemove", (e) => {
    if (modalOpen) return;
    const { ndcX, ndcY, localX, localY } = getNDC(e);

    const floorHit = Boutique3D.raycastFloor(ndcX, ndcY);
    if (floorHit) {
      state.targetPos.x = floorHit.x;
      state.targetPos.z = floorHit.z;
    }

    const hit = Boutique3D.raycastInteractive(ndcX, ndcY);
    const tooltip = document.getElementById("hover-tooltip");

    if (hit) {
      state.hoveredHit = hit;
      canvas.style.cursor = "pointer";
      document.getElementById("hover-title").textContent = hit.label;
      document.getElementById("hover-hint").textContent = hit.hint;
      tooltip.style.left = `${localX}px`;
      tooltip.style.top = `${localY}px`;
      tooltip.classList.remove("hidden");
    } else {
      state.hoveredHit = null;
      canvas.style.cursor = "crosshair";
      tooltip.classList.add("hidden");
    }
  });

  canvas.addEventListener("mousedown", (e) => {
    if (e.button !== 0 || modalOpen) return;
    const { ndcX, ndcY } = getNDC(e);
    const hit = Boutique3D.raycastInteractive(ndcX, ndcY);
    if (!hit) return;

    SoundFX.click();
    if (hit.type === "client") {
      const clientObj = state.clients.find((c) => c.id === hit.id);
      if (clientObj) openClientModal(clientObj);
    } else if (hit.type === "object") {
      interactWithObject(hit.id);
    }
  });

  // --- Wire UI Buttons ---
  document.getElementById("btn-story-continue").onclick = () => {
    SoundFX.click();
    closeModal("modal-story");
  };

  document.getElementById("btn-wardrobe").onclick = () => {
    SoundFX.click();
    openWardrobeModal();
  };

  document.getElementById("btn-audio").onclick = (e) => {
    const muted = SoundFX.toggleMute();
    e.currentTarget.textContent = muted ? "🔇" : "🔊";
  };

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.onclick = () => {
      SoundFX.click();
      closeModal(btn.getAttribute("data-close"));
    };
  });

  // --- Main 3D Game Loop ---
  function tick(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    const dx = state.targetPos.x - state.player.x;
    const dz = state.targetPos.z - state.player.z;
    const dist = Math.hypot(dx, dz);

    if (dist > 0.08) {
      const speed = 3.8;
      const step = Math.min(dist, speed * dt);
      state.player.x += (dx / dist) * step;
      state.player.z += (dz / dist) * step;
      state.player.rotY = Math.atan2(dx, dz);
      state.player.moving = true;
    } else {
      state.player.moving = false;
    }

    Boutique3D.render(state);
    requestAnimationFrame(tick);
  }

  // --- Init ---
  Boutique3D.init(canvas);
  updateHUD();
  showStoryModal(currentChapter());
  requestAnimationFrame(tick);
})();

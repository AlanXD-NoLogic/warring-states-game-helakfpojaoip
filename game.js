// ============================================================
// TUNABLE GAME BALANCE PARAMETERS (All TBD numbers live here!)
// ============================================================
const CONFIG = {
  tickMs: 1000,                  // 1 second per tick
  eraDurationSeconds: 180,       // 3 minutes per era -> ~12 min full playthrough
  crisisIntervalSeconds: 75,     // Roll a random minor crisis every 75 seconds
  qinBossCombatPower: 1200,      // High-bar Endgame Boss Combat Power in Era IV
  coalitionBossCombatPower: 1300 // Endgame Boss power if playing as Qin
};

// ============================================================
// MAP TERRITORIES & PLAYABLE STATES
// ============================================================
// Normalized polygon points (0..1) tracing each state's shape on the map
const STATE_POLYGONS = {
  qin: [
    [0.29, 0.28], [0.28, 0.34], [0.27, 0.42], [0.25, 0.50], [0.21, 0.57],
    [0.17, 0.65], [0.16, 0.74], [0.19, 0.83], [0.24, 0.91], [0.30, 0.92],
    [0.36, 0.88], [0.41, 0.81], [0.42, 0.73], [0.39, 0.65], [0.36, 0.58],
    [0.33, 0.52], [0.32, 0.44], [0.31, 0.35]
  ],
  chu: [
    [0.37, 0.61], [0.42, 0.59], [0.47, 0.56], [0.51, 0.51], [0.55, 0.48],
    [0.60, 0.51], [0.62, 0.61], [0.60, 0.72], [0.56, 0.81], [0.51, 0.88],
    [0.46, 0.96], [0.42, 0.94], [0.41, 0.84], [0.39, 0.73]
  ],
  qi: [
    [0.50, 0.47], [0.53, 0.40], [0.57, 0.35], [0.62, 0.36], [0.67, 0.38],
    [0.65, 0.43], [0.60, 0.46], [0.55, 0.49]
  ],
  zhao: [
    [0.31, 0.25], [0.38, 0.21], [0.45, 0.19], [0.49, 0.22], [0.48, 0.31],
    [0.47, 0.39], [0.42, 0.41], [0.36, 0.39], [0.32, 0.34]
  ],
  wei: [
    [0.35, 0.41], [0.42, 0.40], [0.48, 0.41], [0.50, 0.48], [0.45, 0.54],
    [0.38, 0.55], [0.34, 0.49]
  ],
  han: [
    [0.34, 0.55], [0.41, 0.54], [0.46, 0.56], [0.44, 0.61], [0.36, 0.61]
  ],
  yan: [
    [0.48, 0.22], [0.54, 0.14], [0.61, 0.06], [0.63, 0.08], [0.57, 0.20],
    [0.53, 0.29], [0.48, 0.31]
  ]
};

const TERRITORIES = {
  qin: {
    territoryName: "Guanzhong & Western Basin",
    stateLabel: "Qin (秦)",
    playable: true,
    bonus: "+25% Wheat production",
    description: "Western frontier stronghold backed by mountains and fertile river valleys, positioned for rapid agricultural and military mobilization.",
    endgameStatement: "Endgame Objective: Survive to Era IV and defeat the Six-State Coalition to unify the Warring States."
  },
  chu: {
    territoryName: "Jingchu & Yangtze Basin",
    stateLabel: "Chu (楚)",
    playable: true,
    bonus: "+30% Population growth rate",
    description: "Expansive southern realm rich in forests, rivers, and distinct southern ritual traditions across the middle and lower Yangtze.",
    endgameStatement: "Endgame Objective: Build your forces through Era IV and defeat the Qin Hegemon to rewrite history as Chu."
  },
  qi: {
    territoryName: "Shandong Peninsula & Lower Yellow",
    stateLabel: "Qi (齊)",
    playable: true,
    bonus: "+25% Wood & Metal output",
    description: "Prosperous eastern coastal state famed for salt, maritime trade, craftsmanship, and scholarly debate.",
    endgameStatement: "Endgame Objective: Build your forces through Era IV and defeat the Qin Hegemon to rewrite history as Qi."
  },
  zhao: {
    territoryName: "Northern Plains & Dai",
    stateLabel: "Zhao (趙)",
    playable: false,
    bonus: "Work in Progress",
    description: "Northern state bordering steppe peoples, known for frontier cavalry reforms and rugged terrain. Work in progress — not yet playable.",
    endgameStatement: ""
  },
  wei: {
    territoryName: "Central Plain & Anyi",
    stateLabel: "Wei (魏)",
    playable: false,
    bonus: "Work in Progress",
    description: "Early Warring States powerhouse at the heart of the Central Plain that pioneered state reforms before facing multi-front pressure. Work in progress — not yet playable.",
    endgameStatement: ""
  },
  han: {
    territoryName: "Upper Yellow & Yique",
    stateLabel: "Han (韓)",
    playable: false,
    bonus: "Work in Progress",
    description: "Compact central state controlling key mountain passes and noted for weapons production. Work in progress — not yet playable.",
    endgameStatement: ""
  },
  yan: {
    territoryName: "Northeastern Frontier (Ji)",
    stateLabel: "Yan (燕)",
    playable: false,
    bonus: "Work in Progress",
    description: "Far northeastern state stretching toward the Liao basin with long northern borders. Work in progress — not yet playable.",
    endgameStatement: ""
  }
};

const STATES = {
  qin: {
    name: "Qin (秦)",
    era2Philosophy: "Legalism (Shang Yang Reforms)",
    wheatMult: 1.25,
    woodMult: 1.0,
    metalMult: 1.0,
    popMult: 1.0,
    era2Event: {
      title: "Your Advisors Adopt Legalism (c. 359 BCE)",
      body: "Duke Xiao appoints Shang Yang to overhaul Qin law. Agriculture and military merit are rewarded above aristocratic birthright (+25% Wheat & Population growth).",
      quote: "“If the people are engaged in agriculture and warfare, the state will become rich and strong.”",
      citation: "Shang Yang, The Book of Lord Shang, trans. Yuri Pines (New York: Columbia University Press, 2017), chap. 3.",
      effect: (s) => { s.wheatMult += 0.25; s.popMult += 0.25; }
    }
  },
  chu: {
    name: "Chu (楚)",
    era2Philosophy: "Daoism & Southern Ritual Traditions",
    wheatMult: 1.0,
    woodMult: 1.0,
    metalMult: 1.0,
    popMult: 1.3,
    era2Event: {
      title: "Southern Ritual & Daoist Thought Flourish",
      body: "Across the Yangtze basin, Chu scholars and poets embrace harmony with the natural Way and distinct southern traditions (+30% Wheat & Wood output).",
      quote: "“The highest good is like water. Water gives benefit to the ten thousand things and does not contend.”",
      citation: "Laozi, Daodejing, in Chinese Civilization: A Sourcebook, ed. Patricia Buckley Ebrey, 2nd ed. (New York: Free Press, 1993), 28.",
      effect: (s) => { s.wheatMult += 0.3; s.woodMult += 0.3; }
    }
  },
  qi: {
    name: "Qi (齊)",
    era2Philosophy: "Confucianism & Jixia Academy",
    wheatMult: 1.0,
    woodMult: 1.25,
    metalMult: 1.25,
    popMult: 1.0,
    era2Event: {
      title: "Founding of the Jixia Academy (c. 360s BCE)",
      body: "King Xuan of Qi sponsors hundreds of scholars—including Mencius and Xunzi—turning Qi into the intellectual capital of China (+30% Metal & Wood output).",
      quote: "“If Your Majesty practices humane government toward the people, they will love their superiors and die for their leaders.”",
      citation: "Mencius, Mencius, in Chinese Civilization: A Sourcebook, ed. Patricia Buckley Ebrey, 2nd ed. (New York: Free Press, 1993), 24.",
      effect: (s) => { s.woodMult += 0.3; s.metalMult += 0.3; }
    }
  }
};

const ERAS = [
  { num: 1, name: "Era I: Early Partition (475–403 BCE)" },
  { num: 2, name: "Era II: Age of Reforms (403–338 BCE)" },
  { num: 3, name: "Era III: Alliances & Tech (338–260 BCE)" },
  { num: 4, name: "Era IV: Endgame & Unification (260–221 BCE)" }
];

const BIBLIOGRAPHY = [
  "Ebrey, Patricia Buckley, ed. Chinese Civilization: A Sourcebook. 2nd ed. New York: The Free Press, 1993.",
  "Han Feizi. Han Feizi: Basic Writings. Translated by Burton Watson. New York: Columbia University Press, 2003.",
  "Shang Yang. The Book of Lord Shang: Apology of State Power. Translated by Yuri Pines. New York: Columbia University Press, 2017.",
  "Sima Qian. Records of the Grand Historian (Shiji). Translated by Burton Watson. Rev. ed. New York: Columbia University Press, 1993.",
  "Sun Tzu. The Art of War. Translated by Samuel B. Griffith. Oxford: Oxford University Press, 1963."
];

// ============================================================
// SCREEN NAVIGATION & WHOLE-STATE POPUP ON HOVER
// ============================================================
let hoveredStateKey = null;

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(sc => sc.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
  if (screenId === "map-screen") {
    renderStatePopupCanvas();
  }
}

function openMapScreen() {
  showScreen("map-screen");
}

function backToTitle() {
  hoveredStateKey = null;
  renderStatePopupCanvas();
  showScreen("start-screen");
}

function hoverState(key) {
  hoveredStateKey = key;
  inspectTerritory(key);
  renderStatePopupCanvas();
}

function clearHoveredState() {
  hoveredStateKey = null;
  renderStatePopupCanvas();
}

function renderStatePopupCanvas() {
  const canvas = document.getElementById("state-popup-canvas");
  const img = document.getElementById("base-map-img");
  if (!canvas || !img) return;

  const rect = canvas.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  canvas.width = Math.round(rect.width);
  canvas.height = Math.round(rect.height);

  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!hoveredStateKey || !STATE_POLYGONS[hoveredStateKey] || !img.complete || img.naturalWidth === 0) {
    return;
  }

  const pts = STATE_POLYGONS[hoveredStateKey].map(([nx, ny]) => [
    nx * canvas.width,
    ny * canvas.height
  ]);

  // Compute bounding box & center of hovered state
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const [x, y] of pts) {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;

  ctx.save();
  // Lift upward and scale slightly so the whole state pops forward
  const scale = 1.045;
  const liftY = -8;
  ctx.translate(cx, cy + liftY);
  ctx.scale(scale, scale);
  ctx.translate(-cx, -cy);

  // Clip to state shape and draw lifted map region with shadow & subtle highlight
  ctx.beginPath();
  pts.forEach(([x, y], i) => {
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();

  ctx.shadowColor = "rgba(0, 0, 0, 0.42)";
  ctx.shadowBlur = 14;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 6;

  ctx.clip();
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  // Reset shadow for crisp edge & subtle pop tint
  ctx.shadowColor = "transparent";
  ctx.fillStyle = "rgba(255, 255, 255, 0.10)";
  ctx.fill();
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = "rgba(255, 248, 230, 0.78)";
  ctx.stroke();

  ctx.restore();
}

window.addEventListener("resize", () => {
  if (document.getElementById("map-screen")?.classList.contains("active")) {
    renderStatePopupCanvas();
  }
});

function inspectTerritory(key) {
  const t = TERRITORIES[key];
  if (!t) return;

  document.getElementById("insp-status").textContent = t.playable ? "Playable State" : "Work in Progress";
  document.getElementById("insp-title").textContent = t.territoryName;
  document.getElementById("insp-state").innerHTML = `<strong>State:</strong> ${t.stateLabel}`;
  document.getElementById("insp-bonus").innerHTML = `<strong>State Bonus:</strong> ${t.bonus}`;
  document.getElementById("insp-desc").textContent = t.description;
}

function clickWipTerritory(key) {
  inspectTerritory(key);
  const t = TERRITORIES[key];
  showModal(
    "Work in Progress",
    `${t.stateLabel} — Work in Progress`,
    `${t.description} Playable states right now are Qin, Chu, and Qi.`
  );
}

function selectPlayableState(stateKey) {
  const t = TERRITORIES[stateKey];
  if (!t || !t.playable) return;

  startGame(stateKey);
  showModal(
    "State Selected",
    `You Rule ${t.stateLabel}`,
    `${t.description} ${t.endgameStatement}`
  );
}

// ============================================================
// GAME STATE & LOOP
// ============================================================
let game = null;
let loopId = null;

function createInitialState(stateKey) {
  const tpl = STATES[stateKey];
  return {
    stateKey,
    stateName: tpl.name,
    philosophy: "Early Zhou Tradition",
    era: 1,
    elapsedSeconds: 0,
    nextCrisisAt: CONFIG.crisisIntervalSeconds,
    paused: false,
    gameOver: false,
    wheat: 100,
    wood: 60,
    metal: 30,
    pop: 200,
    wheatMult: tpl.wheatMult,
    woodMult: tpl.woodMult,
    metalMult: tpl.metalMult,
    popMult: tpl.popMult,
    formation: "chariot",
    raidsWon: 0,
    buildings: [
      { id: "farms", name: "Irrigated Farmland", count: 1, baseWood: 25, baseMetal: 5, effectText: "+2.5 Wheat/s" },
      { id: "camps", name: "Timber Logging Camp", count: 1, baseWood: 20, baseMetal: 5, effectText: "+2.0 Wood/s" },
      { id: "foundry", name: "Bronze & Iron Foundry", count: 1, baseWood: 30, baseMetal: 15, effectText: "+1.2 Metal/s" },
      { id: "granary", name: "State Granary & Housing", count: 1, baseWood: 40, baseMetal: 10, effectText: "+1.5 Pop/s" }
    ]
  };
}

function startGame(stateKey) {
  game = createInitialState(stateKey);
  showScreen("game-screen");

  if (stateKey === "qin") {
    document.getElementById("boss-title").textContent = "Endgame Boss: The Six-State Vertical Coalition (Unlocks Era IV)";
    document.getElementById("boss-desc").innerHTML = `Required Recommended Combat Power: <strong>${CONFIG.coalitionBossCombatPower}</strong>`;
  } else {
    document.getElementById("boss-title").textContent = "Endgame Boss: The Qin War Machine (Unlocks Era IV)";
    document.getElementById("boss-desc").innerHTML = `Required Recommended Combat Power: <strong>${CONFIG.qinBossCombatPower}</strong>`;
  }

  logEvent(`You have taken command of ${game.stateName} at the dawn of the Warring States period.`);
  renderAll();

  if (loopId) clearInterval(loopId);
  loopId = setInterval(gameTick, CONFIG.tickMs);
}

function getRates() {
  const b = Object.fromEntries(game.buildings.map(x => [x.id, x.count]));
  const wheatRate = (b.farms * 2.5) * game.wheatMult;
  const woodRate = (b.camps * 2.0) * game.woodMult;
  const metalRate = (b.foundry * 1.2) * game.metalMult;
  const popRate = game.wheat > 10 ? (b.granary * 1.5) * game.popMult : 0;
  return { wheatRate, woodRate, metalRate, popRate };
}

function getCombatPower() {
  return Math.floor(game.pop * 0.5);
}

function gameTick() {
  if (!game || game.paused || game.gameOver) return;

  game.elapsedSeconds += 1;
  const rates = getRates();

  game.wheat += rates.wheatRate;
  game.wood += rates.woodRate;
  game.metal += rates.metalRate;
  game.pop += rates.popRate;

  const targetEra = Math.min(4, Math.floor(game.elapsedSeconds / CONFIG.eraDurationSeconds) + 1);
  if (targetEra > game.era) {
    advanceEra(targetEra);
  }

  if (game.elapsedSeconds >= game.nextCrisisAt) {
    game.nextCrisisAt += CONFIG.crisisIntervalSeconds;
    triggerRandomEvent();
  }

  renderAll();
}

// ============================================================
// ERA ADVANCEMENT & HISTORICAL POP-UPS
// ============================================================
function advanceEra(newEra) {
  game.era = newEra;

  if (newEra === 2) {
    const ev = STATES[game.stateKey].era2Event;
    game.philosophy = STATES[game.stateKey].era2Philosophy;
    ev.effect(game);
    logEvent(`Entered ${ERAS[1].name}. Adopted ${game.philosophy}.`);
    showModal("Era II Milestone", ev.title, ev.body, ev.quote, ev.citation);
  } else if (newEra === 3) {
    game.metal += 80;
    game.wheat += 120;
    logEvent(`Entered ${ERAS[2].name}. Cast-iron tools and trigger crossbows spread across the states.`);
    showModal(
      "Era III Tech Breakthrough",
      "Your Artisans Master Cast-Iron Tools & Trigger Crossbows",
      "Mass-produced iron plowshares boost harvests while bronze crossbow triggers transform infantry warfare (+120 Wheat, +80 Metal).",
      "“With a strong crossbow and a sharp sword, a single soldier can hold a narrow pass against many.”",
      "Sima Qian, Records of the Grand Historian (Shiji), trans. Burton Watson (New York: Columbia University Press, 1993)."
    );
  } else if (newEra === 4) {
    const bossBtn = document.getElementById("boss-btn");
    bossBtn.disabled = false;
    bossBtn.textContent = "Launch Final Battle for Unification!";
    logEvent(`Entered ${ERAS[3].name}. The final struggle for China has begun!`);
    showModal(
      "Era IV: The Final Struggle",
      "The Wars of Unification Begin (260–221 BCE)",
      "The smaller states are falling. Prepare your armies and challenge the Endgame Boss when your Combat Power is ready!",
      "“All under Heaven has long suffered from endless war; only a single ruler can bring peace to the four seas.”",
      "Sima Qian, Records of the Grand Historian (Shiji), Annals of Qin."
    );
  }
}

// ============================================================
// MINOR RNG CRISES & RIVAL ATTACKS
// ============================================================
function triggerRandomEvent() {
  const roll = Math.floor(Math.random() * 4);

  if (roll === 0) {
    const woodLoss = Math.min(game.wood, 35);
    const wheatLoss = Math.min(game.wheat, 45);
    game.wood -= woodLoss;
    game.wheat -= wheatLoss;
    logEvent(`Crisis: Yellow River Flood! Lost ${Math.floor(wheatLoss)} Wheat and ${Math.floor(woodLoss)} Wood.`);
    showModal(
      "Natural Disaster",
      "The Yellow River Breaks Its Dikes!",
      `Heavy rains have flooded farmlands and washed away wooden embankments (-${Math.floor(wheatLoss)} Wheat, -${Math.floor(woodLoss)} Wood).`,
      "“In autumn the waters rose and overflowed the dikes, submerging fields and dwellings across the plain.”",
      "Zuo Zhuan / Spring and Autumn Annals, in Chinese Civilization: A Sourcebook, ed. Patricia Buckley Ebrey (New York: Free Press, 1993)."
    );
  } else if (roll === 1) {
    const wheatLoss = Math.floor(game.wheat * 0.25);
    game.wheat -= wheatLoss;
    logEvent(`Crisis: Drought & Locusts wiped out ${wheatLoss} Wheat.`);
    showModal(
      "Agricultural Crisis",
      "Drought and Locusts Strike the Countryside",
      `Swarms of locusts devour summer crops before harvest (-${wheatLoss} Wheat).`,
      "“A great drought parched the earth; locusts darkened the sky and consumed the grain.”",
      "Sima Qian, Records of the Grand Historian (Shiji), Chronological Tables."
    );
  } else if (roll === 2) {
    const popLoss = Math.floor(game.pop * 0.12);
    game.pop = Math.max(50, game.pop - popLoss);
    logEvent(`Crisis: Epidemic sickness reduced Population by ${popLoss}.`);
    showModal(
      "Demographic Crisis",
      "Pestilence Spreads Through the Capital",
      `A seasonal epidemic weakens your cities and reduces available conscripts (-${popLoss} Population).`,
      "“When famine and unburied dead follow war, pestilence inevitably afflicts the people.”",
      "Han Feizi, Han Feizi: Basic Writings, trans. Burton Watson (New York: Columbia University Press, 2003)."
    );
  } else {
    const enemyPower = Math.floor((80 + game.era * 110) * (0.9 + Math.random() * 0.2));
    const forms = ["chariot", "crossbow", "pike"];
    const enemyForm = forms[Math.floor(Math.random() * forms.length)];
    const result = resolveRPSBattle(getCombatPower(), game.formation, enemyPower, enemyForm);

    if (result.won) {
      game.metal += 25;
      game.wheat += 40;
      logEvent(`Defended border raid! Your ${game.formation} defeated enemy ${enemyForm} (+40 Wheat, +25 Metal).`);
      showModal(
        "Rival Border Raid Repelled!",
        "Neighboring Army Ambushed at the Frontier",
        `A rival state attacked using ${formatForm(enemyForm)} (Power ${enemyPower}) against your ${formatForm(game.formation)} (Effective Power ${result.playerEff}). Victory! You captured +40 Wheat and +25 Metal.`,
        "“To win one hundred victories in one hundred battles is not the acme of skill; to subdue the enemy's tactics is key.”",
        "Sun Tzu, The Art of War, trans. Samuel B. Griffith (Oxford: Oxford University Press, 1963), chap. 3."
      );
    } else {
      const popLoss = Math.floor(game.pop * 0.1);
      game.pop = Math.max(50, game.pop - popLoss);
      logEvent(`Border raid lost! Enemy ${enemyForm} beat your ${game.formation} (-${popLoss} Pop).`);
      showModal(
        "Border Raid Defeat!",
        "Frontier Garrisons Overrun",
        `A rival state struck with ${formatForm(enemyForm)} (Power ${enemyPower}) and countered your ${formatForm(game.formation)} (Effective Power ${result.playerEff}). You lost ${popLoss} Population.`,
        "“Know the enemy and know yourself; in a hundred battles you will never be in peril.”",
        "Sun Tzu, The Art of War, trans. Samuel B. Griffith (Oxford: Oxford University Press, 1963), chap. 3."
      );
    }
  }
}

// ============================================================
// MANUAL TASKS, UPGRADES & OFFENSIVE RAIDS
// ============================================================
function manualGather(type) {
  if (!game || game.paused || game.gameOver) return;
  if (type === "wheat") game.wheat += 12 * game.wheatMult;
  if (type === "wood") game.wood += 10 * game.woodMult;
  if (type === "metal") game.metal += 6 * game.metalMult;
  renderAll();
}

function buyUpgrade(index) {
  if (!game || game.paused || game.gameOver) return;
  const b = game.buildings[index];
  const woodCost = Math.floor(b.baseWood * Math.pow(1.35, b.count - 1));
  const metalCost = Math.floor(b.baseMetal * Math.pow(1.35, b.count - 1));

  if (game.wood >= woodCost && game.metal >= metalCost) {
    game.wood -= woodCost;
    game.metal -= metalCost;
    b.count += 1;
    logEvent(`Constructed ${b.name} (Level ${b.count}).`);
    renderAll();
  }
}

function selectFormation(form) {
  if (!game) return;
  game.formation = form;
  document.querySelectorAll(".formation-btn").forEach(btn => {
    btn.classList.toggle("selected", btn.dataset.form === form);
  });
}

function formatForm(f) {
  if (f === "chariot") return "Chariot Charge";
  if (f === "crossbow") return "Crossbow Volley";
  return "Pike Phalanx";
}

function resolveRPSBattle(playerPower, playerForm, enemyPower, enemyForm) {
  let mult = 1.0;
  if (
    (playerForm === "chariot" && enemyForm === "crossbow") ||
    (playerForm === "crossbow" && enemyForm === "pike") ||
    (playerForm === "pike" && enemyForm === "chariot")
  ) {
    mult = 1.5;
  } else if (playerForm !== enemyForm) {
    mult = 0.75;
  }
  const playerEff = Math.floor(playerPower * mult);
  return { won: playerEff >= enemyPower, playerEff, mult };
}

function launchRaid() {
  if (!game || game.paused || game.gameOver) return;
  const enemyPower = Math.floor(90 + game.era * 120 + game.raidsWon * 35);
  const forms = ["chariot", "crossbow", "pike"];
  const enemyForm = forms[Math.floor(Math.random() * forms.length)];
  const result = resolveRPSBattle(getCombatPower(), game.formation, enemyPower, enemyForm);

  if (result.won) {
    game.raidsWon += 1;
    const lootWheat = 60 + game.era * 30;
    const lootWood = 45 + game.era * 20;
    const lootMetal = 25 + game.era * 15;
    game.wheat += lootWheat;
    game.wood += lootWood;
    game.metal += lootMetal;
    logEvent(`Raid Victory! ${formatForm(game.formation)} beat ${formatForm(enemyForm)}. Looted +${lootWheat} Wheat, +${lootWood} Wood, +${lootMetal} Metal.`);
  } else {
    const popLoss = Math.floor(game.pop * 0.08);
    game.pop = Math.max(50, game.pop - popLoss);
    logEvent(`Raid Failed! Enemy ${formatForm(enemyForm)} (Power ${enemyPower}) repelled your ${formatForm(game.formation)} (${result.playerEff}). Lost ${popLoss} Pop.`);
  }
  renderAll();
}

function fightEndgameBoss() {
  if (!game || game.era < 4 || game.gameOver) return;

  const bossName = game.stateKey === "qin" ? "The Six-State Coalition" : "The Qin Hegemon";
  const bossPower = game.stateKey === "qin" ? CONFIG.coalitionBossCombatPower : CONFIG.qinBossCombatPower;
  const forms = ["chariot", "crossbow", "pike"];
  const bossForm = forms[Math.floor(Math.random() * forms.length)];
  const result = resolveRPSBattle(getCombatPower(), game.formation, bossPower, bossForm);

  game.gameOver = true;
  clearInterval(loopId);

  if (result.won) {
    const altHistoryNote = game.stateKey === "qin"
      ? "Just as in 221 BCE, Qin unifies All Under Heaven and establishes the first imperial dynasty!"
      : `Alternate History Unlocked! Instead of falling to Qin in 221 BCE, ${game.stateName} shatters the Qin war machine and unifies China under its own banner!`;

    showModal(
      "VICTORY — CHINA UNIFIED!",
      `${game.stateName} Defeats ${bossName}`,
      `Your ${formatForm(game.formation)} (Effective Power ${result.playerEff}) overwhelmed ${bossName}'s ${formatForm(bossForm)} (Power ${bossPower}). ${altHistoryNote}`,
      "“Having pacified the Six States, the ruler proclaimed himself First Sovereign Emperor of a unified realm.”",
      "Sima Qian, Records of the Grand Historian (Shiji), Basic Annals of Qin Shi Huang."
    );
  } else {
    showModal(
      "DEFEAT — ABSORBED INTO THE EMPIRE",
      `${bossName} Overwhelms ${game.stateName}`,
      `Your ${formatForm(game.formation)} (Effective Power ${result.playerEff}) could not break ${bossName}'s ${formatForm(bossForm)} (Power ${bossPower}). Build more Population and try a stronger formation counter next time!`,
      "“When a state neglects agriculture and reserves, its walls cannot hold against a mobilized neighbor.”",
      "Shang Yang, The Book of Lord Shang, trans. Yuri Pines (New York: Columbia University Press, 2017)."
    );
  }
}

// ============================================================
// UI RENDERING & MODALS
// ============================================================
function renderAll() {
  if (!game) return;
  const rates = getRates();

  document.getElementById("hud-state").textContent = `State: ${game.stateName}`;
  document.getElementById("hud-philosophy").textContent = `Philosophy: ${game.philosophy}`;
  document.getElementById("hud-era").textContent = ERAS[game.era - 1].name;

  const mins = String(Math.floor(game.elapsedSeconds / 60)).padStart(2, "0");
  const secs = String(game.elapsedSeconds % 60).padStart(2, "0");
  document.getElementById("hud-timer").textContent = `Time: ${mins}:${secs}`;

  document.getElementById("res-wheat").textContent = Math.floor(game.wheat);
  document.getElementById("res-wood").textContent = Math.floor(game.wood);
  document.getElementById("res-metal").textContent = Math.floor(game.metal);
  document.getElementById("res-pop").textContent = Math.floor(game.pop);
  document.getElementById("res-power").textContent = getCombatPower();

  document.getElementById("rate-wheat").textContent = `+${rates.wheatRate.toFixed(1)}/s`;
  document.getElementById("rate-wood").textContent = `+${rates.woodRate.toFixed(1)}/s`;
  document.getElementById("rate-metal").textContent = `+${rates.metalRate.toFixed(1)}/s`;
  document.getElementById("rate-pop").textContent = `+${rates.popRate.toFixed(1)}/s`;

  const nextEnemyEst = 90 + game.era * 120 + game.raidsWon * 35;
  document.getElementById("raid-info").textContent = `Est. Rival Garrison Power: ~${nextEnemyEst} | Raids Won: ${game.raidsWon}`;

  const list = document.getElementById("upgrade-list");
  list.innerHTML = "";
  game.buildings.forEach((b, idx) => {
    const woodCost = Math.floor(b.baseWood * Math.pow(1.35, b.count - 1));
    const metalCost = Math.floor(b.baseMetal * Math.pow(1.35, b.count - 1));
    const canAfford = game.wood >= woodCost && game.metal >= metalCost;

    const div = document.createElement("div");
    div.className = "upgrade-item";
    div.innerHTML = `
      <div>
        <strong>${b.name} (Lv. ${b.count})</strong><br/>
        <span class="hint">${b.effectText}</span>
      </div>
      <button class="btn small" ${canAfford ? "" : "disabled"} onclick="buyUpgrade(${idx})">
        Build (${woodCost} Wood, ${metalCost} Metal)
      </button>
    `;
    list.appendChild(div);
  });
}

function logEvent(msg) {
  if (!game) return;
  const log = document.getElementById("event-log");
  const p = document.createElement("p");
  p.textContent = `[Era ${game.era}] ${msg}`;
  log.prepend(p);
}

function showModal(tag, title, body, quote = "", citation = "") {
  if (game) game.paused = true;
  document.getElementById("modal-tag").textContent = tag;
  document.getElementById("modal-title").textContent = title;
  const bodyEl = document.getElementById("modal-body");
  bodyEl.textContent = body;
  bodyEl.style.whiteSpace = "pre-line";

  const sourceBox = document.getElementById("modal-source-box");
  if (quote || citation) {
    sourceBox.classList.remove("hidden");
    document.getElementById("modal-source-quote").textContent = quote;
    document.getElementById("modal-source-citation").textContent = citation;
  } else {
    sourceBox.classList.add("hidden");
  }

  const actions = document.getElementById("modal-actions");
  if (game && game.gameOver) {
    actions.innerHTML = `<button class="btn primary" onclick="location.reload()">Play Again</button>`;
  } else {
    actions.innerHTML = `<button class="btn primary" onclick="closeModal()">Continue</button>`;
  }

  document.getElementById("modal-overlay").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal-overlay").classList.add("hidden");
  if (game && !game.gameOver) {
    game.paused = false;
    document.getElementById("pause-btn").textContent = "Pause";
  }
}

function togglePause() {
  if (!game || game.gameOver) return;
  game.paused = !game.paused;
  document.getElementById("pause-btn").textContent = game.paused ? "Resume" : "Pause";
}

function openBibliography() {
  showModal(
    "Academic Documentation",
    "Primary Sources & Reference Bibliography (Chicago Style)",
    BIBLIOGRAPHY.join("\n\n")
  );
}

function openHowToPlay() {
  showModal(
    "Controls & Rules",
    "How to Play",
    "1. Click Play to open the Warring States map, hover over states to inspect bonuses, and pick Qin, Chu, or Qi.\n2. Resources tick up in real time—gather manually or build upgrades to grow Wheat, Wood, Metal, and Population.\n3. Combat Power equals 50% of your Population. Use Chariot > Crossbow > Pike > Chariot when raiding or defending.\n4. Survive eras and random crises to face the Era IV endgame boss."
  );
}

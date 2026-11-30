// ============================================================
// TUNABLE GAME BALANCE PARAMETERS (All TBD numbers live here!)
// ============================================================
const CONFIG = {
  tickMs: 1000,                   // 1 second per tick
  eraDurationSeconds: 150,        // 2.5 minutes per era -> Era IV starts at 7:30 (450s)
  forcedEndgameSeconds: 600,      // At 10:00 (600s), the Endgame Boss attacks you automatically!
  crisisIntervalSeconds: 40,      // Roll an event every 32 seconds
  upgradeCostGrowth: 1.24,        // Upgrade cost growth per level
  wheatUpkeepPerPop: 0.0095,       // Wheat consumed per pop per second (kept unchanged)
  wheatUpkeepPopScale: 0.00006,   // Extra upkeep strain as population grows large
  wheatStallPerPop: 0.30,         // Below (0.30 * pop) Wheat, population growth stalls (kept unchanged)
  wheatFaminePerPop: 0.10,        // Below (0.10 * pop) Wheat, population actively declines!
  famineDecayPerSec: 0.008,       // 0.8% population loss per second during active famine
  lootScalePerMinute: 0.14,       // Scaled-down loot growth per minute elapsed
  lootScalePerEra: 0.15,          // Scaled-down loot bonus per era
  lootScalePerRaidWin: 0.03,      // Scaled-down bonus per raid won
  lossScalePerMinute: 0.22,       // Scaled-up disaster & loss scaling per minute (+22%/min)
  lossScalePerEra: 0.18,          // Scaled-up disaster & loss scaling per era (+18%/era)
  decreeDurationSeconds: 25,      // Reform decree active window
  decreeCooldownSeconds: 55,      // Cooldown between decrees
  fortifyCooldownSeconds: 45,     // Cooldown between frontier fortifications
  qinBossCombatPower: 10000,      // Endgame Boss Combat Power (Qin)
  coalitionBossCombatPower: 9000  // Endgame Boss Combat Power (Six-State Coalition)
};

// ============================================================
// ALL 7 WARRING STATES (PLAYABLE CARDS)
// ============================================================
const STATES = {
  qin: {
    name: "Qin (秦)",
    regionTag: "Western Frontier",
    bonusSummary: "+25% Wheat output",
    description: "Western frontier stronghold backed by mountains and fertile river valleys, positioned for rapid agricultural and military mobilization.",
    endgameStatement: "Survive to Era IV and defeat the Six-State Coalition before they march on you at 10:00.",
    era2Philosophy: "Legalism (Shang Yang Reforms)",
    wheatMult: 1.25,
    woodMult: 1.0,
    metalMult: 1.0,
    popMult: 1.0,
    era2Event: {
      title: "Your Advisors Adopt Legalism (c. 359 BCE)",
      body: "Duke Xiao appoints Shang Yang to overhaul Qin law. Agriculture and military merit are rewarded above aristocratic birthright (+25% Wheat & Population growth).",
      quote: "'If the people are engaged in agriculture and warfare, the state will become rich and strong.'",
      citation: "Shang Yang, The Book of Lord Shang, trans. Yuri Pines (New York: Columbia University Press, 2017), chap. 3.",
      effect: (s) => { s.wheatMult += 0.25; s.popMult += 0.25; }
    }
  },
  chu: {
    name: "Chu (楚)",
    regionTag: "Yangtze & South",
    bonusSummary: "+30% Population growth",
    description: "Expansive southern realm rich in forests, rivers, and distinct southern ritual traditions across the middle and lower Yangtze.",
    endgameStatement: "Build your forces through Era IV and defeat the Qin Hegemon before Qin invades at 10:00.",
    era2Philosophy: "Daoism & Southern Ritual Traditions",
    wheatMult: 1.0,
    woodMult: 1.0,
    metalMult: 1.0,
    popMult: 1.3,
    era2Event: {
      title: "Southern Ritual & Daoist Thought Flourish",
      body: "Across the Yangtze basin, Chu scholars and poets embrace harmony with the natural Way and distinct southern traditions (+30% Wheat & Wood output).",
      quote: "'The highest good is like water. Water gives benefit to the ten thousand things and does not contend.'",
      citation: "Laozi, Daodejing, in Chinese Civilization: A Sourcebook, ed. Patricia Buckley Ebrey, 2nd ed. (New York: Free Press, 1993), 28.",
      effect: (s) => { s.wheatMult += 0.3; s.woodMult += 0.3; }
    }
  },
  qi: {
    name: "Qi (齊)",
    regionTag: "Eastern Coast & Jixia",
    bonusSummary: "+25% Wood & Metal output",
    description: "Prosperous eastern coastal state famed for salt, maritime trade, craftsmanship, and scholarly debate.",
    endgameStatement: "Build your forces through Era IV and defeat the Qin Hegemon before Qin invades at 10:00.",
    era2Philosophy: "Confucianism & Jixia Academy",
    wheatMult: 1.0,
    woodMult: 1.25,
    metalMult: 1.25,
    popMult: 1.0,
    era2Event: {
      title: "Founding of the Jixia Academy (c. 360s BCE)",
      body: "King Xuan of Qi sponsors hundreds of scholars—including Mencius and Xunzi—turning Qi into the intellectual capital of China (+30% Metal & Wood output).",
      quote: "'If Your Majesty practices humane government toward the people, they will love their superiors and die for their leaders.'",
      citation: "Mencius, Mencius, in Chinese Civilization: A Sourcebook, ed. Patricia Buckley Ebrey, 2nd ed. (New York: Free Press, 1993), 24.",
      effect: (s) => { s.woodMult += 0.3; s.metalMult += 0.3; }
    }
  },
  zhao: {
    name: "Zhao (趙)",
    regionTag: "Northern Plains & Cavalry",
    bonusSummary: "+20% Population & +15% Metal output",
    description: "Northern state bordering steppe peoples, renowned for frontier cavalry reforms and rugged northern defense.",
    endgameStatement: "Build your forces through Era IV and defeat the Qin Hegemon before Qin invades at 10:00.",
    era2Philosophy: "Frontier Cavalry & Wuling Reforms",
    wheatMult: 1.0,
    woodMult: 1.0,
    metalMult: 1.15,
    popMult: 1.2,
    era2Event: {
      title: "King Wuling's Cavalry & Border Reforms",
      body: "Zhao adopts mounted archer tactics and mobile frontier garrisons along its northern marches (+20% Population growth & +20% Metal output).",
      quote: "'A man who adheres to old customs is not fit to lead the multitude; one who follows ancient laws cannot discuss changing times.'",
      citation: "Sima Qian, Records of the Grand Historian (Shiji), House of Zhao, trans. Burton Watson.",
      effect: (s) => { s.popMult += 0.2; s.metalMult += 0.2; }
    }
  },
  wei: {
    name: "Wei (魏)",
    regionTag: "Central Plain & Li Kui",
    bonusSummary: "+20% Wheat & +15% Wood output",
    description: "Early Warring States powerhouse at the heart of the Central Plain that pioneered state reforms before facing multi-front pressure.",
    endgameStatement: "Build your forces through Era IV and defeat the Qin Hegemon before Qin invades at 10:00.",
    era2Philosophy: "Legalist Codification (Li Kui)",
    wheatMult: 1.2,
    woodMult: 1.15,
    metalMult: 1.0,
    popMult: 1.0,
    era2Event: {
      title: "Li Kui's Canon of Laws & Agricultural Push",
      body: "Wei codifies law and intensifies intensive farming across the Central Plain to maximize grain yields (+20% Wheat & +15% Population growth).",
      quote: "'If the land is not fully cultivated, the state will suffer poverty; if soldiers are not trained, it will face danger.'",
      citation: "Han Feizi, Han Feizi: Basic Writings, trans. Burton Watson (New York: Columbia University Press, 2003).",
      effect: (s) => { s.wheatMult += 0.2; s.popMult += 0.15; }
    }
  },
  han: {
    name: "Han (韓)",
    regionTag: "Mountain Passes & Metallurgy",
    bonusSummary: "+25% Metal output",
    description: "Compact central state controlling key mountain passes and famed for sharp blades and weapons production.",
    endgameStatement: "Build your forces through Era IV and defeat the Qin Hegemon before Qin invades at 10:00.",
    era2Philosophy: "Statecraft & Administrative Law (Shen Buhai)",
    wheatMult: 1.0,
    woodMult: 1.0,
    metalMult: 1.25,
    popMult: 1.05,
    era2Event: {
      title: "Shen Buhai's Bureaucratic Oversight",
      body: "Han tightens administrative accountability and weapons inspection across its central foundries (+25% Metal output & +10% Wood output).",
      quote: "'The ruler holds authority and method; ministers are judged strictly by their assigned duties.'",
      citation: "Han Feizi, Han Feizi: Basic Writings, trans. Burton Watson (New York: Columbia University Press, 2003).",
      effect: (s) => { s.metalMult += 0.25; s.woodMult += 0.1; }
    }
  },
  yan: {
    name: "Yan (燕)",
    regionTag: "Northeastern Marches",
    bonusSummary: "+25% Wood & +15% Population growth",
    description: "Far northeastern state stretching toward the Liao basin with dense forests and long northern borders.",
    endgameStatement: "Build your forces through Era IV and defeat the Qin Hegemon before Qin invades at 10:00.",
    era2Philosophy: "Northern Border Consolidation",
    wheatMult: 1.05,
    woodMult: 1.25,
    metalMult: 1.0,
    popMult: 1.15,
    era2Event: {
      title: "Fortifying the Northeastern Frontier",
      body: "Yan timber works and frontier settlements expand along the northern hills and river valleys (+20% Wood & +20% Wheat output).",
      quote: "'Secure the outer marches first, and the inner hearth will remain unshaken.'",
      citation: "Sima Qian, Records of the Grand Historian (Shiji), House of Yan, trans. Burton Watson.",
      effect: (s) => { s.woodMult += 0.2; s.wheatMult += 0.2; }
    }
  }
};

const ERAS = [
  { num: 1, name: "Era I: Early Partition (475–403 BCE)", milestone: "Consolidate farms, timber, metal & initial levies." },
  { num: 2, name: "Era II: Age of Reforms (403–338 BCE)", milestone: "State philosophy & administrative reform pop-up." },
  { num: 3, name: "Era III: Alliances & Tech (338–260 BCE)", milestone: "Cast-iron tools, trigger crossbows & rival coalitions." },
  { num: 4, name: "Era IV: Endgame & Unification (260–221 BCE)", milestone: "Strike first or defend against the 10:00 final invasion!" }
];

const BIBLIOGRAPHY = [
  "Ebrey, Patricia Buckley, ed. Chinese Civilization: A Sourcebook. 2nd ed. New York: The Free Press, 1993.",
  "Han Feizi. Han Feizi: Basic Writings. Translated by Burton Watson. New York: Columbia University Press, 2003.",
  "Shang Yang. The Book of Lord Shang: Apology of State Power. Translated by Yuri Pines. New York: Columbia University Press, 2017.",
  "Sima Qian. Records of the Grand Historian (Shiji). Translated by Burton Watson. Rev. ed. New York: Columbia University Press, 1993.",
  "Sun Tzu. The Art of War. Translated by Samuel B. Griffith. Oxford: Oxford University Press, 1963."
];

// ============================================================
// SCREEN NAVIGATION & STATE SELECTION CARDS
// ============================================================
function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(sc => sc.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
}

function renderStateCards() {
  const grid = document.getElementById("state-cards-grid");
  grid.innerHTML = "";

  Object.entries(STATES).forEach(([key, st]) => {
    const card = document.createElement("article");
    card.className = "state-card";
    card.innerHTML = `
      <div>
        <span class="badge">${st.regionTag}</span>
        <h3>${st.name}</h3>
        <p class="state-bonus">Starting Bonus: ${st.bonusSummary}</p>
        <p class="state-desc">${st.description}</p>
      </div>
      <button class="btn primary" onclick="selectPlayableState('${key}')">Rule ${st.name}</button>
    `;
    grid.appendChild(card);
  });
}

function openStateSelectScreen() {
  renderStateCards();
  showScreen("select-screen");
}

function backToTitle() {
  showScreen("start-screen");
}

function selectPlayableState(stateKey) {
  const st = STATES[stateKey];
  if (!st) return;

  startGame(stateKey);
  showModal(
    "Kingdom Selected",
    `You Rule ${st.name}`,
    `${st.description} ${st.endgameStatement}`
  );
}

// ============================================================
// GAME STATE & LOOP
// ============================================================
let game = null;
let loopId = null;

// Base costs follow an approximate 1 : 3 : 2.5 ratio (Wood : Wheat : Metal)
function createInitialState(stateKey) {
  const tpl = STATES[stateKey];
  return {
    stateKey,
    stateName: tpl.name,
    philosophy: "Early Zhou Tradition",
    era: 1,
    elapsedSeconds: 0,
    nextCrisisAt: CONFIG.crisisIntervalSeconds,
    lastEventId: null,
    decreeTimer: 0,
    decreeCooldown: 0,
    fortifyCooldown: 0,
    frontierBonus: 0,
    paused: false,
    gameOver: false,
    wheat: 140,
    wood: 70,
    metal: 35,
    pop: 200,
    wheatMult: tpl.wheatMult,
    woodMult: tpl.woodMult,
    metalMult: tpl.metalMult,
    popMult: tpl.popMult,
    formation: "chariot",
    raidsWon: 0,
    buildings: [
      { id: "farms", name: "Irrigated Farmland", count: 1, baseWood: 10, baseWheat: 30, baseMetal: 25, perSec: 3.5, resKey: "wheat", label: "Wheat" },
      { id: "camps", name: "Timber Logging Camp", count: 1, baseWood: 8, baseWheat: 24, baseMetal: 20, perSec: 2.5, resKey: "wood", label: "Wood" },
      { id: "foundry", name: "Bronze & Iron Foundry", count: 1, baseWood: 12, baseWheat: 36, baseMetal: 30, perSec: 1.6, resKey: "metal", label: "Metal" },
      { id: "granary", name: "State Granary & Housing", count: 1, baseWood: 14, baseWheat: 42, baseMetal: 35, perSec: 1.8, resKey: "pop", label: "Pop growth" }
    ]
  };
}

function startGame(stateKey) {
  game = createInitialState(stateKey);
  showScreen("game-screen");

  if (stateKey === "qin") {
    document.getElementById("boss-title").textContent = "Endgame Boss: The Six-State Vertical Coalition (Era IV)";
    document.getElementById("boss-desc").innerHTML = `Required Recommended Combat Power: <strong>${CONFIG.coalitionBossCombatPower.toLocaleString()}</strong>`;
  } else {
    document.getElementById("boss-title").textContent = "Endgame Boss: The Qin War Machine (Era IV)";
    document.getElementById("boss-desc").innerHTML = `Required Recommended Combat Power: <strong>${CONFIG.qinBossCombatPower.toLocaleString()}</strong>`;
  }

  logEvent(`You have taken command of ${game.stateName}. Keep Wheat above your population thresholds!`);
  renderAll();

  if (loopId) clearInterval(loopId);
  loopId = setInterval(gameTick, CONFIG.tickMs);
}

// Scales raid rewards moderately as time passes, eras progress, and raids are won
function getLootScale() {
  const minutesElapsed = game.elapsedSeconds / 60;
  return (
    1 +
    (minutesElapsed * CONFIG.lootScalePerMinute) +
    ((game.era - 1) * CONFIG.lootScalePerEra) +
    (game.raidsWon * CONFIG.lootScalePerRaidWin)
  );
}

// Scales disaster and loss severity upward as time and eras advance
function getTimeDevastationScale() {
  const minutesElapsed = game.elapsedSeconds / 60;
  return 1 + (minutesElapsed * CONFIG.lossScalePerMinute) + ((game.era - 1) * CONFIG.lossScalePerEra);
}

// Scales incoming rival raid power with time, era, and player strength (capped below endgame boss)
function getRivalRaidPower() {
  const minutesElapsed = game.elapsedSeconds / 60;
  const baseScale = 140 + (game.era * 320) + (minutesElapsed * 420) + (game.raidsWon * 140);
  const playerFactor = getCombatPower() * (0.45 + (game.era * 0.08));
  const bossCap = (game.stateKey === "qin" ? CONFIG.coalitionBossCombatPower : CONFIG.qinBossCombatPower) * 0.85;
  return Math.min(bossCap, Math.floor(baseScale + playerFactor));
}

function getWheatThresholds() {
  const stallThreshold = Math.floor(game.pop * CONFIG.wheatStallPerPop);
  const famineThreshold = Math.floor(game.pop * CONFIG.wheatFaminePerPop);
  return { stallThreshold, famineThreshold };
}

function getRates() {
  const b = Object.fromEntries(game.buildings.map(x => [x.id, x.count]));
  const decreeMult = game.decreeTimer > 0 ? 1.35 : 1.0;
  const eraBoost = 1 + (game.era - 1) * 0.12;

  const grossWheat = (b.farms * 3.5) * game.wheatMult * decreeMult * eraBoost;
  const perCapitaRate = CONFIG.wheatUpkeepPerPop + (game.pop * CONFIG.wheatUpkeepPopScale * 0.01);
  const wheatUpkeep = game.pop * perCapitaRate;
  const netWheatRate = grossWheat - wheatUpkeep;

  const woodRate = (b.camps * 2.5) * game.woodMult * decreeMult * eraBoost;
  const metalRate = (b.foundry * 1.6) * game.metalMult * decreeMult * eraBoost;

  const { stallThreshold, famineThreshold } = getWheatThresholds();
  let popRate = 0;
  let foodState = "fed";

  if (game.wheat < famineThreshold) {
    foodState = "famine";
    popRate = -Math.max(1, game.pop * CONFIG.famineDecayPerSec);
  } else if (game.wheat < stallThreshold) {
    foodState = "stalled";
    popRate = 0;
  } else {
    foodState = "fed";
    popRate = (b.granary * 1.9) * game.popMult * decreeMult;
  }

  return {
    netWheatRate,
    wheatUpkeep,
    woodRate,
    metalRate,
    popRate,
    foodState,
    stallThreshold,
    famineThreshold
  };
}

function getCombatPower() {
  const decreeBonus = game.decreeTimer > 0 ? 1.15 : 1.0;
  return Math.floor(game.pop * 0.5 * decreeBonus) + game.frontierBonus;
}

function gameTick() {
  if (!game || game.paused || game.gameOver) return;

  game.elapsedSeconds += 1;
  if (game.decreeTimer > 0) game.decreeTimer -= 1;
  if (game.decreeCooldown > 0) game.decreeCooldown -= 1;
  if (game.fortifyCooldown > 0) game.fortifyCooldown -= 1;

  const rates = getRates();
  game.wheat = Math.max(0, game.wheat + rates.netWheatRate);
  game.wood += rates.woodRate;
  game.metal += rates.metalRate;
  game.pop = Math.max(50, game.pop + rates.popRate);

  const targetEra = Math.min(4, Math.floor(game.elapsedSeconds / CONFIG.eraDurationSeconds) + 1);
  if (targetEra > game.era) {
    advanceEra(targetEra);
  }

  if (game.elapsedSeconds >= CONFIG.forcedEndgameSeconds && !game.gameOver) {
    renderAll();
    fightEndgameBoss(true);
    return;
  }

  if (game.elapsedSeconds >= game.nextCrisisAt && game.elapsedSeconds < CONFIG.forcedEndgameSeconds) {
    game.nextCrisisAt += CONFIG.crisisIntervalSeconds;
    triggerRandomEvent();
  }

  renderAll();
}

// ============================================================
// ACTIVE PLAYER DECREES & FRONTIER ACTIONS
// ============================================================
function issueReformDecree() {
  if (!game || game.paused || game.gameOver || game.decreeCooldown > 0) return;
  if (game.wheat < 40 || game.wood < 30) return;

  game.wheat -= 40;
  game.wood -= 30;
  game.decreeTimer = CONFIG.decreeDurationSeconds;
  game.decreeCooldown = CONFIG.decreeCooldownSeconds;
  logEvent(`Issued Reform Decree! +35% resource & population growth and +15% levy power for ${CONFIG.decreeDurationSeconds}s.`);
  renderAll();
}

function fortifyFrontier() {
  if (!game || game.paused || game.gameOver || game.fortifyCooldown > 0) return;
  if (game.wood < 35 || game.metal < 20) return;

  game.wood -= 35;
  game.metal -= 20;
  game.fortifyCooldown = CONFIG.fortifyCooldownSeconds;
  game.frontierBonus += 40;
  logEvent(`Fortified frontier & scouted rival borders (+40 permanent Frontier Combat Power).`);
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
    game.metal += 75;
    game.wheat += 120;
    logEvent(`Entered ${ERAS[2].name}. Cast-iron tools and trigger crossbows spread across the states.`);
    showModal(
      "Era III Tech Breakthrough",
      "Your Artisans Master Cast-Iron Tools & Trigger Crossbows",
      "Mass-produced iron plowshares boost harvests while bronze crossbow triggers transform infantry warfare (+120 Wheat, +75 Metal).",
      "'With a strong crossbow and a sharp sword, a single soldier can hold a narrow pass against many.'",
      "Sima Qian, Records of the Grand Historian (Shiji), trans. Burton Watson (New York: Columbia University Press, 1993)."
    );
  } else if (newEra === 4) {
    const bossBtn = document.getElementById("boss-btn");
    bossBtn.disabled = false;
    bossBtn.textContent = "Launch Final Battle for Unification!";
    const enemyTitle = game.stateKey === "qin" ? "The Six-State Coalition" : "The Qin War Machine";
    logEvent(`Entered ${ERAS[3].name}. Strike now or ${enemyTitle} will invade at 10:00!`);
    showModal(
      "Era IV: The Final Struggle",
      "The Wars of Unification Begin (260–221 BCE)",
      `The smaller states have fallen. You may launch your offensive now—or keep building until 10:00, when ${enemyTitle} will march on your borders automatically!`,
      "'All under Heaven has long suffered from endless war; only a single ruler can bring peace to the four seas.'",
      "Sima Qian, Records of the Grand Historian (Shiji), Annals of Qin."
    );
  }
}

// ============================================================
// VARIED CRISES & RIVAL RAIDS (NO BACK-TO-BACK REPEATS)
// ============================================================
function pickNextEventId() {
  const pool = ["flood", "drought", "pestilence", "earthquake", "raid"];
  const candidates = pool.filter(id => id !== game.lastEventId);
  const chosen = candidates[Math.floor(Math.random() * candidates.length)];
  game.lastEventId = chosen;
  return chosen;
}

function triggerRandomEvent() {
  const evId = pickNextEventId();
  const scale = getTimeDevastationScale();
  const lootScale = getLootScale();

  if (evId === "flood") {
    const woodPct = Math.min(0.35, 0.08 * scale);
    const wheatPct = Math.min(0.40, 0.10 * scale);
    const woodLoss = Math.min(game.wood, Math.max(25, Math.floor(game.wood * woodPct)));
    const wheatLoss = Math.min(game.wheat, Math.max(40, Math.floor(game.wheat * wheatPct)));
    game.wood -= woodLoss;
    game.wheat -= wheatLoss;
    logEvent(`Crisis: Yellow River Flood! Lost ${wheatLoss} Wheat and ${woodLoss} Wood (x${scale.toFixed(2)} severity).`);
    showModal(
      "Natural Disaster",
      "The Yellow River Breaks Its Dikes!",
      `Heavy rains have flooded farmlands and washed away wooden embankments (-${wheatLoss} Wheat, -${woodLoss} Wood).`,
      "'In autumn the waters rose and overflowed the dikes, submerging fields and dwellings across the plain.'",
      "Zuo Zhuan / Spring and Autumn Annals, in Chinese Civilization: A Sourcebook, ed. Patricia Buckley Ebrey (New York: Free Press, 1993)."
    );
  } else if (evId === "drought") {
    const lossPct = Math.min(0.50, 0.16 * scale);
    const wheatLoss = Math.floor(game.wheat * lossPct);
    game.wheat -= wheatLoss;
    logEvent(`Crisis: Drought & Locusts wiped out ${wheatLoss} Wheat (${Math.round(lossPct * 100)}% of stockpiles).`);
    showModal(
      "Agricultural Crisis",
      "Drought and Locusts Strike the Countryside",
      `Swarms of locusts devour summer crops before harvest (-${wheatLoss} Wheat).`,
      "'A great drought parched the earth; locusts darkened the sky and consumed the grain.'",
      "Sima Qian, Records of the Grand Historian (Shiji), Chronological Tables."
    );
  } else if (evId === "pestilence") {
    const popPct = Math.min(0.30, 0.08 * scale);
    const popLoss = Math.floor(game.pop * popPct);
    game.pop = Math.max(60, game.pop - popLoss);
    logEvent(`Crisis: Epidemic sickness reduced Population by ${popLoss} (${Math.round(popPct * 100)}%).`);
    showModal(
      "Demographic Crisis",
      "Pestilence Spreads Through the Capital",
      `A seasonal epidemic weakens your cities and reduces available conscripts (-${popLoss} Population).`,
      "'When famine and unburied dead follow war, pestilence inevitably afflicts the people.'",
      "Han Feizi, Han Feizi: Basic Writings, trans. Burton Watson (New York: Columbia University Press, 2003)."
    );
  } else if (evId === "earthquake") {
    const metalPct = Math.min(0.35, 0.08 * scale);
    const woodPct = Math.min(0.35, 0.09 * scale);
    const metalLoss = Math.min(game.metal, Math.max(18, Math.floor(game.metal * metalPct)));
    const woodLoss = Math.min(game.wood, Math.max(25, Math.floor(game.wood * woodPct)));
    game.metal -= metalLoss;
    game.wood -= woodLoss;
    logEvent(`Crisis: Earthquake shook the region! Lost ${woodLoss} Wood and ${metalLoss} Metal.`);
    showModal(
      "Seismic Crisis",
      "Earthquake Rocks Walls and Foundries",
      `Tremors crack stone walls and disrupt workshops (-${woodLoss} Wood, -${metalLoss} Metal).`,
      "'The earth quaked and rivers surged, shaking the foundations of cities and mountains alike.'",
      "Sima Qian, Records of the Grand Historian (Shiji), in Chinese Civilization: A Sourcebook, ed. Patricia Buckley Ebrey (New York: Free Press, 1993)."
    );
  } else {
    const rivals = ["Zhao", "Wei", "Han", "Yan", "Qi", "Chu", "Qin"].filter(n => !game.stateName.startsWith(n));
    const rivalName = rivals[Math.floor(Math.random() * rivals.length)];
    const enemyPower = Math.floor(getRivalRaidPower() * (0.9 + Math.random() * 0.25));
    const forms = ["chariot", "crossbow", "pike"];
    const enemyForm = forms[Math.floor(Math.random() * forms.length)];
    const result = resolveRPSBattle(getCombatPower(), game.formation, enemyPower, enemyForm);

    if (result.won) {
      const lootWheat = Math.floor(35 * lootScale);
      const lootMetal = Math.floor(20 * lootScale);
      game.metal += lootMetal;
      game.wheat += lootWheat;
      logEvent(`Repelled ${rivalName} border raid! (+${lootWheat} Wheat, +${lootMetal} Metal).`);
      showModal(
        "Rival Border Raid Repelled!",
        `${rivalName} Forces Turned Back at the Frontier`,
        `${rivalName} attacked using ${formatForm(enemyForm)} (Power ${enemyPower.toLocaleString()}) against your ${formatForm(game.formation)} (Effective Power ${result.playerEff.toLocaleString()}). Victory! You captured +${lootWheat} Wheat and +${lootMetal} Metal.`,
        "'To win one hundred victories in one hundred battles is not the acme of skill; to subdue the enemy's tactics is key.'",
        "Sun Tzu, The Art of War, trans. Samuel B. Griffith (Oxford: Oxford University Press, 1963), chap. 3."
      );
    } else {
      const popPct = Math.min(0.25, 0.06 * scale);
      const popLoss = Math.floor(game.pop * popPct);
      game.pop = Math.max(60, game.pop - popLoss);
      logEvent(`${rivalName} border raid succeeded! Lost ${popLoss} Population.`);
      showModal(
        "Border Raid Defeat!",
        `${rivalName} Raids Your Frontier`,
        `${rivalName} struck with ${formatForm(enemyForm)} (Power ${enemyPower.toLocaleString()}) and countered your ${formatForm(game.formation)} (Effective Power ${result.playerEff.toLocaleString()}). You lost ${popLoss} Population.`,
        "'Know the enemy and know yourself; in a hundred battles you will never be in peril.'",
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
  if (type === "wheat") game.wheat += 14 * game.wheatMult;
  if (type === "wood") game.wood += 12 * game.woodMult;
  if (type === "metal") game.metal += 8 * game.metalMult;
  renderAll();
}

function getUpgradeCost(b) {
  const mult = Math.pow(CONFIG.upgradeCostGrowth, b.count - 1);
  return {
    woodCost: Math.floor(b.baseWood * mult),
    wheatCost: Math.floor(b.baseWheat * mult),
    metalCost: Math.floor(b.baseMetal * mult)
  };
}

function canAffordUpgrade(cost) {
  return (
    game.wood >= cost.woodCost &&
    game.wheat >= cost.wheatCost &&
    game.metal >= cost.metalCost
  );
}

function buyUpgrade(index) {
  if (!game || game.paused || game.gameOver) return;
  const b = game.buildings[index];
  const cost = getUpgradeCost(b);

  if (canAffordUpgrade(cost)) {
    game.wood -= cost.woodCost;
    game.wheat -= cost.wheatCost;
    game.metal -= cost.metalCost;
    b.count += 1;
    logEvent(`Constructed ${b.name} (Lv. ${b.count}).`);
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

function getRaidRewardPreview() {
  const lootScale = getLootScale();
  return {
    wheat: Math.floor((45 + game.era * 18) * lootScale),
    wood: Math.floor((35 + game.era * 12) * lootScale),
    metal: Math.floor((20 + game.era * 9) * lootScale)
  };
}

function launchRaid() {
  if (!game || game.paused || game.gameOver) return;
  const scale = getTimeDevastationScale();
  const enemyPower = Math.floor(110 + game.era * 145 + game.raidsWon * 45);
  const forms = ["chariot", "crossbow", "pike"];
  const enemyForm = forms[Math.floor(Math.random() * forms.length)];
  const result = resolveRPSBattle(getCombatPower(), game.formation, enemyPower, enemyForm);

  if (result.won) {
    const reward = getRaidRewardPreview();
    game.raidsWon += 1;
    game.wheat += reward.wheat;
    game.wood += reward.wood;
    game.metal += reward.metal;
    logEvent(`Raid Victory! Looted +${reward.wheat} Wheat, +${reward.wood} Wood, +${reward.metal} Metal.`);
  } else {
    const popPct = Math.min(0.24, 0.055 * scale);
    const popLoss = Math.floor(game.pop * popPct);
    const wheatLoss = Math.min(game.wheat, Math.floor(game.wheat * Math.min(0.25, 0.06 * scale)));
    const metalLoss = Math.min(game.metal, Math.floor(game.metal * Math.min(0.25, 0.06 * scale)));
    game.pop = Math.max(60, game.pop - popLoss);
    game.wheat -= wheatLoss;
    game.metal -= metalLoss;
    logEvent(`Raid Failed! Enemy ${formatForm(enemyForm)} (${enemyPower}) beat ${formatForm(game.formation)} (${result.playerEff}). Lost ${popLoss} Pop, ${wheatLoss} Wheat, ${metalLoss} Metal.`);
  }
  renderAll();
}

function fightEndgameBoss(forcedByTimer = false) {
  if (!game || game.gameOver) return;
  if (!forcedByTimer && game.era < 4) return;

  const bossName = game.stateKey === "qin" ? "The Six-State Coalition" : "The Qin Hegemon";
  const bossPower = game.stateKey === "qin" ? CONFIG.coalitionBossCombatPower : CONFIG.qinBossCombatPower;
  const forms = ["chariot", "crossbow", "pike"];
  const bossForm = forms[Math.floor(Math.random() * forms.length)];
  const result = resolveRPSBattle(getCombatPower(), game.formation, bossPower, bossForm);

  game.gameOver = true;
  clearInterval(loopId);

  const triggerIntro = forcedByTimer
    ? `At 10:00, ${bossName} launched a full-scale invasion of your borders! `
    : "";

  if (result.won) {
    const altHistoryNote = game.stateKey === "qin"
      ? "Just as in 221 BCE, Qin unifies All Under Heaven and establishes the first imperial dynasty!"
      : `Alternate History Unlocked! Instead of falling to Qin in 221 BCE, ${game.stateName} shatters the Qin war machine and unifies China under its own banner!`;

    showModal(
      "VICTORY — CHINA UNIFIED!",
      `${game.stateName} Defeats ${bossName}`,
      `${triggerIntro}Your ${formatForm(game.formation)} (Effective Power ${result.playerEff.toLocaleString()}) overwhelmed ${bossName}'s ${formatForm(bossForm)} (Power ${bossPower.toLocaleString()}). ${altHistoryNote}`,
      "'Having pacified the Six States, the ruler proclaimed himself First Sovereign Emperor of a unified realm.'",
      "Sima Qian, Records of the Grand Historian (Shiji), Basic Annals of Qin Shi Huang."
    );
  } else {
    showModal(
      "DEFEAT — ABSORBED INTO THE EMPIRE",
      `${bossName} Overwhelms ${game.stateName}`,
      `${triggerIntro}Your ${formatForm(game.formation)} (Effective Power ${result.playerEff.toLocaleString()}) could not break ${bossName}'s ${formatForm(bossForm)} (Power ${bossPower.toLocaleString()}). Build more Population and try a stronger formation counter next time!`,
      "'When a state neglects agriculture and reserves, its walls cannot hold against a mobilized neighbor.'",
      "Shang Yang, The Book of Lord Shang, trans. Yuri Pines (New York: Columbia University Press, 2017)."
    );
  }
}

// ============================================================
// UI RENDERING, TIMELINE & MODALS
// ============================================================
function formatSeconds(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = String(Math.floor(s / 60)).padStart(2, "0");
  const r = String(s % 60).padStart(2, "0");
  return `${m}:${r}`;
}

function renderTimeline() {
  const list = document.getElementById("timeline-list");
  list.innerHTML = "";

  ERAS.forEach((er) => {
    const div = document.createElement("div");
    let cls = "timeline-step";
    let status = "Upcoming";
    if (er.num < game.era) {
      cls += " done";
      status = "Completed";
    } else if (er.num === game.era) {
      cls += " current";
      status = "Active Now";
    }

    div.className = cls;
    div.innerHTML = `
      <strong>${er.name}</strong>
      <span class="badge">${status}</span>
      <p class="hint" style="margin: 4px 0 0;">${er.milestone}</p>
    `;
    list.appendChild(div);
  });

  const timeToInvasion = Math.max(0, CONFIG.forcedEndgameSeconds - game.elapsedSeconds);
  if (game.era < 4) {
    const nextEraTime = game.era * CONFIG.eraDurationSeconds;
    document.getElementById("next-era-countdown").textContent =
      `Next Era in: ${formatSeconds(nextEraTime - game.elapsedSeconds)} | Rival Invasion at 10:00 (${formatSeconds(timeToInvasion)})`;
  } else {
    document.getElementById("next-era-countdown").textContent =
      `FINAL INVASION IN: ${formatSeconds(timeToInvasion)} — Attack first or hold the line!`;
  }
}

function renderAll() {
  if (!game) return;
  const rates = getRates();

  document.getElementById("hud-state").textContent = `State: ${game.stateName}`;
  document.getElementById("hud-philosophy").textContent = `Philosophy: ${game.philosophy}`;
  document.getElementById("hud-era").textContent = ERAS[game.era - 1].name;
  document.getElementById("hud-timer").textContent = `Time: ${formatSeconds(game.elapsedSeconds)}`;

  const buffBadge = document.getElementById("hud-buff");
  if (game.decreeTimer > 0) {
    buffBadge.classList.remove("hidden");
    buffBadge.textContent = `Decree: ${game.decreeTimer}s`;
    document.getElementById("buff-status").textContent = `+15% Decree Active`;
  } else {
    buffBadge.classList.add("hidden");
    document.getElementById("buff-status").textContent = `Frontier +${game.frontierBonus}`;
  }

  document.getElementById("res-wheat").textContent = Math.floor(game.wheat);
  document.getElementById("res-wood").textContent = Math.floor(game.wood);
  document.getElementById("res-metal").textContent = Math.floor(game.metal);
  document.getElementById("res-pop").textContent = Math.floor(game.pop);
  document.getElementById("res-power").textContent = getCombatPower().toLocaleString();

  const wheatCard = document.getElementById("wheat-card");
  const popCard = document.getElementById("pop-card");
  wheatCard.classList.remove("warning", "danger");
  popCard.classList.remove("warning", "danger");

  const wSign = rates.netWheatRate >= 0 ? "+" : "";
  document.getElementById("rate-wheat").textContent = `${wSign}${rates.netWheatRate.toFixed(1)}/s (upkeep -${rates.wheatUpkeep.toFixed(1)})`;
  document.getElementById("wheat-thresholds").textContent = `Stall < ${rates.stallThreshold} | Famine < ${rates.famineThreshold}`;

  if (rates.foodState === "famine") {
    wheatCard.classList.add("danger");
    popCard.classList.add("danger");
    document.getElementById("rate-pop").textContent = `${rates.popRate.toFixed(1)}/s (FAMINE!)`;
  } else if (rates.foodState === "stalled") {
    wheatCard.classList.add("warning");
    popCard.classList.add("warning");
    document.getElementById("rate-pop").textContent = `0.0/s (Wheat Stalled)`;
  } else {
    document.getElementById("rate-pop").textContent = `+${rates.popRate.toFixed(1)}/s`;
  }

  document.getElementById("rate-wood").textContent = `+${rates.woodRate.toFixed(1)}/s`;
  document.getElementById("rate-metal").textContent = `+${rates.metalRate.toFixed(1)}/s`;

  const timeToInvasion = Math.max(0, CONFIG.forcedEndgameSeconds - game.elapsedSeconds);
  const attackerName = game.stateKey === "qin" ? "Coalition" : "Qin";
  document.getElementById("boss-deadline").textContent =
    `${attackerName} invades automatically at 10:00 (in ${formatSeconds(timeToInvasion)})`;

  const decreeBtn = document.getElementById("decree-btn");
  decreeBtn.disabled = game.decreeCooldown > 0 || game.wheat < 40 || game.wood < 30;
  decreeBtn.textContent = game.decreeCooldown > 0
    ? `Decree Cooldown (${game.decreeCooldown}s)`
    : "Issue Reform Decree (40 Wheat, 30 Wood)";

  const fortifyBtn = document.getElementById("fortify-btn");
  fortifyBtn.disabled = game.fortifyCooldown > 0 || game.wood < 35 || game.metal < 20;
  fortifyBtn.textContent = game.fortifyCooldown > 0
    ? `Fortify Cooldown (${game.fortifyCooldown}s)`
    : "Fortify & Scout (35 Wood, 20 Metal)";

  const nextEnemyEst = 110 + game.era * 145 + game.raidsWon * 45;
  const rewardPreview = getRaidRewardPreview();
  document.getElementById("raid-info").textContent =
    `Rival ~${nextEnemyEst} | Loot: +${rewardPreview.wheat}W, +${rewardPreview.wood}Wd, +${rewardPreview.metal}M | Won: ${game.raidsWon}`;

  const list = document.getElementById("upgrade-list");
  list.innerHTML = "";
  game.buildings.forEach((b, idx) => {
    const cost = getUpgradeCost(b);
    const canAfford = canAffordUpgrade(cost);

    const div = document.createElement("div");
    div.className = "upgrade-item";
    div.innerHTML = `
      <div>
        <strong>${b.name} (Lv. ${b.count})</strong><br/>
        <span class="hint">+${b.perSec} ${b.label}/s base</span>
      </div>
      <button class="btn small" ${canAfford ? "" : "disabled"} onclick="buyUpgrade(${idx})">
        Build (${cost.woodCost}W, ${cost.wheatCost}Wh, ${cost.metalCost}M)
      </button>
    `;
    list.appendChild(div);
  });

  renderTimeline();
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
    "1. Click Play to choose from all seven Warring States cards, each with its own starting bonus and Era II reform.\n2. Larger populations consume more Wheat. If Wheat drops below 30% of your Population, growth stalls; below 10%, famine reduces Population.\n3. Building upgrades cost Wood, Wheat, and Metal (~1:3:2.5 ratio)—watch your Wheat reserves when building!\n4. Era IV opens at 7:30—strike first or defend against the automatic 10:00 final invasion."
  );
}

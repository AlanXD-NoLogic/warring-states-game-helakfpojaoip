// ============================================================
// TUNABLE GAME BALANCE PARAMETERS (All TBD numbers live here!)
// ============================================================
const CONFIG = {
  tickMs: 1000,                   // 1 second per tick
  eraDurationSeconds: 150,        // 2.5 minutes per era -> Era IV starts at 7:30 (450s)
  forcedEndgameSeconds: 600,      // At 10:00 (600s), the Endgame Boss attacks you automatically!
  crisisIntervalSeconds: 45,      // Roll an event every 45 seconds
  upgradeCostGrowth: 1.22,        // Smoother mid-game upgrade curve
  wheatUpkeepPerPop: 0.0085,      // Tuned down base Wheat consumed per pop per second
  wheatUpkeepPopScale: 0.00004,   // Gentler extra upkeep scaling as population grows large
  wheatStallPerPop: 0.25,         // Below (0.25 * pop) Wheat, population growth stalls
  wheatFaminePerPop: 0.08,        // Below (0.08 * pop) Wheat, population actively declines!
  famineDecayPerSec: 0.005,       // 0.5% population loss per second during active famine
  lootScalePerMinute: 0.45,       // Raid loot grows noticeably with elapsed time
  lootScalePerEra: 0.35,          // Raid loot increases each era
  lootScalePerRaidWin: 0.12,      // Winning raids unlocks richer frontier targets
  lossScalePerMinute: 0.12,       // Gentler devastation scaling over time (+12%/min)
  lossScalePerEra: 0.10,          // Gentler extra devastation per era (+10%/era)
  decreeDurationSeconds: 25,      // Reform decree active window
  decreeCooldownSeconds: 50,      // Cooldown between decrees
  fortifyCooldownSeconds: 40,     // Cooldown between frontier fortifications
  qinBossCombatPower: 10000,      // Endgame Boss Combat Power (Qin)
  coalitionBossCombatPower: 9000  // Endgame Boss Combat Power (Six-State Coalition)
};

// ============================================================
// MAP TERRITORIES & PLAYABLE STATES
// ============================================================
const TERRITORIES = {
  qin: {
    territoryName: "Guanzhong & Western Basin",
    stateLabel: "Qin (秦)",
    playable: true,
    bonus: "+25% Wheat production",
    description: "Western frontier stronghold backed by mountains and fertile river valleys, positioned for rapid agricultural and military mobilization.",
    endgameStatement: "Endgame Objective: Survive to Era IV and defeat the Six-State Coalition before they march on you at 10:00."
  },
  chu: {
    territoryName: "Jingchu & Yangtze Basin",
    stateLabel: "Chu (楚)",
    playable: true,
    bonus: "+30% Population growth rate",
    description: "Expansive southern realm rich in forests, rivers, and distinct southern ritual traditions across the middle and lower Yangtze.",
    endgameStatement: "Endgame Objective: Build your forces through Era IV and defeat the Qin Hegemon before Qin invades at 10:00."
  },
  qi: {
    territoryName: "Shandong Peninsula & Lower Yellow",
    stateLabel: "Qi (齊)",
    playable: true,
    bonus: "+25% Wood & Metal output",
    description: "Prosperous eastern coastal state famed for salt, maritime trade, craftsmanship, and scholarly debate.",
    endgameStatement: "Endgame Objective: Build your forces through Era IV and defeat the Qin Hegemon before Qin invades at 10:00."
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
// SCREEN NAVIGATION & MAP HOVER / SELECTION
// ============================================================
function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(sc => sc.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
}

function openMapScreen() {
  showScreen("map-screen");
}

function backToTitle() {
  showScreen("start-screen");
}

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
      { id: "farms", name: "Irrigated Farmland", count: 1, baseWood: 22, baseMetal: 4, perSec: 3.5, resKey: "wheat", label: "Wheat" },
      { id: "camps", name: "Timber Logging Camp", count: 1, baseWood: 18, baseMetal: 4, perSec: 2.5, resKey: "wood", label: "Wood" },
      { id: "foundry", name: "Bronze & Iron Foundry", count: 1, baseWood: 26, baseMetal: 12, perSec: 1.6, resKey: "metal", label: "Metal" },
      { id: "granary", name: "State Granary & Housing", count: 1, baseWood: 34, baseMetal: 8, perSec: 1.8, resKey: "pop", label: "Pop growth" }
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

// Scales raid rewards upward as time passes, eras progress, and raids are won
function getLootScale() {
  const minutesElapsed = game.elapsedSeconds / 60;
  return (
    1 +
    (minutesElapsed * CONFIG.lootScalePerMinute) +
    ((game.era - 1) * CONFIG.lootScalePerEra) +
    (game.raidsWon * CONFIG.lootScalePerRaidWin)
  );
}

// Scales disaster and raid losses gently as elapsed time and eras advance
function getTimeDevastationScale() {
  const minutesElapsed = game.elapsedSeconds / 60;
  return 1 + (minutesElapsed * CONFIG.lossScalePerMinute) + ((game.era - 1) * CONFIG.lossScalePerEra);
}

function getWheatThresholds() {
  const stallThreshold = Math.floor(game.pop * CONFIG.wheatStallPerPop);
  const famineThreshold = Math.floor(game.pop * CONFIG.wheatFaminePerPop);
  return { stallThreshold, famineThreshold };
}

function getRates() {
  const b = Object.fromEntries(game.buildings.map(x => [x.id, x.count]));
  const decreeMult = game.decreeTimer > 0 ? 1.35 : 1.0;
  const eraBoost = 1 + (game.era - 1) * 0.14;

  const grossWheat = (b.farms * 3.5) * game.wheatMult * decreeMult * eraBoost;
  // Tuned-down population upkeep so late-game populations can grow much higher
  const perCapitaRate = CONFIG.wheatUpkeepPerPop + (game.pop * CONFIG.wheatUpkeepPopScale * 0.01);
  const wheatUpkeep = game.pop * perCapitaRate;
  const netWheatRate = grossWheat - wheatUpkeep;

  const woodRate = (b.camps * 2.5) * game.woodMult * decreeMult * eraBoost;
  const metalRate = (b.foundry * 1.6) * game.metalMult * decreeMult * eraBoost;

  const { stallThreshold, famineThreshold } = getWheatThresholds();
  let popRate = 0;
  let foodState = "fed"; // "fed" | "stalled" | "famine"

  if (game.wheat < famineThreshold) {
    foodState = "famine";
    popRate = -Math.max(1, game.pop * CONFIG.famineDecayPerSec);
  } else if (game.wheat < stallThreshold) {
    foodState = "stalled";
    popRate = 0;
  } else {
    foodState = "fed";
    popRate = (b.granary * 2.1) * game.popMult * decreeMult;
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

  // At 10:00 (600s), if the player hasn't attacked yet, the Endgame Boss invades automatically!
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
  game.frontierBonus += 45;
  logEvent(`Fortified frontier & scouted rival borders (+45 permanent Frontier Combat Power).`);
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
    game.metal += 120;
    game.wheat += 200;
    logEvent(`Entered ${ERAS[2].name}. Cast-iron tools and trigger crossbows spread across the states.`);
    showModal(
      "Era III Tech Breakthrough",
      "Your Artisans Master Cast-Iron Tools & Trigger Crossbows",
      "Mass-produced iron plowshares boost harvests while bronze crossbow triggers transform infantry warfare (+200 Wheat, +120 Metal).",
      "“With a strong crossbow and a sharp sword, a single soldier can hold a narrow pass against many.”",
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
      "“All under Heaven has long suffered from endless war; only a single ruler can bring peace to the four seas.”",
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
    const woodLoss = Math.min(game.wood, Math.floor(20 * scale));
    const wheatLoss = Math.min(game.wheat, Math.floor(25 * scale));
    game.wood -= woodLoss;
    game.wheat -= wheatLoss;
    logEvent(`Crisis: Yellow River Flood! Lost ${wheatLoss} Wheat and ${woodLoss} Wood.`);
    showModal(
      "Natural Disaster",
      "The Yellow River Breaks Its Dikes!",
      `Heavy rains have flooded farmlands and washed away wooden embankments (-${wheatLoss} Wheat, -${woodLoss} Wood).`,
      "“In autumn the waters rose and overflowed the dikes, submerging fields and dwellings across the plain.”",
      "Zuo Zhuan / Spring and Autumn Annals, in Chinese Civilization: A Sourcebook, ed. Patricia Buckley Ebrey (New York: Free Press, 1993)."
    );
  } else if (evId === "drought") {
    const lossPct = Math.min(0.30, 0.10 * scale);
    const wheatLoss = Math.floor(game.wheat * lossPct);
    game.wheat -= wheatLoss;
    logEvent(`Crisis: Drought & Locusts wiped out ${wheatLoss} Wheat (${Math.round(lossPct * 100)}% of stockpiles).`);
    showModal(
      "Agricultural Crisis",
      "Drought and Locusts Strike the Countryside",
      `Swarms of locusts devour summer crops before harvest (-${wheatLoss} Wheat).`,
      "“A great drought parched the earth; locusts darkened the sky and consumed the grain.”",
      "Sima Qian, Records of the Grand Historian (Shiji), Chronological Tables."
    );
  } else if (evId === "pestilence") {
    const popPct = Math.min(0.15, 0.04 * scale);
    const popLoss = Math.floor(game.pop * popPct);
    game.pop = Math.max(60, game.pop - popLoss);
    logEvent(`Crisis: Epidemic sickness reduced Population by ${popLoss}.`);
    showModal(
      "Demographic Crisis",
      "Pestilence Spreads Through the Capital",
      `A seasonal epidemic weakens your cities and reduces available conscripts (-${popLoss} Population).`,
      "“When famine and unburied dead follow war, pestilence inevitably afflicts the people.”",
      "Han Feizi, Han Feizi: Basic Writings, trans. Burton Watson (New York: Columbia University Press, 2003)."
    );
  } else if (evId === "earthquake") {
    const metalLoss = Math.min(game.metal, Math.floor(14 * scale));
    const woodLoss = Math.min(game.wood, Math.floor(18 * scale));
    game.metal -= metalLoss;
    game.wood -= woodLoss;
    logEvent(`Crisis: Earthquake shook the region! Lost ${woodLoss} Wood and ${metalLoss} Metal.`);
    showModal(
      "Seismic Crisis",
      "Earthquake Rocks Walls and Foundries",
      `Tremors crack stone walls and disrupt workshops (-${woodLoss} Wood, -${metalLoss} Metal).`,
      "“The earth quaked and rivers surged, shaking the foundations of cities and mountains alike.”",
      "Sima Qian, Records of the Grand Historian (Shiji), in Chinese Civilization: A Sourcebook, ed. Patricia Buckley Ebrey (New York: Free Press, 1993)."
    );
  } else {
    const rivals = ["Zhao", "Wei", "Han", "Yan", "Qi", "Chu", "Qin"].filter(n => !game.stateName.startsWith(n));
    const rivalName = rivals[Math.floor(Math.random() * rivals.length)];
    const enemyPower = Math.floor((85 + game.era * 115) * (0.9 + Math.random() * 0.2));
    const forms = ["chariot", "crossbow", "pike"];
    const enemyForm = forms[Math.floor(Math.random() * forms.length)];
    const result = resolveRPSBattle(getCombatPower(), game.formation, enemyPower, enemyForm);

    if (result.won) {
      const lootWheat = Math.floor(65 * lootScale);
      const lootMetal = Math.floor(35 * lootScale);
      game.metal += lootMetal;
      game.wheat += lootWheat;
      logEvent(`Repelled ${rivalName} border raid! (+${lootWheat} Wheat, +${lootMetal} Metal).`);
      showModal(
        "Rival Border Raid Repelled!",
        `${rivalName} Forces Turned Back at the Frontier`,
        `${rivalName} attacked using ${formatForm(enemyForm)} (Power ${enemyPower}) against your ${formatForm(game.formation)} (Effective Power ${result.playerEff}). Victory! You captured +${lootWheat} Wheat and +${lootMetal} Metal.`,
        "“To win one hundred victories in one hundred battles is not the acme of skill; to subdue the enemy's tactics is key.”",
        "Sun Tzu, The Art of War, trans. Samuel B. Griffith (Oxford: Oxford University Press, 1963), chap. 3."
      );
    } else {
      const popPct = Math.min(0.14, 0.035 * scale);
      const popLoss = Math.floor(game.pop * popPct);
      game.pop = Math.max(60, game.pop - popLoss);
      logEvent(`${rivalName} border raid succeeded! Lost ${popLoss} Population.`);
      showModal(
        "Border Raid Defeat!",
        `${rivalName} Raids Your Frontier`,
        `${rivalName} struck with ${formatForm(enemyForm)} (Power ${enemyPower}) and countered your ${formatForm(game.formation)} (Effective Power ${result.playerEff}). You lost ${popLoss} Population.`,
        "“Know the enemy and know yourself; in a hundred battles you will never be in peril.”",
        "Sun Tzu, The Art of War, trans. Samuel B. Griffith (Oxford: Oxford University Press,

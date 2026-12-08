// ============================================================
// TUNABLE GAME BALANCE PARAMETERS (All TBD numbers live here!)
// ============================================================
const CONFIG = {
  tickMs: 1000,                   // 1 second per tick
  eraDurationSeconds: 150,        // 2.5 minutes per era -> Era IV starts at 7:30 (450s)
  forcedEndgameSeconds: 600,      // At 10:00 (600s), the Endgame Boss attacks you automatically!
  crisisIntervalSeconds: 40,      // Roll an event every 40 seconds
  upgradeCostGrowth: 1.24,        // Upgrade cost growth per level
  wheatUpkeepPerPop: 0.0095,      // Wheat consumed per pop per second
  wheatUpkeepPopScale: 0.00006,   // Extra upkeep strain as population grows large
  wheatStallPerPop: 0.30,         // Below (0.30 * pop) Wheat, population growth stalls
  wheatFaminePerPop: 0.10,        // Below (0.10 * pop) Wheat, population actively declines!
  famineDecayPerSec: 0.008,       // 0.8% population loss per second during active famine
  minPopBase: 120,                // Minimum viable population in Era I
  minPopPerEra: 140,              // Extra required population floor per era advance
  minPopPerMinute: 25,            // Gradual floor increase as time advances
  lootScalePerMinute: 0.18,       // Loot growth per minute elapsed
  lootScalePerEra: 0.20,          // Loot bonus per era
  lootScalePerRaidWin: 0.045,     // Bonus per raid won
  lossScalePerMinute: 0.22,       // Disaster & loss scaling per minute (+22%/min)
  lossScalePerEra: 0.18,          // Disaster & loss scaling per era (+18%/era)
  decreeDurationSeconds: 25,      // Reform decree active window
  decreeCooldownSeconds: 55,      // Cooldown between decrees
  fortifyCooldownSeconds: 45,     // Cooldown between frontier fortifications
  qinBossCombatPower: 10000,      // Endgame Boss Combat Power (Qin)
  coalitionBossCombatPower: 9000  // Endgame Boss Combat Power (Six-State Coalition)
};

// ============================================================
// ALL 7 WARRING STATES (PLAYABLE CARDS + MAJOR STATE GEOGRAPHY)
// ============================================================
const STATES = {
  qin: {
    name: "Qin (秦)",
    regionTag: "Guanzhong ('Within the Passes')",
    geoZone: "guanzhong",
    defenseMult: 1.20,
    bonusSummary: "+25% Wheat output & +20% Border Defense (Hangu Pass)",
    description: "Shielded behind Hangu Pass and the Xiao Mountains in the fertile Wei River valley, able to strike eastward into the Central Plain while defending narrow mountain defiles.",
    endgameStatement: "Survive to Era IV and defeat the Six-State Coalition before they march on you at 10:00.",
    era2Philosophy: "Legalism (Shang Yang Reforms)",
    wheatMult: 1.25,
    woodMult: 1.0,
    metalMult: 1.0,
    popMult: 1.0,
    era2Event: {
      title: "Shang Yang's Legalist Reforms (359–356 BCE)",
      body: "Duke Xiao appoints Shang Yang to tie rank and reward to grain output and battlefield service, building Qin's total-war base (+25% Wheat & Population growth).",
      quote: "'If the people are engaged in agriculture and warfare, the state will become rich and strong.'",
      citation: "Shang Yang, The Book of Lord Shang, trans. Yuri Pines (New York: Columbia University Press, 2017), chap. 3.",
      effect: (s) => { s.wheatMult += 0.25; s.popMult += 0.25; }
    }
  },
  chu: {
    name: "Chu (楚)",
    regionTag: "Yangtze & Huai River Basins",
    geoZone: "yangtze",
    defenseMult: 1.0,
    bonusSummary: "+30% Population growth",
    description: "Vast southern kingdom spanning the wetlands, lakes, and dense forests of the Yangtze and Huai valleys—rich in manpower and timber, yet challenged by southern floods.",
    endgameStatement: "Build your forces through Era IV and defeat the Qin Hegemon before Qin invades at 10:00.",
    era2Philosophy: "Daoism & Chu Ritual Tradition",
    wheatMult: 1.0,
    woodMult: 1.0,
    metalMult: 1.0,
    popMult: 1.3,
    era2Event: {
      title: "Wu Qi's Reforms & Southern Daoist Thought",
      body: "Across the Yangtze basin, Chu trims excess noble stipends to fund frontier garrisons while southern thinkers emphasize natural balance (+30% Wheat & Wood output).",
      quote: "'The highest good is like water. Water gives benefit to the ten thousand things and does not contend.'",
      citation: "Laozi, Daodejing, in Chinese Civilization: A Sourcebook, ed. Patricia Buckley Ebrey, 2nd ed. (New York: Free Press, 1993), 28.",
      effect: (s) => { s.wheatMult += 0.3; s.woodMult += 0.3; }
    }
  },
  qi: {
    name: "Qi (齊)",
    regionTag: "Shandong Peninsula & Lower Yellow River",
    geoZone: "yellow_river",
    defenseMult: 1.05,
    bonusSummary: "+25% Wood & Metal output",
    description: "Wealthy eastern coastal realm anchored between Mount Tai and the Bohai Sea, prospering from salt, iron, and lower Yellow River plains.",
    endgameStatement: "Build your forces through Era IV and defeat the Qin Hegemon before Qin invades at 10:00.",
    era2Philosophy: "Confucianism & Jixia Academy",
    wheatMult: 1.0,
    woodMult: 1.25,
    metalMult: 1.25,
    popMult: 1.0,
    era2Event: {
      title: "Founding of the Jixia Academy (c. 360s BCE)",
      body: "King Xuan of Qi sponsors scholars at the Jixia Gate in Linzi, making Qi a major center of philosophical debate and statecraft (+30% Metal & Wood output).",
      quote: "'If Your Majesty practices humane government toward the people, they will love their superiors and die for their leaders.'",
      citation: "Mencius, Mencius, in Chinese Civilization: A Sourcebook, ed. Patricia Buckley Ebrey, 2nd ed. (New York: Free Press, 1993), 24.",
      effect: (s) => { s.woodMult += 0.3; s.metalMult += 0.3; }
    }
  },
  zhao: {
    name: "Zhao (趙)",
    regionTag: "Northern Steppe Frontier & Taihang",
    geoZone: "northern_steppe",
    defenseMult: 1.05,
    bonusSummary: "+20% Population & +15% Metal output",
    description: "Successor state of Jin straddling the Taihang Mountains and the northern steppe border, shaped by heavy cavalry and hard-fought northern campaigns.",
    endgameStatement: "Build your forces through Era IV and defeat the Qin Hegemon before Qin invades at 10:00.",
    era2Philosophy: "Hu Attire & Mounted Archery (King Wuling)",
    wheatMult: 1.0,
    woodMult: 1.0,
    metalMult: 1.15,
    popMult: 1.2,
    era2Event: {
      title: "King Wuling Adopts Steppe Cavalry (307 BCE)",
      body: "King Wuling of Zhao adopts nomadic riding attire and mounted archery to strengthen northern border defense (+20% Pop & Metal).",
      quote: "'A man who adheres to old customs is not fit to lead the multitude; one who follows ancient laws cannot discuss changing times.'",
      citation: "Sima Qian, Records of the Grand Historian (Shiji), House of Zhao, trans. Burton Watson (New York: Columbia University Press, 1993).",
      effect: (s) => { s.popMult += 0.2; s.metalMult += 0.2; }
    }
  },
  wei: {
    name: "Wei (魏)",
    regionTag: "Central Plain & Yellow River Bend",
    geoZone: "yellow_river",
    defenseMult: 0.95,
    bonusSummary: "+20% Wheat & +15% Wood output",
    description: "Early Warring States powerhouse in the Yellow River heartland—pioneering legal and agricultural reforms, yet exposed on multiple fronts.",
    endgameStatement: "Build your forces through Era IV and defeat the Qin Hegemon before Qin invades at 10:00.",
    era2Philosophy: "Legalist Codification (Li Kui)",
    wheatMult: 1.2,
    woodMult: 1.15,
    metalMult: 1.0,
    popMult: 1.0,
    era2Event: {
      title: "Li Kui's Book of Law & Intensive Farming",
      body: "Under Marquis Wen of Wei, Li Kui codifies law and pushes intensive farming across the Central Plain to sustain Wei's armies (+20% Wheat & +15% Pop).",
      quote: "'If the land is not fully cultivated, the state will suffer poverty; if soldiers are not trained, it will face danger.'",
      citation: "Han Feizi, Han Feizi: Basic Writings, trans. Burton Watson (New York: Columbia University Press, 2003).",
      effect: (s) => { s.wheatMult += 0.2; s.popMult += 0.15; }
    }
  },
  han: {
    name: "Han (韓)",
    regionTag: "Song Mountains & Yique Pass",
    geoZone: "yellow_river",
    defenseMult: 1.0,
    bonusSummary: "+25% Metal output",
    description: "Compact state guarding strategic passes between Qin and the Central Plain, known for ironwork and weapons production.",
    endgameStatement: "Build your forces through Era IV and defeat the Qin Hegemon before Qin invades at 10:00.",
    era2Philosophy: "Administrative Statecraft (Shen Buhai)",
    wheatMult: 1.0,
    woodMult: 1.0,
    metalMult: 1.25,
    popMult: 1.05,
    era2Event: {
      title: "Shen Buhai's Administrative Methods (Shu)",
      body: "Marquis Zhao of Han appoints Shen Buhai to tighten administrative oversight and foundry output (+25% Metal, +10% Wood).",
      quote: "'The ruler holds authority and method; ministers are judged strictly by their assigned duties.'",
      citation: "Han Feizi, Han Feizi: Basic Writings, trans. Burton Watson (New York: Columbia University Press, 2003).",
      effect: (s) => { s.metalMult += 0.25; s.woodMult += 0.1; }
    }
  },
  yan: {
    name: "Yan (燕)",
    regionTag: "Northeastern Yanshan & Liaodong",
    geoZone: "northern_steppe",
    defenseMult: 1.05,
    bonusSummary: "+25% Wood & +15% Population growth",
    description: "Far northeastern kingdom sheltered behind the Yan Mountains and bordering northern steppe peoples.",
    endgameStatement: "Build your forces through Era IV and defeat the Qin Hegemon before Qin invades at 10:00.",
    era2Philosophy: "Northern Border Consolidation",
    wheatMult: 1.05,
    woodMult: 1.25,
    metalMult: 1.0,
    popMult: 1.15,
    era2Event: {
      title: "General Qin Kai & Northeastern Walls",
      body: "Yan fortifies northern marches and expands timber and farming settlements along the frontier (+20% Wood & +20% Wheat).",
      quote: "'Secure the outer marches first, and the inner hearth will remain unshaken.'",
      citation: "Sima Qian, Records of the Grand Historian (Shiji), House of Yan, trans. Burton Watson (New York: Columbia University Press, 1993).",
      effect: (s) => { s.woodMult += 0.2; s.wheatMult += 0.2; }
    }
  }
};

const ERAS = [
  { num: 1, name: "Era I: Partition of Jin (475–403 BCE)", milestone: "403 BCE: Partition of Jin & major-state rivalries." },
  { num: 2, name: "Era II: Age of Reforms (403–338 BCE)", milestone: "State reforms & Battle of Maling (341 BCE)." },
  { num: 3, name: "Era III: Hezong & Lianheng (338–260 BCE)", milestone: "Alliances, Zhengguo Canal & Fall of Ying (278 BCE)." },
  { num: 4, name: "Era IV: Changping & Unification (260–221 BCE)", milestone: "Changping (260 BCE) & 10:00 final invasion!" }
];

const BIBLIOGRAPHY = [
  "Confucius. The Analects (Lunyu). In Chinese Civilization: A Sourcebook, edited by Patricia Buckley Ebrey, 2nd ed., 17–21. New York: The Free Press, 1993.",
  "Crump, J. I., trans. Chan-kuo Ts'e (Stratagems of the Warring States). 2nd ed. Ann Arbor: Center for Chinese Studies, University of Michigan, 1996.",
  "Durrant, Stephen, Wai-yee Li, and David Schaberg, trans. Zuo Tradition / Zuozhuan: Commentary on the 'Spring and Autumn Annals.' Seattle: University of Washington Press, 2016.",
  "Han Feizi. Han Feizi: Basic Writings. Translated by Burton Watson. New York: Columbia University Press, 2003.",
  "Laozi. Daodejing. In Chinese Civilization: A Sourcebook, edited by Patricia Buckley Ebrey, 2nd ed., 27–31. New York: The Free Press, 1993.",
  "Mencius. Mencius. In Chinese Civilization: A Sourcebook, edited by Patricia Buckley Ebrey, 2nd ed., 22–26. New York: The Free Press, 1993.",
  "Shang Yang. The Book of Lord Shang: Apology of State Power. Translated by Yuri Pines. New York: Columbia University Press, 2017.",
  "Sima Guang. Zizhi Tongjian (Comprehensive Mirror in Aid of Governance). Translated by Rafe de Crespigny. Canberra: Australian National University, 1969.",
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

// Base costs follow an approximate 1 : 3 : 1.5 ratio (Wood : Wheat : Metal)
function createInitialState(stateKey) {
  const tpl = STATES[stateKey];
  return {
    stateKey,
    stateName: tpl.name,
    geoZone: tpl.geoZone,
    defenseMult: tpl.defenseMult,
    philosophy: "Early Zhou Ritual Order",
    era: 1,
    elapsedSeconds: 0,
    nextCrisisAt: CONFIG.crisisIntervalSeconds,
    lastEventId: null,
    triggeredHistoricalEvents: {},
    majorEventsFaced: [],
    outcome: null, // "victory" | "defeat"
    outcomeReason: "",
    minorStats: {
      floods: 0,
      riverDiversions: 0,
      cropDisasters: 0,
      epidemics: 0,
      raidsAndSteppe: 0
    },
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
      { id: "farms", name: "Irrigated Farmland", count: 1, baseWood: 10, baseWheat: 30, baseMetal: 15, perSec: 3.5, resKey: "wheat", label: "Wheat" },
      { id: "camps", name: "Timber Logging Camp", count: 1, baseWood: 8, baseWheat: 24, baseMetal: 12, perSec: 2.5, resKey: "wood", label: "Wood" },
      { id: "foundry", name: "Bronze & Iron Foundry", count: 1, baseWood: 12, baseWheat: 36, baseMetal: 18, perSec: 1.6, resKey: "metal", label: "Metal" },
      { id: "granary", name: "State Granary & Housing", count: 1, baseWood: 14, baseWheat: 42, baseMetal: 21, perSec: 1.8, resKey: "pop", label: "Pop growth" }
    ]
  };
}

function recordMajorEvent(label, detail, source = "") {
  if (!game) return;
  game.majorEventsFaced.push({
    era: game.era,
    time: formatSeconds(game.elapsedSeconds),
    label,
    detail,
    source
  });
}

function getMinPopulationFloor() {
  if (!game) return CONFIG.minPopBase;
  const minutesElapsed = game.elapsedSeconds / 60;
  return Math.floor(
    CONFIG.minPopBase +
    ((game.era - 1) * CONFIG.minPopPerEra) +
    (minutesElapsed * CONFIG.minPopPerMinute)
  );
}

function triggerDepopulationDefeat(floor) {
  if (!game || game.gameOver) return;
  game.gameOver = true;
  game.outcome = "defeat";
  clearInterval(loopId);

  const citation = "Shang Yang, The Book of Lord Shang, trans. Yuri Pines (New York: Columbia University Press, 2017), chap. 15.";
  game.outcomeReason = `${game.stateName}'s population fell to ${Math.floor(game.pop).toLocaleString()}, below the Era ${game.era} survival threshold of ${floor.toLocaleString()}. Without sufficient farmers, builders, and levies, the state could no longer sustain production or defend its borders.`;

  recordMajorEvent("State Collapse by Depopulation", game.outcomeReason, citation);
  logEvent(`DEFEAT: Population (${Math.floor(game.pop)}) dropped below Era ${game.era} minimum floor (${floor}).`);
  showModal(
    "DEFEAT — STATE DEPOPULATED",
    `${game.stateName} Collapses From Lack of Population`,
    game.outcomeReason,
    "'If the people are scattered and few, the fields go uncultivated and the state cannot stand.'",
    citation
  );
}

function checkPopulationDefeat() {
  if (!game || game.gameOver) return false;
  const floor = getMinPopulationFloor();
  if (game.pop < floor) {
    triggerDepopulationDefeat(floor);
    return true;
  }
  return false;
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

  logEvent(`You have taken command of ${game.stateName} (${STATES[stateKey].regionTag}).`);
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

// Enemy raid power matches player's combat power rounded down to the nearest 100
function getMatchedRaidPower() {
  return Math.max(100, Math.floor(getCombatPower() / 100) * 100);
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
  game.pop = Math.max(0, game.pop + rates.popRate);

  if (checkPopulationDefeat()) {
    renderAll();
    return;
  }

  // Era I landmark: 403 BCE Partition of Jin
  if (game.elapsedSeconds === 90 && !game.triggeredHistoricalEvents.partitionOfJin) {
    game.triggeredHistoricalEvents.partitionOfJin = true;
    triggerPartitionOfJin();
  }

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
// MAJOR STATE & TURNING-POINT EVENTS (ALIGNED TO SHARED SHIJI CHAPTERS)
// ============================================================
function triggerPartitionOfJin() {
  const isJinSuccessor = ["han", "zhao", "wei"].includes(game.stateKey);
  const citation = "Sima Qian, Records of the Grand Historian (Shiji), chap. 15, 'Chronological Table of the Six States.'";
  if (isJinSuccessor) {
    game.wheat += 80;
    game.wood += 50;
    game.metal += 40;
    recordMajorEvent(
      "Partition of Jin & Ascendancy of the Six States",
      `After the three families partitioned Jin and Tian He took over Qi, ${game.stateName} navigates shifting interstate rivalry (+80 Wheat, +50 Wood, +40 Metal).`,
      citation
    );
    logEvent("Partition of Jin: The three families divide Jin, marking the ascendancy of the contending states (+80 Wheat, +50 Wood, +40 Metal).");
    showModal(
      "Historical Turning Point",
      "The Partition of Jin & Ascendancy of the States",
      `Following the partition of Jin by the three families and the rise of the contending states, ${game.stateName} operates in an age of fierce competition (+80 Wheat, +50 Wood, +40 Metal).`,
      "'Fraudulent claims abounded; sworn covenants went unheeded — even the exchange of hostages and the splitting of tallies could no longer bind men to their word.'",
      citation
    );
  } else {
    game.frontierBonus += 35;
    recordMajorEvent(
      "Partition of Jin & Breakdown of Old Restraints",
      `With the partition of Jin and rise of the contending states, ${game.stateName} fortifies its borders (+35 Frontier Power).`,
      citation
    );
    logEvent("Partition of Jin: Shifting interstate rivalry reshapes the realm (+35 Frontier Power).");
    showModal(
      "Historical Turning Point",
      "Partition of Jin & Shifting Interstate Order",
      `As the three families divide Jin and old covenants lose force, ${game.stateName} strengthens its border defenses (+35 Frontier Combat Power).`,
      "'Fraudulent claims abounded; sworn covenants went unheeded — even the exchange of hostages and the splitting of tallies could no longer bind men to their word.'",
      citation
    );
  }
}

function triggerBattleOfMaling() {
  const citation = "Sima Qian, Records of the Grand Historian (Shiji), chap. 15, 'Chronological Table of the Six States.'";
  if (game.stateKey === "wei") {
    const popLoss = Math.floor(game.pop * 0.08);
    game.pop = Math.max(0, game.pop - popLoss);
    recordMajorEvent(
      "Interstate Military Contention & Overextension (Wei)",
      `Intense interstate rivalry and competition for military glory strain Wei's forces (-${popLoss} Population).`,
      citation
    );
    logEvent(`Era II Military Crisis: Interstate contention strains Wei's forces (-${popLoss} Population).`);
    showModal(
      "Major State Event (Era II — Wei)",
      "Cost of Interstate Rivalry & Military Contention",
      `In an era consumed by competition for military glory and annexation, Wei's forces suffer heavy losses (-${popLoss} Population).`,
      "'...the whole realm was now consumed with the competition for military glory.'",
      citation
    );
    checkPopulationDefeat();
  } else if (game.stateKey === "qi") {
    game.frontierBonus += 75;
    game.metal += 60;
    recordMajorEvent(
      "Military Contention & Shifting Power (Qi)",
      `Qi bolsters its military readiness and metal reserves amid interstate rivalry (+75 Frontier Power, +60 Metal).`,
      citation
    );
    logEvent("Era II Military Shift: Qi strengthens its position amid interstate rivalry (+75 Frontier Power, +60 Metal).");
    showModal(
      "Major State Event (Era II — Qi)",
      "Military Contention & Shifting Power Among the States",
      `As contending states compete for military strength and territory, Qi builds up its frontier power and metal supplies (+75 Frontier Combat Power, +60 Metal).`,
      "'Their sole concern was strengthening their armies and annexing their rivals.'",
      citation
    );
  } else {
    game.frontierBonus += 45;
    recordMajorEvent(
      "Interstate Rivalry & Shifting Balance",
      `Shifting power among the contending states prompts ${game.stateName} to reinforce its defenses (+45 Frontier Power).`,
      citation
    );
    logEvent("Era II Turning Point: Shifting rivalries reshape power among the states (+45 Frontier Power).");
    showModal(
      "Historical Turning Point (Era II)",
      "Rivalry & Annexation Among the Contending States",
      `As rival states pursue military advantage and annexation, ${game.stateName} fortifies its defenses (+45 Frontier Combat Power).`,
      "'Their sole concern was strengthening their armies and annexing their rivals.'",
      citation
    );
  }
}

function triggerDiplomacyTurningPoint() {
  if (game.stateKey === "qin") {
    const citation = "Sima Qian, Records of the Grand Historian (Shiji), chap. 2, 'Annals of the Xia,' and chap. 5, 'Basic Annals of Qin.'";
    game.wheatMult += 0.25;
    game.wheat += 180;
    recordMajorEvent(
      "Waterway Management & Grain Relief (Qin)",
      `Channeling waters and balancing grain surpluses bolster agricultural output (+25% Wheat output, +180 Wheat).`,
      citation
    );
    logEvent("Major Qin Event: Waterway management and grain surpluses boost agricultural output (+25% Wheat output)!");
    showModal(
      "Major State Event (Era III — Qin)",
      "Channeling Waters & Balancing Grain Supplies",
      "Drawing on ancient lessons of managing rivers and transferring grain from surplus to scarcity, agricultural output rises (+25% Wheat output, +180 Wheat).",
      "'When food was scarce, I transferred surpluses to make up deficits, and relocated people as needed.'",
      citation
    );
  } else {
    const citation = "Sima Qian, Records of the Grand Historian (Shiji), chap. 15, 'Chronological Table of the Six States.'";
    game.frontierBonus += 120;
    game.metal += 100;
    recordMajorEvent(
      "Vertical & Horizontal Alliances (Hezong & Lianheng)",
      `Vertical and Horizontal alliance politics reshape interstate alignment (+120 Frontier Power, +100 Metal).`,
      citation
    );
    logEvent("Historical Turning Point: Vertical and Horizontal alliances reshape interstate politics (+120 Frontier Power, +100 Metal)!");
    showModal(
      "Historical Turning Point (Era III)",
      "Vertical and Horizontal Alliances in Interstate Politics",
      `Amid shifting coalitions and fragile covenants, ${game.stateName} strengthens its defenses and metal reserves (+120 Frontier Combat Power, +100 Metal).`,
      "'Cunning and deceit prevailed; the doctrines of Vertical and Horizontal alliances arose.'",
      citation
    );
  }
}

function triggerFallOfYing() {
  const citation = "Sima Qian, Records of the Grand Historian (Shiji), chap. 15, 'Chronological Table of the Six States,' and chap. 16, 'Monthly Table of the Qin–Chu Transition.'";
  if (game.stateKey === "chu") {
    const woodLoss = Math.min(game.wood, Math.floor(game.wood * 0.14));
    const wheatLoss = Math.min(game.wheat, Math.floor(game.wheat * 0.14));
    game.wood -= woodLoss;
    game.wheat -= wheatLoss;
    recordMajorEvent(
      "Territorial Pressure & Shifting Power (Chu)",
      `Prolonged campaigns of annexation and shifting borders strain southern reserves (-${wheatLoss} Wheat, -${woodLoss} Wood).`,
      citation
    );
    logEvent(`Era III Crisis: Territorial pressure strains southern reserves (-${wheatLoss} Wheat, -${woodLoss} Wood).`);
    showModal(
      "Major State Crisis (Era III — Chu)",
      "Territorial Annexation & Strategic Strain",
      `Sustained campaigns of annexation and shifting power strain ${game.stateName}'s grain and timber supplies (-${wheatLoss} Wheat, -${woodLoss} Wood).`,
      "'...after Dukes Xian and Xiao gradually consumed the Six States by silkworm-nibbling over more than a hundred years...'",
      citation
    );
  } else {
    game.frontierBonus += 60;
    recordMajorEvent(
      "Territorial Annexation & Shifting Borders",
      `Ongoing territorial annexation across the states alters regional security (+60 Frontier Power).`,
      citation
    );
    logEvent("Era III Turning Point: Territorial annexation reshapes regional borders (+60 Frontier Power).");
    showModal(
      "Historical Turning Point (Era III)",
      "Gradual Annexation & Shifting Regional Power",
      `As rival states press campaigns of annexation and conquest, ${game.stateName} strengthens its frontier forces (+60 Frontier Combat Power).`,
      "'...after Dukes Xian and Xiao gradually consumed the Six States by silkworm-nibbling over more than a hundred years...'",
      citation
    );
  }
}

function triggerChangpingCrisis() {
  const { stallThreshold } = getWheatThresholds();
  const wellSupplied = game.wheat >= stallThreshold * 1.4;
  const focusNote = game.stateKey === "zhao" ? " (Northern & Central Front)" : "";
  const citation = "Sima Qian, Records of the Grand Historian (Shiji), chap. 16, 'Monthly Table of the Qin–Chu Transition.'";

  if (wellSupplied) {
    const grainSpent = Math.floor(game.wheat * 0.20);
    game.wheat -= grainSpent;
    game.frontierBonus += 150;
    recordMajorEvent(
      `Late-Era Campaign & Provisioning${focusNote}`,
      `Granary reserves sustained forces through prolonged conflict (-${grainSpent} Wheat, +150 Frontier Power).`,
      citation
    );
    logEvent(`Era IV Campaign: Grain reserves sustained your forces (-${grainSpent} Wheat, +150 Frontier Power)!`);
    showModal(
      "Major Turning Point (Era IV)",
      `Prolonged War & Provisioning${focusNote}`,
      `During intense late-era campaigns, ${game.stateName}'s grain reserves keep forces supplied (-${grainSpent} Wheat, +150 Frontier Combat Power).`,
      "'With virtue taking that long on one path and force taking that long on another, unification was clearly a matter of extreme difficulty.'",
      citation
    );
  } else {
    const popLoss = Math.floor(game.pop * 0.16);
    game.pop = Math.max(0, game.pop - popLoss);
    recordMajorEvent(
      `Late-Era Attrition & Upheaval${focusNote}`,
      `Supply strain and prolonged conflict caused severe losses (-${popLoss} Population).`,
      citation
    );
    logEvent(`Era IV Crisis: Supply strain caused severe losses (-${popLoss} Population)!`);
    showModal(
      "Major Turning Point (Era IV)",
      `Severe Attrition Amid Great Upheaval${focusNote}`,
      `When provisions run low during prolonged warfare, heavy losses strike manpower (-${popLoss} Population).`,
      "'In the space of five years, supreme power changed hands three times.'",
      citation
    );
    checkPopulationDefeat();
  }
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
  logEvent(`Constructed rammed-earth frontier walls & beacon towers (+40 permanent Frontier Combat Power).`);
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
    recordMajorEvent(`Era II Reform: ${game.philosophy}`, ev.title, ev.citation);
    logEvent(`Entered ${ERAS[1].name}. Adopted ${game.philosophy}.`);
    showModal("Era II Milestone", ev.title, ev.body, ev.quote, ev.citation);
  } else if (newEra === 3) {
    const citation = "Sima Qian, Records of the Grand Historian (Shiji), chap. 15, 'Chronological Table of the Six States.'";
    game.metal += 75;
    game.wheat += 120;
    recordMajorEvent("Era III Tech Shift", "Cast-iron plowshares & bronze trigger crossbows spread (+120 Wheat, +75 Metal).", citation);
    logEvent(`Entered ${ERAS[2].name}. Cast-iron plowshares and bronze trigger crossbows transform warfare.`);
    showModal(
      "Era III Tech Breakthrough",
      "Cast-Iron Plowshares & Mass-Produced Trigger Crossbows",
      "Cast-iron agricultural tools and bronze crossbow triggers reshape production and warfare (+120 Wheat, +75 Metal).",
      "'...recording the causes of rise and ruin as they have come down to me.'",
      citation
    );
  } else if (newEra === 4) {
    const citation = "Sima Qian, Records of the Grand Historian (Shiji), chap. 16, 'Monthly Table of the Qin–Chu Transition.'";
    const bossBtn = document.getElementById("boss-btn");
    bossBtn.disabled = false;
    bossBtn.textContent = "Launch Final Battle for Unification!";
    const enemyTitle = game.stateKey === "qin" ? "The Six-State Coalition" : "The Qin War Machine";
    recordMajorEvent("Era IV: Wars of Unification", `Final unification struggle opened; ${enemyTitle} threatens invasion at 10:00.`, citation);
    logEvent(`Entered ${ERAS[3].name}. Strike now or ${enemyTitle} will invade at 10:00!`);
    showModal(
      "Era IV: The Final Struggle (260–221 BCE)",
      "The Wars of Unification Begin",
      `You may launch your final offensive now—or keep preparing until 10:00, when ${enemyTitle} will march on your borders automatically!`,
      "'With virtue taking that long on one path and force taking that long on another, unification was clearly a matter of extreme difficulty.'",
      citation
    );
  }
}

// ============================================================
// GEOGRAPHY- & ERA-SPECIFIC CRISES & RIVAL RAIDS
// ============================================================
function pickNextEventId() {
  if (game.era === 2 && !game.triggeredHistoricalEvents.battleOfMaling) {
    game.triggeredHistoricalEvents.battleOfMaling = true;
    return "landmark_maling";
  }
  if (game.era === 3 && !game.triggeredHistoricalEvents.diplomacy) {
    game.triggeredHistoricalEvents.diplomacy = true;
    return "landmark_diplomacy";
  }
  if (game.era === 3 && game.elapsedSeconds >= 340 && !game.triggeredHistoricalEvents.fallOfYing) {
    game.triggeredHistoricalEvents.fallOfYing = true;
    return "landmark_ying";
  }
  if (game.era === 4 && !game.triggeredHistoricalEvents.changping) {
    game.triggeredHistoricalEvents.changping = true;
    return "landmark_changping";
  }

  let geoPool = ["drought", "pestilence", "raid"];
  if (game.geoZone === "yellow_river") {
    geoPool.push("yellow_river_flood", "river_diversion");
  } else if (game.geoZone === "northern_steppe") {
    geoPool.push("steppe_raid", "early_frost");
  } else if (game.geoZone === "yangtze") {
    geoPool.push("yangtze_flood", "southern_miasma");
  } else if (game.geoZone === "guanzhong") {
    geoPool.push("wei_siltation", "pass_skirmish");
  }

  const candidates = geoPool.filter(id => id !== game.lastEventId);
  const chosen = candidates[Math.floor(Math.random() * candidates.length)];
  game.lastEventId = chosen;
  return chosen;
}

function triggerRandomEvent() {
  const evId = pickNextEventId();
  const scale = getTimeDevastationScale();
  const lootScale = getLootScale();

  if (evId === "landmark_maling") {
    triggerBattleOfMaling();
    return;
  }
  if (evId === "landmark_diplomacy") {
    triggerDiplomacyTurningPoint();
    return;
  }
  if (evId === "landmark_ying") {
    triggerFallOfYing();
    return;
  }
  if (evId === "landmark_changping") {
    triggerChangpingCrisis();
    return;
  }

  if (evId === "yellow_river_flood") {
    game.minorStats.floods += 1;
    const woodPct = Math.min(0.35, 0.08 * scale);
    const wheatPct = Math.min(0.40, 0.10 * scale);
    const woodLoss = Math.min(game.wood, Math.max(25, Math.floor(game.wood * woodPct)));
    const wheatLoss = Math.min(game.wheat, Math.max(40, Math.floor(game.wheat * wheatPct)));
    game.wood -= woodLoss;
    game.wheat -= wheatLoss;
    logEvent(`Geographic Crisis: Yellow River breaks its silt-raised dikes! Lost ${wheatLoss} Wheat and ${woodLoss} Wood.`);
    showModal(
      "Yellow River Geography",
      "The Yellow River Breaks Its Dikes!",
      `Heavy loess silt clogs the lower Yellow River channel, bursting embankments (-${wheatLoss} Wheat, -${woodLoss} Wood).`,
      "'In autumn the waters rose and overflowed the dikes, submerging fields and dwellings across the plain.'",
      "Zuo Zhuan / Spring and Autumn Annals, in Chinese Civilization: A Sourcebook, ed. Patricia Buckley Ebrey (New York: Free Press, 1993)."
    );
  } else if (evId === "river_diversion") {
    game.minorStats.riverDiversions += 1;
    const woodLoss = Math.min(game.wood, Math.max(25, Math.floor(game.wood * Math.min(0.32, 0.09 * scale))));
    const metalLoss = Math.min(game.metal, Math.max(18, Math.floor(game.metal * Math.min(0.30, 0.08 * scale))));
    game.wood -= woodLoss;
    game.metal -= metalLoss;
    logEvent(`Hydraulic Warfare: Rival engineers diverted river channels against your walls (-${woodLoss} Wood, -${metalLoss} Metal).`);
    showModal(
      "Hydraulic Siege Warfare",
      "Rivals Divert River Channels Against Your Fortifications",
      `Enemy engineers breach upstream canals to flood outer walls and foundries (-${woodLoss} Wood, -${metalLoss} Metal).`,
      "'Diverting the waters of the river against the city walls, the besiegers submerged the lower quarters until only three-tenths remained dry.'",
      "Sima Qian, Records of the Grand Historian (Shiji), House of Wei / Zhao, trans. Burton Watson (New York: Columbia University Press, 1993)."
    );
  } else if (evId === "yangtze_flood") {
    game.minorStats.floods += 1;
    const wheatLoss = Math.min(game.wheat, Math.max(40, Math.floor(game.wheat * Math.min(0.38, 0.10 * scale))));
    const woodLoss = Math.min(game.wood, Math.max(20, Math.floor(game.wood * Math.min(0.28, 0.07 * scale))));
    game.wheat -= wheatLoss;
    game.wood -= woodLoss;
    logEvent(`Geographic Crisis: Summer monsoon swells the Yangtze & Huai marshes (-${wheatLoss} Wheat, -${woodLoss} Wood).`);
    showModal(
      "Yangtze Basin Geography",
      "Monsoon Floods Swell the Yangtze & Yunmeng Marshes",
      `Heavy southern rains inundate lowland fields along the Yangtze river system (-${wheatLoss} Wheat, -${woodLoss} Wood).`,
      "'In the south, rivers and lakes interlace the land; when summer rains swell the Yangtze, lowland fields become a vast sea.'",
      "Sima Qian, Records of the Grand Historian (Shiji), Biographies of the Moneymakers, trans. Burton Watson (New York: Columbia University Press, 1993)."
    );
  } else if (evId === "southern_miasma" || evId === "pestilence") {
    game.minorStats.epidemics += 1;
    const popPct = Math.min(0.30, 0.08 * scale);
    const popLoss = Math.floor(game.pop * popPct);
    game.pop = Math.max(0, game.pop - popLoss);
    const title = evId === "southern_miasma"
      ? "Wetland Fever Sweeps the Southern Garrisons"
      : "Pestilence Follows Campaign Mobilization";
    logEvent(`Demographic Crisis: ${title} (-${popLoss} Population).`);
    showModal(
      "Demographic Crisis",
      title,
      `Camp sickness weakens your cities and reduces available levies (-${popLoss} Population).`,
      "'When famine and unburied dead follow war, pestilence inevitably afflicts the people.'",
      "Han Feizi, Han Feizi: Basic Writings, trans. Burton Watson (New York: Columbia University Press, 2003)."
    );
    checkPopulationDefeat();
  } else if (evId === "wei_siltation" || evId === "drought" || evId === "early_frost") {
    game.minorStats.cropDisasters += 1;
    const lossPct = Math.min(0.48, 0.15 * scale);
    const wheatLoss = Math.floor(game.wheat * lossPct);
    game.wheat -= wheatLoss;
    const title = evId === "early_frost"
      ? "Early Northern Frost Strikes Northeastern Fields"
      : evId === "wei_siltation"
        ? "Wei River Siltation & Autumn Drought"
        : "Drought and Locusts Strike the Countryside";
    logEvent(`Agricultural Crisis: ${title} (-${wheatLoss} Wheat).`);
    showModal(
      "Agricultural Crisis",
      title,
      `Harsh seasonal weather cuts into your grain reserves (-${wheatLoss} Wheat).`,
      "'A great drought parched the earth; locusts darkened the sky and consumed the grain.'",
      "Sima Qian, Records of the Grand Historian (Shiji), Chronological Tables, trans. Burton Watson (New York: Columbia University Press, 1993)."
    );
  } else if (evId === "steppe_raid") {
    game.minorStats.raidsAndSteppe += 1;
    const steppeName = game.stateKey === "yan" ? "Donghu Steppe Riders" : "Xiongnu Steppe Cavalry";
    const enemyPower = Math.floor(getMatchedRaidPower() / game.defenseMult);
    const enemyForm = "chariot";
    const result = resolveRPSBattle(getCombatPower(), game.formation, enemyPower, enemyForm);

    if (result.won) {
      const lootWheat = Math.floor(40 * lootScale);
      const lootMetal = Math.floor(28 * lootScale);
      game.wheat += lootWheat;
      game.metal += lootMetal;
      logEvent(`Repelled ${steppeName} along the northern border walls! (+${lootWheat} Wheat, +${lootMetal} Metal).`);
      showModal(
        "Northern Steppe Frontier",
        `${steppeName} Repelled at the Frontier Walls`,
        `${steppeName} (Power ${enemyPower.toLocaleString()}) faced your ${formatForm(game.formation)} (Effective Power ${result.playerEff.toLocaleString()}). Your border garrisons held (+${lootWheat} Wheat, +${lootMetal} Metal).`,
        "'To counter nomadic horsemen on the northern marches, one must combine frontier walls with mobile mounted archers.'",
        "Sima Qian, Records of the Grand Historian (Shiji), Account of the Xiongnu, trans. Burton Watson (New York: Columbia University Press, 1993)."
      );
    } else {
      const popLoss = Math.floor(game.pop * Math.min(0.24, 0.06 * scale));
      game.pop = Math.max(0, game.pop - popLoss);
      logEvent(`${steppeName} plundered northern border settlements (-${popLoss} Population).`);
      showModal(
        "Northern Steppe Raid!",
        `${steppeName} Break Through the Northern Marches`,
        `${steppeName} (Power ${enemyPower.toLocaleString()}) countered your ${formatForm(game.formation)} (Effective Power ${result.playerEff.toLocaleString()}) (-${popLoss} Population).`,
        "'They move like the wind and scatter like clouds; when pressed they vanish into the steppe.'",
        "Sima Qian, Records of the Grand Historian (Shiji), Account of the Xiongnu, trans. Burton Watson (New York: Columbia University Press, 1993)."
      );
      checkPopulationDefeat();
    }
  } else {
    game.minorStats.raidsAndSteppe += 1;
    const rivals = ["Zhao", "Wei", "Han", "Yan", "Qi", "Chu", "Qin"].filter(n => !game.stateName.startsWith(n));
    const rivalName = rivals[Math.floor(Math.random() * rivals.length)];
    const rawPower = getMatchedRaidPower();
    const enemyPower = Math.max(100, Math.floor(rawPower / game.defenseMult));
    const forms = ["chariot", "crossbow", "pike"];
    const enemyForm = forms[Math.floor(Math.random() * forms.length)];
    const result = resolveRPSBattle(getCombatPower(), game.formation, enemyPower, enemyForm);

    const geoNote = game.defenseMult > 1
      ? ` (reduced from ${rawPower.toLocaleString()} by ${STATES[game.stateKey].regionTag} terrain)`
      : "";

    if (result.won) {
      const lootWheat = Math.floor(45 * lootScale);
      const lootMetal = Math.floor(26 * lootScale);
      game.metal += lootMetal;
      game.wheat += lootWheat;
      logEvent(`Repelled ${rivalName} border raid! (+${lootWheat} Wheat, +${lootMetal} Metal).`);
      showModal(
        "Rival Border Raid Repelled!",
        `${rivalName} Forces Turned Back at the Frontier`,
        `${rivalName} attacked using ${formatForm(enemyForm)} (Power ${enemyPower.toLocaleString()}${geoNote}) against your ${formatForm(game.formation)} (Effective Power ${result.playerEff.toLocaleString()}). Victory! You captured +${lootWheat} Wheat and +${lootMetal} Metal.`,
        "'To win one hundred victories in one hundred battles is not the acme of skill; to subdue the enemy's tactics is key.'",
        "Sun Tzu, The Art of War, trans. Samuel B. Griffith (Oxford: Oxford University Press, 1963), chap. 3."
      );
    } else {
      const popPct = Math.min(0.25, 0.06 * scale);
      const popLoss = Math.floor(game.pop * popPct);
      game.pop = Math.max(0, game.pop - popLoss);
      logEvent(`${rivalName} border raid succeeded! Lost ${popLoss} Population.`);
      showModal(
        "Border Raid Defeat!",
        `${rivalName} Raids Your Frontier`,
        `${rivalName} struck with ${formatForm(enemyForm)} (Power ${enemyPower.toLocaleString()}${geoNote}) and countered your ${formatForm(game.formation)} (Effective Power ${result.playerEff.toLocaleString()}). You lost ${popLoss} Population.`,
        "'Know the enemy and know yourself; in a hundred battles you will never be in peril.'",
        "Sun Tzu, The Art of War, trans. Samuel B. Griffith (Oxford: Oxford University Press, 1963), chap. 3."
      );
      checkPopulationDefeat();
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
    wheat: Math.floor((60 + game.era * 24) * lootScale),
    wood: Math.floor((48 + game.era * 16) * lootScale),
    metal: Math.floor((28 + game.era * 12) * lootScale)
  };
}

function launchRaid() {
  if (!game || game.paused || game.gameOver) return;
  const scale = getTimeDevastationScale();
  const enemyPower = getMatchedRaidPower();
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
    game.pop = Math.max(0, game.pop - popLoss);
    game.wheat -= wheatLoss;
    game.metal -= metalLoss;
    logEvent(`Raid Failed! Enemy ${formatForm(enemyForm)} (${enemyPower.toLocaleString()}) beat ${formatForm(game.formation)} (${result.playerEff.toLocaleString()}). Lost ${popLoss} Pop, ${wheatLoss} Wheat, ${metalLoss} Metal.`);
  }

  renderAll();
  checkPopulationDefeat();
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
    const citation = "Sima Qian, Records of the Grand Historian (Shiji), Basic Annals of Qin Shi Huang, trans. Burton Watson (New York: Columbia University Press, 1993).";
    game.outcome = "victory";
    const altHistoryNote = game.stateKey === "qin"
      ? "Just as in 221 BCE, Qin combines Guanzhong's mountain security, Legalist mass conscription, and hydraulic grain infrastructure to unify All Under Heaven!"
      : `Counterfactual History: By leveraging ${STATES[game.stateKey].regionTag}, timely reforms, and grain logistics, ${game.stateName} breaks Qin's eastern advance and unifies the realm under a different banner!`;

    game.outcomeReason = `${triggerIntro}Your ${formatForm(game.formation)} (Effective Power ${result.playerEff.toLocaleString()}) overwhelmed ${bossName}'s ${formatForm(bossForm)} (Power ${bossPower.toLocaleString()}). ${altHistoryNote}`;
    recordMajorEvent(`Final Unification Battle vs. ${bossName}`, game.outcomeReason, citation);

    showModal(
      "VICTORY — CHINA UNIFIED!",
      `${game.stateName} Defeats ${bossName}`,
      game.outcomeReason,
      "'Having pacified the Six States, the ruler proclaimed himself First Sovereign Emperor of a unified realm.'",
      citation
    );
  } else {
    const citation = "Shang Yang, The Book of Lord Shang, trans. Yuri Pines (New York: Columbia University Press, 2017), chap. 3.";
    game.outcome = "defeat";
    game.outcomeReason = `${triggerIntro}Your ${formatForm(game.formation)} (Effective Power ${result.playerEff.toLocaleString()}) could not break ${bossName}'s ${formatForm(bossForm)} (Power ${bossPower.toLocaleString()}). Historical Takeaway: Warring States survival required pairing agricultural reserves with bureaucratic mobilization and tactical counters.`;
    recordMajorEvent(`Final Unification Battle vs. ${bossName}`, game.outcomeReason, citation);

    showModal(
      "DEFEAT — ABSORBED INTO THE EMPIRE",
      `${bossName} Overwhelms ${game.stateName}`,
      game.outcomeReason,
      "'When a state neglects agriculture and reserves, its walls cannot hold against a mobilized neighbor.'",
      citation
    );
  }
}

function openSummaryScreen() {
  if (!game) return;
  const st = STATES[game.stateKey];
  const isWin = game.outcome === "victory";
  const floor = getMinPopulationFloor();

  document.getElementById("summary-tag").textContent = isWin ? "Victory Chronicle" : "Defeat Chronicle";
  document.getElementById("summary-title").textContent = isWin
    ? `${game.stateName} — Unification Achieved`
    : `${game.stateName} — Campaign Ended`;
  document.getElementById("summary-subtitle").textContent =
    `${st.regionTag} • Philosophy: ${game.philosophy} • Time Survived: ${formatSeconds(game.elapsedSeconds)}`;

  document.getElementById("summary-stats-grid").innerHTML = `
    <div class="summary-stat-box">
      <span class="label">Final Era Reached</span>
      <span class="value">Era ${game.era} (Floor: ${floor})</span>
    </div>
    <div class="summary-stat-box">
      <span class="label">Final Population</span>
      <span class="value">${Math.floor(game.pop).toLocaleString()}</span>
    </div>
    <div class="summary-stat-box">
      <span class="label">Final Combat Power</span>
      <span class="value">${getCombatPower().toLocaleString()}</span>
    </div>
    <div class="summary-stat-box">
      <span class="label">Offensive Raids Won</span>
      <span class="value">${game.raidsWon}</span>
    </div>
  `;

  document.getElementById("summary-minor-stats").innerHTML = `
    <div class="minor-stat-chip"><span>Floods</span><strong>${game.minorStats.floods}</strong></div>
    <div class="minor-stat-chip"><span>River Diversions</span><strong>${game.minorStats.riverDiversions}</strong></div>
    <div class="minor-stat-chip"><span>Droughts / Frost / Silt</span><strong>${game.minorStats.cropDisasters}</strong></div>
    <div class="minor-stat-chip"><span>Epidemics / Fever</span><strong>${game.minorStats.epidemics}</strong></div>
    <div class="minor-stat-chip"><span>Rival & Steppe Raids</span><strong>${game.minorStats.raidsAndSteppe}</strong></div>
  `;

  const eventList = document.getElementById("summary-major-events");
  eventList.innerHTML = "";
  if (game.majorEventsFaced.length === 0) {
    eventList.innerHTML = `<li>No major historical milestones were triggered before the campaign ended.</li>`;
  } else {
    game.majorEventsFaced.forEach(ev => {
      const li = document.createElement("li");
      const srcHtml = ev.source ? `<br/><span class="hint">Primary Source: ${ev.source}</span>` : "";
      li.innerHTML = `<strong>[${ev.time} • Era ${ev.era}] ${ev.label}:</strong> ${ev.detail}${srcHtml}`;
      eventList.appendChild(li);
    });
  }

  document.getElementById("summary-takeaway").textContent =
    game.outcomeReason ||
    `Ruling ${game.stateName} (${st.regionTag}) illustrates how geography, population sustainability, and shifting Warring States alliances shaped survival between 475 and 221 BCE.`;

  showScreen("summary-screen");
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
  const minPopFloor = getMinPopulationFloor();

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

  const popFloorLabel = ` | Min Pop: ${minPopFloor}`;
  if (rates.foodState === "famine") {
    wheatCard.classList.add("danger");
    popCard.classList.add("danger");
    document.getElementById("rate-pop").textContent = `${rates.popRate.toFixed(1)}/s (FAMINE!)${popFloorLabel}`;
  } else if (rates.foodState === "stalled") {
    wheatCard.classList.add("warning");
    popCard.classList.add("warning");
    document.getElementById("rate-pop").textContent = `0.0/s (Wheat Stalled)${popFloorLabel}`;
  } else {
    if (game.pop < minPopFloor * 1.15) popCard.classList.add("warning");
    document.getElementById("rate-pop").textContent = `+${rates.popRate.toFixed(1)}/s${popFloorLabel}`;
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

  const matchedRaidPower = getMatchedRaidPower();
  const rewardPreview = getRaidRewardPreview();
  document.getElementById("raid-info").textContent =
    `Rival Power: ${matchedRaidPower.toLocaleString()} (Random Formation) | Min Pop: ${minPopFloor} | Loot: +${rewardPreview.wheat}W, +${rewardPreview.wood}Wd, +${rewardPreview.metal}M | Won: ${game.raidsWon}`;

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
    actions.innerHTML = `
      <button class="btn primary" onclick="closeModal(); openSummaryScreen();">View Historical Summary</button>
      <button class="btn secondary" onclick="location.reload()">Play Again</button>
    `;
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
    "1. Choose from the Warring States cards, shaped by geography, starting bonuses, and Era II reforms.\n2. Larger populations consume more Wheat; if Wheat drops too low, growth stalls or famine sets in.\n3. Watch your Population against the era-scaling Minimum Pop floor—losing too many people from failed raids or famine ends the campaign in defeat.\n4. Every historical event cites a primary source and is recorded on your Endgame Historical Summary."
  );
}

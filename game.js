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
  raidBasePower: 300,             // Starting combat power for manual "Raid" button
  raidWinPowerStep: 100,          // Manual raid combat power increase per raid won
  lootScalePerMinute: 0.18,       // Loot growth per minute elapsed
  lootScalePerEra: 0.20,          // Loot bonus per era
  lootScalePerRaidWin: 0.045,     // Bonus per raid won
  lossScalePerMinute: 0.22,       // Disaster & loss scaling per minute (+22%/min)
  lossScalePerEra: 0.18,          // Disaster & loss scaling per era (+18%/era)
  decreeDurationSeconds: 25,      // Reform decree active window
  decreeCooldownSeconds: 55,      // Cooldown between decrees
  fortifyCooldownSeconds: 45,     // Cooldown between frontier fortifications
  qinBossCombatPower: 8000,      // Endgame Boss Combat Power (Qin)
  coalitionBossCombatPower: 7000  // Endgame Boss Combat Power (Six-State Coalition)
};

// ============================================================
// ALL 7 WARRING STATES (PLAYABLE CARDS + MAJOR STATE GEOGRAPHY)
// ============================================================
const STATES = {
  qin: {
    name: "Qin (秦)",
    regionTag: "Guanzhong ('Within the Passes')",
    geoZone: "guanzhong",
    neighbors: ["Chu", "Wei", "Han", "Zhao"],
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
      title: "Shang Yang's Legalist Reforms (359 and 350 BCE)",
      body: "Duke Xiao of Qin backs Shang Yang, who ties rank and reward to farming and battlefield service (+25% Wheat & Population growth).",
      quote: "'What makes a state prosper is agriculture and war.'",
      citation: "The Book of Lord Shang (Shang jun shu), ch. 3, \"Agriculture and Warfare.\"",
      effect: (s) => { s.wheatMult += 0.25; s.popMult += 0.25; }
    }
  },
  chu: {
    name: "Chu (楚)",
    regionTag: "Yangtze & Huai River Basins",
    geoZone: "yangtze",
    neighbors: ["Qin", "Han", "Wei", "Qi"],
    defenseMult: 1.0,
    bonusSummary: "+30% Population growth",
    description: "Vast southern kingdom spanning the wetlands, lakes, and dense forests of the Yangtze and Huai valleys—rich in manpower and timber, yet challenged by southern floods.",
    endgameStatement: "Build your forces through Era IV and defeat the Qin Hegemon before Qin invades at 10:00.",
    era2Philosophy: "Wu Qi's Legal & Military Reforms",
    wheatMult: 1.0,
    woodMult: 1.0,
    metalMult: 1.0,
    popMult: 1.3,
    era2Event: {
      title: "Wu Qi's Reforms in Chu (c. 389–381 BCE)",
      body: "King Dao of Chu appoints Wu Qi, who tightens the law, cuts unneeded offices and distant royal stipends, and spends the savings on soldiers (+30% Wheat & Wood output).",
      quote: "'He clarified the laws, enforced orders, and cut offices that were not needed.'",
      citation: "Sima Qian, Shiji (Records of the Grand Historian), ch. 65, \"Biographies of Sunzi and Wu Qi.\"",
      effect: (s) => { s.wheatMult += 0.3; s.woodMult += 0.3; }
    }
  },
  qi: {
    name: "Qi (齊)",
    regionTag: "Shandong Peninsula & Lower Yellow River",
    geoZone: "yellow_river",
    neighbors: ["Chu", "Wei", "Zhao", "Yan"],
    defenseMult: 1.05,
    bonusSummary: "+25% Wood & Metal output",
    description: "Wealthy eastern coastal realm anchored between Mount Tai and the Bohai Sea, prospering from salt, iron, and lower Yellow River plains.",
    endgameStatement: "Build your forces through Era IV and defeat the Qin Hegemon before Qin invades at 10:00.",
    era2Philosophy: "Jixia Academy Scholarship",
    wheatMult: 1.0,
    woodMult: 1.25,
    metalMult: 1.25,
    popMult: 1.0,
    era2Event: {
      title: "Beginnings of the Jixia Academy (4th century BCE)",
      body: "Qi gathers scholars near the Ji Gate of Linzi. One tradition credits Duke Huan (r. 374–357 BCE); the academy later flourished under King Xuan, when thinkers such as Mencius visited Qi (+30% Metal & Wood output).",
      quote: "'Duke Huan of Qi set up the Jixia lodge and invited worthy men to it.'",
      citation: "Xu Gan, Zhonglun (Balanced Discourses), \"Wang guo.\"",
      effect: (s) => { s.woodMult += 0.3; s.metalMult += 0.3; }
    }
  },
  zhao: {
    name: "Zhao (趙)",
    regionTag: "Northern Steppe Frontier & Taihang",
    geoZone: "northern_steppe",
    neighbors: ["Qin", "Wei", "Qi", "Yan"],
    defenseMult: 1.05,
    bonusSummary: "+20% Population & +15% Metal output",
    description: "Successor state of Jin straddling the Taihang Mountains and the northern steppe border, shaped by heavy cavalry and hard-fought northern campaigns.",
    endgameStatement: "Build your forces through Era IV and defeat the Qin Hegemon before Qin invades at 10:00.",
    era2Philosophy: "Consolidation at Handan",
    wheatMult: 1.0,
    woodMult: 1.0,
    metalMult: 1.15,
    popMult: 1.2,
    era2Event: {
      title: "Zhao Makes Handan Its Capital (386 BCE)",
      body: "Marquis Jing moves Zhao's capital to Handan, which grows into one of the great cities of the age (+20% Pop & Metal).",
      quote: "'Zhao first made its capital at Handan.'",
      citation: "Sima Qian, Shiji (Records of the Grand Historian), ch. 43, \"Hereditary House of Zhao.\"",
      effect: (s) => { s.popMult += 0.2; s.metalMult += 0.2; }
    }
  },
  wei: {
    name: "Wei (魏)",
    regionTag: "Central Plain & Yellow River Bend",
    geoZone: "yellow_river",
    neighbors: ["Qin", "Han", "Zhao", "Qi", "Chu"],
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
      title: "Li Kui's Farm and Law Reforms (c. 400 BCE)",
      body: "Under Marquis Wen of Wei, Li Kui promotes intensive farming and grain-price stabilization. Later tradition also credits him with a law code (+20% Wheat & +15% Pop).",
      quote: "'Li Kui devised for Marquis Wen of Wei a program to use the land's full strength.'",
      citation: "Ban Gu, Han shu (Book of Han), ch. 24A, \"Treatise on Food and Money.\"",
      effect: (s) => { s.wheatMult += 0.2; s.popMult += 0.15; }
    }
  },
  han: {
    name: "Han (韓)",
    regionTag: "Song Mountains & Yique Pass",
    geoZone: "yellow_river",
    neighbors: ["Qin", "Wei", "Chu"],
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
      title: "Shen Buhai Becomes Chancellor (c. 355 BCE)",
      body: "Marquis Zhao of Han appoints Shen Buhai, who stresses the ruler's methods for checking officials' performance (+25% Metal, +10% Wood).",
      quote: "'Shen Buhai served as chancellor of Han... the state was well governed.'",
      citation: "Sima Qian, Shiji (Records of the Grand Historian), ch. 45, \"Hereditary House of Han.\"",
      effect: (s) => { s.metalMult += 0.25; s.woodMult += 0.1; }
    }
  },
  yan: {
    name: "Yan (燕)",
    regionTag: "Northeastern Yanshan & Liaodong",
    geoZone: "northern_steppe",
    neighbors: ["Zhao", "Qi"],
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
      title: "Duke Wen Rules Yan (361–333 BCE)",
      body: "Duke Wen governs a northeastern state bordering steppe peoples, and receives the diplomat Su Qin late in his reign (+20% Wood & +20% Wheat).",
      quote: "'Yan has Chaoxian and Liaodong to its east, and the Linhu and Loufan to its north.'",
      citation: "Sima Qian, Shiji (Records of the Grand Historian), ch. 69, \"Biography of Su Qin.\"",
      effect: (s) => { s.woodMult += 0.2; s.wheatMult += 0.2; }
    }
  }
};

const STATE_HISTORY = {
  qin: [
    { at: 375, id: "yique", title: "Battle of Yique (293 BCE)",
      body: "Bai Qi crushes the allied armies of Han and Wei at Yique, opening the road east.",
      quote: "'Bai Qi attacked Han and Wei at Yique and took 240,000 heads.'",
      citation: "Sima Qian, Shiji (Records of the Grand Historian), ch. 73, \"Biographies of Bai Qi and Wang Jian.\"" },
    { at: 505, id: "canal", title: "The Zhengguo Canal (begun 246 BCE)",
      body: "The engineer Zheng Guo, sent by Han to drain Qin's resources, builds a canal that instead makes Guanzhong far more productive.",
      quote: "'Guanzhong became fertile land with no bad years, and Qin grew rich and strong.'",
      citation: "Sima Qian, Shiji (Records of the Grand Historian), ch. 29, \"Treatise on Rivers and Canals.\"" }
  ],
  chu: [
    { at: 340, id: "yue", title: "Chu Defeats Yue (c. 306 BCE)",
      body: "Chu overwhelms the southeastern state of Yue and takes much of its territory. The exact date is debated.",
      quote: "'King Wei of Chu raised troops, attacked Yue, and heavily defeated it.'",
      citation: "Sima Qian, Shiji (Records of the Grand Historian), ch. 41, \"Hereditary House of King Goujian of Yue.\"" },
    { at: 565, id: "lixin", title: "Chu Routs Li Xin (225 BCE)",
      body: "General Xiang Yan's forces defeat a Qin invasion led by Li Xin. Qin returns under Wang Jian and conquers Chu by 223 BCE.",
      quote: "'The men of Chu... heavily defeated the army of Li Xin.'",
      citation: "Sima Qian, Shiji (Records of the Grand Historian), ch. 73, \"Biographies of Bai Qi and Wang Jian.\"" }
  ],
  qi: [
    { at: 385, id: "yueyi", title: "Yue Yi Invades Qi (284 BCE)",
      body: "The Yan general Yue Yi leads an allied attack that takes Linzi and more than seventy Qi cities. Only Ju and Jimo hold out.",
      quote: "'He took more than seventy cities of Qi.'",
      citation: "Sima Qian, Shiji (Records of the Grand Historian), ch. 80, \"Biography of Yue Yi.\"" },
    { at: 395, id: "tiandan", title: "Tian Dan's Fire Oxen (279 BCE)",
      body: "Defending Jimo, Tian Dan sends oxen with burning reeds on their tails into the Yan camp at night, then recovers Qi's lost cities.",
      quote: "'More than seventy cities of Qi became Qi's again.'",
      citation: "Sima Qian, Shiji (Records of the Grand Historian), ch. 82, \"Biography of Tian Dan.\"" }
  ],
  zhao: [
    { at: 335, id: "hufu", title: "King Wuling Adopts Hu Dress and Mounted Archery (307 BCE)",
      body: "Over court objections, King Wuling adopts steppe-style clothing and trains cavalry archers.",
      quote: "'Following old methods is not enough to rise above the age.'",
      citation: "Sima Qian, Shiji (Records of the Grand Historian), ch. 43, \"Hereditary House of Zhao.\"" },
    { at: 495, id: "handan", title: "Siege of Handan (259–257 BCE)",
      body: "After Changping, Qin besieges Zhao's capital. Handan holds until armies from Wei and Chu relieve it.",
      quote: "'The Lord of Xinling... rescued Zhao.'",
      citation: "Sima Qian, Shiji (Records of the Grand Historian), ch. 77, \"Biography of the Lord of Xinling.\"" }
  ],
  wei: [
    { at: 255, id: "guiling", title: "Battle of Guiling (353 BCE)",
      body: "While Wei attacks Zhao's capital Handan, Qi strikes at Wei and defeats it at Guiling.",
      quote: "'Wei took Handan, and Qi defeated Wei at Guiling.'",
      citation: "Sima Qian, Shiji (Records of the Grand Historian), ch. 43, \"Hereditary House of Zhao.\"" },
    { at: 495, id: "xinling", title: "The Lord of Xinling Rescues Zhao (257 BCE)",
      body: "The Wei prince Wuji obtains the army tally, takes command of Wei's troops, and helps lift Qin's siege of Handan.",
      quote: "'The Lord of Xinling... rescued Zhao.'",
      citation: "Sima Qian, Shiji (Records of the Grand Historian), ch. 77, \"Biography of the Lord of Xinling.\"" }
  ],
  han: [
    { at: 430, id: "shangdang", title: "The Shangdang Crisis (262 BCE)",
      body: "Qin cuts Shangdang off from the rest of Han. Its governor offers it to Zhao instead, leading to the Changping campaign.",
      quote: "'Better to give Shangdang to Zhao.'",
      citation: "Sima Qian, Shiji (Records of the Grand Historian), ch. 73, \"Biographies of Bai Qi and Wang Jian.\"" }
  ],
  yan: [
    { at: 385, id: "yueyi", title: "Yue Yi's Campaign Against Qi (284 BCE)",
      body: "King Zhao of Yan sends Yue Yi at the head of an allied army, which takes more than seventy Qi cities.",
      quote: "'He took more than seventy cities of Qi.'",
      citation: "Sima Qian, Shiji (Records of the Grand Historian), ch. 80, \"Biography of Yue Yi.\"" },
    { at: 555, id: "jingke", title: "Jing Ke's Assassination Attempt (227 BCE)",
      body: "Crown Prince Dan of Yan sends Jing Ke to kill the king of Qin. A dagger hidden in a rolled map is revealed, but the attempt fails.",
      quote: "'When the map was fully unrolled, the dagger appeared.'",
      citation: "Sima Qian, Shiji (Records of the Grand Historian), ch. 86, \"Biographies of the Assassins.\"" }
  ]
};

const ERAS = [
  { num: 1, name: "Era I: Partition of Jin (475–403 BCE)", milestone: "403 BCE: Partition of Jin & major-state rivalries." },
  { num: 2, name: "Era II: Age of Reforms (403–338 BCE)", milestone: "State reforms & Battle of Maling (341 BCE)." },
  { num: 3, name: "Era III: Hezong & Lianheng (338–260 BCE)", milestone: "Alliances, Conquest of Shu & Fall of Ying (278 BCE)." },
  { num: 4, name: "Era IV: Changping & Unification (260–221 BCE)", milestone: "Changping (260 BCE) & 10:00 final invasion!" }
];

const BIBLIOGRAPHY = [
  "Ban Gu. Han shu (Book of Han).",
  "Confucius. Analects (Lunyu).",
  "Mencius. Mengzi.",
  "Shang Yang (attrib.). Shang jun shu (The Book of Lord Shang). English: Yuri Pines, trans., The Book of Lord Shang: Apologetics of State Power in Early China. New York: Columbia University Press, 2017.",
  "Sima Guang. Zizhi tongjian (Comprehensive Mirror in Aid of Governance).",
  "Sima Qian. Shiji (Records of the Grand Historian). Partial English translations: Burton Watson (Columbia University Press); William H. Nienhauser Jr., ed., The Grand Scribe's Records (Indiana University Press).",
  "Sun Tzu. The Art of War. English: Samuel B. Griffith, trans. Oxford: Oxford University Press, 1963.",
  "Xu Gan. Zhonglun (Balanced Discourses)."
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
    neighbors: [...tpl.neighbors],
    defenseMult: tpl.defenseMult,
    philosophy: "Early Zhou Ritual Order",
    era: 1,
    elapsedSeconds: 0,
    nextCrisisAt: CONFIG.crisisIntervalSeconds,
    lastEventId: null,
    triggeredHistoricalEvents: {},
    majorEventsFaced: [],
    eventsFaced: [], // every event pop-up, used by the Historical Summary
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
    manualRaidPower: CONFIG.raidBasePower,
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

  const citation = "Mencius, Mengzi 4A14.";
  game.outcomeReason = `${game.stateName}'s population fell to ${Math.floor(game.pop).toLocaleString()}, below the Era ${game.era} survival threshold of ${floor.toLocaleString()}. Without sufficient farmers, builders, and levies, the state could no longer sustain production or defend its borders.`;

  recordMajorEvent("State Collapse by Depopulation", game.outcomeReason, citation);
  logEvent(`DEFEAT: Population (${Math.floor(game.pop)}) dropped below Era ${game.era} minimum floor (${floor}).`);
  showModal(
    "DEFEAT — STATE DEPOPULATED",
    `${game.stateName} Collapses From Lack of Population`,
    game.outcomeReason,
    "'In wars fought for land, the slain fill the fields.'",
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

// Rival pop-up raid power scales with player's combat power rounded down to the nearest 100
function getMatchedRaidPower() {
  return Math.max(100, Math.floor(getCombatPower() / 100) * 100);
}

// Manual "Click Raid" power starts at raidBasePower and grows by raidWinPowerStep per win
function getManualRaidPower() {
  return CONFIG.raidBasePower + (game.raidsWon * CONFIG.raidWinPowerStep);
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

// State-specific history pop-ups. "at" is game time in seconds, placed in the matching era.
function triggerStateHistory() {
  const ev = (STATE_HISTORY[game.stateKey] || []).find(e => e.at === game.elapsedSeconds);
  if (!ev || game.triggeredHistoricalEvents[ev.id]) return;
  game.triggeredHistoricalEvents[ev.id] = true;
  recordMajorEvent(ev.title, ev.body, ev.citation);
  logEvent(ev.title);
  showModal(`State History — ${game.stateName}`, ev.title, ev.body, ev.quote, ev.citation);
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

  triggerStateHistory();
  renderAll();
}

// ============================================================
// MAJOR STATE & TURNING-POINT EVENTS (EVERY EVENT HAS A PRIMARY SOURCE)
// ============================================================
function triggerPartitionOfJin() {
  const isJinSuccessor = ["han", "zhao", "wei"].includes(game.stateKey);
  if (isJinSuccessor) {
    const citation = "Sima Guang, Zizhi tongjian, ch. 1, entry for 403 BCE.";
    game.wheat += 80;
    game.wood += 50;
    game.metal += 40;
    recordMajorEvent("Partition of Jin Recognized (403 BCE)", `Zhou King Weilie recognized ${game.stateName} as an independent marquisate (+80 Wheat, +50 Wood, +40 Metal).`, citation);
    logEvent("403 BCE: King Weilie of Zhou officially recognizes Han, Zhao, and Wei as independent states!");
    showModal(
      "Historical Turning Point (403 BCE)",
      "The Partition of Jin Recognized by Zhou",
      `King Weilie of Zhou formally invests the rulers of Han, Zhao, and Wei as marquises, legitimizing the breakup of Jin and ushering in Warring States rivalries (+80 Wheat, +50 Wood, +40 Metal).`,
      "'For the first time, the Jin ministers Wei Si, Zhao Ji and Han Qian were made lords.'",
      citation
    );
  } else {
    const citation = "Confucius, Analects (Lunyu) 16.2.";
    game.frontierBonus += 35;
    recordMajorEvent("Partition of Jin (403 BCE)", "The breakup of Jin shattered the old Zhou order (+35 Frontier Power).", citation);
    logEvent("403 BCE: The Partition of Jin reshapes the Central Plain balance of power (+35 Frontier Power).");
    showModal(
      "Historical Turning Point (403 BCE)",
      "Three New States Emerge from the Partition of Jin",
      `With Zhou recognition of Han, Zhao, and Wei, old Spring and Autumn restraints weaken and ${game.stateName} fortifies its borders (+35 Frontier Combat Power).`,
      "'When the Way is lost, rites, music and military campaigns come from the feudal lords.'",
      citation
    );
  }
}

function triggerBattleOfMaling() {
  const citation = "Sima Qian, Shiji (Records of the Grand Historian), ch. 44, \"Hereditary House of Wei.\"";
  if (game.stateKey === "wei") {
    const popLoss = Math.floor(game.pop * 0.08);
    game.pop = Math.max(0, game.pop - popLoss);
    recordMajorEvent("Battle of Maling (341 BCE)", `Ambush inflicted heavy casualties on Wei's advancing army (-${popLoss} Population).`, citation);
    logEvent(`341 BCE Battle of Maling: Ambush hit Wei's army (-${popLoss} Population).`);
    showModal(
      "Major State Event (341 BCE — Wei)",
      "The Battle of Maling: Wei Ambushed",
      `Lured into a narrow defile at Maling, Wei's advancing army suffers heavy losses in a night ambush (-${popLoss} Population).`,
      "'Qi captured Wei's crown prince Shen and killed the general Juan.'",
      citation
    );
    checkPopulationDefeat();
  } else if (game.stateKey === "qi") {
    const qiCitation = "Sima Qian, Shiji (Records of the Grand Historian), ch. 65, \"Biographies of Sunzi and Wu Qi.\"";
    game.frontierBonus += 75;
    game.metal += 60;
    recordMajorEvent("Battle of Maling (341 BCE)", "Qi's ambush crushed Wei's army and broke Wei's Central Plain dominance (+75 Frontier Power, +60 Metal).", qiCitation);
    logEvent("341 BCE Battle of Maling: Qi's ambush triumphs over Wei (+75 Frontier Power, +60 Metal).");
    showModal(
      "Major State Event (341 BCE — Qi)",
      "The Battle of Maling: Qi's Victory Over Wei",
      `By counting dwindling hearth fires to trick Wei into overextending, Qi springs a decisive ambush at Maling (+75 Frontier Combat Power, +60 Metal).`,
      "'Ten thousand crossbows of Qi fired together, and the Wei army fell into chaos.'",
      qiCitation
    );
  } else {
    const altCitation = "Sun Tzu, The Art of War, ch. 6.";
    game.frontierBonus += 45;
    recordMajorEvent("Battle of Maling (341 BCE)", "Wei's defeat at Maling shifted power across the Warring States (+45 Frontier Power).", altCitation);
    logEvent("341 BCE Battle of Maling: Wei's setback shifts rival power (+45 Frontier Power).");
    showModal(
      "Historical Turning Point (341 BCE)",
      "The Battle of Maling Reshapes the Rivals",
      `Wei's defeat at Maling weakens its Central Plain dominance and opens room for rival powers (+45 Frontier Combat Power).`,
      "'An army avoids strength and strikes at weakness.'",
      altCitation
    );
  }
}

function triggerDiplomacyTurningPoint() {
  if (game.stateKey === "qin") {
    const citation = "Sima Qian, Shiji (Records of the Grand Historian), ch. 70, \"Biography of Zhang Yi.\"";
    game.wheatMult += 0.25;
    game.wheat += 180;
    recordMajorEvent("Zhang Yi's Diplomacy & Conquest of Shu (316 BCE)", "Zhang Yi's diplomacy and the conquest of Shu enriched Qin (+25% Wheat output, +180 Wheat).", citation);
    logEvent("Major Qin Event: Zhang Yi's diplomacy and the conquest of Shu strengthen Qin (+25% Wheat output)!");
    showModal(
      "Major State Event (Era III — Qin)",
      "Zhang Yi's Horizontal Alliance & the Conquest of Shu",
      "Zhang Yi works to split rival coalitions, and in 316 BCE Qin conquers Shu in the Sichuan basin, gaining rich new farmland (+25% Wheat output, +180 Wheat).",
      "'Once Shu belonged to Qin, Qin grew stronger and richer.'",
      citation
    );
  } else {
    const citation = "Sima Qian, Shiji (Records of the Grand Historian), ch. 69, \"Biography of Su Qin.\"";
    game.frontierBonus += 120;
    game.metal += 100;
    recordMajorEvent("Vertical Alliance (Hezong)", "Su Qin's alliance united states against Qin (+120 Frontier Power, +100 Metal).", citation);
    logEvent("Historical Turning Point: Su Qin's Vertical Alliance (Hezong) rallies resistance against Qin (+120 Frontier Power, +100 Metal)!");
    showModal(
      "Historical Turning Point (Era III)",
      "Su Qin's Vertical Alliance (Hezong) Against Qin",
      `Diplomat Su Qin organizes a north-south alliance to check Qin's eastward expansion (historians dispute the dating of his career) (+120 Frontier Combat Power, +100 Metal).`,
      "'Qin's troops did not dare look past Hangu Pass for fifteen years.'",
      citation
    );
  }
}

function triggerFallOfYing() {
  if (game.stateKey === "chu") {
    const citation = "Sima Qian, Shiji (Records of the Grand Historian), ch. 73, \"Biographies of Bai Qi and Wang Jian.\"";
    const woodLoss = Math.min(game.wood, Math.floor(game.wood * 0.14));
    const wheatLoss = Math.min(game.wheat, Math.floor(game.wheat * 0.14));
    game.wood -= woodLoss;
    game.wheat -= wheatLoss;
    recordMajorEvent("Capture of Ying (278 BCE — Chu)", `Chu's old capital Ying fell, straining southern reserves (-${wheatLoss} Wheat, -${woodLoss} Wood).`, citation);
    logEvent(`278 BCE Capture of Ying: Chu's historic capital fell (-${wheatLoss} Wheat, -${woodLoss} Wood).`);
    showModal(
      "Major State Crisis (278 BCE — Chu)",
      "Bai Qi Captures Chu's Capital of Ying",
      `Chu's historic capital Ying falls to Qin's advance, forcing Chu to relocate eastward and strain its supply base (-${wheatLoss} Wheat, -${woodLoss} Wood).`,
      "'The king of Chu fled Ying and moved east to Chen.'",
      citation
    );
  } else {
    const citation = "Sima Qian, Shiji (Records of the Grand Historian), ch. 73, \"Biographies of Bai Qi and Wang Jian.\"";
    game.frontierBonus += 60;
    recordMajorEvent("Capture of Ying (278 BCE)", "The fall of Chu's capital Ying marked sweeping territorial conquest (+60 Frontier Power).", citation);
    logEvent("278 BCE: Fall of Ying demonstrates large-scale territorial conquest (+60 Frontier Power).");
    showModal(
      "Historical Turning Point (278 BCE)",
      "The Capture of Ying & Shifting Southern Borders",
      `The fall of Chu's ancient capital Ying underscores how deep campaigns could topple long-standing capitals (+60 Frontier Combat Power).`,
      "'Qin made Ying into Nan Commandery.'",
      citation
    );
  }
}

function triggerChangpingCrisis() {
  const { stallThreshold } = getWheatThresholds();
  const wellSupplied = game.wheat >= stallThreshold * 1.4;
  const focusNote = game.stateKey === "zhao" ? " (Zhao's central front at Changping)" : "";

  if (wellSupplied) {
    const citation = "Sun Tzu, The Art of War, ch. 7.";
    const grainSpent = Math.floor(game.wheat * 0.20);
    game.wheat -= grainSpent;
    game.frontierBonus += 150;
    recordMajorEvent(`Battle of Changping (260 BCE)${focusNote}`, `Granary reserves sustained armies through prolonged attrition (-${grainSpent} Wheat, +150 Frontier Power).`, citation);
    logEvent(`260 BCE Changping Campaign: Deep granaries sustained your forces (-${grainSpent} Wheat, +150 Frontier Power)!`);
    showModal(
      "Major Turning Point (260 BCE)",
      `The Battle of Changping: Logistics Decide Victory${focusNote}`,
      `In a grinding stalemate where armies face starvation, ${game.stateName}'s grain reserves keep supply lines intact (-${grainSpent} Wheat, +150 Frontier Combat Power).`,
      "'An army without its baggage is lost; without food it is lost; without stores it is lost.'",
      citation
    );
  } else {
    const citation = "Sima Qian, Shiji (Records of the Grand Historian), ch. 73, \"Biographies of Bai Qi and Wang Jian.\"";
    const popLoss = Math.floor(game.pop * 0.16);
    game.pop = Math.max(0, game.pop - popLoss);
    recordMajorEvent(`Battle of Changping (260 BCE)${focusNote}`, `Supply shortages at Changping caused severe attrition (-${popLoss} Population).`, citation);
    logEvent(`260 BCE Changping Crisis: Low Wheat caused severe attrition (-${popLoss} Population)!`);
    showModal(
      "Major Turning Point (260 BCE)",
      `The Battle of Changping: Supply Lines Cut!${focusNote}`,
      `When supply lines fail at Changping, prolonged attrition devastates manpower (-${popLoss} Population).`,
      "'For forty-six days the Zhao soldiers had no food, and secretly killed and ate one another.'",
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
    const citation = "Sima Qian, Shiji (Records of the Grand Historian), ch. 69, \"Biography of Su Qin.\"";
    game.metal += 75;
    game.wheat += 120;
    recordMajorEvent("Era III Tech Shift", "Cast-iron plowshares & bronze trigger crossbows spread (+120 Wheat, +75 Metal).", citation);
    logEvent(`Entered ${ERAS[2].name}. Cast-iron plowshares and bronze trigger crossbows transform warfare.`);
    showModal(
      "Era III Tech Breakthrough",
      "Cast-Iron Plowshares & Mass-Produced Trigger Crossbows",
      "Cast-iron agricultural tools and bronze crossbow triggers reshape production and warfare (+120 Wheat, +75 Metal).",
      "'The strong bows and powerful crossbows of the world all come from Han.'",
      citation
    );
  } else if (newEra === 4) {
    const citation = "Sima Qian, Shiji (Records of the Grand Historian), ch. 6, \"Basic Annals of the First Emperor.\"";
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
      "'All under Heaven has suffered from unending war because there were lords and kings.'",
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
      "'The floodwaters ran wild and overflowed all under Heaven.'",
      "Mencius, Mengzi 3A4 (on the age of the sage king Yao)."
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
      "'Only three boards' height of the city wall remained above the water.'",
      "Sima Qian, Shiji (Records of the Grand Historian), ch. 43, \"Hereditary House of Zhao.\" (Siege of Jinyang, c. 455–453 BCE.)"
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
      "'In the lands of Chu and Yue, land is broad and people few; they eat rice and fish.'",
      "Sima Qian, Shiji (Records of the Grand Historian), ch. 129, \"Biographies of the Money-makers.\""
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
      evId === "southern_miasma"
        ? "'South of the Yangtze the land is low and damp, and men die young.'"
        : "'All under Heaven suffered an epidemic.'",
      evId === "southern_miasma"
        ? "Sima Qian, Shiji (Records of the Grand Historian), ch. 129, \"Biographies of the Money-makers.\""
        : "Sima Qian, Shiji (Records of the Grand Historian), ch. 6, \"Basic Annals of the First Emperor.\" (Entry for 243 BCE.)"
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
      evId === "early_frost"
        ? "'In the fourth month there was a freezing cold, and people died.'"
        : evId === "wei_siltation"
          ? "'If drought comes in the seventh and eighth months, the sprouts wither.'"
          : "'Locusts came from the east and covered the sky.'",
      evId === "early_frost"
        ? "Sima Qian, Shiji (Records of the Grand Historian), ch. 6, \"Basic Annals of the First Emperor.\" (Entry for 238 BCE.)"
        : evId === "wei_siltation"
          ? "Mencius, Mengzi 1A6."
          : "Sima Qian, Shiji (Records of the Grand Historian), ch. 6, \"Basic Annals of the First Emperor.\" (Entry for 243 BCE.)"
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
        "'King Wuling of Zhao defeated the Linhu and Loufan and built a long wall.'",
        "Sima Qian, Shiji (Records of the Grand Historian), ch. 110, \"Account of the Xiongnu.\""
      );
    } else {
      const popLoss = Math.floor(game.pop * Math.min(0.24, 0.06 * scale));
      game.pop = Math.max(0, game.pop - popLoss);
      logEvent(`${steppeName} plundered northern border settlements (-${popLoss} Population).`);
      showModal(
        "Northern Steppe Raid!",
        `${steppeName} Break Through the Northern Marches`,
        `${steppeName} (Power ${enemyPower.toLocaleString()}) countered your ${formatForm(game.formation)} (Effective Power ${result.playerEff.toLocaleString()}) (-${popLoss} Population).`,
        "'When it goes well they advance; when it does not, they retreat, with no shame in flight.'",
        "Sima Qian, Shiji (Records of the Grand Historian), ch. 110, \"Account of the Xiongnu.\""
      );
      checkPopulationDefeat();
    }
  } else {
    game.minorStats.raidsAndSteppe += 1;
    const neighborPool = (game.neighbors && game.neighbors.length > 0)
      ? game.neighbors.filter(n => !game.stateName.startsWith(n))
      : ["Zhao", "Wei", "Han", "Yan", "Qi", "Chu", "Qin"].filter(n => !game.stateName.startsWith(n));
    const rivalName = neighborPool[Math.floor(Math.random() * neighborPool.length)];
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
      logEvent(`Repelled neighboring ${rivalName} border raid! (+${lootWheat} Wheat, +${lootMetal} Metal).`);
      showModal(
        "Neighboring State Raid Repelled!",
        `${rivalName} Forces Turned Back at the Border`,
        `Neighboring ${rivalName} attacked using ${formatForm(enemyForm)} (Power ${enemyPower.toLocaleString()}${geoNote}) against your ${formatForm(game.formation)} (Effective Power ${result.playerEff.toLocaleString()}). Victory! You captured +${lootWheat} Wheat and +${lootMetal} Metal.`,
        "'Winning a hundred battles is not the best; subduing the enemy without fighting is.'",
        "Sun Tzu, The Art of War, ch. 3."
      );
    } else {
      const popPct = Math.min(0.25, 0.06 * scale);
      const popLoss = Math.floor(game.pop * popPct);
      game.pop = Math.max(0, game.pop - popLoss);
      logEvent(`Neighboring ${rivalName} border raid succeeded! Lost ${popLoss} Population.`);
      showModal(
        "Border Raid Defeat!",
        `Neighboring ${rivalName} Raids Your Border`,
        `Neighboring ${rivalName} struck with ${formatForm(enemyForm)} (Power ${enemyPower.toLocaleString()}${geoNote}) and countered your ${formatForm(game.formation)} (Effective Power ${result.playerEff.toLocaleString()}). You lost ${popLoss} Population.`,
        "'Know the enemy and know yourself, and in a hundred battles you will not be in danger.'",
        "Sun Tzu, The Art of War, ch. 3."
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
  const enemyPower = getManualRaidPower();
  const forms = ["chariot", "crossbow", "pike"];
  const enemyForm = forms[Math.floor(Math.random() * forms.length)];
  const result = resolveRPSBattle(getCombatPower(), game.formation, enemyPower, enemyForm);

  if (result.won) {
    const reward = getRaidRewardPreview();
    game.raidsWon += 1;
    game.manualRaidPower = getManualRaidPower();
    game.wheat += reward.wheat;
    game.wood += reward.wood;
    game.metal += reward.metal;
    logEvent(`Raid Victory! Looted +${reward.wheat} Wheat, +${reward.wood} Wood, +${reward.metal} Metal. Next raid power: ${game.manualRaidPower.toLocaleString()}.`);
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
    const citation = "Sima Qian, Shiji (Records of the Grand Historian), ch. 6, \"Basic Annals of the First Emperor.\"";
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
      "'Qin had now, for the first time, united all under Heaven.'",
      citation
    );
  } else {
    const citation = "Sun Tzu, The Art of War, ch. 1.";
    game.outcome = "defeat";
    game.outcomeReason = `${triggerIntro}Your ${formatForm(game.formation)} (Effective Power ${result.playerEff.toLocaleString()}) could not break ${bossName}'s ${formatForm(bossForm)} (Power ${bossPower.toLocaleString()}). Historical Takeaway: Warring States survival required pairing agricultural reserves with bureaucratic mobilization and tactical counters.`;
    recordMajorEvent(`Final Unification Battle vs. ${bossName}`, game.outcomeReason, citation);

    showModal(
      "DEFEAT — ABSORBED INTO THE EMPIRE",
      `${bossName} Overwhelms ${game.stateName}`,
      game.outcomeReason,
      "'War is a vital matter for the state, the ground of life and death.'",
      citation
    );
  }
}

// Short era-by-era recap; repeated events are counted instead of listed twice
function getEventRecap() {
  if (game.eventsFaced.length === 0) return "";
  const lines = ERAS.map(er => {
    const counts = {};
    game.eventsFaced.filter(ev => ev.era === er.num).forEach(ev => {
      counts[ev.title] = (counts[ev.title] || 0) + 1;
    });
    const items = Object.entries(counts).map(([title, n]) => (n > 1 ? `${title} (x${n})` : title));
    return items.length ? `Era ${er.num}: ${items.join("; ")}.` : "";
  }).filter(Boolean);
  return [`You faced ${game.eventsFaced.length} events:`, ...lines].join("\n");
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
  if (game.eventsFaced.length === 0) {
    eventList.innerHTML = `<li>No events were triggered before the campaign ended.</li>`;
  } else {
    game.eventsFaced.forEach(ev => {
      const li = document.createElement("li");
      li.innerHTML = `<strong>[${ev.time} • Era ${ev.era}] ${ev.title}:</strong> ${ev.body}<br/><span class="hint">Primary Source: ${ev.source}</span>`;
      eventList.appendChild(li);
    });
  }

  const takeaway = document.getElementById("summary-takeaway");
  takeaway.style.whiteSpace = "pre-line";
  takeaway.textContent = [
    game.outcomeReason ||
      `Ruling ${game.stateName} (${st.regionTag}) illustrates how geography, population sustainability, and shifting Warring States alliances shaped survival between 475 and 221 BCE.`,
    getEventRecap()
  ].filter(Boolean).join("\n\n");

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

  const manualRaidPower = getManualRaidPower();
  const rewardPreview = getRaidRewardPreview();
  document.getElementById("raid-info").textContent =
    `Raid Power: ${manualRaidPower.toLocaleString()} (+100/win) | Min Pop: ${minPopFloor} | Loot: +${rewardPreview.wheat}W, +${rewardPreview.wood}Wd, +${rewardPreview.metal}M | Won: ${game.raidsWon}`;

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
  if (game && citation) {
    game.eventsFaced.push({ era: game.era, time: formatSeconds(game.elapsedSeconds), title, body, source: citation });
  }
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


// =============================================================
//  mods/weapons.js · THE ARMORY
// =============================================================

// STEP 1 · Laser Rifle
export const armory = {
  name: "Laser Rifle",
  damage: 25,
  rpm: 850,
  magSize: 45,
  reason: "Balanced damage and firing speed for reliable combat.",
};

// DPS: 25 × 850 ÷ 60 = 354.17

// STEP 2 · Your own blaster
export const myBlaster = {
  name: "Patriot",
  base: "smg",
  damage: 20,
  rpm: 1000,
  magSize: 50,
  glow: "#ffffff",
  reason: "Fast firing SMG with balanced damage and ammunition.",
};

// DPS: 20 × 1000 ÷ 60 = 333.33

// STEP 3 · On-hit effect
// Every second hit on the same enemy triggers floating.


export function onHit(rival, shot, api) {
  if (rival.memory.patriotBonusUsed) {
    return;
  }

  rival.memory.patriotHits =
    (rival.memory.patriotHits || 0) + 1;

  if (rival.memory.patriotHits >= 2) {
    api.damage(rival, 30);
    api.say("BYE!", rival);

    rival.memory.patriotBonusUsed = true;
  }
}


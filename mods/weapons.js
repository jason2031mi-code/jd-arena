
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

const enemyHits = new WeakMap();

export function onHit(rival, shot, api, player) {
  if (!enemyHits.has(rival)) {
    enemyHits.set(rival, 0);
  }

  const hits = enemyHits.get(rival) + 1;
  enemyHits.set(rival, hits);

  if (hits >= 2) {
    enemyHits.set(rival, 0);

    api.float(rival, 5);
    api.say(rival, "bye");
  }
}


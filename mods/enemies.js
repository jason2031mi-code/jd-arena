
 // =============================================================
 //  mods/enemies.js · RIVALS & WAVES
 // =============================================================

export const rivals = [
  {
    id: "rookie",
    look: "irregular",
    health: 200,
    speed: 0.8,
    damage: 5,
    size: 1,
    tint: "#ff5533",
    sightRange: 30,
    attackRange: 15,
  },
];

// WAVES · groups of rivals that come one after another.
export const waves = [
  { rival: "rookie", count: 4, delay: 0 },
  { rival: "rookie", count: 6, delay: 5 },
  { rival: "rookie", count: 8, delay: 8 },
];

// Reason · at least 5 words.
export const reason =
  "Waves gradually increase enemy numbers to create a challenging battle.";


export function think(rival, player, api) {
  if (!rival.sees) {
    return;
  }

  if (player.aimingAt === rival) {
    api.dodge(rival);
    rival.memory.dodgeNext = true;
    return;
  }

  if (rival.memory.dodgeNext) {
    api.shoot(rival);
    rival.memory.dodgeNext = false;
  } else {
    api.moveToward(rival, player);
    rival.memory.dodgeNext = true;
  }
}


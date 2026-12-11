// priority: 10
// RAD 3 — L2Hostility Curated 8 Soft-Traits Registration (v3.2 — Forge 1.20.1 / KubeJS 6)
// Registers the 8 soft traits so they show in L2Hostility's trait list above the mob.
// The behaviour lives in server_scripts/l2hostility_soft_counters.js, which adds the trait to the mob's list.
// .color() takes a Minecraft text colour NAME (black, dark_blue, dark_green, dark_aqua, dark_red, dark_purple,
// gold, gray, dark_gray, blue, green, aqua, red, light_purple, yellow, white), not a hex number.

console.info('[RAD3 L2Soft] Loading Curated 8 Soft-Trait definitions (v3.2)...');

const RAD_SOFT_TRAITS = [
    // [id, colour, display name]
    ['flashfreeze', 'aqua', 'Flashfreeze'],      // melee chill ramp
    ['spines', 'dark_red', 'Spines'],            // capped thorns bleed
    ['skittish', 'green', 'Skittish'],           // ranged-hit strafe dash
    ['plated', 'gray', 'Plated'],                // armor above 50% HP
    ['cornered', 'red', 'Cornered'],             // enrage below 35% HP
    ['skirmisher', 'gold', 'Skirmisher'],        // disengage every 4th hit
    ['mirror_step', 'light_purple', 'Mirror Step'], // telegraphed delayed strike
    ['arcane_dampener', 'dark_purple', 'Arcane Dampener'] // rapid-cast weakness
];

try {
    StartupEvents.registry('l2hostility:trait', event => {
        RAD_SOFT_TRAITS.forEach(t => {
            event.create('rad_l2soft:' + t[0]).color(t[1]).displayName(t[2]);
        });
        console.info('[RAD3 L2Soft] Registered ' + RAD_SOFT_TRAITS.length + ' curated L2Hostility soft-traits.');
    });
} catch (err) {
    console.warn('[RAD3 L2Soft] L2Hostility trait registry hook unavailable; soft traits work but are not displayed: ' + err);
}

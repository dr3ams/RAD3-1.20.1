// priority: 10
// RAD 3 — L2Hostility Curated 8 Soft-Traits Registration (v3.2 — Forge 1.20.1 / KubeJS 6)
// Fixed: L2Hostility's TraitBuilder.color() expects a ChatFormatting enum name (0-21), not an RGB hex int.

console.info('[RAD3 L2Soft] Loading Curated 8 Soft-Trait definitions (v3.2)...');

    StartupEvents.registry('l2hostility:trait', event => {
        // 1. Flashfreeze (Melee Soft-Counter)
        event.create('rad_l2soft:flashfreeze');
        // 2. Spines (Melee Sustain/Burst Soft-Counter)
        event.create('rad_l2soft:spines');
        // 3. Skittish (Ranged Soft-Counter)
        event.create('rad_l2soft:skittish');
        // 4. Plated (Front-Loaded Armor Soft-Counter)
        event.create('rad_l2soft:plated');
        // 5. Cornered (Low-HP Berserk Soft-Counter)
        event.create('rad_l2soft:cornered');
        // 6. Skirmisher (Anti-Tunnel-Vision Soft-Counter)
        event.create('rad_l2soft:skirmisher');
        // 7. Mirror Step (Positioning / Telegraph Soft-Counter)
        event.create('rad_l2soft:mirror_step');
        // 8. Arcane Dampener (Caster Soft-Counter)
        event.create('rad_l2soft:arcane_dampener');

        console.info('[RAD3 L2Soft] Registered 8 curated L2Hostility soft-traits.');
    });

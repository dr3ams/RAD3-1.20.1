// kubejs/server_scripts/combospell_boss_loot.js
// Distributes all 13 Mythic rad_companion Combo Finisher gems across
// thematic RAD 3 bosses, dungeon structures, dimensions, and Raid chests.

function mythicComboGem(gemName) {
    return Item.of(
        'apotheosis:gem',
        `{affix_data:{rarity:"apotheosis:mythic"},gem:"rad_companion:combat/${gemName}"}`
    );
}

LootJS.modifiers((event) => {
    // =========================================================================
    // 1. THEMATIC BOSS DROPS (High-chance deterministic build hunting)
    // =========================================================================
    const BOSS_DROPS = [
        // Frostmaw & Maledictus -> Glacial Finisher
        { entity: 'mowziesmobs:frostmaw',                 gem: 'glacial_finisher',  chance: 0.50 },
        { entity: 'cataclysm:maledictus',                 gem: 'glacial_finisher',  chance: 0.30 },

        // Ignis & Nether Gauntlet -> Solar Flare
        { entity: 'cataclysm:ignis',                      gem: 'solar_flare',       chance: 0.50 },
        { entity: 'bosses_of_mass_destruction:gauntlet',  gem: 'solar_flare',       chance: 0.35 },

        // The Harbinger & Scylla -> Arcing Tempest
        { entity: 'cataclysm:the_harbinger',              gem: 'arcing_tempest',    chance: 0.45 },
        { entity: 'cataclysm:scylla',                     gem: 'arcing_tempest',    chance: 0.40 },

        // Ender Guardian & Night Lich -> Eldritch Echo
        { entity: 'cataclysm:ender_guardian',             gem: 'eldritch_echo',     chance: 0.45 },
        { entity: 'bosses_of_mass_destruction:lich',      gem: 'eldritch_echo',     chance: 0.35 },

        // Graveyard Lich -> Sanguine Tithe & Crimson Reaper
        { entity: 'graveyard:lich',                       gem: 'sanguine_tithe',    chance: 0.45 },
        { entity: 'graveyard:lich',                       gem: 'crimson_reaper',    chance: 0.35 },

        // Netherite Monstrosity & Ancient Remnant -> Seismic Fangs & Shattering Crater
        { entity: 'cataclysm:netherite_monstrosity',      gem: 'seismic_fangs',     chance: 0.45 },
        { entity: 'cataclysm:netherite_monstrosity',      gem: 'shattering_crater', chance: 0.35 },
        { entity: 'cataclysm:ancient_remnant',            gem: 'shattering_crater', chance: 0.45 },
        { entity: 'cataclysm:ancient_remnant',            gem: 'seismic_fangs',     chance: 0.30 },

        // Wilden Chimera & Scylla -> Gale Breaker
        { entity: 'ars_nouveau:wilden_boss',              gem: 'gale_breaker',      chance: 0.45 },
        { entity: 'cataclysm:scylla',                     gem: 'gale_breaker',      chance: 0.30 },

        // Obsidilith & Ender Guardian -> Gravity Well
        { entity: 'bosses_of_mass_destruction:obsidilith', gem: 'gravity_well',     chance: 0.50 },
        { entity: 'cataclysm:ender_guardian',             gem: 'gravity_well',      chance: 0.30 },

        // Void Blossom & Forgotten Guardian -> Venomous Blight
        { entity: 'bosses_of_mass_destruction:void_blossom', gem: 'venomous_blight', chance: 0.50 },
        { entity: 'undergarden:forgotten_guardian',       gem: 'venomous_blight',   chance: 0.40 },

        // The Leviathan & Night Lich -> Soul Tether
        { entity: 'cataclysm:the_leviathan',              gem: 'soul_tether',       chance: 0.45 },
        { entity: 'bosses_of_mass_destruction:lich',      gem: 'soul_tether',       chance: 0.30 },

        // Maledictus & The Leviathan -> Phantom Step & Crimson Reaper
        { entity: 'cataclysm:maledictus',                 gem: 'phantom_step',      chance: 0.40 },
        { entity: 'cataclysm:maledictus',                 gem: 'crimson_reaper',    chance: 0.25 },
        { entity: 'cataclysm:the_leviathan',              gem: 'phantom_step',      chance: 0.30 }
    ];

    BOSS_DROPS.forEach(entry => {
        event.addEntityLootModifier(entry.entity)
            .killedByPlayer()
            .addLoot(
                LootEntry.of(mythicComboGem(entry.gem))
                    .when(c => c.randomChance(entry.chance))
            );
    });

    // =========================================================================
    // 2. THEMATIC STRUCTURE CHEST DROPS
    // =========================================================================
    // Graveyard Structures -> Crimson Reaper / Sanguine Tithe
    event.addLootTypeModifier(LootType.CHEST)
        .anyStructure(['graveyard:crypt', 'graveyard:lich_prison'], false)
        .addAlternativesLoot(
            LootEntry.of(mythicComboGem('crimson_reaper')).when(c => c.randomChance(0.08)),
            LootEntry.of(mythicComboGem('sanguine_tithe')).when(c => c.randomChance(0.10))
        );

    // Cold Fortresses -> Glacial Finisher
    event.addLootTypeModifier(LootType.CHEST)
        .anyStructure(['nova_structures:stray_fort'], false)
        .addLoot(
            LootEntry.of(mythicComboGem('glacial_finisher')).when(c => c.randomChance(0.10))
        );

    // Foundry & Scorched Mines -> Solar Flare / Shattering Crater
    event.addLootTypeModifier(LootType.CHEST)
        .anyStructure(['dungeons_arise:foundry', 'dungeons_arise:scorched_mines'], false)
        .addAlternativesLoot(
            LootEntry.of(mythicComboGem('solar_flare')).when(c => c.randomChance(0.08)),
            LootEntry.of(mythicComboGem('shattering_crater')).when(c => c.randomChance(0.08))
        );

    // Plague Asylum -> Venomous Blight
    event.addLootTypeModifier(LootType.CHEST)
        .anyStructure(['dungeons_arise:plague_asylum'], false)
        .addLoot(
            LootEntry.of(mythicComboGem('venomous_blight')).when(c => c.randomChance(0.10))
        );

    // Undead Crypts -> Soul Tether / Phantom Step
    event.addLootTypeModifier(LootType.CHEST)
        .anyStructure(['nova_structures:undead_crypt', 'nova_structures:creeping_crypt'], false)
        .addAlternativesLoot(
            LootEntry.of(mythicComboGem('soul_tether')).when(c => c.randomChance(0.08)),
            LootEntry.of(mythicComboGem('phantom_step')).when(c => c.randomChance(0.08))
        );

    // Wrought Chamber -> Seismic Fangs
    event.addLootTypeModifier(LootType.CHEST)
        .anyStructure(['mowziesmobs:wrought_chamber'], false)
        .addLoot(
            LootEntry.of(mythicComboGem('seismic_fangs')).when(c => c.randomChance(0.15))
        );

    // =========================================================================
    // 3. DIMENSIONAL CHEST DROPS (Undergarden, Aether, End, Raid Dungeon)
    // =========================================================================
    // Undergarden -> Venomous Blight
    event.addLootTypeModifier(LootType.CHEST)
        .anyDimension('undergarden:undergarden')
        .addLoot(
            LootEntry.of(mythicComboGem('venomous_blight')).when(c => c.randomChance(0.06))
        );

    // The Aether -> Gale Breaker / Arcing Tempest
    event.addLootTypeModifier(LootType.CHEST)
        .anyDimension('aether:the_aether')
        .addAlternativesLoot(
            LootEntry.of(mythicComboGem('gale_breaker')).when(c => c.randomChance(0.05)),
            LootEntry.of(mythicComboGem('arcing_tempest')).when(c => c.randomChance(0.05))
        );

    // The End -> Gravity Well / Eldritch Echo
    event.addLootTypeModifier(LootType.CHEST)
        .anyDimension('minecraft:the_end')
        .addAlternativesLoot(
            LootEntry.of(mythicComboGem('gravity_well')).when(c => c.randomChance(0.06)),
            LootEntry.of(mythicComboGem('eldritch_echo')).when(c => c.randomChance(0.06))
        );

});

// priority: 0

console.info('New recipes script is loading...');

const removals = [
    'minecraft:reinforced_deepslate',
    'gag:time_sand_pouch',
    'gag:escape_rope',
    'gag:hearthstone',
    'gag:sacred_salt',
    'gag:sacred_salve',
    'gag:sacred_balm',

    'minecraft:chainmail_helmet',
    'minecraft:chainmail_boots',
    'minecraft:chainmail_leggings',
    'minecraft:chainmail_chestplate',

    'lrdynamicdungeon:dungeon_pass',

    //  "sophisticatedbackpacks:stack_upgrade_starter_tier",
    //  "sophisticatedbackpacks:stack_upgrade_tier_1",
    //  "sophisticatedbackpacks:stack_upgrade_tier_2",
    //  "sophisticatedbackpacks:stack_upgrade_tier_3",
    //  "sophisticatedbackpacks:stack_upgrade_tier_4",
    //  "sophisticatedbackpacks:backpack",
    //  "sophisticatedbackpacks:copper_backpack",
    //  "sophisticatedbackpacks:iron_backpack",
    //  "sophisticatedbackpacks:gold_backpack",
    //  "sophisticatedbackpacks:diamond_backpack",
    'sophisticatedbackpacks:crafting_upgrade',
    'sophisticatedstorage:crafting_upgrade',
    'sophisticatedbackpacks:battery_upgrade',
    'sophisticatedbackpacks:magnet_upgrade',
    'sophisticatedstorage:magnet_upgrade',
    'ars_nouveau:source_berry_pie',
    'ars_nouveau:glyph_animate_block',
    'ars_nouveau:creative_spell_book',
    'ars_nouveau:whirlisprig_charm',
    'ars_nouveau:rune',
    'ars_nouveau:portal',
    'ars_nouveau:magic_fire',
    'ars_nouveau:enchanters_sword',
    'ars_nouveau:ritual_awakening',
    'ars_nouveau:ritual_disintegration',
    'ars_nouveau:ritual_containment',
    'ars_nouveau:ritual_flowering',
    'ars_nouveau:novice_spell_book',
    'starbunclemania:star_battery',
    'starbunclemania:star_sword',
    'ars_creo:starbuncle_wheel',
    'tomeofblood:novice_tome_of_blood',
    'tomeofblood:apprentice_tome_of_blood',
    'tomeofblood:archmage_tome_of_blood',
    'bloodmagic:daggerofsacrifice',
    'ars_instrumentum:fake_wilden_tribute',
    'l2complements:eternal_anvil',
    'l2hostility:flaming_thorn',
    'l2hostility:book_of_omniscience',
    'l2hostility:ring_of_divinity',
    'ars_trinkets:essence_lotus_3',
    'ars_trinkets:essence_lotus_4',
    'ars_trinkets:essence_lotus_5',
    'ars_trinkets:essence_lotus_6',
    'ars_trinkets:essence_lotus_7',
    'ars_trinkets:essence_lotus_8',
    'ars_trinkets:essence_lotus_9',
    'ars_trinkets:essence_lotus_10',
    'ars_trinkets:mana_stone_3',
    'ars_trinkets:mana_stone_4',
    'ars_trinkets:mana_stone_5',
    'ars_trinkets:mana_stone_5',
    'ars_trinkets:mana_stone_6',
    'ars_trinkets:mana_stone_7',
    'ars_trinkets:mana_stone_8',
    'ars_trinkets:mana_stone_9',
    'ars_trinkets:mana_stone_10',
    'ars_trinkets:monocle_1',
    'ars_trinkets:monocle_2',
    'ars_trinkets:monocle_3',
    'ars_trinkets:monocle_4',
    'ars_trinkets:monocle_5',
    'ars_trinkets:monocle_6',
    'ars_trinkets:monocle_7',
    'ars_trinkets:monocle_8',
    'ars_trinkets:monocle_9',
    'ars_trinkets:monocle_10',
    'ars_trinkets:eternal_rune',
    'ars_trinkets:life_rune_greater',
    'ars_trinkets:death_rune_greater',
    'ars_trinkets:warrior_rune_greater',
    'ars_trinkets:mage_rune_greater',
    'ars_trinkets:life_rune',
    'ars_trinkets:death_rune',
    'ars_trinkets:warrior_rune',
    'ars_trinkets:mage_rune',
    'ars_trinkets:life_rune_lesser',
    'ars_trinkets:death_rune_lesser',
    'ars_trinkets:warrior_rune_lesser',
    'ars_trinkets:mage_rune_lesser',
    'ars_trinkets:glyph_aura',
    'ars_trinkets:glyph_soul_inspector',
    'ars_trinkets:glyph_devour_soul',
    'ars_trinkets:mana_core_1',
    'ars_trinkets:mana_core_2',
    'ars_trinkets:mana_core_3',
    'ars_trinkets:mana_core_4',
    'ars_trinkets:mana_core_5',
    'ars_trinkets:mana_core_6',
    'ars_trinkets:mana_core_7',
    'ars_trinkets:mana_core_8',
    'ars_trinkets:copper_essence',
    'ars_trinkets:iron_essence',
    'ars_trinkets:silver_essence',
    'ars_trinkets:gold_essence',
    'ars_trinkets:crystal_essence',
    'ars_trinkets:green_essence',
    'ars_trinkets:red_essence',
    'ars_trinkets:white_essence',
    'ars_trinkets:yellow_essence',
    'ars_trinkets:purple_essence',
    'nameless_trinkets:ethereal_wings',
    'nameless_trinkets:fragile_cloud',
    'nameless_trinkets:missing_page',
    'nameless_trinkets:reverse_card',
    'nameless_trinkets:experience_battery',
    'nameless_trinkets:broken_ankh',
    'nameless_trinkets:experience_magnet',
    'nameless_trinkets:broken_magnet',
    //  "nameless_trinkets:super_magnet",
    'nameless_trinkets:what_magnet',
    'nameless_trinkets:callus',
    'nameless_trinkets:speed_force',
    'nameless_trinkets:vampire_blood',
    'nameless_trinkets:lucky_rock',
    'nameless_trinkets:puffer_fish_liver',
    'nameless_trinkets:rage_mind',
    'nameless_trinkets:tick',
    'nameless_trinkets:blindfold',
    'nameless_trinkets:explosion_proof_jacket',
    'nameless_trinkets:cracked_crown',
    'nameless_trinkets:gods_crown',
    'nameless_trinkets:ghast_eye',
    'nameless_trinkets:wooden_stick',
    'nameless_trinkets:blaze_nucleus',
    'nameless_trinkets:ice_cube',
    'nameless_trinkets:sigil_of_baphomet',
    'nameless_trinkets:creeper_sense',
    'nameless_trinkets:fertilizer',
    'nameless_trinkets:tear_of_the_sea',
    'nameless_trinkets:amphibious_hands',
    'nameless_trinkets:gills',
    //  "nameless_trinkets:true_heart_of_the_sea",
    'nameless_trinkets:moon_stone',
    'nameless_trinkets:sleeping_pills',
    'nameless_trinkets:spider_legs',
    'nameless_trinkets:reforger',
    'nameless_trinkets:electric_paddle',
    'nameless_trinkets:fractured_nullstone',
    'nameless_trinkets:miners_soul',
    'nameless_trinkets:pocket_lightning_rod',
    'nameless_trinkets:scarab_amulet',
    'nameless_trinkets:fate_emerald',
    'nameless_trinkets:light_gloves',
    'nameless_trinkets:dragons_eye',
    'nameless_trinkets:four_leaf_clover',
    'nameless_trinkets:nelumbo',
    'nameless_trinkets:dark_nelumbo',
    'nameless_trinkets:dubious_dust',
    'nameless_trinkets:ultimate_dust',
    'nameless_trinkets:glowing_dust',
    'toms_storage:ts.open_crate',
    'toms_storage:ts.inventory_proxy',
    'toms_storage:ts.wireless_terminal',
    'toms_storage:ts.adv_wireless_terminal',
    'toms_storage:ts.trim',
    'toms_storage:ts.level_emitter',
    'toms_storage:ts.adv_wireless_terminal',
    'toms_storage:ts.inventory_connector',
    'toms_storage:ts.inventory_cable',
    'toms_storage:ts.inventory_cable_connector',
    'toms_storage:ts.inventory_hopper_basic',
    'toms_storage:ts.storage_terminal',
    'toms_storage:ts.crafting_terminal',
    'skilltree:copper_ring',
    'skilltree:iron_ring',
    'skilltree:golden_ring',
    'celestial_artifacts:flight_ring',
    'celestial_artifacts:gold_ring',
    'celestial_artifacts:amethyst_ring',
    'celestial_artifacts:diamond_ring',
    'celestial_artifacts:netherite_ring',
    'celestial_artifacts:ring_of_life',
    'celestial_artifacts:knight_shelter',
    'celestial_artifacts:angel_heart',
    'celestial_artifacts:angel_pearl',
    'celestial_artifacts:holy_talisman',
    'celestial_artifacts:holy_sword',
    'celestial_artifacts:bearing_stamen',
    'celestial_artifacts:greedy_heart',
    'celestial_artifacts:deers_mercy_amulet',
    'celestial_artifacts:deer_inscribed_amulet',
    'mining_dimension:teleporter',
    'apotheotic_additions:sacrificial_shelf',
    'apotheotic_additions:wavebinders_shelf',
    'apotheotic_additions:void_shelf',
    'apotheotic_additions:terra_shelf',
    'regions_unexplored:raw_redstone_block',
    'regions_unexplored:ash',
    'levelhearts:heart_piece',
    'levelhearts:heart_container',
    'dimdungeons:item_portal_key',
    'dimdungeons:item_blank_build_key',
    'naturesaura:rf_converter',
    'aether_redux:veridium_lantern',
    'supplementaries:altimeter',
    'dawnoftimebuilder:cobbled_limestone',
    'dawnoftimebuilder:acacia_planks_plate',
    'dawnoftimebuilder:bamboo_planks_plate',
    'dawnoftimebuilder:birch_planks_plate',
    'dawnoftimebuilder:cherry_planks_plate',
    'dawnoftimebuilder:dark_oak_planks_plate',
    'dawnoftimebuilder:jungle_planks_plate',
    'dawnoftimebuilder:mangrove_planks_plate',
    'dawnoftimebuilder:oak_planks_plate',
    'dawnoftimebuilder:warped_planks_plate',
    'dawnoftimebuilder:crimson_planks_plate',
    'dawnoftimebuilder:stone_plate',
    'dawnoftimebuilder:stone_bricks_plate',
    'dawnoftimebuilder:cobblestone_plate',
    'dawnoftimebuilder:sandstone_plate',
    'dawnoftimebuilder:cut_sandstone_plate',
    'dawnoftimebuilder:smooth_sandstone_plate',
    'betterarcheology:bomb',
    'cookingforblockheads:heating_unit',
    'fantasy_armor:moon_crystal',
];

ServerEvents.recipes((event) => {
    // Change recipes here
    removals.forEach((element) => {
        event.remove({ output: element });
    });

    event.remove({ id: 'sophisticatedbackpacks:advanced_magnet_upgrade' });
    event.remove({ id: 'sophisticatedstorage:advanced_magnet_upgrade' });

    // shapeless recipes
    event.shapeless('kubejs:stable_battery', ['kubejs:unstable_battery', 'embers:copper_plate', 'minecraft:redstone']);
    event.shaped('kubejs:battery_charger', [' C', 'KR', ' I'], {
        C: 'embers:copper_plate',
        K: 'supplementaries:crank',
        R: 'minecraft:repeater',
        I: 'embers:iron_plate',
    });
    event.shaped('kubejs:automatic_battery', [' I ', 'SSS', ' C '], {
        I: 'embers:iron_plate',
        S: { type: 'forge:partial_nbt', item: 'kubejs:stable_battery', nbt: '{Damage:0}' },
        C: 'minecraft:comparator',
    });
    event.shaped('kubejs:stormsurge_battery', ['P', 'B', 'E'], {
        P: 'celestial_artifacts:copper_reinforce_plate',
        B: 'kubejs:stable_battery',
        E: 'celestial_core:ocean_essence',
    });
    event.shaped('kubejs:capacitor_heart', ['T', 'B', 'P'], {
        T: 'l2complements:eternal_upgrade_smithing_template',
        B: 'kubejs:stable_battery',
        P: 'shieldinghealth:power_token',
    });
    event.shapeless('sophisticatedbackpacks:crafting_upgrade', [
        'minecraft:crafting_table',
        'sophisticatedbackpacks:upgrade_base',
    ]);
    event.shapeless('sophisticatedstorage:crafting_upgrade', [
        'minecraft:crafting_table',
        'sophisticatedstorage:upgrade_base',
    ]);

    event.replaceInput(
        { output: 'sophisticatedbackpacks:stack_upgrade_tier_1' },
        '#forge:storage_blocks/iron',
        'aether_redux:refined_sentrite_block'
    );
    event.replaceInput(
        { output: 'sophisticatedbackpacks:stack_upgrade_starter_tier_to_tier_1_conversion' },
        '#forge:storage_blocks/iron',
        'aether_redux:refined_sentrite_block'
    );
    event.replaceInput(
        { output: 'sophisticatedbackpacks:stack_upgrade_tier_2' },
        '#forge:storage_blocks/gold',
        'undergarden:cloggrum_block'
    );
    event.replaceInput(
        { output: 'sophisticatedbackpacks:stack_upgrade_starter_tier_to_tier_2_conversion' },
        '#forge:storage_blocks/gold',
        'undergarden:cloggrum_block'
    );
    event.replaceInput(
        { output: 'sophisticatedbackpacks:stack_upgrade_tier_1_to_tier_2_conversion' },
        '#forge:storage_blocks/gold',
        'undergarden:cloggrum_block'
    );
    event.replaceInput(
        { output: 'sophisticatedbackpacks:stack_upgrade_tier_3' },
        '#forge:storage_blocks/diamond',
        'cataclysm:void_stone'
    );
    event.replaceInput(
        { output: 'sophisticatedbackpacks:stack_upgrade_starter_tier_to_tier_3_conversion' },
        '#forge:storage_blocks/diamond',
        'cataclysm:void_stone'
    );
    event.replaceInput(
        { output: 'sophisticatedbackpacks:stack_upgrade_tier_1_to_tier_3_conversion' },
        '#forge:storage_blocks/diamond',
        'cataclysm:void_stone'
    );
    event.replaceInput(
        { output: 'sophisticatedbackpacks:stack_upgrade_tier_2_to_tier_3_conversion' },
        '#forge:storage_blocks/diamond',
        'cataclysm:void_stone'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_2' },
        '#forge:storage_blocks/iron',
        'aether_redux:refined_sentrite_block'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_1_to_tier_2_conversion' },
        '#forge:storage_blocks/iron',
        'aether_redux:refined_sentrite_block'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_1_plus_to_tier_2_conversion' },
        '#forge:storage_blocks/iron',
        'aether_redux:refined_sentrite_block'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_3' },
        '#forge:storage_blocks/gold',
        'undergarden:cloggrum_block'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_1_to_tier_3_conversion' },
        '#forge:storage_blocks/gold',
        'undergarden:cloggrum_block'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_1_plus_to_tier_3_conversion' },
        '#forge:storage_blocks/gold',
        'undergarden:cloggrum_block'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_2_to_tier_3_conversion' },
        '#forge:storage_blocks/gold',
        'undergarden:cloggrum_block'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_4' },
        '#forge:storage_blocks/diamond',
        'cataclysm:void_stone'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_1_to_tier_4_conversion' },
        '#forge:storage_blocks/diamond',
        'cataclysm:void_stone'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_1_plus_to_tier_4_conversion' },
        '#forge:storage_blocks/diamond',
        'cataclysm:void_stone'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_2_to_tier_4_conversion' },
        '#forge:storage_blocks/diamond',
        'cataclysm:void_stone'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_3_to_tier_4_conversion' },
        '#forge:storage_blocks/diamond',
        'cataclysm:void_stone'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_2' },
        '#forge:ingots/iron',
        'aether_redux:refined_sentrite'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_1_to_tier_2_conversion' },
        '#forge:ingots/iron',
        'aether_redux:refined_sentrite'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_1_plus_to_tier_2_conversion' },
        '#forge:ingots/iron',
        'aether_redux:refined_sentrite'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_3' },
        '#forge:ingots/gold',
        'undergarden:cloggrum_ingot'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_1_to_tier_3_conversion' },
        '#forge:ingots/gold',
        'undergarden:cloggrum_ingot'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_1_plus_to_tier_3_conversion' },
        '#forge:ingots/gold',
        'undergarden:cloggrum_ingot'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_2_to_tier_3_conversion' },
        '#forge:ingots/gold',
        'undergarden:cloggrum_ingot'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_4' },
        '#forge:gems/diamond',
        'cataclysm:void_infused_end_stone_bricks'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_1_to_tier_4_conversion' },
        '#forge:gems/diamond',
        'cataclysm:void_infused_end_stone_bricks'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_1_plus_to_tier_4_conversion' },
        '#forge:gems/diamond',
        'cataclysm:void_infused_end_stone_bricks'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_2_to_tier_4_conversion' },
        '#forge:gems/diamond',
        'cataclysm:void_infused_end_stone_bricks'
    );
    event.replaceInput(
        { output: 'sophisticatedstorage:stack_upgrade_tier_3_to_tier_4_conversion' },
        '#forge:gems/diamond',
        'cataclysm:void_infused_end_stone_bricks'
    );

    event.replaceInput(
        { output: 'sophisticatedbackpacks:everlasting_upgrade' },
        'minecraft:nether_star',
        'l2complements:eternium_ingot'
    );
    event.replaceInput(
        { output: 'sophisticatedbackpacks:inception_upgrade' },
        'minecraft:nether_star',
        'l2hostility:miracle_ingot'
    );
    event.replaceInput(
        { output: 'sophisticatedbackpacks:anvil_upgrade' },
        'minecraft:diamond',
        'hmag:multiplex_reinforcing_chain'
    );
    event.replaceInput(
        { output: 'sophisticatedbackpacks:xp_pump_upgrade' },
        'minecraft:ender_eye',
        'spelunkery:carved_nephrite'
    );
    event.replaceInput(
        { output: 'sophisticatedbackpacks:xp_pump_upgrade' },
        'minecraft:redstone',
        'spelunkery:cinnabar'
    );
    event.shapeless('sophisticatedbackpacks:magnet_upgrade', [
        'sophisticatedbackpacks:pickup_upgrade',
        'spelunkery:item_magnet',
    ]);
    event.shapeless('sophisticatedbackpacks:advanced_magnet_upgrade', [
        'sophisticatedbackpacks:advanced_pickup_upgrade',
        'spelunkery:item_magnet',
    ]);
    event.shapeless('sophisticatedstorage:magnet_upgrade', [
        'sophisticatedstorage:pickup_upgrade',
        'spelunkery:item_magnet',
    ]);
    event.shapeless('sophisticatedstorage:advanced_magnet_upgrade', [
        'sophisticatedstorage:advanced_pickup_upgrade',
        'spelunkery:item_magnet',
    ]);

    event.replaceInput({ output: 'l2hostility:ring_of_life' }, 'l2hostility:undying', 'l2hostility:protection');
    event.replaceInput(
        { output: 'apotheosis:inert_trident' },
        'minecraft:heart_of_the_sea',
        'aquaculture:neptunium_ingot'
    );
    event.replaceInput(
        { output: 'celestial_artifacts:life_bracelet' },
        'minecraft:ghast_tear',
        'celestial_core:heart_fragment'
    );
    event.replaceInput(
        { output: 'celestial_artifacts:freeze_ring' },
        'celestial_artifacts:diamond_ring',
        'aether:ice_ring'
    );
    event.replaceInput(
        { output: 'celestial_artifacts:nether_fire' },
        'celestial_artifacts:netherite_ring',
        'minecraft:netherite_ingot'
    );
    event.replaceInput(
        { output: 'celestial_artifacts:yellow_duck' },
        'celestial_artifacts:life_etching',
        'l2complements:life_essence'
    );
    event.replaceInput(
        { output: 'celestial_artifacts:amethyst_reinforce_plate' },
        'celestial_artifacts:nebula_cube',
        'hmag:reinforcing_chain'
    );
    event.replaceInput(
        { output: 'l2complements:diffusion_wand' },
        'l2complements:storm_core',
        'hmag:fortune_crystal_plus'
    );
    event.replaceInput({ output: 'l2complements:sculkium_ingot' }, 'minecraft:copper_ingot', 'embers:silver_ingot');
    event.replaceInput(
        { output: 'nameless_trinkets:true_heart_of_the_sea' },
        'nameless_trinkets:ultimate_dust',
        'celestial_artifacts:guardian_eye'
    );
    event.replaceInput(
        { output: 'nameless_trinkets:super_magnet' },
        'nameless_trinkets:glowing_dust',
        'spelunkery:raw_magnetite'
    );
    event.replaceInput({ output: 'bloodmagic:experiencebook' }, 'minecraft:gold_ingot', 'spelunkery:carved_nephrite');
    event.replaceInput({ output: 'xpbook:xp_tome' }, 'minecraft:ender_pearl', 'spelunkery:carved_nephrite');
    event.replaceInput({ output: 'bonfires:estus_shard' }, 'minecraft:diamond', 'minecraft:emerald');
    event.replaceInput({ output: 'regions_unexplored:ash' }, 'minecraft:gunpowder', '#forge:ash');
    event.replaceInput(
        { output: 'bosses_of_mass_destruction:brimstone_nectar' },
        'minecraft:netherite_scrap',
        'minecraft:honey_bottle'
    );
    event.replaceInput({ output: 'minecraft:crying_obsidian' }, 'minecraft:ghast_tear', 'hmag:ender_plasm');
    event.replaceInput(
        { output: 'l2hostility:charm_of_looting_2' },
        'minecraft:dragon_breath',
        'hmag:lightning_particle'
    );
    event.replaceInput({ output: 'minecraft:ancient_debris' }, 'minecraft:nether_star', 'kubejs:great_soul');
    event.replaceInput({ output: 'ars_artillery:tier_3_upgrade' }, 'minecraft:nether_star', 'kubejs:great_soul');
    event.replaceInput({ output: 'apotheosis:augmenting_table' }, 'minecraft:nether_star', 'kubejs:great_soul');
    event.replaceInput({ output: 'l2complements:piglin_rune' }, 'minecraft:nether_star', 'kubejs:great_soul');
    event.replaceInput({ output: 'l2hostility:hostility_spawner' }, 'minecraft:nether_star', 'kubejs:great_soul');
    event.replaceInput({ output: 'l2hostility:curse_of_pride' }, 'l2hostility:protection', 'kubejs:great_soul');
    event.replaceInput({ output: 'l2hostility:curse_of_wrath' }, 'l2hostility:reprint', 'kubejs:great_soul');
    event.replaceInput({ output: 'l2hostility:curse_of_wrath' }, 'l2hostility:reflect', 'l2hostility:reprint');
    event.replaceInput({ output: 'hmag:greedy_crystal_plus' }, 'minecraft:nether_star', 'kubejs:great_soul');
    event.replaceInput({ output: 'hmag:fortune_crystal_plus' }, 'minecraft:nether_star', 'kubejs:great_soul');
    event.replaceInput({ output: 'spelunkery:rope_ladder' }, 'spelunkery:tangle_roots', '#supplementaries:ropes');
    event.replaceInput({ output: 'ftbquests:screen_1' }, 'minecraft:stone', 'aether_redux:refined_sentrite');

    event.shaped('minecraft:saddle', [' L ', 'LIL'], {
        L: '#forge:leather',
        I: 'minecraft:iron_ingot',
    });
    event.shaped('minecraft:saddle', [' L ', 'LIL'], {
        L: '#forge:leather',
        I: 'undergarden:cloggrum_ingot',
    });
    event.shaped('minecraft:saddle', [' L ', 'LIL'], {
        L: '#forge:leather',
        I: 'aether_redux:refined_sentrite',
    });
    event.shaped('minecraft:bundle', ['S', 'L'], {
        L: '#forge:leather',
        S: '#forge:string',
    });
    event.shaped('minecraft:cauldron', ['I I', 'I I', 'III'], {
        I: 'aether_redux:refined_sentrite',
    });
    event.shaped('minecraft:hopper', ['I I', 'ICI', ' I '], {
        I: 'aether_redux:refined_sentrite',
        C: '#forge:chests/wooden',
    });
    event.shaped('minecraft:hopper', ['ICI', 'ICI', ' I '], {
        I: 'aether_redux:refined_sentrite',
        C: '#minecraft:logs',
    });
    event.shaped('toms_storage:ts.inventory_connector', ['ISI', 'CGC', 'ISI'], {
        I: 'aether_redux:refined_sentrite',
        S: 'aether_redux:sentry_chip',
        C: '#forge:chests/wooden',
        G: 'aether_redux:gravitite_ingot',
    });
    event.shaped(Item.of('toms_storage:ts.inventory_cable', 4), ['ICI'], {
        I: 'aether_redux:refined_sentrite',
        C: '#forge:chests/wooden',
    });
    event.shaped('toms_storage:ts.inventory_cable_connector', [' QI', 'ACS', ' QI'], {
        I: 'aether_redux:refined_sentrite',
        S: 'aether_redux:sentry_chip',
        C: '#forge:chests/wooden',
        A: 'toms_storage:ts.inventory_cable',
        Q: 'minecraft:quartz',
    });
    event.shaped('toms_storage:ts.inventory_hopper_basic', ['IAI', ' H '], {
        I: 'aether_redux:refined_sentrite',
        A: 'toms_storage:ts.inventory_cable',
        H: 'minecraft:hopper',
    });
    event.shaped('toms_storage:ts.storage_terminal', ['ISI', 'CGA', 'ISI'], {
        I: 'aether_redux:refined_sentrite',
        S: 'aether_redux:sentry_chip',
        C: '#forge:chests/wooden',
        G: 'minecraft:glowstone',
        A: '#forge:glass',
    });
    event.shaped('toms_storage:ts.crafting_terminal', ['CAC', 'ATA', 'CAC'], {
        C: 'minecraft:crafting_table',
        A: 'aether:golden_amber',
        T: 'toms_storage:ts.storage_terminal',
    });
    event.shaped('celestial_artifacts:bearing_stamen', ['EBE', 'PFP', 'SNS'], {
        E: 'l2complements:life_essence',
        B: 'minecraft:spore_blossom',
        F: 'bosses_of_mass_destruction:crystal_fruit',
        P: 'hmag:mysterious_petal',
        S: 'farmersdelight:rich_soil',
        N: 'hmag:cubic_nucleus',
    });
    event.shaped('celestial_artifacts:knight_shelter', ['FHF', 'GSG', 'TGT'], {
        F: 'celestial_core:midnight_fragment',
        H: 'mowziesmobs:wrought_helmet',
        S: 'hmag:ancient_shield',
        G: 'l2complements:totemic_gold_ingot',
        T: 'l2hostility:tank',
    });
    event.shaped('celestial_artifacts:angel_heart', ['GGG', 'WSW', 'TDR'], {
        G: 'l2complements:totemic_gold_ingot',
        T: 'l2hostility:protection',
        D: 'l2hostility:dispell',
        R: 'l2hostility:regenerate',
        W: 'celestial_core:soaring_wings',
        S: 'celestial_core:pure_nether_star',
    });
    event.shaped('celestial_artifacts:angel_pearl', ['GGG', 'WPW', 'RSK'], {
        G: 'l2complements:totemic_gold_ingot',
        P: 'hmag:endless_pearl',
        R: 'l2hostility:growth',
        K: 'l2hostility:killer_aura',
        W: 'celestial_core:soaring_wings',
        S: 'celestial_core:pure_nether_star',
    });
    event.shaped('celestial_artifacts:holy_talisman', ['CNC', 'WSW', 'PTP'], {
        T: 'minecraft:totem_of_undying',
        P: 'l2hostility:protection',
        C: 'l2hostility:tank',
        W: 'l2hostility:weakness',
        S: 'celestial_core:pure_nether_star',
        N: 'aether:iron_pendant',
    });
    event.shaped('celestial_artifacts:holy_sword', ['NRN', 'WSW', 'LDL'], {
        S: 'ancient_aether:valkyrum_sword',
        W: 'celestial_core:soaring_wings',
        L: 'celestial_core:light_fragment',
        N: 'celestial_core:midnight_fragment',
        R: 'l2hostility:reflect',
        D: 'l2hostility:drain',
    });
    event.shaped('celestial_artifacts:guardian_eye', ['SES', 'EGE', 'SES'], {
        E: 'celestial_core:ocean_essence',
        S: 'hmag:ancient_stone',
        G: 'l2complements:guardian_eye',
    });
    event.shaped('celestial_artifacts:flight_ring', ['BTA', 'MGM', 'ARB'], {
        B: 'l2complements:captured_wind',
        A: 'the_bumblezone:windy_air',
        M: 'l2complements:sun_membrane',
        T: 'quark:dragon_scale',
        R: 'ars_nouveau:ritual_flight',
        G: 'deep_aether:gravitite_ring',
    });
    event.shaped('celestial_artifacts:greedy_heart', ['LCL', 'SHS', 'BTB'], {
        H: 'celestial_core:heart_fragment',
        C: 'celestial_artifacts:nebula_cube',
        T: 'celestial_core:treasure_fragment',
        L: 'l2complements:life_essence',
        S: 'kubejs:great_soul',
        B: 'minecraft:bell',
    });
    event.shaped('celestial_artifacts:deers_mercy_amulet', ['O O', 'HTH', ' A '], {
        H: 'ars_nouveau:wilden_horn',
        O: 'hmag:ogre_horn',
        T: 'celestial_core:treasure_fragment',
        A: 'minecraft:enchanted_golden_apple',
    });
    event.shaped('celestial_artifacts:deer_inscribed_amulet', ['F F', 'IAI', 'MEM'], {
        F: 'minecraft:feather',
        A: 'celestial_artifacts:deers_mercy_amulet',
        I: 'l2complements:totemic_gold_ingot',
        E: 'l2complements:life_essence',
        M: 'celestial_core:midnight_fragment',
    });
    event.shaped('nameless_trinkets:gods_crown', ['EHE', 'GGG', 'GCG'], {
        E: 'l2complements:sun_membrane',
        G: 'celestial_core:virtual_gold_ingot',
        H: 'celestial_core:heart_fragment',
        C: 'nameless_trinkets:cracked_crown',
    });
    event.shaped('l2complements:eternal_anvil', ['BBB', ' I ', 'III'], {
        I: 'l2complements:eternium_ingot',
        B: 'l2complements:eternium_block',
    });
    event.shaped('l2hostility:flaming_thorn', [' F ', ' T ', ' E '], {
        F: 'l2complements:soul_flame',
        T: 'bosses_of_mass_destruction:void_thorn',
        E: 'bosses_of_mass_destruction:blazing_eye',
    });
    event.shaped('l2hostility:book_of_omniscience', ['CRC', 'EBE', 'CPC'], {
        B: 'l2hostility:book_of_reprint',
        E: 'l2complements:eternium_ingot',
        C: 'apotheotic_additions:ascended_coin',
        R: 'l2hostility:ragnarok',
        P: 'l2hostility:reprint',
    });
    event.shaped('l2hostility:ring_of_divinity', ['IHI', 'DCD', 'IEI'], {
        I: 'l2complements:totemic_gold_ingot',
        E: 'l2complements:life_essence',
        C: 'l2hostility:chaos_ingot',
        D: 'l2hostility:dispell',
        H: 'l2complements:heirophant_green',
    });
    event.shaped('minecraft:dragon_head', ['ESS', 'SBB', 'SSS'], {
        E: 'minecraft:ender_eye',
        S: 'quark:dragon_scale',
        B: 'minecraft:dragon_breath',
    });
    event.shaped('ars_nouveau:novice_spell_book', ['GGG', 'PBP', 'GGG'], {
        G: 'minecraft:gold_nugget',
        P: 'ars_nouveau:magebloom_fiber',
        B: 'minecraft:book',
    });
    event.shaped(Item.of('cataclysm:void_infused_end_stone_bricks', 8), ['VBB', 'BBB', 'BBB'], {
        B: 'minecraft:end_stone_bricks',
        V: 'cataclysm:void_stone',
    });
    event.shaped(Item.of('cataclysm:polished_obsidian', 4), ['BB', 'BB'], {
        B: 'cataclysm:obsidian_bricks',
    });
    event.shaped(Item.of('betterarcheology:bomb', 4), [' CS', 'CTC', ' C '], {
        S: 'minecraft:string',
        C: 'dungeonsdelight:stained_scrap',
        T: 'minecraft:tnt',
    });
    event.shaped('undergarden:catalyst', ['ABA', 'CDE', 'AFA'], {
        D: 'undergarden:regalium_crystal',
        F: 'undergarden:gloomgourd_pie',
        A: 'undergarden:utherium_crystal',
        C: 'undergarden:brute_tusk',
        E: 'undergarden:glitterkelp',
        B: 'undergarden:raw_gwibling',
    });
    //  event.shaped('mining_dimension:teleporter', [
    //    'ABC',
    //    'DEF',
    //    'GHI'
    //	], {
    //	A: 'bloodmagic:infusedslate',
    //	B: 'celestial_core:earth_core',
    //	C: 'undergarden:regalium_crystal',
    //	D: 'bloodmagic:lavacrystal',
    //	E: 'minecraft:netherite_pickaxe',
    //	F: 'embers:dawnstone_ingot',
    //	G: 'spelunkery:compression_blast_miner',
    //	H: 'ars_nouveau:earth_essence',
    //	I: 'embers:ember_bore'
    //  });
    //  event.shaped('mining_dimension:teleporter', [
    //    'ABC',
    //    'DEF',
    //    'GHI'
    //	], {
    //	A: 'l2complements:sculkium_ingot',
    //	B: 'celestial_core:earth_core',
    //	C: 'undergarden:utherium_crystal',
    //	D: 'l2complements:explosion_shard',
    //	E: 'minecraft:netherite_pickaxe',
    //	F: 'cataclysm:black_steel_ingot',
    //	G: 'cataclysm:amethyst_crab_shell',
    //	H: 'aether_redux:gravitite_ingot',
    //	I: 'hmag:ancient_stone'
    //  });
    event.shaped('mining_dimension:teleporter', ['ABC', 'DEF', 'GHI'], {
        A: 'minecraft:emerald_ore',
        B: 'darkerdepths:porous_petrified_log',
        C: 'spelunkery:sandstone_lapis_ore',
        D: 'minecraft:deepslate_diamond_ore',
        E: 'minecraft:netherite_pickaxe',
        F: 'minecraft:nether_quartz_ore',
        G: 'undergarden:depthrock_cloggrum_ore',
        H: 'aether:zanite_ore',
        I: 'landsoficaria:chalkos_ore',
    });

    event.stonecutting('cataclysm:black_steel_wall', 'cataclysm:black_steel_block');
    event.stonecutting('cataclysm:polished_obsidian', 'cataclysm:obsidian_bricks');
    event.stonecutting('cataclysm:polished_sandstone', 'minecraft:sandstone');
    event.stonecutting('cataclysm:blackstone_pillar', 'minecraft:blackstone');
    event.stonecutting('cataclysm:blackstone_pillar', 'minecraft:polished_blackstone');
    event.stonecutting('cataclysm:blackstone_pillar', 'minecraft:polished_blackstone_bricks');
    event.stonecutting('cataclysm:void_lantern_block', 'cataclysm:void_stone');
    event.stonecutting('cataclysm:void_crystal', 'cataclysm:void_stone');
    event.stonecutting('cataclysm:pointed_icicle', 'minecraft:ice');

    event.smelting('3x minecraft:iron_nugget', 'dungeonsdelight:stained_scrap', 0.1, 100);
    event.smelting('minecraft:iron_ingot', 'dungeonsdelight:stained_scrap_block', 0.5, 400);
    event.smelting('quark:limestone', 'dawnoftimebuilder:cobbled_limestone', 0.1);

    event.blasting('cataclysm:black_steel_ingot', 'graveyard:dark_iron_ingot', 0.5);
    event.blasting('aquaculture:neptunium_ingot', 'aquaculture:neptunes_bounty', 1.0);
    event.blasting('3x minecraft:iron_nugget', 'dungeonsdelight:stained_scrap', 0.1, 50);
    event.blasting('minecraft:iron_ingot', 'dungeonsdelight:stained_scrap_block', 0.5, 200);

    event.shapeless(Item.of('minecraft:heart_of_the_sea', 1), [
        'celestial_core:ocean_essence',
        'celestial_core:heart_fragment',
    ]);
    event.shapeless(Item.of('minecraft:shulker_shell', 1), ['celestial_core:shulker_scrap']);
    event.shapeless(Item.of('minecraft:obsidian', 8), ['celestial_core:ocean_essence', 'celestial_core:fire_essence']);
    event.shapeless(Item.of('minecraft:gunpowder', 8), ['celestial_core:death_essence', 'celestial_core:fire_essence']);
    event.shapeless(Item.of('minecraft:sand', 16), ['celestial_core:ocean_essence', 'celestial_core:death_essence']);
    event.shapeless(Item.of('aether:phoenix_helmet', 1), ['aether:obsidian_helmet', '4x celestial_core:fire_essence']);
    event.shapeless(Item.of('aether:phoenix_chestplate', 1), [
        'aether:obsidian_chestplate',
        '4x celestial_core:fire_essence',
    ]);
    event.shapeless(Item.of('aether:phoenix_leggings', 1), [
        'aether:obsidian_leggings',
        '4x celestial_core:fire_essence',
    ]);
    event.shapeless(Item.of('aether:phoenix_boots', 1), ['aether:obsidian_boots', '4x celestial_core:fire_essence']);
    event.shapeless(Item.of('aether:phoenix_gloves', 1), ['aether:obsidian_gloves', '4x celestial_core:fire_essence']);
    event.shapeless(Item.of('nameless_trinkets:nelumbo', 1), [
        'celestial_core:ocean_essence',
        'nameless_trinkets:dark_nelumbo',
    ]);
    event.shapeless(Item.of('nameless_trinkets:dark_nelumbo', 1), [
        'celestial_core:fire_essence',
        'nameless_trinkets:nelumbo',
    ]);
    event.shapeless(Item.of('dimdungeons:item_portal_key', 1), [
        'minecraft:name_tag',
        'minecraft:blaze_rod',
        '2x l2hostility:miracle_powder',
    ]);
    event.shapeless(Item.of('dimdungeons:item_blank_build_key', 1), [
        'minecraft:obsidian',
        'minecraft:diamond',
        'spelunkery:portal_fluid_bottle',
    ]);
    event.shapeless(Item.of('aether_redux:gravitite_ingot', 1), ['aether:enchanted_gravitite']);
    event.shapeless(Item.of('farmersdelight:straw', 1), ['2x farmersdelight:rope']);
    event
        .shapeless('paraglider:goddess_statue', ['spelunkery:flint_hammer_and_chisel', '#c:cobblestone'])
        .damageIngredient(Item.of('spelunkery:flint_hammer_and_chisel'));
    event
        .shapeless('paraglider:goddess_statue', ['spelunkery:obsidian_hammer_and_chisel', '#c:cobblestone'])
        .damageIngredient(Item.of('spelunkery:obsidian_hammer_and_chisel'));
    event.shapeless(Item.of('landsoficaria:greek_fire_grenade', 1), [
        'minecraft:flower_pot',
        '#forge:string',
        'hmag:fire_bottle',
        'supplementaries:lumisene_bottle',
    ]);
    event.shapeless(Item.of('kubejs:essence_monster_raw', 1), ['9x kubejs:essence_monster']);

    event.shaped('apotheotic_additions:sacrificial_shelf', ['GBG', 'SSS', 'GBG'], {
        G: 'minecraft:gold_block',
        B: 'bloodmagic:weakbloodshard',
        S: 'bloodmagic:etherealslate',
    });
    event.shaped('apotheotic_additions:wavebinders_shelf', ['GPG', 'OSO', 'GPG'], {
        G: 'minecraft:gold_block',
        P: 'l2complements:poseidite_ingot',
        S: 'l2complements:storm_core',
        O: 'celestial_core:ocean_essence',
    });
    event.shaped('apotheotic_additions:void_shelf', ['GVG', 'ECE', 'GVG'], {
        G: 'minecraft:gold_block',
        E: 'l2complements:void_eye',
        C: 'celestial_artifacts:nebula_cube',
        V: 'celestial_core:void_essence',
    });
    event.shaped('apotheotic_additions:terra_shelf', ['GGG', 'IBI', 'GGG'], {
        G: 'naturesaura:gold_powder',
        B: 'apotheosis:beeshelf',
        I: 'naturesaura:infused_iron',
    });
    event.replaceInput(
        { output: 'apotheotic_additions:gilded_aerogel_skyshelf' },
        'aether:enchanted_gravitite',
        '#aether_redux:golden_swet_ball'
    );

    function compressRecipe(item1, item2, reversed) {
        event.shaped(item1, ['AAA', 'AAA', 'AAA'], { A: item2 });
        if (reversed) {
            event.shapeless(Item.of(item2, 9), [item1]);
        }
    }

    compressRecipe('kubejs:coin_02', 'kubejs:coin_01', true);
    compressRecipe('kubejs:coin_03', 'kubejs:coin_02', true);
    compressRecipe('kubejs:coin_04', 'kubejs:coin_03', true);
    compressRecipe('kubejs:coin_05', 'kubejs:coin_04', true);
    compressRecipe('kubejs:coin_06', 'kubejs:coin_05', true);

    event.shapeless('ars_nouveau:ritual_awakening', [
        'ars_nouveau:green_archwood_log',
        'ars_nouveau:red_archwood_sapling',
        'ars_nouveau:blue_archwood_sapling',
        'ars_nouveau:green_archwood_sapling',
        'ars_nouveau:purple_archwood_sapling',
        'ars_elemental:yellow_archwood_sapling',
        '3x ars_nouveau:source_gem',
    ]);
    event.shapeless('ars_nouveau:ritual_containment', [
        'ars_nouveau:purple_archwood_log',
        'ars_nouveau:manipulation_essence',
        '3x ars_nouveau:mob_jar',
    ]);
    event.shapeless('ars_nouveau:ritual_flowering', [
        'ars_nouveau:green_archwood_log',
        '6x #minecraft:flowers',
        'ars_nouveau:earth_essence',
    ]);

    let ars_nouveau = event.recipes.ars_nouveau;

    ars_nouveau.enchanting_apparatus(
        [
            'ars_nouveau:source_gem',
            'ars_nouveau:magebloom_crop',
            'ars_nouveau:magebloom',
            'minecraft:diamond',
            '#minecraft:saplings',
            '#minecraft:saplings',
            '#minecraft:saplings',
            '#forge:seeds',
        ],
        'ars_nouveau:whirlisprig_shards',
        'ars_nouveau:whirlisprig_charm'
    );

    ars_nouveau.enchanting_apparatus(
        [
            'minecraft:netherite_ingot',
            'minecraft:gold_block',
            'minecraft:gold_block',
            'ars_nouveau:source_gem_block',
            'ars_nouveau:source_gem_block',
        ],
        'minecraft:diamond_sword',
        'ars_nouveau:enchanters_sword'
    );

    event.shaped('kubejs:upgrade_blank', ['CGC', 'CPC', 'CGC'], {
        C: 'minecraft:copper_ingot',
        G: 'minecraft:gold_ingot',
        P: 'minecraft:paper',
    });

    event.shapeless('kubejs:upgrade_heart', [
        'kubejs:upgrade_blank',
        'minecraft:slime_ball',
        'minecraft:heart_of_the_sea',
    ]);

    event.shapeless('kubejs:upgrade_gilded', [
        'kubejs:upgrade_blank',
        'minecraft:slime_ball',
        'shieldinghealth:shield_power',
    ]);

    event.shapeless('kubejs:upgrade_guarding', [
        'kubejs:upgrade_blank',
        'minecraft:slime_ball',
        'minecraft:iron_ingot',
        'minecraft:iron_ingot',
    ]);

    event.shapeless('kubejs:upgrade_quick', [
        'kubejs:upgrade_blank',
        'minecraft:sugar',
        'hmag:evil_arrow',
        'spelunkery:portabella',
    ]);

    event.shapeless('kubejs:upgrade_sniping', [
        'kubejs:upgrade_blank',
        'undergarden:blood_mushroom',
        'minecraft:spyglass',
        'minecraft:spectral_arrow',
    ]);

    event.shapeless('kubejs:upgrade_reach', [
        'kubejs:upgrade_blank',
        'minecraft:slime_ball',
        'minecraft:sticky_piston',
    ]);

    event.shapeless('kubejs:upgrade_swift', ['kubejs:upgrade_blank', 'minecraft:slime_ball', 'minecraft:redstone']);

    event.shapeless('kubejs:upgrade_quickfeet', [
        'kubejs:upgrade_blank',
        'minecraft:slime_ball',
        'the_bumblezone:sugar_water_bottle',
        'ars_nouveau:wilden_horn',
    ]);

    event.shapeless('kubejs:upgrade_lifesteal', [
        'kubejs:upgrade_blank',
        'minecraft:slime_ball',
        'undergarden:blood_globule',
        'landsoficaria:healing_spell',
    ]);

    event.shapeless('kubejs:upgrade_sharp', ['kubejs:upgrade_blank', 'minecraft:slime_ball', 'minecraft:flint']);

    event.shapeless('kubejs:upgrade_fortress', [
        'kubejs:upgrade_blank',
        'minecraft:iron_sword',
        'minecraft:piston',
        'the_bumblezone:sugar_water_bottle',
    ]);

    event.shapeless('kubejs:upgrade_force', ['kubejs:upgrade_blank', 'minecraft:gunpowder', 'hmag:bat_wing']);

    event.shaped(Item.of('kubejs:echo_extractor'), ['ABA', 'CDC', 'ACA'], {
        B: 'minecraft:comparator',
        A: 'minecraft:redstone',
        D: 'kubejs:spawnercore',
        C: 'minecraft:copper_ingot',
    });
    event.shapeless(Item.of('kubejs:chronicle_of_echoes'), ['minecraft:book', 'kubejs:spawnercore']);

    event.shaped(Item.of('kubejs:item_recycler'), ['ABA', 'CDC', 'ACA'], {
        D: 'minecraft:grindstone',
        B: 'quark:redstone_randomizer',
        C: 'minecraft:copper_ingot',
        A: 'spelunkery:cinnabar',
    });
    event.shapeless(Item.of('kubejs:recycling_journal'), ['minecraft:book', 'minecraft:grindstone']);
    ////////////////	END
});
// priority: 0

console.info("New recipes script is loading...");

const removals = [
  "minecraft:reinforced_deepslate",
  "gag:time_sand_pouch",
  "gag:escape_rope",
  "gag:hearthstone",
  "gag:sacred_salt",
  "gag:sacred_salve",
  "gag:sacred_balm",
  
  "minecraft:chainmail_helmet",
  "minecraft:chainmail_boots",
  "minecraft:chainmail_leggings",
  "minecraft:chainmail_chestplate",
  
  "lrdynamicdungeon:dungeon_pass",
  
//  "sophisticatedbackpacks:stack_upgrade_starter_tier",
//  "sophisticatedbackpacks:stack_upgrade_tier_1",
//  "sophisticatedbackpacks:stack_upgrade_tier_2",
//  "sophisticatedbackpacks:stack_upgrade_tier_3",
//  "sophisticatedbackpacks:stack_upgrade_tier_4",
//  "sophisticatedbackpacks:backpack",
//  "sophisticatedbackpacks:copper_backpack",
//  "sophisticatedbackpacks:iron_backpack",
//  "sophisticatedbackpacks:gold_backpack",
//  "sophisticatedbackpacks:diamond_backpack",
  "sophisticatedbackpacks:crafting_upgrade",
  "sophisticatedstorage:crafting_upgrade",
  "sophisticatedbackpacks:battery_upgrade",
  "sophisticatedbackpacks:magnet_upgrade",
  "sophisticatedstorage:magnet_upgrade",
  "ars_nouveau:source_berry_pie",
  "ars_nouveau:glyph_animate_block",
  "ars_nouveau:creative_spell_book",
  "ars_nouveau:whirlisprig_charm",
  "ars_nouveau:rune",
  "ars_nouveau:portal",
  "ars_nouveau:magic_fire",
  "ars_nouveau:enchanters_sword",
  "ars_nouveau:ritual_awakening",
  "ars_nouveau:ritual_disintegration",
  "ars_nouveau:ritual_containment",
  "ars_nouveau:ritual_flowering",
  "ars_nouveau:novice_spell_book",
  "starbunclemania:star_battery",
  "starbunclemania:star_sword",
  "ars_creo:starbuncle_wheel",
  "tomeofblood:novice_tome_of_blood",
  "tomeofblood:apprentice_tome_of_blood",
  "tomeofblood:archmage_tome_of_blood",
  "bloodmagic:daggerofsacrifice",
  "ars_instrumentum:fake_wilden_tribute",
  "l2complements:eternal_anvil",
  "l2hostility:flaming_thorn",
  "l2hostility:book_of_omniscience",
  "l2hostility:ring_of_divinity",
  "ars_trinkets:essence_lotus_3",
  "ars_trinkets:essence_lotus_4",
  "ars_trinkets:essence_lotus_5",
  "ars_trinkets:essence_lotus_6",
  "ars_trinkets:essence_lotus_7",
  "ars_trinkets:essence_lotus_8",
  "ars_trinkets:essence_lotus_9",
  "ars_trinkets:essence_lotus_10",
  "ars_trinkets:mana_stone_3",
  "ars_trinkets:mana_stone_4",
  "ars_trinkets:mana_stone_5",
  "ars_trinkets:mana_stone_5",
  "ars_trinkets:mana_stone_6",
  "ars_trinkets:mana_stone_7",
  "ars_trinkets:mana_stone_8",
  "ars_trinkets:mana_stone_9",
  "ars_trinkets:mana_stone_10",
  "ars_trinkets:monocle_1",
  "ars_trinkets:monocle_2",
  "ars_trinkets:monocle_3",
  "ars_trinkets:monocle_4",
  "ars_trinkets:monocle_5",
  "ars_trinkets:monocle_6",
  "ars_trinkets:monocle_7",
  "ars_trinkets:monocle_8",
  "ars_trinkets:monocle_9",
  "ars_trinkets:monocle_10",
  "ars_trinkets:eternal_rune",
  "ars_trinkets:life_rune_greater",
  "ars_trinkets:death_rune_greater",
  "ars_trinkets:warrior_rune_greater",
  "ars_trinkets:mage_rune_greater",
  "ars_trinkets:life_rune",
  "ars_trinkets:death_rune",
  "ars_trinkets:warrior_rune",
  "ars_trinkets:mage_rune",
  "ars_trinkets:life_rune_lesser",
  "ars_trinkets:death_rune_lesser",
  "ars_trinkets:warrior_rune_lesser",
  "ars_trinkets:mage_rune_lesser",
  "ars_trinkets:glyph_aura",
  "ars_trinkets:glyph_soul_inspector",
  "ars_trinkets:glyph_devour_soul",
  "ars_trinkets:mana_core_1",
  "ars_trinkets:mana_core_2",
  "ars_trinkets:mana_core_3",
  "ars_trinkets:mana_core_4",
  "ars_trinkets:mana_core_5",
  "ars_trinkets:mana_core_6",
  "ars_trinkets:mana_core_7",
  "ars_trinkets:mana_core_8",
  "ars_trinkets:copper_essence",
  "ars_trinkets:iron_essence",
  "ars_trinkets:silver_essence",
  "ars_trinkets:gold_essence",
  "ars_trinkets:crystal_essence",
  "ars_trinkets:green_essence",
  "ars_trinkets:red_essence",
  "ars_trinkets:white_essence",
  "ars_trinkets:yellow_essence",
  "ars_trinkets:purple_essence",
  "nameless_trinkets:ethereal_wings",
  "nameless_trinkets:fragile_cloud",
  "nameless_trinkets:missing_page",
  "nameless_trinkets:reverse_card",
  "nameless_trinkets:experience_battery",
  "nameless_trinkets:broken_ankh",
  "nameless_trinkets:experience_magnet",
  "nameless_trinkets:broken_magnet",
//  "nameless_trinkets:super_magnet",
  "nameless_trinkets:what_magnet",
  "nameless_trinkets:callus",
  "nameless_trinkets:speed_force",
  "nameless_trinkets:vampire_blood",
  "nameless_trinkets:lucky_rock",
  "nameless_trinkets:puffer_fish_liver",
  "nameless_trinkets:rage_mind",
  "nameless_trinkets:tick",
  "nameless_trinkets:blindfold",
  "nameless_trinkets:explosion_proof_jacket",
  "nameless_trinkets:cracked_crown",
  "nameless_trinkets:gods_crown",
  "nameless_trinkets:ghast_eye",
  "nameless_trinkets:wooden_stick",
  "nameless_trinkets:blaze_nucleus",
  "nameless_trinkets:ice_cube",
  "nameless_trinkets:sigil_of_baphomet",
  "nameless_trinkets:creeper_sense",
  "nameless_trinkets:fertilizer",
  "nameless_trinkets:tear_of_the_sea",
  "nameless_trinkets:amphibious_hands",
  "nameless_trinkets:gills",
//  "nameless_trinkets:true_heart_of_the_sea",
  "nameless_trinkets:moon_stone",
  "nameless_trinkets:sleeping_pills",
  "nameless_trinkets:spider_legs",
  "nameless_trinkets:reforger",
  "nameless_trinkets:electric_paddle",
  "nameless_trinkets:fractured_nullstone",
  "nameless_trinkets:miners_soul",
  "nameless_trinkets:pocket_lightning_rod",
  "nameless_trinkets:scarab_amulet",
  "nameless_trinkets:fate_emerald",
  "nameless_trinkets:light_gloves",
  "nameless_trinkets:dragons_eye",
  "nameless_trinkets:four_leaf_clover",
  "nameless_trinkets:nelumbo",
  "nameless_trinkets:dark_nelumbo",
  "nameless_trinkets:dubious_dust",
  "nameless_trinkets:ultimate_dust",
  "nameless_trinkets:glowing_dust",
  "toms_storage:ts.open_crate",
  "toms_storage:ts.inventory_proxy",
  "toms_storage:ts.wireless_terminal",
  "toms_storage:ts.adv_wireless_terminal",
  "toms_storage:ts.trim",
  "toms_storage:ts.level_emitter",
  "toms_storage:ts.adv_wireless_terminal",
  "toms_storage:ts.inventory_connector",
  "toms_storage:ts.inventory_cable",
  "toms_storage:ts.inventory_cable_connector",
  "toms_storage:ts.inventory_hopper_basic",
  "toms_storage:ts.storage_terminal",
  "toms_storage:ts.crafting_terminal",
  "skilltree:copper_ring",
  "skilltree:iron_ring",
  "skilltree:golden_ring",
  "celestial_artifacts:flight_ring",
  "celestial_artifacts:gold_ring", 
  "celestial_artifacts:amethyst_ring", 
  "celestial_artifacts:diamond_ring", 
  "celestial_artifacts:netherite_ring", 
  "celestial_artifacts:ring_of_life",
  "celestial_artifacts:knight_shelter",
  "celestial_artifacts:angel_heart",
  "celestial_artifacts:angel_pearl",
  "celestial_artifacts:holy_talisman",
  "celestial_artifacts:holy_sword",
  "celestial_artifacts:bearing_stamen",
  "celestial_artifacts:greedy_heart",
  "celestial_artifacts:deers_mercy_amulet",
  "celestial_artifacts:deer_inscribed_amulet",
  "mining_dimension:teleporter",
  "apotheotic_additions:sacrificial_shelf",
  "apotheotic_additions:wavebinders_shelf",
  "apotheotic_additions:void_shelf",
  "apotheotic_additions:terra_shelf",
  "regions_unexplored:raw_redstone_block",
  "regions_unexplored:ash",
  "dimdungeons:item_portal_key",
  "dimdungeons:item_blank_build_key",
  "naturesaura:rf_converter",
  "aether_redux:veridium_lantern",
  "supplementaries:altimeter",
  "dawnoftimebuilder:cobbled_limestone",
  "dawnoftimebuilder:acacia_planks_plate",
  "dawnoftimebuilder:bamboo_planks_plate",
  "dawnoftimebuilder:birch_planks_plate",
  "dawnoftimebuilder:cherry_planks_plate",
  "dawnoftimebuilder:dark_oak_planks_plate",
  "dawnoftimebuilder:jungle_planks_plate",
  "dawnoftimebuilder:mangrove_planks_plate",
  "dawnoftimebuilder:oak_planks_plate",
  "dawnoftimebuilder:warped_planks_plate",
  "dawnoftimebuilder:crimson_planks_plate",
  "dawnoftimebuilder:stone_plate",
  "dawnoftimebuilder:stone_bricks_plate",
  "dawnoftimebuilder:cobblestone_plate",
  "dawnoftimebuilder:sandstone_plate",
  "dawnoftimebuilder:cut_sandstone_plate",
  "dawnoftimebuilder:smooth_sandstone_plate",
  "betterarcheology:bomb",
  "cookingforblockheads:heating_unit",
  "fantasy_armor:moon_crystal"
];

ServerEvents.recipes((event) => {
  // Change recipes here
  removals.forEach((element) => {
    event.remove({ output: element });
  });

  event.remove({ id: 'sophisticatedbackpacks:advanced_magnet_upgrade' })
  event.remove({ id: 'sophisticatedstorage:advanced_magnet_upgrade' })


  // shapeless recipes
  event.shapeless("sophisticatedbackpacks:crafting_upgrade", [
    "minecraft:crafting_table",
    "sophisticatedbackpacks:upgrade_base",
  ]);
  event.shapeless("sophisticatedstorage:crafting_upgrade", [
    "minecraft:crafting_table",
    "sophisticatedstorage:upgrade_base",
  ]);
  
  event.replaceInput(
    { output: "sophisticatedbackpacks:stack_upgrade_tier_1" },
    "#forge:storage_blocks/iron",
	"aether_redux:refined_sentrite_block"
  );
  event.replaceInput(
    { output: "sophisticatedbackpacks:stack_upgrade_starter_tier_to_tier_1_conversion" },
    "#forge:storage_blocks/iron",
	"aether_redux:refined_sentrite_block"
  );
  event.replaceInput(
    { output: "sophisticatedbackpacks:stack_upgrade_tier_2" },
    "#forge:storage_blocks/gold",
	"undergarden:cloggrum_block"
  );
  event.replaceInput(
    { output: "sophisticatedbackpacks:stack_upgrade_starter_tier_to_tier_2_conversion" },
    "#forge:storage_blocks/gold",
	"undergarden:cloggrum_block"
  );
  event.replaceInput(
    { output: "sophisticatedbackpacks:stack_upgrade_tier_1_to_tier_2_conversion" },
    "#forge:storage_blocks/gold",
	"undergarden:cloggrum_block"
  );
  event.replaceInput(
    { output: "sophisticatedbackpacks:stack_upgrade_tier_3" },
    "#forge:storage_blocks/diamond",
	"cataclysm:void_stone"
  );
  event.replaceInput(
    { output: "sophisticatedbackpacks:stack_upgrade_starter_tier_to_tier_3_conversion" },
    "#forge:storage_blocks/diamond",
	"cataclysm:void_stone"
  );
  event.replaceInput(
    { output: "sophisticatedbackpacks:stack_upgrade_tier_1_to_tier_3_conversion" },
    "#forge:storage_blocks/diamond",
	"cataclysm:void_stone"
  );
  event.replaceInput(
    { output: "sophisticatedbackpacks:stack_upgrade_tier_2_to_tier_3_conversion" },
    "#forge:storage_blocks/diamond",
	"cataclysm:void_stone"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_2" },
    "#forge:storage_blocks/iron",
	"aether_redux:refined_sentrite_block"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_1_to_tier_2_conversion" },
    "#forge:storage_blocks/iron",
	"aether_redux:refined_sentrite_block"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_1_plus_to_tier_2_conversion" },
    "#forge:storage_blocks/iron",
	"aether_redux:refined_sentrite_block"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_3" },
    "#forge:storage_blocks/gold",
	"undergarden:cloggrum_block"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_1_to_tier_3_conversion" },
    "#forge:storage_blocks/gold",
	"undergarden:cloggrum_block"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_1_plus_to_tier_3_conversion" },
    "#forge:storage_blocks/gold",
	"undergarden:cloggrum_block"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_2_to_tier_3_conversion" },
    "#forge:storage_blocks/gold",
	"undergarden:cloggrum_block"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_4" },
    "#forge:storage_blocks/diamond",
	"cataclysm:void_stone"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_1_to_tier_4_conversion" },
    "#forge:storage_blocks/diamond",
	"cataclysm:void_stone"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_1_plus_to_tier_4_conversion" },
    "#forge:storage_blocks/diamond",
	"cataclysm:void_stone"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_2_to_tier_4_conversion" },
    "#forge:storage_blocks/diamond",
	"cataclysm:void_stone"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_3_to_tier_4_conversion" },
    "#forge:storage_blocks/diamond",
	"cataclysm:void_stone"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_2" },
    "#forge:ingots/iron",
	"aether_redux:refined_sentrite"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_1_to_tier_2_conversion" },
    "#forge:ingots/iron",
	"aether_redux:refined_sentrite"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_1_plus_to_tier_2_conversion" },
    "#forge:ingots/iron",
	"aether_redux:refined_sentrite"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_3" },
    "#forge:ingots/gold",
	"undergarden:cloggrum_ingot"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_1_to_tier_3_conversion" },
    "#forge:ingots/gold",
	"undergarden:cloggrum_ingot"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_1_plus_to_tier_3_conversion" },
    "#forge:ingots/gold",
	"undergarden:cloggrum_ingot"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_2_to_tier_3_conversion" },
    "#forge:ingots/gold",
	"undergarden:cloggrum_ingot"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_4" },
    "#forge:gems/diamond",
	"cataclysm:void_infused_end_stone_bricks"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_1_to_tier_4_conversion" },
    "#forge:gems/diamond",
	"cataclysm:void_infused_end_stone_bricks"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_1_plus_to_tier_4_conversion" },
    "#forge:gems/diamond",
	"cataclysm:void_infused_end_stone_bricks"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_2_to_tier_4_conversion" },
    "#forge:gems/diamond",
	"cataclysm:void_infused_end_stone_bricks"
  );
  event.replaceInput(
    { output: "sophisticatedstorage:stack_upgrade_tier_3_to_tier_4_conversion" },
    "#forge:gems/diamond",
	"cataclysm:void_infused_end_stone_bricks"
  );
  
  event.replaceInput(
    { output: "sophisticatedbackpacks:everlasting_upgrade" },
    "minecraft:nether_star",
    "l2complements:eternium_ingot"
  );
  event.replaceInput(
    { output: "sophisticatedbackpacks:inception_upgrade" },
    "minecraft:nether_star",
    "l2hostility:miracle_ingot"
  );
  event.replaceInput(
    { output: "sophisticatedbackpacks:anvil_upgrade" },
    "minecraft:diamond",
    "hmag:multiplex_reinforcing_chain"
  );
  event.replaceInput(
    { output: "sophisticatedbackpacks:xp_pump_upgrade" },
    "minecraft:ender_eye",
    "spelunkery:carved_nephrite"
  );
  event.replaceInput(
    { output: "sophisticatedbackpacks:xp_pump_upgrade" },
    "minecraft:redstone",
    "spelunkery:cinnabar"
  );
  event.shapeless('sophisticatedbackpacks:magnet_upgrade', [
    'sophisticatedbackpacks:pickup_upgrade',
    'spelunkery:item_magnet'
  ]);
  event.shapeless('sophisticatedbackpacks:advanced_magnet_upgrade', [
    'sophisticatedbackpacks:advanced_pickup_upgrade',
    'spelunkery:item_magnet'
  ]);
  event.shapeless('sophisticatedstorage:magnet_upgrade', [
    'sophisticatedstorage:pickup_upgrade',
    'spelunkery:item_magnet'
  ]);
  event.shapeless('sophisticatedstorage:advanced_magnet_upgrade', [
    'sophisticatedstorage:advanced_pickup_upgrade',
    'spelunkery:item_magnet'
  ]);
  
  
  event.replaceInput(
    { output: "l2hostility:ring_of_life" },
    "l2hostility:undying",
    "l2hostility:protection"
  );
  event.replaceInput(
    { output: "apotheosis:inert_trident" },
    "minecraft:heart_of_the_sea",
    "aquaculture:neptunium_ingot"
  );
  event.replaceInput(
    { output: "celestial_artifacts:life_bracelet" },
    "minecraft:ghast_tear",
    "celestial_core:heart_fragment"
  );
  event.replaceInput(
    { output: "celestial_artifacts:freeze_ring" },
    "celestial_artifacts:diamond_ring",
    "aether:ice_ring"
  );
  event.replaceInput(
    { output: "celestial_artifacts:nether_fire" },
    "celestial_artifacts:netherite_ring",
    "minecraft:netherite_ingot"
  );
  event.replaceInput(
    { output: "celestial_artifacts:yellow_duck" },
    "celestial_artifacts:life_etching",
    "l2complements:life_essence"
  );
  event.replaceInput(
    { output: "celestial_artifacts:amethyst_reinforce_plate" },
    "celestial_artifacts:nebula_cube",
    "hmag:reinforcing_chain"
  );
  event.replaceInput(
    { output: "l2complements:diffusion_wand" },
    "l2complements:storm_core",
    "hmag:fortune_crystal_plus"
  );
  event.replaceInput(
    { output: "l2complements:sculkium_ingot" },
    "minecraft:copper_ingot",
    "embers:silver_ingot"
  );
  event.replaceInput(
    { output: "nameless_trinkets:true_heart_of_the_sea" },
    "nameless_trinkets:ultimate_dust",
    "celestial_artifacts:guardian_eye"
  );
  event.replaceInput(
    { output: "nameless_trinkets:super_magnet" },
    "nameless_trinkets:glowing_dust",
    "spelunkery:raw_magnetite"
  );
  event.replaceInput(
    { output: "bloodmagic:experiencebook" },
    "minecraft:gold_ingot",
    "spelunkery:carved_nephrite"
  );
  event.replaceInput(
    { output: "xpbook:xp_tome" },
    "minecraft:ender_pearl",
    "spelunkery:carved_nephrite"
  );
  event.replaceInput(
    { output: "bonfires:estus_shard" },
    "minecraft:diamond",
    "minecraft:emerald"
  );
  event.replaceInput(
    { output: "regions_unexplored:ash" },
    "minecraft:gunpowder",
    "#forge:ash"
  );
  event.replaceInput(
    { output: "bosses_of_mass_destruction:brimstone_nectar" },
    "minecraft:netherite_scrap",
    "minecraft:honey_bottle"
  );
  event.replaceInput(
    { output: "minecraft:crying_obsidian" },
    "minecraft:ghast_tear",
    "hmag:ender_plasm"
  );
  event.replaceInput(
    { output: "l2hostility:charm_of_looting_2" },
    "minecraft:dragon_breath",
    "hmag:lightning_particle"
  );
  event.replaceInput(
    { output: "minecraft:ancient_debris" },
    "minecraft:nether_star",
    "kubejs:great_soul"
  );
  event.replaceInput(
    { output: "ars_artillery:tier_3_upgrade" },
    "minecraft:nether_star",
    "kubejs:great_soul"
  );
  event.replaceInput(
    { output: "apotheosis:augmenting_table" },
    "minecraft:nether_star",
    "kubejs:great_soul"
  );
  event.replaceInput(
    { output: "l2complements:piglin_rune"},
    "minecraft:nether_star",
    "kubejs:great_soul"
  );
  event.replaceInput(
    { output: "l2hostility:hostility_spawner" },
    "minecraft:nether_star",
    "kubejs:great_soul"
  );
  event.replaceInput(
    { output: "l2hostility:curse_of_pride" },
    "l2hostility:protection",
    "kubejs:great_soul"
  );
  event.replaceInput(
    { output: "l2hostility:curse_of_wrath" },
    "l2hostility:reprint",
    "kubejs:great_soul"
  );
  event.replaceInput(
    { output: "l2hostility:curse_of_wrath" },
	"l2hostility:reflect",
    "l2hostility:reprint"
  );
  event.replaceInput(
    { output: "hmag:greedy_crystal_plus" },
    "minecraft:nether_star",
    "kubejs:great_soul"
  );
  event.replaceInput(
    { output: "hmag:fortune_crystal_plus" },
    "minecraft:nether_star",
    "kubejs:great_soul"
  );
  event.replaceInput(
    { output: "spelunkery:rope_ladder" },
    "spelunkery:tangle_roots",
    "#supplementaries:ropes"
  );
  event.replaceInput(
    { output: "ftbquests:screen_1" },
    "minecraft:stone",
    "aether_redux:refined_sentrite"
  );

 event.shaped('minecraft:saddle', [
    ' L ',
    'LIL'
	], {
    L: '#forge:leather',
	I: 'minecraft:iron_ingot'
  });
 event.shaped('minecraft:saddle', [
    ' L ',
    'LIL'
	], {
    L: '#forge:leather',
	I: 'undergarden:cloggrum_ingot'
  });
 event.shaped('minecraft:saddle', [
    ' L ',
    'LIL'
	], {
    L: '#forge:leather',
	I: 'aether_redux:refined_sentrite'
  });
 event.shaped('minecraft:bundle', [
    'S',
    'L'
	], {
    L: '#forge:leather',
	S: '#forge:string'
  });
  event.shaped('minecraft:cauldron', [
    'I I',
    'I I',
    'III'
	], {
    I: 'aether_redux:refined_sentrite'
  });
  event.shaped('minecraft:hopper', [
    'I I',
    'ICI',
    ' I '
	], {
    I: 'aether_redux:refined_sentrite',
	C: '#forge:chests/wooden'
  });
  event.shaped('minecraft:hopper', [
    'ICI',
    'ICI',
    ' I '
	], {
    I: 'aether_redux:refined_sentrite',
	C: '#minecraft:logs'
  });
  event.shaped('toms_storage:ts.inventory_connector', [
    'ISI',
    'CGC',
    'ISI'
	], {
    I: 'aether_redux:refined_sentrite',
	S: 'aether_redux:sentry_chip',
	C: '#forge:chests/wooden',
	G: 'aether_redux:gravitite_ingot'
  });
  event.shaped(
  Item.of('toms_storage:ts.inventory_cable', 4), [
    'ICI'
	], {
    I: 'aether_redux:refined_sentrite',
	C: '#forge:chests/wooden'
  });
  event.shaped('toms_storage:ts.inventory_cable_connector', [
    ' QI',
    'ACS',
    ' QI'
	], {
    I: 'aether_redux:refined_sentrite',
	S: 'aether_redux:sentry_chip',
	C: '#forge:chests/wooden',
	A: 'toms_storage:ts.inventory_cable',
	Q: 'minecraft:quartz'
  });
  event.shaped('toms_storage:ts.inventory_hopper_basic', [
    'IAI',
    ' H '
	], {
    I: 'aether_redux:refined_sentrite',
	A: 'toms_storage:ts.inventory_cable',
	H: 'minecraft:hopper'
  });
  event.shaped('toms_storage:ts.storage_terminal', [
    'ISI',
    'CGA',
    'ISI'
	], {
    I: 'aether_redux:refined_sentrite',
	S: 'aether_redux:sentry_chip',
	C: '#forge:chests/wooden',
	G: 'minecraft:glowstone',
	A: '#forge:glass'
  });
  event.shaped('toms_storage:ts.crafting_terminal', [
    'CAC',
    'ATA',
    'CAC'
	], {
    C: 'minecraft:crafting_table',
	A: 'aether:golden_amber',
	T: 'toms_storage:ts.storage_terminal'
  });
  event.shaped('celestial_artifacts:bearing_stamen', [
    'EBE',
    'PFP',
    'SNS'
	], {
    E: 'l2complements:life_essence',
	B: 'minecraft:spore_blossom',
	F: 'bosses_of_mass_destruction:crystal_fruit',
	P: 'hmag:mysterious_petal',
	S: 'farmersdelight:rich_soil',
	N: 'hmag:cubic_nucleus'
  });
  event.shaped('celestial_artifacts:knight_shelter', [
    'FHF',
    'GSG',
    'TGT'
	], {
    F: 'celestial_core:midnight_fragment',
	H: 'mowziesmobs:wrought_helmet',
	S: 'hmag:ancient_shield',
	G: 'l2complements:totemic_gold_ingot',
	T: 'l2hostility:tank'
  });
  event.shaped('celestial_artifacts:angel_heart', [
    'GGG',
    'WSW',
    'TDR'
	], {
	G: 'l2complements:totemic_gold_ingot',
	T: 'l2hostility:protection',
	D: 'l2hostility:dispell',
	R: 'l2hostility:regenerate',
	W: 'celestial_core:soaring_wings',
	S: 'celestial_core:pure_nether_star'
  });
  event.shaped('celestial_artifacts:angel_pearl', [
    'GGG',
    'WPW',
    'RSK'
	], {
	G: 'l2complements:totemic_gold_ingot',
	P: 'hmag:endless_pearl',
	R: 'l2hostility:growth',
	K: 'l2hostility:killer_aura',
	W: 'celestial_core:soaring_wings',
	S: 'celestial_core:pure_nether_star'
  });
  event.shaped('celestial_artifacts:holy_talisman', [
    'CNC',
    'WSW',
    'PTP'
	], {
	T: 'minecraft:totem_of_undying',
	P: 'l2hostility:protection',
	C: 'l2hostility:tank',
	W: 'l2hostility:weakness',
	S: 'celestial_core:pure_nether_star',
	N: 'aether:iron_pendant'
  });
  event.shaped('celestial_artifacts:holy_sword', [
    'NRN',
    'WSW',
    'LDL'
	], {
	S: 'ancient_aether:valkyrum_sword',
	W: 'celestial_core:soaring_wings',
	L: 'celestial_core:light_fragment',
	N: 'celestial_core:midnight_fragment',
	R: 'l2hostility:reflect',
	D: 'l2hostility:drain'
  });
  event.shaped('celestial_artifacts:guardian_eye', [
    'SES',
    'EGE',
    'SES'
	], {
    E: 'celestial_core:ocean_essence',
	S: 'hmag:ancient_stone',
	G: 'l2complements:guardian_eye'
  });
  event.shaped('celestial_artifacts:flight_ring', [
    'BTA',
    'MGM',
    'ARB'
	], {
    B: 'l2complements:captured_wind',
	A: 'the_bumblezone:windy_air',
	M: 'l2complements:sun_membrane',
	T: 'quark:dragon_scale',
	R: 'ars_nouveau:ritual_flight',
	G: 'deep_aether:gravitite_ring'
  });
  event.shaped('celestial_artifacts:greedy_heart', [
    'LCL',
    'SHS',
    'BTB'
	], {
	H: 'celestial_core:heart_fragment',
	C: 'celestial_artifacts:nebula_cube',
	T: 'celestial_core:treasure_fragment',
	L: 'l2complements:life_essence',
	S: 'kubejs:great_soul',
	B: 'minecraft:bell'
  });
  event.shaped('celestial_artifacts:deers_mercy_amulet', [
    'O O',
    'HTH',
    ' A '
	], {
	H: 'ars_nouveau:wilden_horn',
	O: 'hmag:ogre_horn',
	T: 'celestial_core:treasure_fragment',
	A: 'minecraft:enchanted_golden_apple'
  });
  event.shaped('celestial_artifacts:deer_inscribed_amulet', [
    'F F',
    'IAI',
    'MEM'
	], {
	F: 'minecraft:feather',
	A: 'celestial_artifacts:deers_mercy_amulet',
	I: 'l2complements:totemic_gold_ingot',
	E: 'l2complements:life_essence',
	M: 'celestial_core:midnight_fragment'
  });
  event.shaped('nameless_trinkets:gods_crown', [
    'EHE',
    'GGG',
    'GCG'
	], {
    E: 'l2complements:sun_membrane',
	G: 'celestial_core:virtual_gold_ingot',
	H: 'celestial_core:heart_fragment',
	C: 'nameless_trinkets:cracked_crown'
  });
  event.shaped('l2complements:eternal_anvil', [
    'BBB',
    ' I ',
    'III'
	], {
    I: 'l2complements:eternium_ingot',
	B: 'l2complements:eternium_block'
  });
  event.shaped('l2hostility:flaming_thorn', [
    ' F ',
    ' T ',
    ' E '
	], {
    F: 'l2complements:soul_flame',
	T: 'bosses_of_mass_destruction:void_thorn',
	E: 'bosses_of_mass_destruction:blazing_eye'
  });
  event.shaped('l2hostility:book_of_omniscience', [
    'CRC',
    'EBE',
    'CPC'
	], {
    B: 'l2hostility:book_of_reprint',
	E: 'l2complements:eternium_ingot',
	C: 'apotheotic_additions:ascended_coin',
	R: 'l2hostility:ragnarok',
	P: 'l2hostility:reprint'
  });
  event.shaped('l2hostility:ring_of_divinity', [
    'IHI',
    'DCD',
    'IEI'
	], {
    I: 'l2complements:totemic_gold_ingot',
	E: 'l2complements:life_essence',
	C: 'l2hostility:chaos_ingot',
	D: 'l2hostility:dispell',
	H: 'l2complements:heirophant_green'
  });
  event.shaped('minecraft:dragon_head', [
    'ESS',
    'SBB',
    'SSS'
	], {
    E: 'minecraft:ender_eye',
	S: 'quark:dragon_scale',
	B: 'minecraft:dragon_breath'
  });
  event.shaped('ars_nouveau:novice_spell_book', [
    'GGG',
    'PBP',
    'GGG'
	], {
	G: 'minecraft:gold_nugget',
	P: 'ars_nouveau:magebloom_fiber',
	B: 'minecraft:book'
  });
  event.shaped(
  Item.of('cataclysm:void_infused_end_stone_bricks', 8), [
    'VBB',
	'BBB',
    'BBB'
	], {
	B: 'minecraft:end_stone_bricks',
	V: 'cataclysm:void_stone'
  });
  event.shaped(
  Item.of('cataclysm:polished_obsidian', 4), [
    'BB',
    'BB'
	], {
	B: 'cataclysm:obsidian_bricks'
  });
  event.shaped(
  Item.of('betterarcheology:bomb', 4), [
    ' CS',
	'CTC',
    ' C '
	], {
	S: 'minecraft:string',
	C: 'dungeonsdelight:stained_scrap',
	T: 'minecraft:tnt'
  });
  event.shaped('undergarden:catalyst', [
    'ABA',
    'CDE',
    'AFA'
    ], {
	D: 'undergarden:regalium_crystal',
	F: 'undergarden:gloomgourd_pie',
	A: 'undergarden:utherium_crystal',
	C: 'undergarden:brute_tusk',
	E: 'undergarden:glitterkelp',
	B: 'undergarden:raw_gwibling'
  });
//  event.shaped('mining_dimension:teleporter', [
//    'ABC',
//    'DEF',
//    'GHI'
//	], {
//	A: 'bloodmagic:infusedslate',
//	B: 'celestial_core:earth_core',
//	C: 'undergarden:regalium_crystal',
//	D: 'bloodmagic:lavacrystal',
//	E: 'minecraft:netherite_pickaxe',
//	F: 'embers:dawnstone_ingot',
//	G: 'spelunkery:compression_blast_miner',
//	H: 'ars_nouveau:earth_essence',
//	I: 'embers:ember_bore'
//  });	
//  event.shaped('mining_dimension:teleporter', [
//    'ABC',
//    'DEF',
//    'GHI'
//	], {
//	A: 'l2complements:sculkium_ingot',
//	B: 'celestial_core:earth_core',
//	C: 'undergarden:utherium_crystal',
//	D: 'l2complements:explosion_shard',
//	E: 'minecraft:netherite_pickaxe',
//	F: 'cataclysm:black_steel_ingot',
//	G: 'cataclysm:amethyst_crab_shell',
//	H: 'aether_redux:gravitite_ingot',
//	I: 'hmag:ancient_stone'
//  });	
  event.shaped('mining_dimension:teleporter', [
    'ABC',
    'DEF',
    'GHI'
	], {
    A: 'minecraft:emerald_ore',
	B: 'darkerdepths:porous_petrified_log',
	C: 'spelunkery:sandstone_lapis_ore',
	D: 'minecraft:deepslate_diamond_ore',
	E: 'minecraft:netherite_pickaxe',
	F: 'minecraft:nether_quartz_ore',
	G: 'undergarden:depthrock_cloggrum_ore',
	H: 'aether:zanite_ore',
	I: 'landsoficaria:chalkos_ore'
  });

  event.stonecutting('cataclysm:black_steel_wall', 'cataclysm:black_steel_block')
  event.stonecutting('cataclysm:polished_obsidian', 'cataclysm:obsidian_bricks')
  event.stonecutting('cataclysm:polished_sandstone', 'minecraft:sandstone')
  event.stonecutting('cataclysm:blackstone_pillar', 'minecraft:blackstone')
  event.stonecutting('cataclysm:blackstone_pillar', 'minecraft:polished_blackstone')
  event.stonecutting('cataclysm:blackstone_pillar', 'minecraft:polished_blackstone_bricks')
  event.stonecutting('cataclysm:void_lantern_block', 'cataclysm:void_stone')
  event.stonecutting('cataclysm:void_crystal', 'cataclysm:void_stone')
  event.stonecutting('cataclysm:pointed_icicle', 'minecraft:ice')

  event.smelting('3x minecraft:iron_nugget', 'dungeonsdelight:stained_scrap', 0.1, 100);
  event.smelting('minecraft:iron_ingot', 'dungeonsdelight:stained_scrap_block', 0.5, 400);
  event.smelting('quark:limestone', 'dawnoftimebuilder:cobbled_limestone', 0.1);
  
  event.blasting('cataclysm:black_steel_ingot', 'graveyard:dark_iron_ingot', 0.5);
  event.blasting('aquaculture:neptunium_ingot', 'aquaculture:neptunes_bounty', 1.0);
  event.blasting('3x minecraft:iron_nugget', 'dungeonsdelight:stained_scrap', 0.1, 50);
  event.blasting('minecraft:iron_ingot', 'dungeonsdelight:stained_scrap_block', 0.5, 200);
  
  event.shapeless(
  Item.of('minecraft:heart_of_the_sea', 1),
  [
    'celestial_core:ocean_essence',
    'celestial_core:heart_fragment'
  ]);
  event.shapeless(
  Item.of('minecraft:shulker_shell', 1),
  [
    'celestial_core:shulker_scrap'
  ]);
  event.shapeless(
  Item.of('minecraft:obsidian', 8),
  [
    'celestial_core:ocean_essence',
    'celestial_core:fire_essence'
  ]);
  event.shapeless(
  Item.of('minecraft:gunpowder', 8),
  [
    'celestial_core:death_essence',
    'celestial_core:fire_essence'
  ]);
  event.shapeless(
  Item.of('minecraft:sand', 16),
  [
    'celestial_core:ocean_essence',
    'celestial_core:death_essence'
  ]);
  event.shapeless(
  Item.of('aether:phoenix_helmet', 1),
  [
    'aether:obsidian_helmet',
    '4x celestial_core:fire_essence'
  ]);
  event.shapeless(
  Item.of('aether:phoenix_chestplate', 1),
  [
    'aether:obsidian_chestplate',
    '4x celestial_core:fire_essence'
  ]);
  event.shapeless(
  Item.of('aether:phoenix_leggings', 1),
  [
    'aether:obsidian_leggings',
    '4x celestial_core:fire_essence'
  ]);
  event.shapeless(
  Item.of('aether:phoenix_boots', 1),
  [
    'aether:obsidian_boots',
    '4x celestial_core:fire_essence'
  ]);
  event.shapeless(
  Item.of('aether:phoenix_gloves', 1),
  [
    'aether:obsidian_gloves',
    '4x celestial_core:fire_essence'
  ]);
  event.shapeless(
  Item.of('nameless_trinkets:nelumbo', 1),
  [
    'celestial_core:ocean_essence',
    'nameless_trinkets:dark_nelumbo'
  ]);
  event.shapeless(
  Item.of('nameless_trinkets:dark_nelumbo', 1),
  [
    'celestial_core:fire_essence',
	'nameless_trinkets:nelumbo'
  ]);
  event.shapeless(
  Item.of('dimdungeons:item_portal_key', 1),
  [
    'minecraft:name_tag',
	'minecraft:blaze_rod',
	'2x l2hostility:miracle_powder'
  ]);
  event.shapeless(
  Item.of('dimdungeons:item_blank_build_key', 1),
  [
    'minecraft:obsidian',
	'minecraft:diamond',
	'spelunkery:portal_fluid_bottle'
  ]);
  event.shapeless(
  Item.of('aether_redux:gravitite_ingot', 1),
  [
	'aether:enchanted_gravitite'
  ]);
  event.shapeless(
  Item.of('farmersdelight:straw', 1),
  [
	'2x farmersdelight:rope'
  ]);
  event.shapeless('paraglider:goddess_statue',
  [
    'spelunkery:flint_hammer_and_chisel',
    '#c:cobblestone'
  ]).damageIngredient(Item.of('spelunkery:flint_hammer_and_chisel'))
  event.shapeless('paraglider:goddess_statue',
  [
    'spelunkery:obsidian_hammer_and_chisel',
    '#c:cobblestone'
  ]).damageIngredient(Item.of('spelunkery:obsidian_hammer_and_chisel'))
  event.shapeless(
  Item.of('landsoficaria:greek_fire_grenade', 1),
  [
    'minecraft:flower_pot',
	'#forge:string',
	'hmag:fire_bottle',
	'supplementaries:lumisene_bottle'
  ]);
  event.shapeless(
  Item.of('kubejs:essence_monster_raw', 1),
  [
    '9x kubejs:essence_monster'
  ]);
  
  event.shaped('apotheotic_additions:sacrificial_shelf', [
    'GBG',
    'SSS',
    'GBG'
	], {
	G: 'minecraft:gold_block',
	B: 'bloodmagic:weakbloodshard',
	S: 'bloodmagic:etherealslate'
  });
  event.shaped('apotheotic_additions:wavebinders_shelf', [
    'GPG',
    'OSO',
    'GPG'
	], {
	G: 'minecraft:gold_block',
	P: 'l2complements:poseidite_ingot',
	S: 'l2complements:storm_core',
	O: 'celestial_core:ocean_essence'
  });
  event.shaped('apotheotic_additions:void_shelf', [
    'GVG',
    'ECE',
    'GVG'
	], {
	G: 'minecraft:gold_block',
	E: 'l2complements:void_eye',
	C: 'celestial_artifacts:nebula_cube',
	V: 'celestial_core:void_essence'
  });
  event.shaped('apotheotic_additions:terra_shelf', [
    'GGG',
    'IBI',
    'GGG'
	], {
	G: 'naturesaura:gold_powder',
	B: 'apotheosis:beeshelf',
	I: 'naturesaura:infused_iron'
  });
  event.replaceInput(
    { output: "apotheotic_additions:gilded_aerogel_skyshelf" },
    "aether:enchanted_gravitite",
    "#aether_redux:golden_swet_ball"
  );


  function compressRecipe(item1, item2, reversed) {
    event.shaped(item1, ["AAA", "AAA", "AAA"], { A: item2 });
    if (reversed) {
      event.shapeless(Item.of(item2, 9), [item1]);
    }
  }

  compressRecipe("kubejs:coin_02", "kubejs:coin_01", true);
  compressRecipe("kubejs:coin_03", "kubejs:coin_02", true);
  compressRecipe("kubejs:coin_04", "kubejs:coin_03", true);
  compressRecipe("kubejs:coin_05", "kubejs:coin_04", true);
  compressRecipe("kubejs:coin_06", "kubejs:coin_05", true);

  event.shapeless("ars_nouveau:ritual_awakening", [
    "ars_nouveau:green_archwood_log",
    "ars_nouveau:red_archwood_sapling",
    "ars_nouveau:blue_archwood_sapling",
    "ars_nouveau:green_archwood_sapling",
    "ars_nouveau:purple_archwood_sapling",
    "ars_elemental:yellow_archwood_sapling",
    "3x ars_nouveau:source_gem",
  ]);
  event.shapeless("ars_nouveau:ritual_containment", [
    "ars_nouveau:purple_archwood_log",
    "ars_nouveau:manipulation_essence",
    "3x ars_nouveau:mob_jar",
  ]);
  event.shapeless("ars_nouveau:ritual_flowering", [
    "ars_nouveau:green_archwood_log",
    "6x #minecraft:flowers",
    "ars_nouveau:earth_essence",
  ]);


  let ars_nouveau = event.recipes.ars_nouveau;

  ars_nouveau.enchanting_apparatus(
    [
      "ars_nouveau:source_gem",
      "ars_nouveau:magebloom_crop",
      "ars_nouveau:magebloom",
      "minecraft:diamond",
      "#minecraft:saplings",
      "#minecraft:saplings",
      "#minecraft:saplings",
      "#forge:seeds",
    ],
    "ars_nouveau:whirlisprig_shards",
    "ars_nouveau:whirlisprig_charm"
  );

  ars_nouveau.enchanting_apparatus(
    [
      "minecraft:netherite_ingot",
      "minecraft:gold_block",
      "minecraft:gold_block",
      "ars_nouveau:source_gem_block",
      "ars_nouveau:source_gem_block",
    ],
    "minecraft:diamond_sword",
    "ars_nouveau:enchanters_sword"
  );

	event.shaped('kubejs:upgrade_blank', [
    'CGC',
    'CPC',
    'CGC'
	], {
    C: 'minecraft:copper_ingot',
	G: 'minecraft:gold_ingot',
	P: 'minecraft:paper'
	})
	
	event.shapeless('kubejs:upgrade_heart', [
    'kubejs:upgrade_blank',
	'minecraft:slime_ball',
    'minecraft:heart_of_the_sea'
	])
	
	event.shapeless('kubejs:upgrade_gilded', [
    'kubejs:upgrade_blank',
	'minecraft:slime_ball',
    'shieldinghealth:shield_power'
	])
	
	event.shapeless('kubejs:upgrade_guarding', [
    'kubejs:upgrade_blank',
	'minecraft:slime_ball',
    'minecraft:iron_ingot',
	'minecraft:iron_ingot'
	])
	
	event.shapeless('kubejs:upgrade_quick', [
    'kubejs:upgrade_blank',
	'minecraft:sugar',
    'hmag:evil_arrow',
	'spelunkery:portabella'
	])
	
	event.shapeless('kubejs:upgrade_sniping', [
    'kubejs:upgrade_blank',
	'undergarden:blood_mushroom',
    'minecraft:spyglass',
	'minecraft:spectral_arrow'
	])
	
	event.shapeless('kubejs:upgrade_reach', [
    'kubejs:upgrade_blank',
	'minecraft:slime_ball',
    'minecraft:sticky_piston'
	])
	
	event.shapeless('kubejs:upgrade_swift', [
    'kubejs:upgrade_blank',
	'minecraft:slime_ball',
    'minecraft:redstone'
	])
	
	event.shapeless('kubejs:upgrade_quickfeet', [
    'kubejs:upgrade_blank',
	'minecraft:slime_ball',
    'the_bumblezone:sugar_water_bottle',
	'ars_nouveau:wilden_horn'
	])
	
	event.shapeless('kubejs:upgrade_lifesteal', [
    'kubejs:upgrade_blank',
	'minecraft:slime_ball',
    'undergarden:blood_globule',
	'landsoficaria:healing_spell'
	])
	
	event.shapeless('kubejs:upgrade_sharp', [
    'kubejs:upgrade_blank',
	'minecraft:slime_ball',
	'minecraft:flint'
	])
	
	event.shapeless('kubejs:upgrade_fortress', [
    'kubejs:upgrade_blank',
	'minecraft:iron_sword',
	'minecraft:piston',
	'the_bumblezone:sugar_water_bottle'
	])
	
	event.shapeless('kubejs:upgrade_force', [
    'kubejs:upgrade_blank',
	'minecraft:gunpowder',
	'hmag:bat_wing'
	])
	
	event.shaped(Item.of('kubejs:echo_extractor'),
		[
			'ABA',
			'CDC',
			'ACA'
		],
		{
			B: 'minecraft:comparator',
			A: 'minecraft:redstone',
			D: 'kubejs:spawnercore',
			C: 'minecraft:copper_ingot'
		})
	event.shapeless(Item.of('kubejs:chronicle_of_echoes'),['minecraft:book','kubejs:spawnercore'])
	
	
	event.shaped(Item.of('kubejs:item_recycler'),
    [
        'ABA',
        'CDC',
        'ACA'
    ],
    {
        D: 'minecraft:grindstone',
        B: 'quark:redstone_randomizer',
        C: 'minecraft:copper_ingot',
        A: 'spelunkery:cinnabar'
    })
	event.shapeless(Item.of('kubejs:recycling_journal'),['minecraft:book','minecraft:grindstone'])
////////////////	END
});

    



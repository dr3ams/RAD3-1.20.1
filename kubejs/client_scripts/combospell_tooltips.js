// kubejs/client_scripts/combospell_tooltips.js
// KubeJS 6 (2001.6.5) safe (uses item.nbt, never item.getTag).
// Adds concise effect descriptions + Boss/Structure/Raid drop source hints
// to all 13 rad_companion Combo Finisher gems.

const COMBOSPELL_DESCRIPTIONS = {
    'rad_companion:combat/glacial_finisher': {
        label: 'Glacial Finisher',
        color: '§b',
        summary: 'Unleashes a freezing frost nova on the final combo hit, chilling and snapping nearby foes.',
        source: 'Frostmaw, Maledictus, Stray Forts'
    },
    'rad_companion:combat/solar_flare': {
        label: 'Solar Flare',
        color: '§6',
        summary: 'Detonates a blazing solar burst on combo finish, scorching and igniting clustered enemies.',
        source: 'Ignis, Nether Gauntlet, Foundry, Scorched Mines'
    },
    'rad_companion:combat/arcing_tempest': {
        label: 'Arcing Tempest',
        color: '§e',
        summary: 'Calls down chaining lightning on the final swing, arcing shock damage across nearby targets.',
        source: 'The Harbinger, Scylla, The Aether'
    },
    'rad_companion:combat/eldritch_echo': {
        label: 'Eldritch Echo',
        color: '§5',
        summary: 'Strikes the target with a hexing arcane echo that weakens and withers foes on combo finish.',
        source: 'Ender Guardian, Night Lich, The End'
    },
    'rad_companion:combat/sanguine_tithe': {
        label: 'Sanguine Tithe',
        color: '§4',
        summary: 'Drains vitality on the final combo hit, siphoning health back to the wielder.',
        source: 'Graveyard Lich, Graveyard Crypts'
    },
    'rad_companion:combat/seismic_fangs': {
        label: 'Seismic Fangs',
        color: '§6',
        summary: 'Shatters the ground beneath your target, erupting jagged earth fangs in a shockwave.',
        source: 'Netherite Monstrosity, Ancient Remnant, Wrought Chamber'
    },
    'rad_companion:combat/gale_breaker': {
        label: 'Gale Breaker',
        color: '§f',
        summary: 'Releases a pressurized wind burst on combo finish, launching and scattering nearby enemies.',
        source: 'Wilden Chimera, Scylla, The Aether'
    },
    'rad_companion:combat/gravity_well': {
        label: 'Gravity Well',
        color: '§d',
        summary: 'Creates a brief gravitational vortex on the final hit, pulling surrounding mobs inward.',
        source: 'Obsidilith, Ender Guardian, The End'
    },
    'rad_companion:combat/venomous_blight': {
        label: 'Venomous Blight',
        color: '§2',
        summary: 'Ruptures a toxic cloud on combo finish, afflicting nearby enemies with lingering poison.',
        source: 'Void Blossom, Forgotten Guardian, Undergarden, Plague Asylum'
    },
    'rad_companion:combat/shattering_crater': {
        label: 'Shattering Crater',
        color: '§c',
        summary: 'Slams the target with a heavy concussive blast, dealing high impact AoE damage.',
        source: 'Ancient Remnant, Netherite Monstrosity, Foundry, Scorched Mines'
    },
    'rad_companion:combat/soul_tether': {
        label: 'Soul Tether',
        color: '§3',
        summary: 'Binds struck enemies with a spectral tether, linking their life force for shared damage.',
        source: 'The Leviathan, Night Lich, Undead/Creeping Crypts'
    },
    'rad_companion:combat/crimson_reaper': {
        label: 'Crimson Reaper',
        color: '§4',
        summary: 'High-risk blood magic execute that unleashes devastating finisher damage at a steep cost.',
        source: 'Graveyard Lich, Maledictus, Graveyard Crypts'
    },
    'rad_companion:combat/phantom_step': {
        label: 'Phantom Step',
        color: '§9',
        summary: 'Triggers a spectral blink on combo finish, letting you reposition through the fight.',
        source: 'Maledictus, The Leviathan, Undead/Creeping Crypts'
    }
};

ItemEvents.tooltip(event => {
    // 1. Effect summary + JEI Drop Source directly on the Apotheosis Gem item
    event.addAdvanced('apotheosis:gem', (item, advanced, text) => {
        let nbt = item.nbt;
        if (!nbt || !nbt.contains('gem')) return;

        let gemId = String(nbt.getString('gem'));
        let info = COMBOSPELL_DESCRIPTIONS[gemId];
        if (!info) return;

        text.add(Text.of(' '));
        text.add(Text.of(`${info.color}✦ Combo Finisher: §f${info.summary}`));
        text.add(Text.of(`§6• Source: §e${info.source}`));

        if (!event.shift) {
            text.add(Text.of('§8Hold [Shift] for trigger rules.'));
        } else {
            text.add(Text.of('§6• Trigger: §fFinal hit of a Better Combat weapon combo (Max 1 per weapon).'));
            text.add(Text.of('§b• Cost: §fConsumes discounted Ars Nouveau Mana (respects ICD).'));
        }
    });

    // 2. Shift-to-Expand summary on any weapon with a Combo Finisher gem socketed
    event.addAdvanced(Ingredient.all, (item, advanced, text) => {
        let nbt = item.nbt;
        if (!nbt || !nbt.contains('affix_data')) return;
        if (String(item.id) === 'apotheosis:gem') return;

        let affixData = nbt.getCompound('affix_data');
        if (!affixData.contains('gems')) return;

        let gemsList = affixData.getList('gems', 10);
        if (gemsList.size() === 0) return;

        let matched = [];
        for (let i = 0; i < gemsList.size(); i++) {
            let gemEntry = gemsList.getCompound(i);
            if (!gemEntry.contains('tag')) continue;
            let gemTag = gemEntry.getCompound('tag');
            if (!gemTag.contains('gem')) continue;

            let gemId = String(gemTag.getString('gem'));
            if (COMBOSPELL_DESCRIPTIONS[gemId]) {
                matched.push(COMBOSPELL_DESCRIPTIONS[gemId]);
            }
        }

        if (matched.length === 0) return;

        if (!event.shift) {
            text.add(Text.of('§8Hold [Shift] for Combo Finisher details.'));
        } else {
            for (let j = 0; j < matched.length; j++) {
                let m = matched[j];
                text.add(Text.of(`${m.color}✦ ${m.label}: §7${m.summary}`));
            }
        }
    });
});

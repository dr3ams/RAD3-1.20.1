// priority: 0
// ==============================================================================
// RAD 3 — L2Hostility Soft-Traits & Soft-Counters
// Compatible with Forge 1.20.1 + KubeJS 6 (Rhino-safe, zero tick loops)
// ==============================================================================
// Curated 8 Roster:
//   1. Flashfreeze  — Melee hits ramp Slowness (up to III) + freeze ticks
//   2. Spines       — Direct melee hits apply a short, capped bleed (not instant reflect)
//   3. Skittish     — Ranged hits trigger brief Speed + sideways strafe dash
//   4. Plated       — Flat Armor & Toughness bonus above 50% HP; cracks below 50%
//   5. Cornered     — Below 35% HP, gains Speed & Attack Damage (no heal/resist)
//   6. Skirmisher   — Every 4th rapid hit triggers a disengage dash + brief self-Weakness
//   7. Mirror Step  — Marks player's spot, then strikes that coordinate after 1.5s
//   8. Arcane Dampener — Rapid consecutive magic hits give the caster brief Weakness
// ==============================================================================

console.info('[RAD3 L2Soft] Server soft-counter engine loading...');

const L2SOFT_CONFIG = {
    debug: false,

    // Actionbar feedback cooldown per player (ticks). 60 ticks = 3 seconds.
    actionbarCooldownTicks: 60,

    // Combat state of mobs that unloaded/despawned (no death event) is dropped after this many ticks idle.
    stateIdleTicks: 6000,
    // Prune check runs every N hurt events (no tick loop).
    pruneEveryHits: 200,

    // Natural roll chance for high-level non-boss mobs (Lv. 120+)
    naturalSoftTraitMinLevel: 120,
    naturalSoftTraitChance: 0.16,

    // 1. Flashfreeze (Melee chill ramp)
    flashfreeze: {
        windowTicks: 80,      // 4s stack retention window
        maxStacks: 3,         // Caps at Slowness III (amp 2)
        slownessDuration: 60, // 3s
        freezeTicksPerHit: 45,
        maxFreezeTicks: 200
    },

    // 2. Spines (Capped short bleed on direct melee hits)
    spines: {
        damageRatio: 0.18,    // 18% of hit damage converted into bleed
        minTotalDamage: 1.5,  // Light hits barely tick (0.5 x 3)
        maxTotalDamage: 12.0, // Hard cap so heavy crits never one-shot you
        bleedTicks: 3,        // 3 bleed ticks
        tickInterval: 15,     // Every 0.75s (2.25s total)
        cooldownTicks: 30     // 1.5s internal cooldown per attacker
    },

    // 3. Skittish (Brief speed + strafe dash on ranged hit)
    skittish: {
        cooldownTicks: 70,    // 3.5s
        speedDuration: 50,    // 2.5s
        speedAmp: 1,          // Speed II
        dashStrength: 0.65
    },

    // 4. Plated (Flat armor + toughness above 50% HP)
    plated: {
        hpThreshold: 0.50,
        armorBonus: 12.0,
        toughnessBonus: 6.0
    },

    // 5. Cornered (Speed + Attack Damage below 35% HP)
    cornered: {
        hpThreshold: 0.35,
        speedMultiplier: 0.25,  // +25% movement speed
        damageMultiplier: 0.30  // +30% attack damage
    },

    // 6. Skirmisher (Disengage dash + brief self-slowed swing every 4 hits)
    skirmisher: {
        windowTicks: 80,      // 4s combo window
        hitsToTrigger: 4,
        dashStrength: 0.75,
        selfWeaknessDuration: 40 // 2s Weakness I on the mob (Mining Fatigue does nothing to mob melee)
    },

    // 7. Mirror Step (Delayed telegraphed strike at player's marked position)
    mirrorStep: {
        cooldownTicks: 130,   // 6.5s
        delayTicks: 30,       // 1.5s telegraph before strike
        strikeRadius: 2.25,   // Step out of 2.25 blocks to dodge cleanly
        baseDamage: 8.0,      // Scales gently with mob's attack damage
        attackScale: 0.85,
        maxDamage: 24.0
    },

    // 8. Arcane Dampener (Caster rapid-cast soft-counter)
    arcaneDampener: {
        windowTicks: 120,      // 4s combo window
        hitsToTrigger: 3,     // triggers on the 3rd rapid magic hit
        weaknessDuration: 50  // 2.5s Weakness I
    }
};

// Attribute modifier identifiers. KubeJS 2001.6.5: modifyAttribute()/removeAttribute() are the working APIs
// (AttributeModifier constructors and addTransientModifier() do not work from scripts).
const ATTR_IDS = {
    platedArmor: 'rad_plated_armor',
    platedTough: 'rad_plated_toughness',
    corneredSpeed: 'rad_cornered_speed',
    corneredDamage: 'rad_cornered_damage'
};

const BOSS_BLACKLIST = {
    'minecraft:wither': true,
    'minecraft:ender_dragon': true,
    'minecraft:warden': true,
    'minecraft:elder_guardian': true,
    'cataclysm:ignis': true,
    'cataclysm:netherite_monstrosity': true,
    'cataclysm:ender_guardian': true,
    'cataclysm:the_harbinger': true,
    'cataclysm:the_leviathan': true,
    'cataclysm:ancient_remnant': true,
    'cataclysm:maledictus': true,
    'cataclysm:scylla': true,
    'cataclysm:clawdian': true,
    'bosses_of_mass_destruction:lich': true,
    'bosses_of_mass_destruction:obsidilith': true,
    'bosses_of_mass_destruction:gauntlet': true,
    'bosses_of_mass_destruction:void_blossom': true,
    'mowziesmobs:frostmaw': true,
    'mowziesmobs:ferrous_wroughtnaut': true,
    'mowziesmobs:umvuthi': true,
    'graveyard:lich': true,
    'ars_nouveau:wilden_boss': true,
    'undergarden:forgotten_guardian': true,
    'aether:slider': true,
    'aether:valkyrie_queen': true,
    'aether:sun_spirit': true,
    'landsoficaria:captain_revenant': true,
    'landsoficaria:arachne': true
};

const SOFT_TRAIT_POOL = [
    'rad_l2soft:flashfreeze',
    'rad_l2soft:spines',
    'rad_l2soft:skittish',
    'rad_l2soft:plated',
    'rad_l2soft:cornered',
    'rad_l2soft:skirmisher',
    'rad_l2soft:mirror_step',
    'rad_l2soft:arcane_dampener'
];

const SOFT_TRAIT_LABELS = {
    'rad_l2soft:flashfreeze': '§b❄ Flashfreeze',
    'rad_l2soft:spines': '§c✹ Spines',
    'rad_l2soft:skittish': '§a⚡ Skittish',
    'rad_l2soft:plated': '§7⛨ Plated',
    'rad_l2soft:cornered': '§4☠ Cornered',
    'rad_l2soft:skirmisher': '§6⚔ Skirmisher',
    'rad_l2soft:mirror_step': '§d✦ Mirror Step',
    'rad_l2soft:arcane_dampener': '§5✦ Arcane Dampener'
};

// Backward-compatible aliases if any existing mob still holds v2 IDs
const LEGACY_ALIASES = {
    'rad_l2soft:frostbite_guard': 'rad_l2soft:flashfreeze',
    'rad_l2soft:staggering_ward': 'rad_l2soft:skirmisher'
};

// ==============================================================================
// JAVA CLASS BINDINGS (Safe Lazy Load)
// ==============================================================================
let MobTraitCap = null;
let l2ApiReady = false;
let $TagKey = null;
let $Registries = null;
let $ResourceLocation = null;
let MAGIC_DAMAGE_TAGS = [];
let $RegistryManager = null;
let traitRegistryCache = null;

try {
    MobTraitCap = Java.loadClass('dev.xkmc.l2hostility.content.capability.mob.MobTraitCap');
    l2ApiReady = true;
} catch (err) {
    console.warn('[RAD3 L2Soft] MobTraitCap class not bound (using ForgeCaps NBT fallback): ' + err);
}

try {
    $RegistryManager = Java.loadClass('net.minecraftforge.registries.RegistryManager');
} catch (err) {}

try {
    $TagKey = Java.loadClass('net.minecraft.tags.TagKey');
    $Registries = Java.loadClass('net.minecraft.core.registries.Registries');
    $ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');
    let tagIds = [
        'minecraft:witch_resistant_to',
        'forge:is_magic',
        'c:is_magic',
        'l2damagetracker:is_magic'
    ];
    for (let i = 0; i < tagIds.length; i++) {
        MAGIC_DAMAGE_TAGS.push($TagKey.create($Registries.DAMAGE_TYPE, new $ResourceLocation(tagIds[i])));
    }
} catch (e) {}

// ==============================================================================
// RUNTIME TRACKERS (Cleaned up on mob death)
// ==============================================================================
const actionbarCooldowns = {};
// mobUuid -> { touched, skittish, mirror, players: { playerUuid -> { ffStacks, ffTick, spines, skHits, skTick, arcHits, arcTick } } }
// One entry per fighting mob: death deletes it in O(1); mobs that unload without dying are pruned when idle.
const mobState = {};
let hurtCounter = 0;

function stateOf(mobUuid, now) {
    let st = mobState[mobUuid];
    if (!st) {
        st = { touched: now, skittish: 0, mirror: 0, players: {} };
        mobState[mobUuid] = st;
    }
    st.touched = now;
    return st;
}

function pairOf(st, playerUuid) {
    let p = st.players[playerUuid];
    if (!p) {
        p = { ffStacks: 0, ffTick: -99999, spines: -99999, skHits: 0, skTick: -99999, arcHits: 0, arcTick: -99999 };
        st.players[playerUuid] = p;
    }
    return p;
}

function pruneIdleState(now) {
    let keys = Object.keys(mobState);
    for (let i = 0; i < keys.length; i++) {
        if (now - mobState[keys[i]].touched > L2SOFT_CONFIG.stateIdleTicks) delete mobState[keys[i]];
    }
    let pkeys = Object.keys(actionbarCooldowns);
    for (let i = 0; i < pkeys.length; i++) {
        if (now - actionbarCooldowns[pkeys[i]] > L2SOFT_CONFIG.stateIdleTicks) delete actionbarCooldowns[pkeys[i]];
    }
}

/** urgent = must reach the player (dodge prompts, state changes): bypasses the shared hint cooldown. */
function sendSubtleHint(player, messageStr, urgent) {
    if (!player || !player.isPlayer()) return;
    let now = Number(player.level.time);
    let key = String(player.stringUuid);
    let last = actionbarCooldowns[key] || 0;
    if (!urgent && now - last < L2SOFT_CONFIG.actionbarCooldownTicks) return;

    actionbarCooldowns[key] = now;
    player.setStatusMessage(Text.of(String(messageStr)));
}

function spawnParticlesSafe(level, particleId, x, y, z, count, dx, dy, dz, speed) {
    try {
        level.spawnParticles(particleId, true, x, y, z, dx, dy, dz, count, speed);
    } catch (e) {}
}

function setAttrModifier(entity, attributeId, identifier, value, operation) {
    try {
        entity.modifyAttribute(attributeId, identifier, value, operation);
        return true;
    } catch (e) {
        if (L2SOFT_CONFIG.debug) console.warn('[RAD3 L2Soft] modifyAttribute error: ' + e);
        return false;
    }
}

function clearAttrModifier(entity, attributeId, identifier) {
    try {
        entity.removeAttribute(attributeId, identifier);
        return true;
    } catch (e) {
        if (L2SOFT_CONFIG.debug) console.warn('[RAD3 L2Soft] removeAttribute error: ' + e);
        return false;
    }
}

// ==============================================================================
// L2HOSTILITY CAPABILITY & SOFT-TRAIT HELPERS
// ==============================================================================
function getTraitCap(entity) {
    if (!l2ApiReady || !entity || !entity.isLiving()) return null;
    try {
        if (MobTraitCap.HOLDER && MobTraitCap.HOLDER.isProper(entity)) {
            return MobTraitCap.HOLDER.getObject(entity);
        }
    } catch (e) {}
    return null;
}

function getTraitMap(entity, cap) {
    let result = {};
    if (cap) {
        try {
            let mapObj = cap.traits || (cap.getTraits ? cap.getTraits() : null);
            if (mapObj && mapObj.entrySet) {
                let entries = mapObj.entrySet().iterator();
                while (entries.hasNext()) {
                    let entry = entries.next();
                    let trait = entry.getKey();
                    let lv = entry.getValue();
                    let id = null;
                    if (trait) {
                        if (trait.getID) id = String(trait.getID());
                        else if (trait.getRegistryName) id = String(trait.getRegistryName());
                    }
                    if (id) result[id] = Number(lv);
                }
            }
        } catch (e) {}
    }

    // Full-NBT fallback ONLY when the L2Hostility API could not be bound: serializing a whole entity on every hit
    // and every spawn (most mobs have no traits, so the map is usually empty) is expensive.
    if (!l2ApiReady && Object.keys(result).length === 0 && entity) {
        try {
            let nbt = entity.nbt;
            if (nbt && nbt.contains('ForgeCaps')) {
                let caps = nbt.getCompound('ForgeCaps');
                let hostCap = null;
                if (caps.contains('l2hostility:mob_trait')) hostCap = caps.getCompound('l2hostility:mob_trait');
                else if (caps.contains('l2hostility:trait')) hostCap = caps.getCompound('l2hostility:trait');

                if (hostCap && hostCap.contains('traits')) {
                    let traitsTag = hostCap.getCompound('traits');
                    let keys = traitsTag.getAllKeys().iterator();
                    while (keys.hasNext()) {
                        let k = String(keys.next());
                        result[k] = Number(traitsTag.getInt(k));
                    }
                }
            }
        } catch (e) {}
    }
    return result;
}

function removeTraitById(cap, entity, targetId) {
    if (!cap) return false;
    try {
        let mapObj = cap.traits || (cap.getTraits ? cap.getTraits() : null);
        if (!mapObj || !mapObj.keySet) return false;
        let toRemove = null;
        let it = mapObj.keySet().iterator();
        while (it.hasNext()) {
            let trait = it.next();
            let id = trait.getID ? String(trait.getID()) : (trait.getRegistryName ? String(trait.getRegistryName()) : '');
            if (id === targetId) {
                toRemove = trait;
                break;
            }
        }
        if (toRemove !== null) {
            cap.removeTrait(toRemove);
            if (cap.syncToClient) cap.syncToClient(entity);
            return true;
        }
    } catch (e) {}
    return false;
}

function isBossEntity(entity) {
    let id = String(entity.type);
    if (BOSS_BLACKLIST[id]) return true;
    // RAD Companion elites in their boss form (DRBoss:1b)
    try {
        if (entity.isBoss && entity.isBoss()) return true;
    } catch (e) {}
    try {
        if (entity.entityType.is('forge:bosses')) return true;
        if (entity.entityType.is('l2hostility:boss_trait_blacklist')) return true;
    } catch (e) {}
    return false;
}

function initPlatedIfNeeded(entity) {
    if (!entity || !entity.isAlive()) return;
    if (entity.persistentData.getBoolean('radPlatedCracked')) return;
    let maxHp = entity.maxHealth || 20;
    if (entity.health > maxHp * L2SOFT_CONFIG.plated.hpThreshold) {
        setAttrModifier(entity, 'minecraft:generic.armor', ATTR_IDS.platedArmor, L2SOFT_CONFIG.plated.armorBonus, 'addition');
        setAttrModifier(entity, 'minecraft:generic.armor_toughness', ATTR_IDS.platedTough, L2SOFT_CONFIG.plated.toughnessBonus, 'addition');
        entity.persistentData.putBoolean('radPlatedActive', true);
    }
}

function applyCornered(entity) {
    setAttrModifier(entity, 'minecraft:generic.movement_speed', ATTR_IDS.corneredSpeed, L2SOFT_CONFIG.cornered.speedMultiplier, 'multiply_total');
    setAttrModifier(entity, 'minecraft:generic.attack_damage', ATTR_IDS.corneredDamage, L2SOFT_CONFIG.cornered.damageMultiplier, 'multiply_total');
}

/** The L2Hostility trait registry (l2hostility:trait), where the startup script registers the 7 soft traits. */
function traitRegistry() {
    if (traitRegistryCache === null && $RegistryManager && $ResourceLocation) {
        try {
            traitRegistryCache = $RegistryManager.ACTIVE.getRegistry(new $ResourceLocation('l2hostility', 'trait')) || false;
        } catch (e) {
            traitRegistryCache = false;
        }
    }
    return traitRegistryCache || null;
}

/**
 * Puts the soft trait into the mob's L2Hostility trait list (shown in the trait line above the mob, saved with it).
 * Needs the startup registration (l2hostility_soft_traits.js). Returns false if it could not (the engine still works
 * from persistentData then, the trait just is not displayed).
 */
function addSoftTraitToCap(entity, cap, traitId) {
    if (!cap) return false;
    try {
        let reg = traitRegistry();
        if (!reg) return false;
        let trait = reg.getValue(new $ResourceLocation(traitId));
        if (!trait || String(reg.getKey(trait)) !== traitId) return false;
        if (cap.setTrait) {
            cap.setTrait(trait, 1);
        } else if (cap.traits && cap.traits.put) {
            cap.traits.put(trait, 1);
        } else {
            return false;
        }
        if (cap.syncToClient) cap.syncToClient(entity);
        return true;
    } catch (e) {
        if (L2SOFT_CONFIG.debug) console.warn('[RAD3 L2Soft] could not add ' + traitId + ' to the trait list: ' + e);
        return false;
    }
}

function assignSoftTrait(entity, traitId, cap) {
    let normalized = LEGACY_ALIASES[traitId] || traitId;
    entity.persistentData.putString('radSoftTrait', String(normalized));
    addSoftTraitToCap(entity, cap, normalized);
    if (normalized === 'rad_l2soft:plated') {
        initPlatedIfNeeded(entity);
    }
}

function getEntitySoftTrait(entity, traitMap) {
    for (let i = 0; i < SOFT_TRAIT_POOL.length; i++) {
        if (traitMap[SOFT_TRAIT_POOL[i]]) return SOFT_TRAIT_POOL[i];
    }
    if (entity.persistentData && entity.persistentData.contains('radSoftTrait')) {
        let val = String(entity.persistentData.getString('radSoftTrait'));
        if (val) return LEGACY_ALIASES[val] || val;
    }
    return null;
}

function pickRandomSoftTrait() {
    return SOFT_TRAIT_POOL[Math.floor(Math.random() * SOFT_TRAIT_POOL.length)];
}

// ==============================================================================
// DAMAGE SOURCE CLASSIFICATION (MC 1.20.1 / Rhino-Safe)
// ==============================================================================
function getDamageMsgId(source) {
    if (!source) return '';
    try {
        if (source.type && typeof source.type === 'function') {
            let dt = source.type();
            if (dt && dt.msgId) return String(dt.msgId()).toLowerCase();
        }
    } catch (e) {}
    try {
        if (source.getMsgId) return String(source.getMsgId()).toLowerCase();
    } catch (e) {}
    let raw = String(source).toLowerCase();
    let start = raw.indexOf('(');
    let end = raw.lastIndexOf(')');
    if (start !== -1 && end > start) {
        return raw.substring(start + 1, end).trim();
    }
    return raw;
}

function isMagicDamage(source) {
    if (!source) return false;
    if (source.is && MAGIC_DAMAGE_TAGS.length > 0) {
        for (let i = 0; i < MAGIC_DAMAGE_TAGS.length; i++) {
            try {
                if (source.is(MAGIC_DAMAGE_TAGS[i])) return true;
            } catch (e) {}
        }
    }
    let id = getDamageMsgId(source);
    return id.includes('magic')
        || id.includes('spell')
        || id.includes('arcane')
        || id.includes('freeze')
        || id.includes('frost')
        || id.includes('cold')
        || id.includes('ice')
        || id.includes('lightning')
        || id.includes('holy')
        || id.includes('eldritch')
        || id.includes('evocation')
        || id.includes('blood')
        || id.includes('ender')
        || id.includes('nature')
        || id.includes('wither')
        || id.includes('sonic')
        || id.includes('mana')
        || id.includes('curse')
        || id.includes('soul')
        || id.includes('ars_nouveau')
        || id.includes('irons_spellbooks');
}

function isMeleeDamage(source) {
    if (!source || isMagicDamage(source)) return false;
    let id = getDamageMsgId(source);
    return id === 'player'
        || id === 'mob'
        || id.includes('melee')
        || id.includes('slash')
        || id.includes('sting')
        || id.includes('attack')
        || id.includes('weapon');
}

function isRangedDamage(source, attacker, target) {
    if (!source) return false;
    let id = getDamageMsgId(source);
    if (id.includes('arrow') || id.includes('trident') || id.includes('thrown') || id.includes('projectile') || id.includes('bullet') || id.includes('bolt') || id.includes('fireball')) {
        return true;
    }
    // Any indirect entity hit (arrows, modded bolts, spell projectiles)
    if (source.immediate && source.actual && source.immediate !== source.actual) {
        return true;
    }
    // Distance check for instant hitscan/raycast spells from afar
    if (attacker && target && !isMeleeDamage(source)) {
        let dx = attacker.x - target.x;
        let dy = attacker.y - target.y;
        let dz = attacker.z - target.z;
        if ((dx * dx + dy * dy + dz * dz) >= 25.0) return true; // 5+ blocks
    }
    return false;
}

// ==============================================================================
// 1. SPAWN SANITIZER & SOFT-TRAIT INITIALIZER (Zero Tick Loops)
// ==============================================================================
// EntityEvents.spawned also fires every time a mob is LOADED from disk (chunk load), so everything here is
// idempotent: the natural roll happens once per mob (radSoftRolled), and modifiers are re-applied after a reload.
EntityEvents.spawned(event => {
    const { entity, level } = event;
    if (level.isClientSide() || !entity.isLiving() || entity.isPlayer() || !entity.isMonster()) return;

    // Synchronous guard: strip null trait keys (a trait id that is no longer registered, e.g. after a failed
    // startup registration) before MobTraitCap.tick() runs on them
    try {
        let immediateCap = getTraitCap(entity);
        if (immediateCap && immediateCap.traits && immediateCap.traits.containsKey(null)) {
            immediateCap.traits.remove(null);
            if (immediateCap.syncToClient) immediateCap.syncToClient(entity);
        }
    } catch (e) {}

    event.server.scheduleInTicks(1, () => {
        if (!entity || !entity.isAlive()) return;
        let cap = getTraitCap(entity);
        let traits = getTraitMap(entity, cap);
        let changed = false;
        let boss = isBossEntity(entity);

        if (cap) {
            // A. Ban Dementor + Dispell natural combo
            if (traits['l2hostility:dementor'] && traits['l2hostility:dispell']) {
                let dropId = Math.random() < 0.5 ? 'l2hostility:dementor' : 'l2hostility:dispell';
                if (removeTraitById(cap, entity, dropId)) {
                    delete traits[dropId];
                    changed = true;
                }
            }

            // B. Enforce Boss Blacklist
            if (boss) {
                let banned = ['l2hostility:adaptive', 'l2hostility:regenerate', 'l2hostility:reprint', 'l2hostility:ragnarok'];
                for (let i = 0; i < banned.length; i++) {
                    if (traits[banned[i]] && removeTraitById(cap, entity, banned[i])) {
                        delete traits[banned[i]];
                        changed = true;
                    }
                }
            }

            // C. Replace Reprint, or roll a natural Soft-Trait ONCE on Lv. 120+ non-boss mobs
            if (traits['l2hostility:reprint']) {
                removeTraitById(cap, entity, 'l2hostility:reprint');
                delete traits['l2hostility:reprint'];
                assignSoftTrait(entity, pickRandomSoftTrait(), cap);
                changed = true;
            } else if (!boss && !entity.persistentData.getBoolean('radSoftRolled')
                    && cap.getLevel && cap.getLevel() >= L2SOFT_CONFIG.naturalSoftTraitMinLevel) {
                entity.persistentData.putBoolean('radSoftRolled', true);
                if (!getEntitySoftTrait(entity, traits) && Math.random() < L2SOFT_CONFIG.naturalSoftTraitChance) {
                    assignSoftTrait(entity, pickRandomSoftTrait(), cap);
                }
            }

            if (changed && cap.syncToClient) {
                try { cap.syncToClient(entity); } catch (e) {}
            }
        }

        // Re-apply modifiers that do not survive a reload
        let existingSoft = getEntitySoftTrait(entity, traits);
        // Mobs from v3/v3.1 only have it in persistentData: add it to the trait list so it shows
        if (existingSoft && cap && !traits[existingSoft]) addSoftTraitToCap(entity, cap, existingSoft);
        if (existingSoft === 'rad_l2soft:plated') {
            initPlatedIfNeeded(entity);
        } else if (existingSoft === 'rad_l2soft:cornered' && entity.persistentData.getBoolean('radCorneredActive')) {
            applyCornered(entity);
        }
    });
});

// ==============================================================================
// 2. COMBAT ENGINE: CURATED 7 SOFT-TRAITS & SUBTLE ACTIONBAR FEEDBACK
// ==============================================================================
EntityEvents.hurt(event => {
    const { entity, source, level, server } = event;
    if (level.isClientSide() || !entity.isLiving()) return;

    let attacker = source.actual;
    let now = Number(level.time);
    if (++hurtCounter % L2SOFT_CONFIG.pruneEveryHits === 0) pruneIdleState(now);

    // --------------------------------------------------------------------------
    // CASE A: Player hits a Mob
    // --------------------------------------------------------------------------
    if (attacker && attacker.isPlayer() && !entity.isPlayer()) {
        let cap = getTraitCap(entity);
        let traits = getTraitMap(entity, cap);
        let softTrait = getEntitySoftTrait(entity, traits);
        let msgId = getDamageMsgId(source);
        let melee = isMeleeDamage(source);
        let magic = isMagicDamage(source);
        let ranged = isRangedDamage(source, attacker, entity);
        let mobUuid = String(entity.stringUuid);
        let playerUuid = String(attacker.stringUuid);

        if (L2SOFT_CONFIG.debug) {
            attacker.tell(Text.of('§8[L2Soft] §7msgId=§f' + msgId + ' §7melee=§e' + melee + ' §7ranged=§a' + ranged + ' §7magic=§d' + magic + ' §7soft=§b' + (softTrait || 'none')));
        }

        // A1. Subtle Actionbar Feedback for Vanilla L2Hostility Traits
        if (traits['l2hostility:dementor'] && melee) {
            sendSubtleHint(attacker, '§b✦ Dementor: §7Physical damage reduced — try magic or burst.');
        } else if (traits['l2hostility:dispell'] && magic) {
            sendSubtleHint(attacker, '§d✦ Dispell: §7Magic damage reduced & brief enchant dampen.');
        } else if (traits['l2hostility:adaptive']) {
            let lastType = attacker.persistentData.getString('radLastAdaptType');
            let streak = attacker.persistentData.getInt('radLastAdaptStreak');
            if (lastType === msgId) {
                streak++;
                if (streak >= 3) {
                    sendSubtleHint(attacker, '§e✦ Adaptive: §7Target is adapting to this damage type — mix sources.');
                    streak = 0;
                }
            } else {
                streak = 1;
                attacker.persistentData.putString('radLastAdaptType', msgId);
            }
            attacker.persistentData.putInt('radLastAdaptStreak', streak);
        }

        if (!softTrait) return;
        let st = stateOf(mobUuid, now);
        let pair = pairOf(st, playerUuid);

        // 1. FLASHFREEZE (Melee chill ramp — stacks Slowness I -> III + freeze ticks)
        if (softTrait === 'rad_l2soft:flashfreeze' && melee) {
            let cfg = L2SOFT_CONFIG.flashfreeze;
            pair.ffStacks = (now - pair.ffTick) > cfg.windowTicks ? 1 : Math.min(cfg.maxStacks, pair.ffStacks + 1);
            pair.ffTick = now;

            let amp = pair.ffStacks - 1;
            attacker.potionEffects.add('minecraft:slowness', cfg.slownessDuration, amp, false, true);
            let curFreeze = attacker.getTicksFrozen ? attacker.getTicksFrozen() : 0;
            if (attacker.setTicksFrozen) {
                attacker.setTicksFrozen(Math.min(cfg.maxFreezeTicks, curFreeze + cfg.freezeTicksPerHit));
            }
            spawnParticlesSafe(level, 'minecraft:snowflake', attacker.x, attacker.y + 1.0, attacker.z, 6, 0.3, 0.4, 0.3, 0.02);
            sendSubtleHint(attacker, '§b❄ Flashfreeze (' + pair.ffStacks + '/' + cfg.maxStacks + '): §7Melee chill stacking — burst or disengage.');
        }

        // 2. SPINES (Direct melee hit deals capped thorns as a 3-tick bleed)
        if (softTrait === 'rad_l2soft:spines' && melee) {
            let cfg = L2SOFT_CONFIG.spines;
            if ((now - pair.spines) >= cfg.cooldownTicks) {
                pair.spines = now;
                let hitDmg = Number(event.damage || 4.0);
                let totalBleed = Math.min(cfg.maxTotalDamage, Math.max(cfg.minTotalDamage, hitDmg * cfg.damageRatio));
                let perTick = Math.round((totalBleed / cfg.bleedTicks) * 10) / 10;

                sendSubtleHint(attacker, '§c✹ Spines: §7Thorns drew blood (' + perTick + ' x' + cfg.bleedTicks + ') — sustain or pace heavy hits.');
                for (let t = 1; t <= cfg.bleedTicks; t++) {
                    server.scheduleInTicks(t * cfg.tickInterval, () => {
                        if (!attacker || !attacker.isAlive() || attacker.isCreative() || attacker.isSpectator()) return;
                        try {
                            let src = level.damageSources().thorns(entity);
                            attacker.attack(src, perTick);
                        } catch (e) {
                            attacker.attack(perTick);
                        }
                        spawnParticlesSafe(level, 'minecraft:crit', attacker.x, attacker.y + 1.0, attacker.z, 4, 0.25, 0.3, 0.25, 0.05);
                    });
                }
            }
        }

        // 3. SKITTISH (Ranged hit triggers brief Speed II + sideways strafe dash)
        if (softTrait === 'rad_l2soft:skittish' && ranged) {
            let cfg = L2SOFT_CONFIG.skittish;
            if ((now - st.skittish) >= cfg.cooldownTicks) {
                st.skittish = now;
                entity.potionEffects.add('minecraft:speed', cfg.speedDuration, cfg.speedAmp, false, true);

                let dx = entity.x - attacker.x;
                let dz = entity.z - attacker.z;
                let dist = Math.max(0.1, Math.sqrt(dx * dx + dz * dz));
                let side = Math.random() < 0.5 ? 1.0 : -1.0;
                // Perpendicular sideways strafe vector
                let sx = (-dz / dist) * side * cfg.dashStrength;
                let sz = (dx / dist) * side * cfg.dashStrength;
                entity.addMotion(sx, 0.18, sz);
                entity.hurtMarked = true;
                spawnParticlesSafe(level, 'minecraft:cloud', entity.x, entity.y + 0.5, entity.z, 8, 0.3, 0.2, 0.3, 0.05);
                level.playSound(null, entity.x, entity.y, entity.z, 'minecraft:entity.fox.aggro', 'hostile', 0.6, 1.4);
                sendSubtleHint(attacker, '§a⚡ Skittish: §7Target darted sideways — lead or time your shots.');
            }
        }

        // 4. PLATED (Armor & Toughness bonus above 50% HP; cracks below 50%)
        if (softTrait === 'rad_l2soft:plated') {
            if (!entity.persistentData.getBoolean('radPlatedCracked')) {
                if (!entity.persistentData.getBoolean('radPlatedActive')) {
                    initPlatedIfNeeded(entity);
                }
                server.scheduleInTicks(1, () => {
                    if (!entity || !entity.isAlive()) return;
                    let ratio = entity.health / Math.max(1.0, entity.maxHealth);
                    if (ratio <= L2SOFT_CONFIG.plated.hpThreshold && !entity.persistentData.getBoolean('radPlatedCracked')) {
                        clearAttrModifier(entity, 'minecraft:generic.armor', ATTR_IDS.platedArmor);
                        clearAttrModifier(entity, 'minecraft:generic.armor_toughness', ATTR_IDS.platedTough);
                        entity.persistentData.putBoolean('radPlatedActive', false);
                        entity.persistentData.putBoolean('radPlatedCracked', true);
                        spawnParticlesSafe(level, 'minecraft:crit', entity.x, entity.y + 1.0, entity.z, 14, 0.4, 0.5, 0.4, 0.12);
                        level.playSound(null, entity.x, entity.y, entity.z, 'minecraft:item.shield.break', 'hostile', 0.85, 0.9);
                        sendSubtleHint(attacker, '§7⛨ Plated: §aArmor cracked! §7Target now takes full damage.', true);
                    } else if (ratio > L2SOFT_CONFIG.plated.hpThreshold) {
                        sendSubtleHint(attacker, '§7⛨ Plated: §7Heavy plating above 50% HP — break through to shatter it.');
                    }
                });
            }
        }

        // 5. CORNERED (Below 35% HP, gains Speed & Attack Damage — no heal/resist)
        if (softTrait === 'rad_l2soft:cornered' && !entity.persistentData.getBoolean('radCorneredActive')) {
            server.scheduleInTicks(1, () => {
                if (!entity || !entity.isAlive()) return;
                let ratio = entity.health / Math.max(1.0, entity.maxHealth);
                if (ratio <= L2SOFT_CONFIG.cornered.hpThreshold && !entity.persistentData.getBoolean('radCorneredActive')) {
                    entity.persistentData.putBoolean('radCorneredActive', true);
                    applyCornered(entity);
                    spawnParticlesSafe(level, 'minecraft:angry_villager', entity.x, entity.y + 1.2, entity.z, 8, 0.4, 0.4, 0.4, 0.05);
                    level.playSound(null, entity.x, entity.y, entity.z, 'minecraft:entity.ravager.roar', 'hostile', 0.55, 1.35);
                    sendSubtleHint(attacker, '§4☠ Cornered: §7Target is enraged — faster and hits harder!', true);
                }
            });
        }

        // 6. SKIRMISHER (Every 4th rapid hit -> disengage dash + brief self-Weakness)
        if (softTrait === 'rad_l2soft:skirmisher' && melee) {
            let cfg = L2SOFT_CONFIG.skirmisher;
            pair.skHits = (now - pair.skTick) > cfg.windowTicks ? 1 : pair.skHits + 1;
            pair.skTick = now;

            if (pair.skHits >= cfg.hitsToTrigger) {
                pair.skHits = 0;
                let dx = entity.x - attacker.x;
                let dz = entity.z - attacker.z;
                let dist = Math.max(0.1, Math.sqrt(dx * dx + dz * dz));
                let side = Math.random() < 0.5 ? 0.55 : -0.55;
                // Backward + slight sideways disengage
                let vx = ((dx / dist) + (-dz / dist) * side) * cfg.dashStrength;
                let vz = ((dz / dist) + (dx / dist) * side) * cfg.dashStrength;
                entity.addMotion(vx, 0.24, vz);
                entity.hurtMarked = true;
                entity.potionEffects.add('minecraft:weakness', cfg.selfWeaknessDuration, 0, false, true);
                spawnParticlesSafe(level, 'minecraft:sweep_attack', entity.x, entity.y + 1.0, entity.z, 2, 0.2, 0.2, 0.2, 0.0);
                level.playSound(null, entity.x, entity.y, entity.z, 'minecraft:entity.player.attack.sweep', 'hostile', 0.7, 1.25);
                sendSubtleHint(attacker, '§6⚔ Skirmisher: §7Target disengaged — chase or reset your burst.');
            }
        }

        // 7. MIRROR STEP (Marks player's spot, strikes after 1.5s if player stays put)
        if (softTrait === 'rad_l2soft:mirror_step') {
            let cfg = L2SOFT_CONFIG.mirrorStep;
            if ((now - st.mirror) >= cfg.cooldownTicks) {
                st.mirror = now;
                let mx = attacker.x;
                let my = attacker.y;
                let mz = attacker.z;

                // Initial telegraph ring + sound
                spawnParticlesSafe(level, 'minecraft:dragon_breath', mx, my + 0.15, mz, 16, 0.8, 0.05, 0.8, 0.01);
                level.playSound(null, mx, my, mz, 'minecraft:block.amethyst_block.chime', 'hostile', 0.9, 0.7);
                sendSubtleHint(attacker, '§d✦ Mirror Step: §7Your footing is marked — move before it strikes!', true);

                // Mid-telegraph pulse at 0.75s
                server.scheduleInTicks(Math.floor(cfg.delayTicks / 2), () => {
                    if (!entity || !entity.isAlive() || entity.isRemoved()) return;
                    spawnParticlesSafe(level, 'minecraft:dragon_breath', mx, my + 0.2, mz, 18, 0.7, 0.1, 0.7, 0.02);
                    level.playSound(null, mx, my, mz, 'minecraft:block.amethyst_block.chime', 'hostile', 0.8, 1.2);
                });

                // Delayed strike at 1.5s
                server.scheduleInTicks(cfg.delayTicks, () => {
                    if (!entity || !entity.isAlive() || entity.isRemoved()) return;
                    spawnParticlesSafe(level, 'minecraft:explosion', mx, my + 0.5, mz, 1, 0.0, 0.0, 0.0, 0.0);
                    spawnParticlesSafe(level, 'minecraft:witch', mx, my + 0.6, mz, 20, 0.7, 0.6, 0.7, 0.08);
                    level.playSound(null, mx, my, mz, 'minecraft:entity.evoker.cast_spell', 'hostile', 0.9, 0.85);

                    if (!attacker || !attacker.isAlive() || attacker.isCreative() || attacker.isSpectator()) return;
                    let dx = attacker.x - mx;
                    let dy = attacker.y - my;
                    let dz = attacker.z - mz;
                    let distSq = dx * dx + dy * dy + dz * dz;
                    if (distSq <= cfg.strikeRadius * cfg.strikeRadius) {
                        let mobAtk = 6.0;
                        try {
                            mobAtk = Number(entity.getAttributeTotalValue('minecraft:generic.attack_damage'));
                        } catch (e) {}
                        let strikeDmg = Math.min(cfg.maxDamage, cfg.baseDamage + mobAtk * cfg.attackScale);
                        try {
                            attacker.attack(level.damageSources().mobAttack(entity), strikeDmg);
                        } catch (e) {
                            attacker.attack(strikeDmg);
                        }
                    }
                });
            }
        }

        // 8. ARCANE DAMPENER (Caster soft-counter: 3 rapid magic hits give the caster brief Weakness I)
        if (softTrait === 'rad_l2soft:arcane_dampener' && magic) {
            let cfg = L2SOFT_CONFIG.arcaneDampener;
            pair.arcHits = (now - pair.arcTick) > cfg.windowTicks ? 1 : pair.arcHits + 1;
            pair.arcTick = now;

            if (pair.arcHits >= cfg.hitsToTrigger) {
                pair.arcHits = 0;
                attacker.potionEffects.add('minecraft:weakness', cfg.weaknessDuration, 0, false, true);
                spawnParticlesSafe(level, 'minecraft:witch', entity.x, entity.y + 1.0, entity.z, 10, 0.35, 0.4, 0.35, 0.05);
                level.playSound(null, entity.x, entity.y, entity.z, 'minecraft:block.enchantment_table.use', 'hostile', 0.65, 0.7);
                sendSubtleHint(attacker, '§5✦ Arcane Dampener: §7Rapid casts dampened — pace heavy spells.');
            }
        }
    }

    // --------------------------------------------------------------------------
    // CASE B: Mob hits a Player (Subtle feedback for Ragnarok / Corrosion / Erosion)
    // --------------------------------------------------------------------------
    if (entity.isPlayer() && attacker && !attacker.isPlayer()) {
        let cap = getTraitCap(attacker);
        let traits = getTraitMap(attacker, cap);
        if (traits['l2hostility:ragnarok']) {
            sendSubtleHint(entity, '§c✦ Ragnarok: §7A piece of gear was briefly sealed!');
        } else if (traits['l2hostility:corrosion'] || traits['l2hostility:erosion']) {
            sendSubtleHint(entity, '§2✦ Acidic Strikes: §7Equipment durability is under pressure.');
        }
    }
});

// Cleanup on mob death: O(1) (state is keyed by the mob)
EntityEvents.death(event => {
    const { entity } = event;
    if (!entity || entity.isPlayer()) return;
    delete mobState[String(entity.stringUuid)];
});

// ==============================================================================
// 3. BUILT-IN TEST & DEBUG COMMANDS (/l2soft)
// ==============================================================================
ServerEvents.commandRegistry(event => {
    const { commands: Commands } = event;

    function spawnDummy(player, traitId, hp) {
        let maxHp = hp || 400;
        let zombie = player.level.createEntity('minecraft:zombie');
        zombie.setPos(player.x + 3, player.y, player.z);
        zombie.setAttributeBaseValue('minecraft:generic.max_health', maxHp);
        zombie.health = maxHp;
        zombie.customName = Text.of(SOFT_TRAIT_LABELS[traitId] || traitId);
        zombie.customNameVisible = true;
        zombie.spawn();
        // the L2Hostility capability exists once the mob is in the world
        assignSoftTrait(zombie, traitId, getTraitCap(zombie));
        player.tell(Text.of('§a[L2Soft] §7Spawned ' + maxHp + ' HP dummy with ' + (SOFT_TRAIT_LABELS[traitId] || traitId)));
    }

    event.register(
        Commands.literal('l2soft')
            .requires(src => src.hasPermission(2))
            .then(Commands.literal('debug').executes(ctx => {
                L2SOFT_CONFIG.debug = !L2SOFT_CONFIG.debug;
                ctx.source.player.tell(Text.of('§6[L2Soft] §7Debug logging: ' + (L2SOFT_CONFIG.debug ? '§aON' : '§cOFF')));
                return 1;
            }))
            .then(Commands.literal('summon')
                .then(Commands.literal('flashfreeze').executes(ctx => { spawnDummy(ctx.source.player, 'rad_l2soft:flashfreeze', 400); return 1; }))
                .then(Commands.literal('spines').executes(ctx => { spawnDummy(ctx.source.player, 'rad_l2soft:spines', 400); return 1; }))
                .then(Commands.literal('skittish').executes(ctx => { spawnDummy(ctx.source.player, 'rad_l2soft:skittish', 400); return 1; }))
                .then(Commands.literal('plated').executes(ctx => { spawnDummy(ctx.source.player, 'rad_l2soft:plated', 100); return 1; }))
                .then(Commands.literal('cornered').executes(ctx => { spawnDummy(ctx.source.player, 'rad_l2soft:cornered', 100); return 1; }))
                .then(Commands.literal('skirmisher').executes(ctx => { spawnDummy(ctx.source.player, 'rad_l2soft:skirmisher', 400); return 1; }))
                .then(Commands.literal('mirror_step').executes(ctx => { spawnDummy(ctx.source.player, 'rad_l2soft:mirror_step', 400); return 1; }))
                .then(Commands.literal('arcane').executes(ctx => { spawnDummy(ctx.source.player, 'rad_l2soft:arcane_dampener', 400); return 1; }))
            )
            .then(Commands.literal('inspect').executes(ctx => {
                let p = ctx.source.player;
                let nearest = p.level.getEntitiesWithin(p.boundingBox.inflate(8.0))
                    .filter(e => e.isLiving() && !e.isPlayer());
                if (nearest.length === 0) {
                    p.tell(Text.of('§e[L2Soft] §7No mobs within 8 blocks.'));
                    return 0;
                }
                let mob = nearest[0];
                let cap = getTraitCap(mob);
                let traits = getTraitMap(mob, cap);
                let soft = getEntitySoftTrait(mob, traits);
                p.tell(Text.of('§6[L2Soft Inspect] §f' + mob.type + ' §7| Soft: §b' + (soft || 'none') + ' §7| L2Traits: §a' + (Object.keys(traits).join(', ') || 'none')));
                return 1;
            }))
    );
});

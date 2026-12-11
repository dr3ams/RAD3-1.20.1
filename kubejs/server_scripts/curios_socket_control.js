// kubejs/server_scripts/curios_socket_control.js
// 1. Strips empty Apotheosis sockets from Curios outside bracelet, necklace, and belt.
// 2. Blocks wasting Sigils of Socketing on non-socketable Curios in Smithing Tables.
// 3. Limits weapons to a maximum of 1 rad_companion Combo Finisher gem in Smithing Tables.
// Fixed for KubeJS 6 (2001.6.5): uses stack.nbt for CompoundTag access.

const $CuriosApi = Java.loadClass('top.theillusivec4.curios.api.CuriosApi');
const $SmithingMenu = Java.loadClass('net.minecraft.world.inventory.SmithingMenu');
const $ItemStack = Java.loadClass('net.minecraft.world.item.ItemStack');

const SOCKET_CONTROL_CFG = {
    allowedSlotIds: [
        'bracelet',
        'necklace',
        'belt'
    ],
    allowedCurioTags: [
        'curios:bracelet',
        'curios:necklace',
        'curios:belt'
    ],
    blockedCurioTags: [
        'curios:back',
        'curios:body',
        'curios:charm',
        'curios:curio',
        'curios:feet',
        'curios:hands',
        'curios:head',
        'curios:ring',
        'curios:aether_cape',
        'curios:aether_ring',
        'curios:aether_pendant',
        'curios:aether_gloves',
        'curios:aether_accessory',
        'curios:aether_shield',
        'curios:spellbook',
        'curios:quiver',
        'curios:bundle',
        'curios:artifact',
        'curios:talisman',
        'curios:ear',
        'curios:face',
        'curios:brooch',
        'curios:rune',
        'curios:emblem',
        'curios:heart',
        'curios:scroll',
        'curios:lantern',
        'curios:pocket'
    ],
    sigilId: 'apotheosis:sigil_of_socketing',
    comboGemPrefix: 'rad_companion:combat/',
    maxComboGemsPerWeapon: 1,
    warnCurioMessage: '§cOnly Bracelets, Necklaces, and Belts can hold gem sockets!',
    warnComboLimitMessage: '§cA weapon can only hold 1 Combo Finisher gem!'
};

let CURIOS_SLOT_LOOKUP_WARNED = false;

// Curios 5.x (1.20.1) exposes getItemStackSlots(stack, boolean isClient);
// the single-arg overload is deprecated/missing in some builds. Try both,
// and log once if neither works instead of failing silently.
function getCurioSlotMap(stack) {
    try { return $CuriosApi.getItemStackSlots(stack, false); } catch (e1) {}
    try { return $CuriosApi.getItemStackSlots(stack); } catch (e2) {
        if (!CURIOS_SLOT_LOOKUP_WARNED) {
            CURIOS_SLOT_LOOKUP_WARNED = true;
            console.warn('[curios_socket_control] getItemStackSlots unavailable, using tag fallback only: ' + e2);
        }
    }
    return null;
}

function isNonSocketableCurio(stack) {
    if (!stack || stack.isEmpty()) return false;

    for (let i = 0; i < SOCKET_CONTROL_CFG.allowedCurioTags.length; i++) {
        if (stack.hasTag(SOCKET_CONTROL_CFG.allowedCurioTags[i])) {
            return false;
        }
    }

    let slots = getCurioSlotMap(stack);
    if (slots && !slots.isEmpty()) {
        for (let i = 0; i < SOCKET_CONTROL_CFG.allowedSlotIds.length; i++) {
            if (slots.containsKey(SOCKET_CONTROL_CFG.allowedSlotIds[i])) {
                return false;
            }
        }
        return true;
    }

    for (let i = 0; i < SOCKET_CONTROL_CFG.blockedCurioTags.length; i++) {
        if (stack.hasTag(SOCKET_CONTROL_CFG.blockedCurioTags[i])) {
            return true;
        }
    }

    return false;
}

function isComboFinisherGem(stack) {
    if (!stack || stack.isEmpty()) return false;
    if (String(stack.id) !== 'apotheosis:gem') return false;
    let nbt = stack.nbt;
    if (!nbt || !nbt.contains('gem')) return false;
    return String(nbt.getString('gem')).startsWith(SOCKET_CONTROL_CFG.comboGemPrefix);
}

function countSocketedComboFinishers(stack) {
    if (!stack || stack.isEmpty()) return 0;
    let nbt = stack.nbt;
    if (!nbt || !nbt.contains('affix_data')) return 0;

    let affixData = nbt.getCompound('affix_data');
    if (!affixData.contains('gems')) return 0;

    let gemsList = affixData.getList('gems', 10);
    let count = 0;
    for (let i = 0; i < gemsList.size(); i++) {
        let gemEntry = gemsList.getCompound(i);
        if (!gemEntry.contains('tag')) continue;
        let gemTag = gemEntry.getCompound('tag');
        if (!gemTag.contains('gem')) continue;
        if (String(gemTag.getString('gem')).startsWith(SOCKET_CONTROL_CFG.comboGemPrefix)) {
            count++;
        }
    }
    return count;
}

function countRealGems(affixData) {
    if (!affixData.contains('gems')) return 0;
    let list = affixData.getList('gems', 10);
    let n = 0;
    for (let i = 0; i < list.size(); i++) {
        let entry = list.getCompound(i);
        let id = String(entry.getString('id'));
        if (id !== '' && id !== 'minecraft:air' && entry.getByte('Count') > 0) n++;
    }
    return n;
}

function stripEmptyCurioSockets(stack) {
    if (!stack || stack.isEmpty()) return false;

    let nbt = stack.nbt;
    if (!nbt || !nbt.contains('affix_data')) return false;

    let affixData = nbt.getCompound('affix_data');
    if (!affixData.contains('sockets') || affixData.getInt('sockets') <= 0) return false;

    // Safety: keep sockets if legacy gems are still socketed inside.
    // Apotheosis saves EMPTY sockets as air entries in the 'gems' list,
    // so count only real gem stacks, not the list size.
    if (countRealGems(affixData) > 0) return false;

    if (!isNonSocketableCurio(stack)) return false;

    affixData.putInt('sockets', 0);
    return true;
}

function cleanPlayerCurios(player) {
    if (!player || player.level.isClientSide()) return;

    let dirty = false;
    player.inventory.allItems.forEach(stack => {
        if (stripEmptyCurioSockets(stack)) {
            dirty = true;
        }
    });

    try {
        let invOpt = $CuriosApi.getCuriosInventory(player);
        if (invOpt.isPresent()) {
            let curiosMap = invOpt.resolve().get().getCurios();
            curiosMap.forEach((identifier, slotHandler) => {
                let stacks = slotHandler.getStacks();
                for (let i = 0; i < stacks.getSlots(); i++) {
                    let stack = stacks.getStackInSlot(i);
                    if (stripEmptyCurioSockets(stack)) {
                        stacks.setStackInSlot(i, stack);
                        dirty = true;
                    }
                }
            });
        }
    } catch (err) {
        console.error('[curios_socket_control] Curios scan error: ' + err);
    }

    if (dirty && player.containerMenu) {
        player.containerMenu.broadcastChanges();
    }
}

PlayerEvents.inventoryChanged(event => {
    if (stripEmptyCurioSockets(event.item) && event.player.containerMenu) {
        event.player.containerMenu.broadcastChanges();
    }
});

PlayerEvents.inventoryOpened(event => {
    cleanPlayerCurios(event.player);
});

PlayerEvents.loggedIn(event => {
    cleanPlayerCurios(event.player);
});

const LAST_SMITHING_WARN = {};

function sendThrottledWarn(player, message) {
    // Vanilla getters: guaranteed to exist (stringUuid / level.time are not).
    let key = String(player.getUUID());
    let now = Number(player.level.getGameTime());
    if (!LAST_SMITHING_WARN[key] || (now - LAST_SMITHING_WARN[key]) >= 40) {
        LAST_SMITHING_WARN[key] = now;
        player.setStatusMessage(Text.of(message));
    }
}

PlayerEvents.tick(event => {
    let player = event.player;
    if (!player || player.level.isClientSide()) return;

    let menu = player.containerMenu;
    if (!(menu instanceof $SmithingMenu)) return;

    let resultSlot = menu.getSlot(3);
    if (!resultSlot || !resultSlot.hasItem()) return;

    let hasBlockedCurio = false;
    let hasSigil = false;
    let hasComboGemInput = false;
    let weaponExistingCombos = 0;

    for (let slotIdx = 0; slotIdx <= 2; slotIdx++) {
        let inStack = menu.getSlot(slotIdx).getItem();
        if (inStack.isEmpty()) continue;

        let idStr = String(inStack.id);
        if (idStr === SOCKET_CONTROL_CFG.sigilId) {
            hasSigil = true;
        } else if (isComboFinisherGem(inStack)) {
            hasComboGemInput = true;
        } else {
            if (isNonSocketableCurio(inStack)) {
                hasBlockedCurio = true;
            }
            let existing = countSocketedComboFinishers(inStack);
            if (existing > weaponExistingCombos) {
                weaponExistingCombos = existing;
            }
        }
    }

    // Rule A: Block Sigil of Socketing on non-socketable Curios
    if (hasBlockedCurio && hasSigil) {
        resultSlot.set($ItemStack.EMPTY);
        menu.broadcastChanges();
        sendThrottledWarn(player, SOCKET_CONTROL_CFG.warnCurioMessage);
        return;
    }

    // Rule B: Limit weapons to 1 Combo Finisher gem
    if (hasComboGemInput && weaponExistingCombos >= SOCKET_CONTROL_CFG.maxComboGemsPerWeapon) {
        resultSlot.set($ItemStack.EMPTY);
        menu.broadcastChanges();
        sendThrottledWarn(player, SOCKET_CONTROL_CFG.warnComboLimitMessage);
    }
});

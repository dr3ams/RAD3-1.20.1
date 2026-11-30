// AUTOMATIC BATTERY — worn charm that refills the whole stamina bar on depletion.
// Cost: 1 durability per 3000 stamina restored (one wheel), so a 1-wheel rescue
// costs 1 point and a 3-wheel rescue breaks the charm. On breaking it drops
// 3 drained stable batteries at the player's feet.

const AUTO_BAR = 3000;
const AUTO_CHECK_INTERVAL = 5; // ticks

let $AutoStamina = null;
let $AutoMovement = null;
let $AutoCurios = null;
try {
    $AutoStamina = Java.loadClass('tictim.paraglider.api.stamina.Stamina');
    $AutoMovement = Java.loadClass('tictim.paraglider.api.movement.Movement');
    $AutoCurios = Java.loadClass('top.theillusivec4.curios.api.CuriosApi');
} catch (e) {
    console.error('[Automatic Battery] API unavailable: ' + e);
}

function autoCharmStack(player) {
    // First worn automatic battery, else the one in the offhand, else null.
    // Depletion implies spending, so no extra activity check is needed.
    try {
        var opt = $AutoCurios.getCuriosInventory(player);
        if (opt.isPresent()) {
            var it = opt.resolve().get().getCurios().values().iterator();
            while (it.hasNext()) {
                var stacks = it.next().getStacks();
                for (var i = 0; i < stacks.getSlots(); i++) {
                    var s = stacks.getStackInSlot(i);
                    if (!s.isEmpty() && String(s.id) === 'kubejs:automatic_battery') {
                        return { kind: 'curio', handler: stacks, index: i, stack: s };
                    }
                }
            }
        }
    } catch (e) {
        console.error('[Automatic Battery] curios check failed: ' + e);
    }
    try {
        var off = player.getOffhandItem();
        if (off !== null && !off.isEmpty() && String(off.id) === 'kubejs:automatic_battery') {
            return { kind: 'hand', stack: off };
        }
    } catch (e) {
        console.error('[Automatic Battery] offhand check failed: ' + e);
    }
    return null;
}

// Fresh crafts omit the Damage tag entirely, but the automatic recipe's
// partial_nbt gate needs {Damage:0} present. Normalize it at craft time.
ItemEvents.crafted((event) => {
    if (event.item.id === 'kubejs:stable_battery') event.item.damageValue = 0;
});

LevelEvents.tick((event) => {
    if (event.server.tickCount % AUTO_CHECK_INTERVAL !== 0) return;
    if ($AutoStamina === null || $AutoCurios === null) return;

    event.level.players.forEach((player) => {
        try {
            var stamina = $AutoStamina.get(player);
            if (stamina === null) return;

            // Edge trigger: fire once when depletion begins, not every tick after
            var depleted = stamina.isDepleted();
            var data = player.persistentData;
            var was = data.contains('rad3_auto_depleted') ? data.getBoolean('rad3_auto_depleted') : false;
            data.putBoolean('rad3_auto_depleted', depleted);
            if (was || !depleted) return;

            var found = autoCharmStack(player);
            if (found === null) return;

            var missing = stamina.maxStamina() - stamina.stamina();
            if (missing <= 0) return;
            var remaining = found.stack.maxDamage - found.stack.damageValue;
            var points = Math.min(Math.max(1, Math.ceil(missing / AUTO_BAR)), remaining);
            if (points <= 0) return;

            stamina.giveStamina(missing, false);

            if ($AutoMovement !== null) {
                try {
                    $AutoMovement.get(player).markForSync();
                } catch (e) {
                    console.error('[Automatic Battery] Could not force client stamina sync: ' + e);
                }
            }

            event.level.spawnParticles(
                'minecraft:totem_of_undying',
                true,
                player.x,
                player.y + 1,
                player.z,
                0.3,
                0.5,
                0.3,
                30,
                0.3
            );
            event.level.playSound(
                null,
                player.blockX,
                player.blockY,
                player.blockZ,
                'minecraft:item.totem.use',
                'players',
                1.0,
                1.0
            );
            player.sendData('rad3_totem_anim', { itemId: 'kubejs:automatic_battery' });

            var newDamage = found.stack.damageValue + points;
            if (newDamage >= found.stack.maxDamage) {
                found.stack.count--;
                for (var k = 0; k < 3; k++) {
                    var drained = Item.of('kubejs:stable_battery');
                    drained.damageValue = drained.maxDamage;
                    player.give(drained);
                }
            } else {
                found.stack.damageValue = newDamage;
            }
            if (found.kind === 'curio') {
                found.handler.setStackInSlot(found.index, found.stack);
            }
            try {
                player.containerMenu.broadcastChanges();
            } catch (e) {
                // non-standard container, ignore
            }
        } catch (e) {
            console.error('[Automatic Battery] tick failed: ' + e);
        }
    });
});

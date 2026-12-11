// STORMSURGE BATTERY — worn body trinket that strikes nearby hostiles with lightning.
// Zap tempo follows stamina percentage: fast at full stamina, slow near empty.
// Each zap costs 1 stamina unit and 1 durability. Enchantable by design.

const STORM_RADIUS = 10;
const STORM_MIN_INTERVAL = 60; // ticks between zaps at full stamina
const STORM_MAX_INTERVAL = 100; // ticks between zaps near empty
const STORM_STAMINA_PER_ZAP = 600;
const STORM_ZAP_DAMAGE = 6.0;
const STORM_SHOCK_TICKS = 100;
const STORM_SHOCK_CHANCE = 0.35; // per strike: faster tempo keeps it applied
const STORM_CHECK_INTERVAL = 5; // ticks

let $StormStamina = null;
let $StormMovement = null;
let $StormCurios = null;
try {
    $StormStamina = Java.loadClass('tictim.paraglider.api.stamina.Stamina');
    $StormMovement = Java.loadClass('tictim.paraglider.api.movement.Movement');
    $StormCurios = Java.loadClass('top.theillusivec4.curios.api.CuriosApi');
} catch (e) {
    console.error('[Stormsurge Battery] API unavailable: ' + e);
}

function stormWornStack(player) {
    try {
        var opt = $StormCurios.getCuriosInventory(player);
        if (!opt.isPresent()) return null;
        var it = opt.resolve().get().getCurios().values().iterator();
        while (it.hasNext()) {
            var stacks = it.next().getStacks();
            for (var i = 0; i < stacks.getSlots(); i++) {
                var s = stacks.getStackInSlot(i);
                if (!s.isEmpty() && String(s.id) === 'kubejs:stormsurge_battery') {
                    return { handler: stacks, index: i, stack: s };
                }
            }
        }
    } catch (e) {
        console.error('[Stormsurge Battery] curios check failed: ' + e);
    }
    return null;
}

LevelEvents.tick((event) => {
    if (event.server.tickCount % STORM_CHECK_INTERVAL !== 0) return;
    if ($StormStamina === null || $StormCurios === null) return;

    event.level.players.forEach((player) => {
        try {
            var found = stormWornStack(player);
            if (found === null) return;

            var stamina = $StormStamina.get(player);
            if (stamina === null) return;
            var cur = stamina.stamina();
            var max = stamina.maxStamina();
            if (max <= 0) return;

            // Tempo follows stamina percentage: high bar, short fuse
            var frac = cur / max;
            if (frac < 0) frac = 0;
            if (frac > 1) frac = 1;
            var interval = Math.round(STORM_MAX_INTERVAL - (STORM_MAX_INTERVAL - STORM_MIN_INTERVAL) * frac);

            var data = player.persistentData;
            var last = data.contains('rad3_storm_last') ? data.getInt('rad3_storm_last') : -1000000;
            if (event.server.tickCount - last < interval) return;

            var inRadius = [];
            event.level.getEntities().forEach((e) => {
                if (!e.monster || e.uuid === player.uuid) return;
                var dx = e.x - player.x;
                var dy = e.y - player.y;
                var dz = e.z - player.z;
                var d2 = dx * dx + dy * dy + dz * dz;
                if (d2 <= STORM_RADIUS * STORM_RADIUS) inRadius.push(e);
            });
            if (inRadius.length === 0) return;

            // Underwater the charge spreads: every hostile in radius is struck.
            // Otherwise only the nearest one is.
            var submerged = false;
            try {
                submerged = player.isUnderWater();
            } catch (e) {
                submerged = false;
            }
            var victims = inRadius;
            if (!submerged) {
                var nearest = inRadius[0];
                var best = Number.MAX_VALUE;
                inRadius.forEach((e) => {
                    var d = e.distanceToEntity(player);
                    if (d < best) {
                        best = d;
                        nearest = e;
                    }
                });
                victims = [nearest];
            }

            // A volley costs half the headcount, rounded up, in both stamina
            // and durability. Single target stays at 1 unit + 1 durability.
            var hits = Math.max(1, Math.ceil(victims.length / 2));
            var volley = hits * STORM_STAMINA_PER_ZAP;

            // Never spend the last unit: the trinket cannot drain you dry
            if (cur <= volley) return;

            stamina.takeStamina(volley, false, false);

            if ($StormMovement !== null) {
                try {
                    $StormMovement.get(player).markForSync();
                } catch (e) {
                    console.error('[Stormsurge Battery] Could not force client stamina sync: ' + e);
                }
            }

            victims.forEach((target) => {
                event.level.spawnLightning(target.x, target.y, target.z, true);
                if (Math.random() < STORM_SHOCK_CHANCE) {
                    target.potionEffects.add('ars_nouveau:shocked', STORM_SHOCK_TICKS, 0);
                }
                target.attack(STORM_ZAP_DAMAGE);
            });

            // A volley wears the device faster: half the headcount, rounded up.
            // Single target stays at 1.
            var newDamage = found.stack.damageValue + hits;
            if (newDamage >= found.stack.maxDamage) {
                found.stack.count--;
                found.handler.setStackInSlot(found.index, found.stack);
                event.level.playSound(
                    null,
                    player.blockX,
                    player.blockY,
                    player.blockZ,
                    'minecraft:entity.item.break',
                    'players',
                    1.0,
                    1.0
                );
            } else {
                found.stack.damageValue = newDamage;
                found.handler.setStackInSlot(found.index, found.stack);
            }
            try {
                player.containerMenu.broadcastChanges();
            } catch (e) {
                // non-standard container, ignore
            }

            data.putInt('rad3_storm_last', event.server.tickCount);
        } catch (e) {
            console.error('[Stormsurge Battery] tick failed: ' + e);
        }
    });
});

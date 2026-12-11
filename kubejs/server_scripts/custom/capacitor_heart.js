// CAPACITOR HEART — worn body trinket, the defensive endpoint of the battery line.
// Shield bonus is inverse to stamina: bonus = 4 + round(56 * (1 - frac)^2),
// so a full bar grants a steady 4 and a depleted bar grants 60. Rising bonus
// also restores absorption by the same delta; falling bonus lowers it the same
// way, floored at zero. Hits from living attackers cost 1 stamina unit and
// 1 durability each. Normal repair and enchantments apply.

const CAP_BASE_BONUS = 4;
const CAP_MAX_BONUS = 60;
const CAP_HIT_STAMINA = 1200; // 4 units at zero health, ~0 at full health
const CAP_CHECK_INTERVAL = 5; // ticks
const CAP_ATTR = 'shieldinghealth:attribute.shieldinghealth.shield_value';
const CAP_MOD = 'rad3:capacitor_heart';

let $CapStamina = null;
let $CapMovement = null;
let $CapCurios = null;
try {
    $CapStamina = Java.loadClass('tictim.paraglider.api.stamina.Stamina');
    $CapMovement = Java.loadClass('tictim.paraglider.api.movement.Movement');
    $CapCurios = Java.loadClass('top.theillusivec4.curios.api.CuriosApi');
} catch (e) {
    console.error('[Capacitor Heart] API unavailable: ' + e);
}

function capacitorBonus(frac) {
    if (frac < 0) frac = 0;
    if (frac > 1) frac = 1;
    return CAP_BASE_BONUS + Math.round((CAP_MAX_BONUS - CAP_BASE_BONUS) * (1 - frac));
}

function capacitorWornStack(player) {
    try {
        var opt = $CapCurios.getCuriosInventory(player);
        if (!opt.isPresent()) return null;
        var it = opt.resolve().get().getCurios().values().iterator();
        while (it.hasNext()) {
            var stacks = it.next().getStacks();
            for (var i = 0; i < stacks.getSlots(); i++) {
                var s = stacks.getStackInSlot(i);
                if (!s.isEmpty() && String(s.id) === 'kubejs:capacitor_heart') {
                    return { handler: stacks, index: i, stack: s };
                }
            }
        }
    } catch (e) {
        console.error('[Capacitor Heart] curios check failed: ' + e);
    }
    return null;
}

// Recompute the shield bonus from current stamina, healing or trimming
// absorption by the delta so the pool tracks the max in both directions.
function capacitorUpdate(player, data) {
    var stamina = $CapStamina.get(player);
    if (stamina === null) return;
    var max = stamina.maxStamina();
    if (max <= 0) return;

    // While depleted the full bonus is retained: the shell holds until
    // stamina fully regens, and the lockout keeps the player waiting.
    var frac = stamina.isDepleted() ? 0 : stamina.stamina() / max;
    var bonus = capacitorBonus(frac);
    var last = data.contains('rad3_cap_last') ? data.getInt('rad3_cap_last') : -1;
    if (bonus === last) return;

    player.removeAttribute(CAP_ATTR, CAP_MOD);
    player.modifyAttribute(CAP_ATTR, CAP_MOD, bonus, 'addition');
    data.putInt('rad3_cap_last', bonus);

    if (last >= 0) {
        var cur = player.getAbsorptionAmount();
        var next = cur + (bonus - last);
        if (next < 0) next = 0;
        player.setAbsorptionAmount(next);
    }
}

LevelEvents.tick((event) => {
    if (event.server.tickCount % CAP_CHECK_INTERVAL !== 0) return;
    if ($CapStamina === null || $CapCurios === null) return;

    event.level.players.forEach((player) => {
        try {
            if (capacitorWornStack(player) === null) return;
            capacitorUpdate(player, player.persistentData);
        } catch (e) {
            console.error('[Capacitor Heart] tick failed: ' + e);
        }
    });
});

EntityEvents.hurt((event) => {
    try {
        var entity = event.entity;
        if (!entity.isPlayer()) return;

        var attacker = event.source.actual;
        if (!attacker || attacker.isPlayer() || !attacker.living) return;

        var found = capacitorWornStack(entity);
        if (found === null) return;
        if ($CapStamina === null) return;

        var stamina = $CapStamina.get(entity);
        if (stamina === null) return;

        // Depleted and locked: the retained shell absorbs the hit for free,
        // no stamina to take and nothing left to bank.
        if (stamina.isDepleted()) return;

        // Desperation scaling: full health barely reacts, low health banks hard.
        var maxHp = entity.getAttribute('minecraft:generic.max_health').getValue();
        var penalty = maxHp > 0 ? Math.round(CAP_HIT_STAMINA * (1 - entity.health / maxHp)) : CAP_HIT_STAMINA;
        if (penalty <= 0) return;

        stamina.takeStamina(penalty, false, false);

        if ($CapMovement !== null) {
            try {
                $CapMovement.get(entity).markForSync();
            } catch (e) {
                console.error('[Capacitor Heart] Could not force client stamina sync: ' + e);
            }
        }

        var newDamage = found.stack.damageValue + 1;
        if (newDamage >= found.stack.maxDamage) {
            found.stack.count--;
        } else {
            found.stack.damageValue = newDamage;
        }
        found.handler.setStackInSlot(found.index, found.stack);
        try {
            entity.containerMenu.broadcastChanges();
        } catch (e) {
            // non-standard container, ignore
        }

        capacitorUpdate(entity, entity.persistentData);
    } catch (e) {
        console.error('[Capacitor Heart] hurt handler failed: ' + e);
    }
});

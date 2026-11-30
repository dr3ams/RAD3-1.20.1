// BATTERY CHARGER — worn trinket that converts movement stamina into stable battery charge.
// Every CHARGER_STAMINA_PER_POINT stamina spent while moving repairs 1 durability
// on the first non-full stable battery in the inventory. Stable batteries only.

const CHARGER_STAMINA_PER_POINT = 1020;
const CHARGER_CHECK_INTERVAL = 5; // ticks
const CHARGER_MOVE_EPSILON_SQ = 0.0001; // ~0.01 blocks, filters out standing still

let $ChargerStamina = null;
let $ChargerCurios = null;
try {
    $ChargerStamina = Java.loadClass('tictim.paraglider.api.stamina.Stamina');
    $ChargerCurios = Java.loadClass('top.theillusivec4.curios.api.CuriosApi');
} catch (e) {
    console.error('[Battery Charger] API unavailable: ' + e);
}

function chargerWorn(player) {
    try {
        var opt = $ChargerCurios.getCuriosInventory(player);
        if (!opt.isPresent()) return false;
        var it = opt.resolve().get().getCurios().values().iterator();
        while (it.hasNext()) {
            var stacks = it.next().getStacks();
            for (var i = 0; i < stacks.getSlots(); i++) {
                if (String(stacks.getStackInSlot(i).id) === 'kubejs:battery_charger') return true;
            }
        }
    } catch (e) {
        console.error('[Battery Charger] curios check failed: ' + e);
    }
    return false;
}

LevelEvents.tick((event) => {
    if (event.server.tickCount % CHARGER_CHECK_INTERVAL !== 0) return;
    if ($ChargerStamina === null || $ChargerCurios === null) return;

    event.level.players.forEach((player) => {
        try {
            if (!chargerWorn(player)) return;

            var stamina = $ChargerStamina.get(player);
            if (stamina === null) return;

            var data = player.persistentData;
            var cur = stamina.stamina();

            if (!data.contains('rad3_charger_init')) {
                data.putDouble('rad3_charger_x', player.x);
                data.putDouble('rad3_charger_y', player.y);
                data.putDouble('rad3_charger_z', player.z);
                data.putInt('rad3_charger_stam', cur);
                data.putInt('rad3_charger_acc', 0);
                data.putBoolean('rad3_charger_init', true);
                return;
            }

            // Only stable batteries with missing durability are valid targets.
            // No target, no accumulation: the charger cannot pre-bank charge.
            var target = null;
            player.inventory.allItems.forEach((stack) => {
                if (target === null && stack.id === 'kubejs:stable_battery' && stack.damageValue > 0) target = stack;
            });

            var dx = player.x - data.getDouble('rad3_charger_x');
            var dy = player.y - data.getDouble('rad3_charger_y');
            var dz = player.z - data.getDouble('rad3_charger_z');

            var prev = data.getInt('rad3_charger_stam');
            var acc = data.getInt('rad3_charger_acc');

            // Always store current state so idle time can never backfill progress
            data.putDouble('rad3_charger_x', player.x);
            data.putDouble('rad3_charger_y', player.y);
            data.putDouble('rad3_charger_z', player.z);
            data.putInt('rad3_charger_stam', cur);

            if (target === null) return;

            var moved = dx * dx + dy * dy + dz * dz >= CHARGER_MOVE_EPSILON_SQ;
            if (moved && cur < prev) acc += prev - cur;

            if (acc < CHARGER_STAMINA_PER_POINT) {
                data.putInt('rad3_charger_acc', acc);
                return;
            }

            // One battery at a time: repair the first, keep any leftover progress
            while (acc >= CHARGER_STAMINA_PER_POINT && target.damageValue > 0) {
                target.damageValue = target.damageValue - 1;
                acc -= CHARGER_STAMINA_PER_POINT;
            }
            data.putInt('rad3_charger_acc', acc);
        } catch (e) {
            console.error('[Battery Charger] tick failed: ' + e);
        }
    });
});

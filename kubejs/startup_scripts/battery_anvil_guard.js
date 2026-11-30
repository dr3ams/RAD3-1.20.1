// Batteries reject all anvil enchantments: Mending on a battery would mean infinite stamina,
// so no enchanted book may be applied to either battery in an anvil.
ForgeEvents.onEvent('net.minecraftforge.event.AnvilUpdateEvent', (event) => {
    var left = event.getLeft();
    if (left === null || left.isEmpty()) return;
    var id = String(left.getId());
    if (id !== 'kubejs:unstable_battery' && id !== 'kubejs:stable_battery' && id !== 'kubejs:automatic_battery') return;
    var right = event.getRight();
    if (right === null || right.isEmpty()) return;
    if (String(right.getId()) === 'minecraft:enchanted_book') {
        event.setCanceled(true);
    }
});

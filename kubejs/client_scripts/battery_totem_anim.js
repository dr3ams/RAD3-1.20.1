// Plays the vanilla totem animation with the Automatic Battery on rescue.
// The server sends 'rad3_totem_anim' with the item id in automatic_battery.js.
const $BatteryMinecraft = Java.loadClass('net.minecraft.client.Minecraft');
const $BatteryItemStack = Java.loadClass('net.minecraft.world.item.ItemStack');
const $BatteryRegistry = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
const $BatteryResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');

NetworkEvents.dataReceived('rad3_totem_anim', (event) => {
    const mc = $BatteryMinecraft.getInstance();
    if (!mc.player) return;

    const id = event.data && event.data.itemId ? event.data.itemId : 'kubejs:automatic_battery';
    const item = $BatteryRegistry.ITEM.get(new $BatteryResourceLocation(id));
    mc.gameRenderer.displayItemActivation(new $BatteryItemStack(item));
});

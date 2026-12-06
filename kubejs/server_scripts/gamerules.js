ServerEvents.loaded(event => {
    let server = event.server;
    if(server.persistentData.contains("setGameRules")) return;
    server.runCommandSilent('gamerule refillCooldown 360');
    server.runCommandSilent('gamerule disableElytraMovementCheck true');
    server.runCommandSilent('gamerule globalSoundEvents false');
    server.runCommandSilent('gamerule announceAdvancements false');
    server.runCommandSilent('gamerule naturalRegeneration false');
    server.runCommandSilent('gamerule artifacts.thornPendant.minDamage 4');
    server.runCommandSilent('gamerule artifacts.thornPendant.maxDamage 9');
    server.runCommandSilent('gamerule artifacts.thornPendant.strikeChance 100');
    server.runCommandSilent('gamerule artifacts.flamePendant.strikeChance 100');
    server.runCommandSilent('gamerule artifacts.powerGlove.attackDamageBonus 2');
    server.runCommandSilent('gamerule artifacts.feralClaws.attackSpeedBonus 30');
    server.runCommandSilent('gamerule artifacts.vampiricGlove.absorptionRatio 10');
    server.runCommandSilent('time set 0');
    server.persistentData.setGameRules = true;
});
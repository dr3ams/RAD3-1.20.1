// Priority: 0
// Spawner XP: bonus = baseBonusXP - breaks * decayPerBreak, never below 0.
// Commands (op): /rad3 spawner_xp info [player] | reset <player> | set <player> <count> | debug

const SPAWNER_XP = {
    enabled: true,          // master switch
    debug: false,           // console logging (also toggled by /rad3 spawner_xp debug)
    baseBonusXP: 125,        // XP points on the 1st spawner
    decayPerBreak: 5,       // XP lost per spawner already broken
    maxTrackedBreaks: 25    // counter stops here (also where the pitch bottoms out)
}

const SPAWNER_XP_KEY = 'rad3SpawnerBreaks'

function spawnerXpBonusFor(breaks) {
    return Math.max(0, SPAWNER_XP.baseBonusXP - breaks * SPAWNER_XP.decayPerBreak)
}

function spawnerXpReply(ctx, msg) {
    let p = ctx.source.player
    if (p) p.tell(Text.of(msg))
    else console.log('[SpawnerXP] ' + String(msg).replace(/§./g, ''))
}

BlockEvents.broken('minecraft:spawner', event => {
    const { player, level } = event
    if (!SPAWNER_XP.enabled) return
    if (!player || level.isClientSide()) return

    // Silk touch (Apotheosis spawner moving) doesn't count
    let tool = player.mainHandItem
    if (tool.enchantments && tool.enchantments['minecraft:silk_touch']) return

    let breaks = player.persistentData.getInt(SPAWNER_XP_KEY)
    let bonus = spawnerXpBonusFor(breaks)
    let newBreaks = Math.min(breaks + 1, SPAWNER_XP.maxTrackedBreaks)
    player.persistentData.putInt(SPAWNER_XP_KEY, newBreaks)

    if (bonus > 0) player.giveExperiencePoints(bonus)

    // Pitch goes 1.5 -> 0.5 as the counter fills: bright at first, dull once drained
    let pitch = 1.5 - breaks / SPAWNER_XP.maxTrackedBreaks
    player.playSound('minecraft:entity.experience_orb.pickup', 0.8, pitch)

    if (bonus > 0) player.setStatusMessage(`§b+${bonus} bonus XP §8(${newBreaks}/${SPAWNER_XP.maxTrackedBreaks})`)

    if (SPAWNER_XP.debug) console.log(`[SpawnerXP] ${player.username} broke spawner #${newBreaks} -> +${bonus} XP`)
})


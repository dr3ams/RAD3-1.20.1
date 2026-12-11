ServerEvents.recipes(event => {

    // 1. Tags to pull equipment from (duplicates removed)
    const EQUIPMENT_TAGS = [
        '#forge:swords',
        '#forge:tools/swords',
        '#c:swords',
        '#forge:pickaxes',
        '#forge:tools/pickaxes',
        '#forge:axes',
        '#forge:tools/axes',
        '#forge:shovels',
        '#forge:tools/shovels',
        '#forge:hoes',
        '#forge:tools/hoes',
        '#forge:armors',
        '#forge:shields',
        '#c:shields',
        '#skilltree:melee_weapon'
    ]

    // Untagged items to include explicitly
    const EXTRA_ITEMS = [
        'bloodmagic:soulsword',
        'bloodmagic:soulaxe',
        'bloodmagic:soulpickaxe',
        'bloodmagic:soulshovel',
        'bloodmagic:soulscythe',
        'bloodmagic:sacrificialdagger',
        'bloodmagic:daggerofsacrifice',
        'tomeofblood:living_mage_hood',
        'tomeofblood:living_mage_robes',
        'tomeofblood:living_mage_leggings',
        'tomeofblood:living_mage_boots'
    ]

    const MATERIAL = 'minecraft:gold_ingot'

    // 2. Collect every item id exactly once
    let seen = {}
    let allItems = []
    let addItem = rawId => {
        let id = String(rawId)
        if (!seen[id]) {
            seen[id] = true
            allItems.push(id)
        }
    }

    EQUIPMENT_TAGS.forEach(tagName => {
        Ingredient.of(tagName).getItemIds().forEach(id => addItem(id))
    })
    EXTRA_ITEMS.forEach(id => addItem(id))

    // 3. Register ONE recraft recipe per item
    let registered = 0
    allItems.forEach(itemId => {
        // Skip air / unregistered ids (missing mod, leftover models)
        if (Item.of(itemId).isEmpty()) {
            console.info('recraft skipped empty item: ' + itemId)
            return
        }

        event.shapeless(Item.of(itemId), [itemId, MATERIAL])
            .modifyResult((grid, result) => {
                // 4. Crafting table only (blocks the 2x2 inventory grid)
                if (grid.width < 3) {
                    return Item.empty
                }
                // 5. Return the input stack as-is, keeping enchants/damage/NBT
                let inputItem = grid.find(itemId)
                return (inputItem && !inputItem.isEmpty()) ? inputItem.copy() : result
            })
            .id('kubejs:recraft/' + itemId.replace(':', '/'))

        registered++
    })

    console.info('recraft registered ' + registered + ' recipes')
})

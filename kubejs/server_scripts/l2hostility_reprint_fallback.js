// priority: 0
// RAD 3 — L2Hostility Progression Fallback Recipes
// 1. Reprint Symbol fallback (since allow_reprint = false)
// 2. Imagine Breaker fallback (since Dispell is capped at max_rank = 1, preventing natural Dispell 3 drops)

ServerEvents.recipes(event => {
    if (Item.exists('l2hostility:reprint') && Item.exists('l2hostility:miracle_powder')) {
        event.shapeless('l2hostility:reprint', [
            'l2hostility:miracle_powder',
            'minecraft:enchanted_book',
            'minecraft:echo_shard'
        ]).id('rad_l2soft:reprint_symbol_fallback');
    }

    if (Item.exists('l2hostility:imagine_breaker') && Item.exists('l2hostility:dispell') && Item.exists('l2hostility:miracle_ingot') && Item.exists('l2hostility:chaos_ingot')) {
        event.shapeless('l2hostility:imagine_breaker', [
            'l2hostility:dispell',
            'l2hostility:miracle_ingot',
            'l2hostility:chaos_ingot',
            'l2hostility:charm_of_looting_4'
        ]).keepIngredient('l2hostility:charm_of_looting_4').id('rad_l2soft:imagine_breaker_fallback');
    }
});

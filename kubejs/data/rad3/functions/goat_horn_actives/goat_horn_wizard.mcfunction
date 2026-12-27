effect give @a[distance=..16] celestial_core:reinforced_blade 10 3 false
execute as @e[distance=..16] if data entity @s Owner run effect give @s celestial_core:reinforced_blade 10 3 false
effect give @a[distance=..16] celestial_core:arrow_damage 10 1 false
execute as @e[distance=..16] if data entity @s Owner run effect give @s celestial_core:arrow_damage 10 1 false
playsound simplyswords:magic_sword_spell_01 player @a[distance=..16] ~ ~ ~ 1 0.8 0.2
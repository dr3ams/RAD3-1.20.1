effect give @a[distance=..16] minecraft:instant_health 1 1 false
execute as @e[distance=..16] if data entity @s Owner run effect give @s minecraft:instant_health 1 1 false
effect give @a[distance=..16] minecraft:saturation 6 0 false
execute as @e[distance=..16] if data entity @s Owner run effect give @s minecraft:saturation 6 0 false
playsound farmersdelight:block.skillet.add_food player @a[distance=..16] ~ ~ ~ 1 0.8 0.2
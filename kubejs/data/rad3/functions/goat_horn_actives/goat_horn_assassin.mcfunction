execute as @e[type=!player,distance=..8] unless data entity @s Owner run effect give @s shield_overhaul:stun 2 0 false
execute as @e[type=!player,distance=..8] unless data entity @s Owner run effect give @s minecraft:blindness 5 0 false
playsound enhancedai:old_explode player @a[distance=..16] ~ ~ ~ 1 1.25 0.1
particle flash ~ ~1 ~ 0 0 0 0 1 normal
execute positioned ^ ^ ^16 run execute as @e[type=!player,distance=..16,limit=1,sort=nearest,nbt={Attributes:[{}]} ] unless data entity @s Owner run tag @s add hunter_spotted
effect give @e[tag=hunter_spotted,limit=1,sort=nearest] glowing 5

execute unless entity @e[tag=hunter_spotted] run title @s actionbar {"text":"Hunter Horn: No mobs spotted","color":"gold"}
execute if entity @e[tag=hunter_spotted] run function rad3:goat_horn_actives/goat_horn_hunter_spotting

effect give @a[distance=..16] radweaponry:riftstep 10 0 false
execute as @e[distance=..16] if data entity @s Owner run effect give @s radweaponry:riftstep 10 0 false

playsound minecraft:item.spyglass.use player @a[distance=..16] ~ ~ ~ 1 0.75 0.2
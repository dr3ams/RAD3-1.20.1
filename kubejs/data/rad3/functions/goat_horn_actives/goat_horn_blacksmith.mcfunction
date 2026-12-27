effect give @a[distance=..16] vinery:armor_effect 10 1 false
execute as @e[distance=..16] if data entity @s Owner run effect give @s vinery:armor_effect 10 1 false
playsound minecraft:block.smithing_table.use player @a[distance=..16] ~ ~ ~ 1 0.75 0.2

item modify entity @a[distance=..16] armor.head rad3:blacksmith_repair
item modify entity @a[distance=..16] armor.chest rad3:blacksmith_repair
item modify entity @a[distance=..16] armor.legs rad3:blacksmith_repair
item modify entity @a[distance=..16] armor.feet rad3:blacksmith_repair
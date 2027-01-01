# The nearest mount that you own, not leashed, within 256 blocks, comes to you.
tag @s add rad3_mount_caller
execute as @e[type=!player,distance=..256,nbt={Tame:1b},nbt=!{Leash:{}}] store success score @s rad3_mount on owner if entity @s[tag=rad3_mount_caller]
teleport @e[type=!player,distance=..256,scores={rad3_mount=1},limit=1,sort=nearest] @s
scoreboard players reset @e[type=!player,distance=..256] rad3_mount
tag @s remove rad3_mount_caller

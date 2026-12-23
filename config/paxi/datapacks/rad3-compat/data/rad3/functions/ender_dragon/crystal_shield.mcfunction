attribute @s l2damagetracker:damage_reduction modifier remove b062b1f7-f545-4e06-9510-334d11717837
playsound minecraft:block.anvil.land hostile @a[distance=..64] ~ ~ ~ 4 2 0.1
data modify entity @e[type=minecraft:end_crystal,limit=1,sort=random,distance=..500,nbt={ShowBottom:1b}] Glowing set value 1
tag @s remove nocrystals
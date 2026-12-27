#reset wolf rank attributes
execute as @e[type=wolf,distance=..16] if data entity @s Owner run attribute @s minecraft:generic.armor modifier remove 45f360d7-1e05-4662-86ba-021734b1ce9d
execute as @e[type=wolf,distance=..16] if data entity @s Owner run attribute @s minecraft:generic.armor_toughness modifier remove 45f360d7-1e05-4662-86ba-021734b1ce9d
execute as @e[type=wolf,distance=..16] if data entity @s Owner run attribute @s attributeslib:armor_shred modifier remove 45f360d7-1e05-4662-86ba-021734b1ce9d
execute as @e[type=wolf,distance=..16] if data entity @s Owner run attribute @s attributeslib:dodge_chance modifier remove 45f360d7-1e05-4662-86ba-021734b1ce9d
execute as @e[type=wolf,distance=..16] if data entity @s Owner run attribute @s attributeslib:current_hp_damage modifier remove 45f360d7-1e05-4662-86ba-021734b1ce9d
execute as @e[type=wolf,distance=..16] if data entity @s Owner run attribute @s attributeslib:life_steal modifier remove 45f360d7-1e05-4662-86ba-021734b1ce9d
execute as @e[type=wolf,distance=..16] if data entity @s Owner run attribute @s radattributes:fall_damage_rate modifier remove 45f360d7-1e05-4662-86ba-021734b1ce9d
execute as @e[type=wolf,distance=..16] if data entity @s Owner run attribute @s forge:swim_speed modifier remove 45f360d7-1e05-4662-86ba-021734b1ce9d
execute as @e[type=wolf,distance=..16] if data entity @s Owner run attribute @s radattributes:oxygen_supply modifier remove 45f360d7-1e05-4662-86ba-021734b1ce9d
execute as @e[type=wolf,distance=..16] if data entity @s Owner run attribute @s radattributes:magic_damage_taken_rate modifier remove 45f360d7-1e05-4662-86ba-021734b1ce9d
execute as @e[type=wolf,distance=..16] if data entity @s Owner run attribute @s attributeslib:healing_received modifier remove 45f360d7-1e05-4662-86ba-021734b1ce9d
execute as @e[type=wolf,distance=..16] if data entity @s Owner run item replace entity @s weapon.mainhand with minecraft:air

#white collar
execute as @e[type=wolf,distance=..16,nbt={CollarColor:0b}] if data entity @s Owner run effect give @s l2complements:cleanse 10 0 false

#light gray collar
execute as @e[type=wolf,distance=..16,nbt={CollarColor:8b}] if data entity @s Owner run attribute @s minecraft:generic.armor modifier add 45f360d7-1e05-4662-86ba-021734b1ce9d wolf_perk 4 add
execute as @e[type=wolf,distance=..16,nbt={CollarColor:8b}] if data entity @s Owner run attribute @s minecraft:generic.armor_toughness modifier add 45f360d7-1e05-4662-86ba-021734b1ce9d wolf_perk 4 add

#gray collar
execute as @e[type=wolf,distance=..16,nbt={CollarColor:7b}] if data entity @s Owner run attribute @s attributeslib:armor_shred modifier add 45f360d7-1e05-4662-86ba-021734b1ce9d wolf_perk 0.3 add

#black collar
execute as @e[type=wolf,distance=..16,nbt={CollarColor:15b}] if data entity @s Owner run attribute @s attributeslib:dodge_chance modifier add 45f360d7-1e05-4662-86ba-021734b1ce9d wolf_perk 0.1 add

#brown collar
execute as @e[type=wolf,distance=..16,nbt={CollarColor:12b}] if data entity @s Owner run item replace entity @s weapon.mainhand with minecraft:bone{Enchantments:[{lvl:6,id:"minecraft:bane_of_arthropods"},{lvl:1,id:"l2complements:cursed_blade"},{lvl:1,id:"l2hostility:vanish"}]}

#red collar
execute as @e[type=wolf,distance=..16,nbt={CollarColor:14b}] if data entity @s Owner run attribute @s attributeslib:current_hp_damage modifier add 45f360d7-1e05-4662-86ba-021734b1ce9d wolf_perk 0.1 add

#orange collar
execute as @e[type=wolf,distance=..16,nbt={CollarColor:1b}] if data entity @s Owner run item replace entity @s weapon.mainhand with minecraft:bone{Enchantments:[{lvl:2,id:"l2complements:soul_flame_blade"},{lvl:1,id:"l2hostility:vanish"}]}

#yellow collar
execute as @e[type=wolf,distance=..16,nbt={CollarColor:4b}] if data entity @s Owner run item replace entity @s weapon.offhand with minecraft:totem_of_undying{Enchantments:[{lvl:1,id:"l2hostility:vanish"}]}

#lime collar
execute as @e[type=wolf,distance=..16,nbt={CollarColor:5b}] if data entity @s Owner run item replace entity @s weapon.mainhand with minecraft:bone{Enchantments:[{lvl:2,id:"minecraft:looting"},{lvl:1,id:"l2hostility:vanish"}]}

#green collar
execute as @e[type=wolf,distance=..16,nbt={CollarColor:13b}] if data entity @s Owner run attribute @s attributeslib:life_steal modifier add 45f360d7-1e05-4662-86ba-021734b1ce9d wolf_perk 1.0 add

#cyan collar
execute as @e[type=wolf,distance=..16,nbt={CollarColor:9b}] if data entity @s Owner run attribute @s radattributes:fall_damage_rate modifier add 45f360d7-1e05-4662-86ba-021734b1ce9d wolf_perk -1.0 add

#light blue collar
execute as @e[type=wolf,distance=..16,nbt={CollarColor:3b}] if data entity @s Owner run item replace entity @s weapon.mainhand with minecraft:bone{Enchantments:[{lvl:2,id:"l2complements:ice_blade"},{lvl:1,id:"l2hostility:vanish"}]}

#blue collar
execute as @e[type=wolf,distance=..16,nbt={CollarColor:11b}] if data entity @s Owner run attribute @s forge:swim_speed modifier add 45f360d7-1e05-4662-86ba-021734b1ce9d wolf_perk 0.5 add
execute as @e[type=wolf,distance=..16,nbt={CollarColor:11b}] if data entity @s Owner run attribute @s radattributes:oxygen_supply modifier add 45f360d7-1e05-4662-86ba-021734b1ce9d wolf_perk 300 add

#purple collar
execute as @e[type=wolf,distance=..16,nbt={CollarColor:10b}] if data entity @s Owner run item replace entity @s weapon.mainhand with minecraft:bone{Enchantments:[{lvl:2,id:"radenchants:magical_blade"},{lvl:1,id:"l2hostility:vanish"}]}

#magenta collar
execute as @e[type=wolf,distance=..16,nbt={CollarColor:2b}] if data entity @s Owner run attribute @s radattributes:magic_damage_taken_rate modifier add 45f360d7-1e05-4662-86ba-021734b1ce9d wolf_perk -1 add

#pink collar
execute as @e[type=wolf,distance=..16,nbt={CollarColor:6b}] if data entity @s Owner run effect give @s minecraft:regeneration 10 0 false
execute as @e[type=wolf,distance=..16,nbt={CollarColor:6b}] if data entity @s Owner run attribute @s attributeslib:healing_received modifier add 45f360d7-1e05-4662-86ba-021734b1ce9d wolf_perk 0.3 add
execute store result score @s cooldown_timer run data get entity @e[tag=hunter_spotted,limit=1,sort=nearest] Health

execute store result score @s effect_roll run attribute @e[tag=hunter_spotted,limit=1,sort=nearest] minecraft:generic.attack_damage get

title @a[distance=..16] actionbar [{"text":"Hunter Horn: ","color":"gold"},{"selector":"@e[tag=hunter_spotted,limit=1,sort=nearest]"},{"text":" has "},{"score": {"name": "*", "objective": "cooldown_timer"},"color":"red"},{"text":" Health and "},{"score": {"name": "*", "objective": "effect_roll"},"color":"red"},{"text":" Melee Attack Damage!"}]

tag @e remove hunter_spotted
#spawn effect cloud with player's effects
execute if data entity @s ActiveEffects run summon minecraft:area_effect_cloud ~ ~ ~ {Owner:[I;0,0,0,0],Effects:[{}],Tags:["alchemist_horn_effect"],Particle:"minecraft:entity_effect",Age:0,Radius:0.5f,DurationOnUse:0,RadiusOnUse:0.0f,RadiusPerTick:0.1f,ReapplicationDelay:10,WaitTime:0,Duration:60}
data modify entity @e[tag=alchemist_horn_effect,limit=1,sort=nearest] Owner set from entity @s UUID
data modify entity @e[tag=alchemist_horn_effect,limit=1,sort=nearest] Effects set from entity @s ActiveEffects

#convert lead ores to gold ores
#deepslate lead ore to deepslate gold ore
fill ~5 ~5 ~5 ~-5 ~-5 ~-5 minecraft:deepslate_gold_ore replace embers:deepslate_lead_ore

#other lead ores to gold ore
fill ~5 ~5 ~5 ~-5 ~-5 ~-5 minecraft:gold_ore replace #forge:ores/lead

#sound
playsound minecraft:block.brewing_stand.brew player @a[distance=..16] ~ ~ ~ 1 0.8 0.1
# Offhand horn while sneaking calls your mount.
execute if entity @s[nbt={Inventory:[{Slot:-106b,id:"minecraft:goat_horn"}]}] if predicate rad3:sneaking run function rad3_tree:call_mount

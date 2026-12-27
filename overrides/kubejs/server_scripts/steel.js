ServerEvents.recipes((event) => {
    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/steel" }
        },
        "pattern": [
            "X",
            "#",
            "#"
        ],
        "result": { "id": "alloyed:steel_shovel" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/steel" }
        },
        "pattern": [
            "XX",
            "#X",
            "# "
        ],
        "result": { "id": "alloyed:steel_axe" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/steel" }
        },
        "pattern": [
            "XXX",
            " # ",
            " # "
        ],
        "result": { "id": "alloyed:steel_pickaxe" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/steel" }
        },
        "pattern": [
            "XX",
            "# ",
            "# "
        ],
        "result": { "id": "alloyed:steel_hoe" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/steel" }
        },
        "pattern": [
            "X",
            "X",
            "#"
        ],
        "result": { "id": "alloyed:steel_sword" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/steel" }
        },
        "pattern": [
            "X",
            "#"
        ],
        "result": { "id": "alloyed:steel_knife" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/steel" }
        },
        "pattern": [
            "  X",
            " # ",
            "#  "
        ],
        "result": { "id": "alloyed:steel_spear" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "X": { "tag": "c:ingots/steel" }},
        "pattern": [
            "X X",
            "XXX",
            "X X"
        ],
        "result": { "id": "alloyed:steel_horse_armor" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "category": "equipment",
        "cooktime": 144,
        "key": {
            "S": { "tag": "c:plates/steel" },
            "I": { "tag": "c:ingots/steel" }
        },
        "pattern": [
            "S S",
            "I I"
        ],
        "result": {
            "id": "alloyed:steel_boots",
            "count": 1
        }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "category": "equipment",
        "cooktime": 144,
        "key": {
            "S": { "tag": "c:plates/steel" },
            "I": { "tag": "c:ingots/steel" }
        },
        "pattern": [
            "I I",
            "SSS",
            "ISI"
        ],
        "result": {
            "id": "alloyed:steel_chestplate",
            "count": 1
        }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "category": "equipment",
        "cooktime": 144,
        "key": {
            "S": { "tag": "c:plates/steel" },
            "I": { "tag": "c:ingots/steel" }
        },
        "pattern": [
            "SSS",
            "I I"
        ],
        "result": {
            "id": "alloyed:steel_helmet",
            "count": 1
        }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "category": "equipment",
        "cooktime": 144,
        "key": {
            "S": { "tag": "c:plates/steel" },
            "I": { "tag": "c:ingots/steel" }
        },
        "pattern": [
            "SSS",
            "I I",
            "I I"
        ],
        "result": {
            "id": "alloyed:steel_leggings",
            "count": 1
        }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "X": { "tag": "c:ingots/steel" },
            "I": { "item": "minecraft:iron_nautilus_armor" }
        },
        "pattern": [
            "X X",
            " I ",
            "X X"
        ],
        "result": { "id": "alloyed:steel_nautilus_armor" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {"X": { "tag": "c:ingots/steel" }},
        "pattern": [
            " X",
            "X "
        ],
        "result": { "id": "alloyed:steel_shears" }
    });
});
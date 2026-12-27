ServerEvents.recipes((event) => {
    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/copper" }
        },
        "pattern": [
            "X",
            "#",
            "#"
        ],
        "result": { "id": "minecraft:copper_shovel" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/copper" }
        },
        "pattern": [
            "XX",
            "#X",
            "# "
        ],
        "result": { "id": "minecraft:copper_axe" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/copper" }
        },
        "pattern": [
            "XXX",
            " # ",
            " # "
        ],
        "result": { "id": "minecraft:copper_pickaxe" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/copper" }
        },
        "pattern": [
            "XX",
            "# ",
            "# "
        ],
        "result": { "id": "minecraft:copper_hoe" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/copper" }
        },
        "pattern": [
            "X",
            "X",
            "#"
        ],
        "result": { "id": "minecraft:copper_sword" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/copper" }
        },
        "pattern": [
            "X",
            "#"
        ],
        "result": { "id": "caverns_and_chasms:copper_knife" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/copper" }
        },
        "pattern": [
            "  X",
            " # ",
            "#  "
        ],
        "result": { "id": "minecraft:copper_spear" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "X": { "tag": "c:ingots/copper" }},
        "pattern": [
            "X X",
            "XXX",
            "X X"
        ],
        "result": { "id": "minecraft:copper_horse_armor" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "category": "equipment",
        "cooktime": 144,
        "key": {
            "I": { "tag": "c:ingots/copper" }
        },
        "pattern": [
            "I I",
            "I I"
        ],
        "result": {
            "id": "minecraft:copper_boots",
            "count": 1
        }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "category": "equipment",
        "cooktime": 144,
        "key": {
            "I": { "tag": "c:ingots/copper" }
        },
        "pattern": [
            "I I",
            "III",
            "III"
        ],
        "result": {
            "id": "minecraft:copper_chestplate",
            "count": 1
        }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "category": "equipment",
        "cooktime": 144,
        "key": {
            "I": { "tag": "c:ingots/copper" }
        },
        "pattern": [
            "III",
            "I I"
        ],
        "result": {
            "id": "minecraft:copper_helmet",
            "count": 1
        }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "category": "equipment",
        "cooktime": 144,
        "key": {
            "I": { "tag": "c:ingots/copper" }
        },
        "pattern": [
            "III",
            "I I",
            "I I"
        ],
        "result": {
            "id": "minecraft:copper_leggings",
            "count": 1
        }
    });
});
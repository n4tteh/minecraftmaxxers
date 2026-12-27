ServerEvents.recipes((event) => {
    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/silver" }
        },
        "pattern": [
            "X",
            "#",
            "#"
        ],
        "result": { "id": "caverns_and_chasms:silver_shovel" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/silver" }
        },
        "pattern": [
            "XX",
            "#X",
            "# "
        ],
        "result": { "id": "caverns_and_chasms:silver_axe" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/silver" }
        },
        "pattern": [
            "XXX",
            " # ",
            " # "
        ],
        "result": { "id": "caverns_and_chasms:silver_pickaxe" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/silver" }
        },
        "pattern": [
            "XX",
            "# ",
            "# "
        ],
        "result": { "id": "caverns_and_chasms:silver_hoe" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/silver" }
        },
        "pattern": [
            "X",
            "X",
            "#"
        ],
        "result": { "id": "caverns_and_chasms:silver_sword" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/silver" }
        },
        "pattern": [
            "X",
            "#"
        ],
        "result": { "id": "caverns_and_chasms:silver_knife" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/silver" }
        },
        "pattern": [
            "  X",
            " # ",
            "#  "
        ],
        "result": { "id": "caverns_and_chasms:silver_spear" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "X": { "tag": "c:ingots/silver" }},
        "pattern": [
            "X X",
            "XXX",
            "X X"
        ],
        "result": { "id": "caverns_and_chasms:silver_horse_armor" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "category": "equipment",
        "cooktime": 144,
        "key": {
            "I": { "tag": "c:ingots/silver" }
        },
        "pattern": [
            "I I",
            "I I"
        ],
        "result": {
            "id": "caverns_and_chasms:silver_boots",
            "count": 1
        }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "category": "equipment",
        "cooktime": 144,
        "key": {
            "I": { "tag": "c:ingots/silver" }
        },
        "pattern": [
            "I I",
            "III",
            "III"
        ],
        "result": {
            "id": "caverns_and_chasms:silver_chestplate",
            "count": 1
        }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "category": "equipment",
        "cooktime": 144,
        "key": {
            "I": { "tag": "c:ingots/silver" }
        },
        "pattern": [
            "III",
            "I I"
        ],
        "result": {
            "id": "caverns_and_chasms:silver_helmet",
            "count": 1
        }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "category": "equipment",
        "cooktime": 144,
        "key": {
            "I": { "tag": "c:ingots/silver" }
        },
        "pattern": [
            "III",
            "I I",
            "I I"
        ],
        "result": {
            "id": "caverns_and_chasms:silver_leggings",
            "count": 1
        }
    });
});
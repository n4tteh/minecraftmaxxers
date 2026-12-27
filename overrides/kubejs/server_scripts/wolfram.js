ServerEvents.recipes((event) => {
    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/tungsten" }
        },
        "pattern": [
            "X",
            "#",
            "#"
        ],
        "result": { "id": "subterrous:wolfram_shovel" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/tungsten" }
        },
        "pattern": [
            "XX",
            "#X",
            "# "
        ],
        "result": { "id": "subterrous:wolfram_axe" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/tungsten" }
        },
        "pattern": [
            "XXX",
            " # ",
            " # "
        ],
        "result": { "id": "subterrous:wolfram_pickaxe" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/tungsten" }
        },
        "pattern": [
            "XX",
            "# ",
            "# "
        ],
        "result": { "id": "subterrous:wolfram_hoe" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/tungsten" }
        },
        "pattern": [
            "X",
            "X",
            "#"
        ],
        "result": { "id": "subterrous:wolfram_sword" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "key": {
            "#": { "tag": "c:rods/wooden" },
            "X": { "tag": "c:ingots/tungsten" }
        },
        "pattern": [
            "X",
            "#"
        ],
        "result": { "id": "farmersdelight:wolfram_knife" }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "category": "equipment",
        "cooktime": 144,
        "key": {
            "I": { "tag": "c:ingots/tungsten" }
        },
        "pattern": [
            "I I",
            "I I"
        ],
        "result": {
            "id": "subterrous:wolfram_boots",
            "count": 1
        }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "category": "equipment",
        "cooktime": 144,
        "key": {
            "I": { "tag": "c:ingots/tungsten" }
        },
        "pattern": [
            "I I",
            "III",
            "III"
        ],
        "result": {
            "id": "subterrous:wolfram_chestplate",
            "count": 1
        }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "category": "equipment",
        "cooktime": 144,
        "key": {
            "I": { "tag": "c:ingots/tungsten" }
        },
        "pattern": [
            "III",
            "I I"
        ],
        "result": {
            "id": "subterrous:wolfram_helmet",
            "count": 1
        }
    });

    event.custom({
        "type": "modestmining:forging_shaped",
        "category": "equipment",
        "cooktime": 144,
        "key": {
            "I": { "tag": "c:ingots/tungsten" }
        },
        "pattern": [
            "III",
            "I I",
            "I I"
        ],
        "result": {
            "id": "subterrous:wolfram_leggings",
            "count": 1
        }
    });
});
ServerEvents.tags("item", event => {
    event.add("anotherfurniture:furniture_hammers", "#manual_labour:hammers");
    event.add("modestmining:hammers", "#manual_labour:hammers");
    event.add("c:torches/cupric", "minecraft:copper_torch");
});

ServerEvents.recipes((event) => {
    event.shaped("minecraft:campfire", [" S ", "SBS", "LLL"], {
        S: "minecraft:stick",
        B: "farmersdelight:straw_bale",
        L: "#minecraft:logs"
    });
    event.shapeless("1x farmersdelight:canvas", [
        "farmersdelight:straw",
        "farmersdelight:straw",
    ]);
    event.custom({
        "type": "modestmagic:infusing",
        "base": { "item": "minecraft:fire_charge" },
        "ingredients": [
            { "item": "modestmining:meteoric_scrap" },
            { "item": "modestmagic:stardust" },
            { "item": "modestmagic:stardust" },
            { "item": "minecraft:blaze_powder" },
            { "item": "minecraft:blaze_powder" },
            { "item": "minecraft:magma_cream" }
        ],
        "results": [{ "id": "spicedcider:meteor_wand" }]
    });
    event.replaceInput(
        { id: "supplementaries:sack" },
        "supplementaries:flax",
        "farmersdelight:canvas"
    );
    event.replaceInput(
        { id: "supplementaries:awnings/awning" },
        "supplementaries:flax",
        "farmersdelight:canvas"
    );
});
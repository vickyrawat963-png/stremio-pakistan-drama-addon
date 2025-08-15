
const { addonBuilder } = require("stremio-addon-sdk");

const manifest = {
    id: "org.stremio.pakdrama",
    version: "1.0.0",
    name: "Pakistani Drama Addon",
    description: "Streams Pakistani dramas from selected sources",
    types: ["movie", "series"],
    catalogs: [
        {
            type: "series",
            id: "pakistani-dramas",
            name: "Pakistani Dramas"
        }
    ],
    resources: ["catalog", "stream"],
};

const builder = new addonBuilder(manifest);

builder.defineCatalogHandler((args) => {
    if (args.id === "pakistani-dramas") {
        return Promise.resolve({
            metas: [
                {
                    id: "drama1",
                    type: "series",
                    name: "Example Drama 1",
                    poster: "https://via.placeholder.com/300x450?text=Drama+1",
                },
                {
                    id: "drama2",
                    type: "series",
                    name: "Example Drama 2",
                    poster: "https://via.placeholder.com/300x450?text=Drama+2",
                }
            ]
        });
    }
    return Promise.resolve({ metas: [] });
});

builder.defineStreamHandler((args) => {
    if (args.id === "drama1") {
        return Promise.resolve({
            streams: [
                { title: "Episode 1", url: "https://example.com/video1.mp4" },
                { title: "Episode 2", url: "https://example.com/video2.mp4" }
            ]
        });
    }
    return Promise.resolve({ streams: [] });
});

module.exports = builder.getInterface();

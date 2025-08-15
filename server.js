
const express = require("express");
const addonInterface = require("./index");
const app = express();

app.use("/manifest.json", (req, res) => {
    res.json(addonInterface.manifest);
});

app.get("/:resource/:type/:id.json", (req, res) => {
    addonInterface.get(req.params).then(resp => res.json(resp));
});

const PORT = process.env.PORT || 7000;
app.listen(PORT, () => {
    console.log(`Addon running on port ${PORT}`);
});

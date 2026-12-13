const express = require("express");
const path = require("path");
const app = express();

app.use(express.static(path.join(__dirname, "public")));
app.get("/api/lines", (req, res) => res.sendFile(path.join(__dirname, "lines.json")));

app.listen(process.env.PORT || 3000, () => console.log("Open http://localhost:3000"));

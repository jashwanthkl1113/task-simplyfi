const fs = require("fs");
const path = require("path");

if (!fs.existsSync("dist")) fs.mkdirSync("dist");

fs.copyFileSync("src/index.html", "dist/index.html");
fs.copyFileSync("src/script.js", "dist/script.js");

console.log("Frontend build completed");

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());

mongoose.connect("mongodb://db:27017/testdb")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

app.get("/api", (req, res) => {
    res.json({ message: "Hello from Backend API!" });
});

app.listen(5000, () => console.log("Backend running on port 5000"));

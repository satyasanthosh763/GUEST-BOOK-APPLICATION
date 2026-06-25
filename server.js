const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
let messages = [];
app.get("/", (req, res) => {
    res.send("Guestbook Backend is Running");
});
app.get("/messages", (req, res) => {
    res.json(messages);
});
app.post("/messages", (req, res) => {
    const { name, message } = req.body;
    messages.push({
        name,
        message
    });
    res.json({
        success: true,
        message: "Guest message added successfully!"
    });
});
app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});
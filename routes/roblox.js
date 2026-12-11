
const express = require("express");
const router = express.Router();

// Check Roblox connection configuration
router.get("/status", (req, res) => {
    res.json({
        connected: false,
        message: "Roblox authentication is not configured yet."
    });
});

// Experience creation placeholder
router.post("/create", (req, res) => {
    const { name, description } = req.body;

    if (!name || !name.trim()) {
        return res.status(400).json({
            error: "Experience name is required."
        });
    }

    res.status(501).json({
        error: "Roblox experience creation is not configured yet."
    });
});

module.exports = router;


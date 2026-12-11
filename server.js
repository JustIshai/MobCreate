
const express = require("express");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Website files
app.use(express.static(path.join(__dirname, "public")));

// Roblox API routes
app.use("/api/roblox", require("./routes/roblox"));

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        status: "online",
        name: "MobCreate"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`MobCreate running on port ${PORT}`);
});



require("dotenv").config();

module.exports = {
    port: process.env.PORT || 3000,

    roblox: {
        clientId: process.env.ROBLOX_CLIENT_ID,
        clientSecret: process.env.ROBLOX_CLIENT_SECRET,
        redirectUri: process.env.ROBLOX_REDIRECT_URI
    }
};


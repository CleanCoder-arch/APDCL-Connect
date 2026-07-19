// src/server.js

require("dotenv").config();

const app = require("./app");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log("");

    console.log("======================================");

    console.log("🚀 APDCL CONNECT BACKEND STARTED");

    console.log(`🌍 Environment : ${process.env.NODE_ENV}`);

    console.log(`🚪 Port        : ${PORT}`);

    console.log(`📡 URL         : http://localhost:${PORT}`);

    console.log("======================================");

});
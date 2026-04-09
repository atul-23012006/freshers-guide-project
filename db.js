require("dotenv").config();
let oracledb;

try {
    oracledb = require("oracledb");
} catch (err) {
    console.warn("⚠️ Oracle driver not available. Running in fallback mode.");
}

const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    connectString: process.env.DB_CONNECT
};

async function connectDB() {
    if (!oracledb) {
        return null;
    }

    try {
        const connection = await oracledb.getConnection(dbConfig);
        console.log("✅ Connected to Oracle DB");
        return connection;
    } catch (err) {
        console.error("❌ DB Error:", err);
        throw err;
    }
}

module.exports = connectDB;
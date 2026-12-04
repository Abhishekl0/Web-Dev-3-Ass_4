
const { MongoClient } = require("mongodb");

let db;

const connectDB = async () => {
    try {
        console.log("Mongo URI:", process.env.MONGO_URI);
        console.log("DB NAME:", process.env.DB_NAME);

        const client = new MongoClient(process.env.MONGO_URI);

        await client.connect();

        db = client.db(process.env.DB_NAME);

        console.log("MongoDB Connected Successfully");

        await db.collection("users").createIndex(
            { email: 1 },
            { unique: true }
        );

        return db;

    } catch (error) {
        console.error("MongoDB Connection Error:", error.message);
        process.exit(1);
    }
};

const getDB = () => {
    if (!db) {
        throw new Error("Database is not connected");
    }

    return db;
};

module.exports = { connectDB, getDB };

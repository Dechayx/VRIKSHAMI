const mongoose = require('mongoose');
const BuySell = require("../models/buy-sell.js");
const initData = require("./buySellData.js"); // No need for .data

const MONGO_URL = 'mongodb://127.0.0.1:27017/vrikshami';

async function main() {
    try {
        await mongoose.connect(MONGO_URL);
        console.log("MongoDB Connected");

        await initDB(); // Run after connection is established

        mongoose.connection.close(); // Close connection after operation
    } catch (error) {
        console.log("Connection Error:", error);
    }
}

const initDB = async () => {
    try {
        await BuySell.deleteMany({});
        await BuySell.insertMany(initData); // Use initData directly
        console.log("Data Initialized");
    } catch (error) {
        console.log("Error Initializing Data:", error);
    }
};

main();
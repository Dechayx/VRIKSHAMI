const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");

const buysellSchema = new mongoose.Schema({
    plantName: {
        type: String,
        required: true
    },
    plantDescription: String,
    plantPrice: {
        type: Number,
        required: true,
        min: [0, "Price cannot be negative"]
    },
    plantImg: {
        type: String,
        //required: true
    },
    plantSpecifications: {
        category: String,
        careLevel: String,
        height: String,
        lifeSpan: String
    },
    quantity:{
        type:String,
        required:true
    },
    seller: {
        seller_id:{
            type:String,
            default:uuidv4
        },
        name: {
            type: String,
        },
        address: {  
            type: String,
            required: true
        },
        contact: {
            type: Number,
            required: true
        }
    },
    user_id: {
        type: String
    }
});

const BuySell = mongoose.model("BuySell", buysellSchema);

module.exports = BuySell;
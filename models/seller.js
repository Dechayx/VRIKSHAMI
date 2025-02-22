const mongoose = require("mongoose");

const sellerSchema = new mongoose.Schema({
    seller_id:{
        type: String,
        required: true,
        unique:true
    },
    buyers: [{
        user_id: {
            type: String,
            required: true
        },
        amount: {
            type: Number,
            required: true
        },
        quantity: {
            type: Number,
            required: true
        }
    }]
});

const Seller = mongoose.model("Seller", sellerSchema);
module.exports=Seller;
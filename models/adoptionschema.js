const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid'); // Import uuid

const adoptionSchema = new mongoose.Schema({
    adoptionId: {
        type: String,
        
        unique: true, //is any incorrect
        //  Ensure the adoptionId is unique
        required: true,
        trim: true
    },
    transactionId: {
        type: String,
        required: true,
        trim: true
    },
    adoptionDate: {
        type: Date,
        required: true,
        trim: true
    },
    adoptionPrice: {
        type: Number,
        required: true,
        trim: true
    },
    ngoId: {
        type: String,
        required: true,
        trim: true
    }
});

const Adoption = mongoose.model('Adoption', adoptionSchema);
module.exports = Adoption; // Export the schema directly
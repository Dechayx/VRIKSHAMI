const mongoose = require('mongoose');

const ngoSchema = new mongoose.Schema({
    ngoId: {
        type: String,
        required: true,
        unique: true, // Assuming ngoId should be unique
        trim: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    logo: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    adoptionPrice: {
        type: Number,
        required: true,
        min: 0 // Assuming adoption price cannot be negative
    },
    adoptionIds: [{ // Change to an array of ObjectIds
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Adoption' // This will refer to adoptionId of adoption Schema
    }],
    stats: [{ // Array of subdocuments
        label: {
            type: String,
            required: true,
            trim: true
        },
        value: {
            type: String,
            required: true,
            trim: true
        }
    }],
    trustLink: {
        type: String,
        required: true,
        trim: true,
        validate: {
            validator: function(v) {
                // Basic URL validation (can be improved with more robust regex if needed)
                return /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-])\/?$/.test(v);
            },
            message: props => `${props.value} is not a valid URL!`
        }
    }
    // You can add timestamps if you want to track creation and update times:
    // timestamps: true
});

// Optionally, you can create a Mongoose model from the schema
const Ngo = mongoose.model('Ngo', ngoSchema);
module.exports = Ngo; // Export the schema directly
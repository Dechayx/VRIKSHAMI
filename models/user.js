const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        match: [/^\S+@\S+\.\S+$/, "Invalid email format"]
    },
    user_id: {
        type: String,
        unique: true,
        required: true
    },
    badges:[{
        type:String,
    }],
    plants: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "BuySell"
    }],
    adoptions: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Adoption" // Reference the Adoption model
    }]
}, { timestamps: true });

userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

const User = mongoose.model("User", userSchema);

module.exports = User;
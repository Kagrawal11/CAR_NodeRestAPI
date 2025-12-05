const mongoose = require("mongoose");

const CarSchema = new mongoose.Schema({
    carId: Number,
    brand: String,
    price: Number
});

module.exports = mongoose.model("car", CarSchema);


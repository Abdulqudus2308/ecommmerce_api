const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: {type: String, required: true, maxlength: 100},
    price: {type: Number, required: true},
    category: {type: String, required: true, enums: ["Gadget", "Accessory", "Grocery"]},
    description: {type: String, required: true},
    images: [String],
    dateAdded: {type: Date, default: Date.now()}
})

module.exports = mongoose.model("Product", productSchema);
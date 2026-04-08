const mongoose = require("mongoose");

const offerSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    condition: { type: String },
    brand: { type: String },
    size: { type: String },
    color: { type: String },
    owner: { type: String },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Offer", offerSchema);

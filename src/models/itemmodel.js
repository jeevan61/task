const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true},

    price: { type: Number, required: true },

    createdBy: {type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  {timestamps : true}
);

module.exports = mongoose.model("Item", itemSchema);

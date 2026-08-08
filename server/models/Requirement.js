const mongoose = require("mongoose");

const RequirementSchema = new mongoose.Schema(
  {
    customerName: String,

    eventType: String,

    city: String,

    budget: Number,

    guests: Number,

    theme: String,

    eventDate: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Requirement", RequirementSchema);
const mongoose = require("mongoose");

const VendorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    services: [
      {
        type: String,
      },
    ],

    budgetMin: Number,

    budgetMax: Number,

    rating: Number,

    experience: Number,

    responseRate: Number,

    available: {
      type: Boolean,
      default: true,
    },

    specializations: [
      {
        type: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Vendor", VendorSchema);
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const Vendor = require("./models/Vendor");

mongoose.connect(process.env.MONGO_URI);

const vendors = [
  {
    name: "Royal Decorations",
    city: "Chennai",
    services: ["Decoration"],
    budgetMin: 300000,
    budgetMax: 600000,
    rating: 4.9,
    experience: 10,
    responseRate: 95,
    specializations: ["Traditional", "Wedding"],
  },
  {
    name: "Elite Events",
    city: "Chennai",
    services: ["Decoration"],
    budgetMin: 200000,
    budgetMax: 500000,
    rating: 4.5,
    experience: 7,
    responseRate: 90,
    specializations: ["Modern", "Reception"],
  },
  {
    name: "Dream Weddings",
    city: "Chennai",
    services: ["Decoration"],
    budgetMin: 400000,
    budgetMax: 900000,
    rating: 4.8,
    experience: 12,
    responseRate: 88,
    specializations: ["Traditional", "Luxury"],
  },
];

async function seed() {
  await Vendor.deleteMany();

  await Vendor.insertMany(vendors);

  console.log("Seed Data Inserted");

  process.exit();
}

seed();
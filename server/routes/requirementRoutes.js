const express = require("express");

const router = express.Router();

const {
  createRequirement,
  getRecommendations
} = require("../controllers/requirementController");

router.post("/", createRequirement);
router.get("/:id/recommendations", getRecommendations);

module.exports = router;
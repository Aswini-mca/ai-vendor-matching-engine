const Requirement = require("../models/Requirement");
const Vendor = require("../models/Vendor");

const calculateScore = require("../utils/matchingEngine");



// Create Requirement
exports.createRequirement = async (req, res) => {

    try {

        const requirement =
            await Requirement.create(req.body);

        res.status(201).json({

            message: "Requirement Created",

            requirementId: requirement._id

        });

    } catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};




// Get Recommendations
exports.getRecommendations = async (req, res) => {

    try {

        const requirement =
            await Requirement.findById(req.params.id);

        if (!requirement) {

            return res.status(404).json({

                message: "Requirement not found"

            });

        }

        const vendors =
            await Vendor.find();

        const ranked =
            vendors
                .map(vendor => {

                    const result =
                        calculateScore(
                            requirement,
                            vendor
                        );

                    return {

                        vendor,

                        score: result.score,

                        confidence: result.confidence,

                        bookingProbability: result.bookingProbability,

                        scoreBreakdown: result.scoreBreakdown,

                        reasons: result.reasons

                    };

                })
                .sort(
                    (a, b) =>
                        b.score - a.score
                );

        res.json({

            requirement,

            recommendations: ranked

        });

    } catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};
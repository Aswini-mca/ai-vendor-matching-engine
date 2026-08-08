const Vendor = require("../models/Vendor");
const Requirement = require("../models/Requirement");
const Invitation = require("../models/Invitation");

exports.getDashboard = async (req, res) => {

    try {

        const vendors = await Vendor.countDocuments();

        const requirements = await Requirement.countDocuments();

        const invitations = await Invitation.countDocuments();

        const topVendors =
            await Vendor.find()
                .sort({ rating: -1 })
                .limit(5);

        const recentRequirements =
            await Requirement.find()
                .sort({ createdAt: -1 })
                .limit(5);

        res.json({

            totalVendors: vendors,

            totalRequirements: requirements,

            totalInvitations: invitations,

            topVendors,

            recentRequirements

        });

    } catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};
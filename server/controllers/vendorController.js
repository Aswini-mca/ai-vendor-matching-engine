const Vendor = require("../models/Vendor");


// Get all vendors
exports.getVendors = async (req, res) => {
    try {

        const vendors = await Vendor.find();

        res.json(vendors);

    } catch (error) {

        res.status(500).json({
            message:error.message
        });

    }
};



// Get vendor by ID
exports.getVendorById = async(req,res)=>{

    try{

        const vendor = await Vendor.findById(req.params.id);

        res.json(vendor);

    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};
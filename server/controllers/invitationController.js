const Invitation = require("../models/Invitation");


exports.createInvitation =
async(req,res)=>{

try{

const invitation =
await Invitation.create(req.body);


res.json({
message:"Vendor invited successfully",
invitation
});


}catch(error){

res.status(500)
.json({
message:error.message
});

}

};
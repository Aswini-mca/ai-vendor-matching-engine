const express=require("express");

const router=express.Router();

const {
createInvitation
}=require("../controllers/invitationController");


router.post(
"/",
createInvitation
);


module.exports=router;
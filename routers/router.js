const express=require("express");

const {signup, login,username,postridedata,getridedata,postpassengerdata,updatepassword,updatedriverdata,passengerseat,getbookride,deleteride,getallride}=require("../controllers/controller");
const {generateOtp,postotp} = require("../controllers/otp");
const router=express.Router();

router.post("/signup-user",signup);
router.post("/login-user",login);
router.post("/post/ride-data",postridedata);
router.get("/api/getridedata",getridedata);
router.post("/api/postpassengerdata",postpassengerdata);
router.post("/send/otp",generateOtp);
router.post("/api/postotp",postotp);
router.post("/api/update-password",updatepassword);
router.post("/api/post-editdata",updatedriverdata);
router.post("/api/post-passengerseat",passengerseat);
router.get('/api/getbookingride',getbookride);
router.post('/api/deleteride',deleteride);
router.get('/api/getusername',username);
router.get('/api/getallridedata',getallride);

module.exports=router;
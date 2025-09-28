const mongoose=require('mongoose');
const bookschema=new mongoose.Schema({
    rideId: { type: mongoose.Schema.Types.ObjectId, ref: 'Ride', required: true },
    email:{type: String,required:true},
    passengerseat:{type:Number,required:true},
    driveremail:{type:String,required:true},
    departure:{type:String,required:true},
    destination:{type:String,required:true},
    PricePerSeat:{type:String,required:true},
    TotalPrice:{type:String,required:true}
})
module.exports=mongoose.model("BookRide",bookschema);
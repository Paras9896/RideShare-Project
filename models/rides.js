const mongoose=require("mongoose");
const rideschema=new mongoose.Schema({
    email: { type: String, required: true },
    departure:{type:String,required:true},
    destination:{type:String,required:true},
    datetime:{type:String,required:true},
    seats:{type:Number,required:true},
    price:{type:Number,required:true},
    vechile:{type:String,required:true},
    luggage:{type:String,required:true},
    pet:{type:String,required:true}
})
module.exports=mongoose.model("Ride",rideschema);
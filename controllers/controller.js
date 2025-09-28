const fs=require('fs');
const bcrypt=require("bcrypt");
const saltrounds=10;
const path=require('path');
const jsonwebtoken=require("jsonwebtoken");
const Ride=require("../models/rides");
const User=require("../models/user");
const Book=require("../models/bookride")
const signup = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, saltrounds);

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
            role
        });

        const token = jsonwebtoken.sign(
            { email: newUser.email, name: newUser.name, role: newUser.role },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 60 * 60 * 1000
        });

        res.status(200).json({
            message: "User signup successful",
            user: { name: newUser.name, email: newUser.email, role: newUser.role },
            token
        });
    } catch (error) {
        return res.status(500).json({ message: "Error during signup", error: error.message });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const token = jsonwebtoken.sign(
            { email: user.email, name: user.name, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: false, 
            sameSite: "lax", 
            maxAge: 60 * 60 * 1000
        });

        res.status(200).json({
            message: "Login successful",
            user: { name: user.name, email: user.email, role: user.role },
            token
        });
    } catch (error) {
        return res.status(500).json({ message: "Error during login", error: error.message });
    }
};

const username=(req,res)=>{
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    jsonwebtoken.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            console.log("Token Invalid:", err.message);
        } else {
            res.json({ 
                username: decoded.name,
                email: decoded.email
             });
            console.log("Token Valid:", decoded);
        }
    });
}
const postridedata=async(req,res)=>{
    try{
        const token=req.cookies.token;
        if(!token){
            return res.status(401).json({ message: "Unauthorized - No token" });
        }
        const decoded=jsonwebtoken.verify(token,process.env.JWT_SECRET);
        const driveremail=decoded.email;

        const ridedata=new Ride({
            ...req.body,
            email:driveremail
        })
        await ridedata.save();
        res.json({message: "Driver data store in MongoDb successful"});
    }
    catch(error){
        console.error("Driver Data:",error);
        res.status(500).json({message:"MongoDB mein data store nhi hua",error: error.message});
    }
}

const getridedata=async(req,res)=>{
    try{
        const token=req.cookies.token;
        if(!token){
            return res.status(401).json({message:"Unauthorised-Token not found"});
        }
        let decoded;
        try{
            decoded=jsonwebtoken.verify(token,process.env.JWT_SECRET);
        }
        catch(err){
            return res.status(401).jso({message:"Invalid Token",error:err.message});
        }
        const driveremail=decoded.email;
        const getride=await Ride.find(
            {email:driveremail}
        );
        res.json(getride);
    }
    catch(err){
        res.status(500).json({ message: err.message });
    }
}
const postpassengerdata=async(req,res)=>{
    try{
        const {from,to}=req.body;
        if (!from || !to) {
            return res.status(400).json({ message: "Departure and Destination required" });
        }
        const matches=await Ride.find({
            departure:from,
            destination:to
        })
        // if (matches.length === 0) {
        //     return res.status(404).json({ message: "No rides found matching the criteria" });
        // }
        // else{
            const getride=await Ride.find();
            res.status(200).json({
                message: "Matching rides found",
                data: matches
            });
        
        
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

const updatepassword=async(req,res)=>{
    try{
        const{email,newpassword}=req.body;
        const hashedPassword=await bcrypt.hash(newpassword,10);
        const user=await User.findOneAndUpdate(
            {email},
            {password:hashedPassword}
        );
        if(!user){
            return res.status(404).json({message:"User not found"});
        }
        res.json({message:"Password updated successfully"});
    }
    catch(error){
        res.status(500).json({message:"Error updating password", error: error.message});
    }
}

const updatedriverdata=async(req,res)=>{
    try{
        const {id,departure,destination,datetime,seats,price,vechile,luggage,pet}=req.body;
        const updates=await Ride.findByIdAndUpdate(
            id,
            {
                departure,
                destination,
                datetime,
                seats,
                price,
                vechile,
                luggage,
                pet
            },
            {new:true}
        );
        if(!updates){
            return re.status(404).json({ message: "Ride not found" });
        }
        res.json({ message: "data update successfully" });
    }
    catch(error){
        res.status(500).json({message:"Error updating ride",error:error.message});
    }
}
const passengerseat=async (req,res)=>{
    console.log(req.body);
    try{
        const token=req.cookies.token;
        if(!token){
            return res.status(401).json({message:"Unauthorised- No token"});
        }
        let decoded;
        try {
            decoded = jsonwebtoken.verify(token, process.env.JWT_SECRET);
        } catch (err) {
            return res.status(401).json({ message: "Invalid token", error: err.message });
        }
        const passengeremail=decoded.email;
        const { rideId, passengerseat,driveremail,departure,destination,PricePerSeat,TotalPrice} = req.body;

        if (!rideId || !passengerseat) {
            return res.status(400).json({ message: "Ride ID and seats required" });
        }

        const bookride=new Book({
            rideId: req.body.rideId,
            passengerseat: req.body.passengerseat,
            email:passengeremail,
            driveremail: req.body.driveremail,
            departure:req.body.departure,
            destination: req.body.destination,
            PricePerSeat:req.body.PricePerSeat,
            TotalPrice:req.body.TotalPrice
        })
        await bookride.save();
        console.log(bookride);

        const finddriverride=await Ride.findOneAndUpdate(
            {email:req.body.driveremail,departure:req.body.departure,destination:req.body.destination},
            {$inc: {seats: -req.body.passengerseat} }
        );
        res.json({message:"passenger booking successfully"});
    }
    catch(error){
        res.status(500).json({message:"Error booking ride",error:error.message});
    }
}
function verifyUser(req,res,next){
    const token=req.cookies.token;
    if(!token){
        return res.redirect("/html/login.html");
    }
    try{
        const decoded=jsonwebtoken.verify(token,process.env.JWT_SECRET);
        req.user=decoded;
        next();
    }
    catch(err){
        return res.redirect("/html/login.html");
    }

}
function verifyDriver(req,res,next){
    const token=req.cookies.token;
    if(!token){
        return res.redirect("/html/login.html");
    }
    try{
        const decoded = jsonwebtoken.verify(token, process.env.JWT_SECRET);
        if (decoded.role !== "driver") {
            return res.redirect("/html/login.html");
        }
        req.user = decoded;
        next();
    }
    catch {
        return res.redirect("/html/login.html");
    }
}
function verifyPassenger(req, res, next) {
    const token = req.cookies.token;
    if (!token) return res.redirect("/html/login.html");

    try {
        const decoded = jsonwebtoken.verify(token, process.env.JWT_SECRET);
        if (decoded.role !== "passenger") {
            return res.redirect("/html/login.html");
        }
        req.user = decoded;
        next();
    } catch {
        return res.redirect("/html/login.html");
    }
}
const getbookride=async (req,res)=>{
    try{
        const token=req.cookies.token;
        if(!token){
            return res.status(401).json({message:"Unauthorised -Token not found"});
        }
        let decoded;
        try {
            decoded = jsonwebtoken.verify(token, process.env.JWT_SECRET);
        } catch (err) {
            return res.status(401).json({ message: "Invalid token", error: err.message });
        }
        const passengeremail=decoded.email;
        const matchpassengeremail=await Book.find({email:passengeremail});
        res.json({ success: true, data: matchpassengeremail });
    }
    catch(error){
        res.status(500).json({message:"Error in show Booking",error:error.message});
    }
}

const deleteride=async (req,res)=>{
    try{
        console.log("Delete body:", req.body); 
        const { rideId } = req.body;
        if (!rideId) {
            return res.status(400).json({ message: "Ride ID required" });
        }
        const deleted=await Ride.findByIdAndDelete(rideId);
        if (!deleted) {
            return res.status(404).json({ message: "Ride not found" });
        }
        res.json({message:"delete ride successfully"});
    }
    catch(error){
        res.status(500).json({message:"Error Delete Ride",error:error.message});
    }
}
const getallride=async (req,res)=>{
    try{
        const ridedata=await Ride.find();
        res.json({ success: true, data: ridedata });
    }
    catch(error){
        res.status(500).json({ message: "Error fetching all rides", error: error.message });
    }
}
module.exports={
    signup,
    login,
    username,
    postridedata,
    getridedata,
    postpassengerdata,
    updatepassword,
    updatedriverdata,
    passengerseat,
    verifyUser,
    verifyDriver,
    verifyPassenger,
    getbookride,
    deleteride,
    getallride
};
require('dotenv').config();
const express=require("express");
const mongoose = require('mongoose');
const path=require("path");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const app=express();
const mainrouter=require("./routers/router");
const PORT=5000;

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname,"public")));
app.use(mainrouter);
app.use(cors({
    origin: "http://localhost:3000", 
    credentials: true                
}));
app.get("/signup.html",(req,res)=>{
    res.sendFile(path.join(__dirname,"public","html","signup.html"))
})
app.get("/UI",(req,res)=>{
    res.sendFile(path.join(__dirname,"public","html","ui.html"));
})
app.get("/login.html",(req,res)=>{
    res.sendFile(path.join(__dirname,"public","html","login.html"));
})
app.get("/passenger.html",(req,res)=>{
    res.sendFile(path.join(__dirname,"public","html","passenger.html"));
})
app.get("/dashboard.html",(req,res)=>{
    res.sendFile(path.join(__dirname,"public","html","dashboard.html"));
})
app.get("/driver.html",(req,res)=>{
    res.sendFile(path.join(__dirname,"public","html","driver.html"));
})

async function  init(){
    await mongoose.connect(process.env.MongoUri);

    console.log("Connected to MongoDB");
    app.listen(PORT,()=>console.log(`Server started at http://localhost:${PORT}`));
}
init();


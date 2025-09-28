let nodemailer = require('nodemailer');
let otpStore = {};

function generateOtp(req,res){
     console.log(req.body);
     let email = req.body.email;

     var otp = Math.floor(100000 + Math.random() * 900000);

     otpStore[email] = otp;
     console.log("OTP Store:", otpStore);

     var transporter = nodemailer.createTransport({
        service:"gmail",
        auth:{
            user:"sharmaparas485@gmail.com",
            pass:"svzf dbsz yoov jost"
        }
        });
        var mailOptions = {
            from: 'sharmaparas485@gmail.com',
            to: email,
            subject : "yohi hai otp",
            text : "your otp is " + otp
            };
            transporter.sendMail(mailOptions, function(error, info){
                if (error) {
                    console.log(error);
                    return res.status(500).json({message:"Failed to send OTP"});
                }
                else{
                    console.log('Email sent: ' + info.response);
                    return res.json({ message: "OTP sent successfully" });
                    return res.json(otp);
                }
            })

}
const postotp=async (req,res)=>{
    let email = req.body.email;
    let userOtp = req.body.otp;
    console.log(req.body);

    console.log(`Checking OTP for ${email}: User entered ${userOtp}, actual ${otpStore[email]}`);

    if (!otpStore[email]) {
        return res.status(400).json({ message: "OTP expired or not found" });
    }

    if (otpStore[email] == userOtp) {
        delete otpStore[email];
        return res.json({ message: "OTP verified" });
    } else {
        return res.status(400).json({ message: "Invalid OTP" });
    }

}
module.exports = {generateOtp,postotp};
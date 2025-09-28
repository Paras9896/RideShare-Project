let useremail=document.getElementById("useremail");
let userpassword=document.getElementById("userpassword");
let loginbtn=document.getElementById("loginbtn");
const token = localStorage.getItem("token");
let forgetbtn = document.querySelector('#forgetbtn')
let forgetdiv = document.querySelector('#forgetdiv');
let contentdiv = document.querySelector('#contentdiv');
let otpbtn = document.querySelector('#otpbtn');
let loginhead=document.getElementById("loginhead");
let inputdiv=document.getElementById('inputdiv');
let forgetdivouter=document.getElementById('forgetdivouter');
let enterotpdiv=document.getElementById('enterotpdiv');
let submitbtn=document.getElementById('submitbtn');
let newpassdiv=document.getElementById("newpassdiv");
let newpassinput=document.getElementById("newpassinput");
let newsubmitbtn=document.getElementById("newsubmitbtn");

forgetbtn.addEventListener('click',()=>{
    loginhead.innerHTML='Send OTP';
    contentdiv.style.display = 'none';
    forgetdivouter.style.display = 'flex';

    otpbtn.addEventListener('click',()=>{
        let email = document.getElementById("emailinput").value;
        console.log(email)
        fetch('/send/otp',{
            method:'POST',
            headers:{
                'Content-Type':'application/json',
            },
            body: JSON.stringify({email})
        })
        forgetdivouter.style.display="none";
        enterotpdiv.style.display="flex";
        loginhead.innerHTML='Match OTP';
    })
})

loginbtn.addEventListener("click",function(){
    let email=useremail.value;
    let password=userpassword.value;

    let obj={
        email: email,
        password: password
    }
    // console.log(obj);
    fetch("/login-user",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        credentials: "include",
        body:JSON.stringify(obj)
    })
    .then(res=>res.json())
    .then(data=>{
        if (data.message === "Login successful") {
            if (data.user.role === "passenger") {
                window.location.href = "/passenger.html";
            } else if (data.user.role === "driver") {
                window.location.href = "/driver.html";
            }
        }

    })
    .catch(err=>{
        console.error('Error:', err);
    })
    useremail.value="";
    userpassword.value="";
});

submitbtn.addEventListener("click",()=>{
    let otpinput=document.getElementById('otpinput');
    let email=document.getElementById("emailinput").value;
    let obj={
        email: email,
        otp:otpinput.value
    }
    fetch("/api/postotp",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        credentials: "include",
        body:JSON.stringify(obj)
    })
    .then(res=>res.json())
    .then(data=>{
        if(data.message==="OTP verified"){
            alert("OTP matched successfully!");
            enterotpdiv.style.display="none";
            newpassdiv.style.display="flex";
        }
        else{
            alert("Invalid OTP. Try again!");
        }
    })
})

newsubmitbtn.addEventListener("click",()=>{
    let email = document.getElementById("emailinput").value;
    let newpassword=newpassinput.value;
    let obj={
        email:email,
        newpassword:newpassword
    }
    fetch("/api/update-password",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        credentials:"include",
        body:JSON.stringify(obj)
    })
    .then(res=>res.json())
    .then(data=>{
        if(data.message==="Password updated successfully"){
            alert("Password updated successfully");
            window.location.href="/login.html";
        }
    })
    .catch(error => {
        console.error("Error fetching password:", error);
    });
})
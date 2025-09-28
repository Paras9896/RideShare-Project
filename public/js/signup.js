let useremail=document.getElementById("useremail");
let userpassword=document.getElementById("userpassword");
let username=document.getElementById("username");
let signupbtn=document.getElementById("signupbtn");
let selectpassenger=document.getElementById("selectpassenger");
let selectdriver=document.getElementById("selectdriver");

signupbtn.addEventListener("click",function(){
    let name=username.value;
    let email=useremail.value;
    let password=userpassword.value;

    let role=document.querySelector('input[name="role"]:checked')?.value;
    if(!role) {
        alert("Please select a role.");
        return;
    }
    let obj={
        name: name,
        email: email,
        password: password,
        role:role
    }
    console.log(obj);
    fetch("/signup-user",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        credentials: "include",
        body:JSON.stringify(obj)
    })
    .then(res=>res.json())
    .then(result=>{
        alert(result.message);
        window.location.href="/login.html";
    })
    .catch(err=>{
        console.error('Error:', err);
    })
    
    name.value="";
    email.value="";
    password.value="";
});

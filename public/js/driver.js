let publishbtn=document.getElementById("publishbtn");
let departureinput=document.getElementById("departure");
let destinationinput=document.getElementById("destination");
let datetimeinput=document.getElementById("datetime");
let seatno=document.getElementById("seats");
let priceseat=document.getElementById("price");
let vechiletype=document.getElementById("vehicle");
let luggagesize=document.getElementById("luggage");
let petallow=document.getElementById("pets");
let profile=document.querySelector('.profile');
let profilesection=document.querySelector('.profile-section');
let ahome=document.getElementById('ahome');
let carddiv=document.getElementById("card");
let otherdetaildiv=document.getElementById("otherdetaildiv");
let myridediv=document.getElementById("myridediv");
let navusername=document.getElementById('navusername');
let usernamefirstletter=document.getElementById('usernamefirstletter');
let profileusername=document.getElementById('profileusername');
let profileemail=document.getElementById('profileemail');
let profileuserfirst=document.getElementById('profileuserfirst');

fetch('/api/getusername')
.then(res=>res.json())
.then(data=>{
    console.log("Username:", data.username);
    navusername.textContent=data.username;
    usernamefirstletter.textContent=data.username.charAt(0).toUpperCase();
    profileusername.textContent=data.username;
    profileemail.textContent=data.email;
    profileuserfirst.textContent=data.username.charAt(0).toUpperCase();
})


publishbtn.addEventListener("click",()=>{
    let obj={
        departure:departureinput.value,
        destination:destinationinput.value,
        datetime:datetimeinput.value,
        seats:seatno.value,
        price:priceseat.value,
        vechile:vechiletype.value,
        luggage:luggagesize.value,
        pet:petallow.value
    }
    fetch("/post/ride-data",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(obj)
    })
    .then(res=>res.json())
    .then(result=>{
        alert(result.message);
        departureinput.value="",
        destinationinput.value="";
        datetimeinput.value="";
        seatno.value="";
        priceseat.value="";
        vechiletype.value="";
        luggagesize.value="";
        petallow.value="";
    })
    .catch(err=>{
        console.error('Error:', err);
    })
})
profile.addEventListener("click",()=>{
    contentdiv.style.display="none";
    profilesection.style.display="block";
})
ahome.addEventListener("click",()=>{
    profilesection.style.display="none";
    myridediv.style.display="none";
    findridediv.style.display='none';
    contentdiv.style.display="flex";
})

carddiv.addEventListener("click",()=>{
    fetch("/api/getridedata")
    .then(res=>res.json())
    .then(data=>{
        if (!Array.isArray(data)) {
            console.error("Expected array, got:", data);
            return;
        }
        let routediv=document.getElementById("routediv");
        routediv.innerHTML="";
        profilesection.style.display="none";
        myridediv.style.display="block";
        data.forEach(ride=>{
            routediv.innerHTML+=`
                <div class="ridecard" data-id="${ride._id}">
                    <h2 id="routehead"><strong>Route Summary</strong></h2>
                    <p><strong>Id NO:</strong>${ride.id|| ride._id}</p> 
                    <p><strong>Your Email:</strong>${ride.email}</p>
                    <p><strong>From:</strong>${ride.departure}</p>
                    <p><strong>To:</strong>${ride.destination}</p>
                    <p><strong>Date&Time:</strong>${ride.datetime}</p>
                    <p><strong>Available Seats:</strong>${ride.seats}</p>
                    <p><strong>Price per Seat:</strong>${ride.price}</p>
                    <p><strong>Vechile Type:</strong>${ride.vechile}</p>
                    <p><strong>Luggage:</strong>${ride.luggage}</p>
                    <p><strong>Pet Allowance:</strong>${ride.pet}</p>
                    <div id="outerdiv">
                        <div id="editbtndiv">
                             <button class="editbtn" data-id="${ride._id}" data-email="${ride.email}">Edit</button><br>
                        </div>
                        <div id="deletebtndiv">
                             <button class="deletebtn" data-id="${ride._id}">Delete</button>
                        </div>
                    </div>
                </div>
            `;
        })
        routediv.addEventListener("click",function(e){
            if(e.target.classList && e.target.classList.contains("deletebtn")){
                const rideId= e.target.getAttribute("data-id");
                const rideDiv= e.target.closest(".ridecard");
                let deleteobj={
                    rideId:rideId
                }
                
                fetch('/api/deleteride',{
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json"
                    },
                    body:JSON.stringify(deleteobj)
                })
                .then(res=>res.json())
                .then(response=>{
                    if(response.message==="delete ride successfully"){
                        alert("Ride Delete Successfully!");
                        if(rideDiv) rideDiv.remove();
                    }
                })
                .catch(err=>{
                    console.error('Error:',err);
                })
                

            }
            if(e.target.classList && e.target.classList.contains("editbtn")){
                const rideId=e.target.getAttribute("data-id");
                const driveremail=e.target.getAttribute("data-email");
                const rideDiv=e.target.closest(".ridecard");
                const rideData = {
                    departure: rideDiv.querySelector("p:nth-child(4)").innerText.split(":")[1].trim(),
                    destination: rideDiv.querySelector("p:nth-child(5)").innerText.split(":")[1].trim(),
                    datetime: rideDiv.querySelector("p:nth-child(6)").innerText.split(":")[1].trim(),
                    seats: rideDiv.querySelector("p:nth-child(7)").innerText.split(":")[1].trim(),
                    price: rideDiv.querySelector("p:nth-child(8)").innerText.split(":")[1].trim(),
                    vechile: rideDiv.querySelector("p:nth-child(9)").innerText.split(":")[1].trim(),
                    luggage: rideDiv.querySelector("p:nth-child(10)").innerText.split(":")[1].trim(),
                    pet: rideDiv.querySelector("p:nth-child(11)").innerText.split(":")[1].trim()
                };
                let editdiv=document.getElementById("editdiv");
                editdiv.innerHTML="";
                myridediv.style.display="none";
                editouterdiv.style.display="block";
                editdiv.innerHTML=`
                    <h2 id="routehead">Edit Your Ride</h2>
                    <p id="idpara"><strong>Id No:</strong>${rideId}</p>
                    <p id="email"><strong>Your Email:</strong>${driveremail}</p>
                    <input type="text" id="departure" name="departure" placeholder="Enter departure location" required class="inputfeilds" value="${rideData.departure}">
                    <br><br>
                    <input type="text" id="destination" name="destination" placeholder="Enter destination" required class="inputfeilds" value="${rideData.destination}">
                    <br><br>
                    <input type="datetime-local" id="datetime" name="datetime" required class="inputfeilds" value="${rideData.datetime}">
                    <br><br>
                    <input type="number" id="seats" name="seats" placeholder="Enter number of seats" min="1" required class="inputfeilds" value="${rideData.seats}">
                    <br><br>
                    <input type="number" id="price" name="price" placeholder="Enter price per seat" min="0" required class="inputfeilds" value="${rideData.price}">
                    <br><br>
                    <input type="text" id="vehicle" name="vehicle" placeholder="e.g. Sedan, SUV" class="inputfeilds" value="${rideData.vechile}">
                    <br><br>
                    <input type="text" id="luggage" name="luggage" placeholder="Luggage Space-> e.g. Small, Medium, Large" class="inputfeilds"value="${rideData.luggage}">
                    <br><br>
                    <select id="pets" name="pets" class="inputfeilds">
                        <option value="">Select Pet Allowance</option>
                        <option value="Yes" ${rideData.pet === 'Yes' ? 'selected' : ''}>Allowed</option>
                        <option value="No" ${rideData.pet === 'No' ? 'selected' : ''}>Not Allowed</option>
                    </select><br><br>
                    <div id="editsubmitouterdiv">
                        <div id="editsubmitbtndiv">
                            <button type="submit" id="editandsubmitbtn">Edit & Submit</button><br>
                        </div>
                        <div id="backbtndiv">
                            <button id="backbtn">Back</button>
                        </div>
                    </div>
                `;
                document.getElementById("backbtn").addEventListener("click", () => {
                    editouterdiv.style.display = "none";
                    myridediv.style.display = "block";
                });
                document.getElementById("editandsubmitbtn").addEventListener("click",()=>{
                    let obj={
                        id: rideId,
                        departure:document.querySelector("#editdiv #departure").value,
                        destination:document.querySelector("#editdiv #destination").value,
                        datetime:document.querySelector("#editdiv #datetime").value,
                        price:document.querySelector("#editdiv #price").value,
                        seats:document.querySelector("#editdiv #seats").value,
                        vechile:document.querySelector("#editdiv #vehicle").value,
                        luggage:document.querySelector("#editdiv #luggage").value,
                        pet:document.querySelector("#editdiv #pets").value
                    }
                    console.log(obj);
                    fetch("/api/post-editdata",{
                        method:"POST",
                        headers:{
                            "Content-Type":"application/json"
                        },
                        body:JSON.stringify(obj)
                    })
                    .then(res=>res.json())
                    .then(result=>{
                        if(result.message==="data update successfully"){
                            alert("Data Update Successfully!");
                            editouterdiv.style.display = "none";
                            myridediv.style.display = "block";
                        }
                    })
                    .catch(err=>{
                        console.error('Error:', err);
                    })
                })

            }
        })
    })
    .catch(err=>{
        console.error('Error fetching ride data:', err);
    });
})


let apost=document.getElementById('apost');
let findridediv=document.getElementById('findridediv');
let listfindride=document.getElementById('listfindride');
let ridebtn=document.getElementById('ridebtn');
let frominput=document.getElementById("frominput");
let toinput=document.getElementById("toinput");
let matchridediv=document.getElementById("matchridediv");
let ridefinddiv=document.getElementById('ridefinddiv');

listfindride.addEventListener('click',()=>{
    fetch("/api/getallridedata")
    .then(res=>res.json())
    .then(data=>{
        const rides=Array.isArray(data)? data: data.data;
        if (!Array.isArray(rides)) {
            console.error("Expected array, got:", data);
            return;
        }
        let allridediv=document.getElementById("allridediv");
        allridediv.innerHTML="";
        contentdiv.style.display="none";
        findridediv.style.display="block";
        rides.forEach(ride=>{
            allridediv.innerHTML+=`
                <div class="ridecard" data-id="${ride._id}">
                    <h2 id="routehead"><strong>Route Summary</strong></h2>
                    <p><strong>Id NO:</strong>${ride.id|| ride._id}</p> 
                    <p><strong>From:</strong>${ride.departure}</p>
                    <p><strong>To:</strong>${ride.destination}</p>
                    <p><strong>Date&Time:</strong>${ride.datetime}</p>
                    <p><strong>Price per Seat:</strong>${ride.price}</p>
                    <p><strong>Available Seats:</strong>${ride.seats}</p>
                    <p><strong>Vechile Type:</strong>${ride.vechile}</p>
                    <p><strong>Luggage:</strong>${ride.luggage}</p>
                    <p><strong>Pet Allowance:</strong>${ride.pet}</p>
                </div>
            `;
        })
    })
})



apost.addEventListener('click',()=>{
    // ridefinddiv.style.display='none';
    contentdiv.style.display='flex';
    publishbtn.addEventListener("click",()=>{
        let obj={
            departure:departureinput.value,
            destination:destinationinput.value,
            datetime:datetimeinput.value,
            seats:seatno.value,
            price:priceseat.value,
            vechile:vechiletype.value,
            luggage:luggagesize.value,
            pet:petallow.value
        }
        fetch("/post/ride-data",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(obj)
        })
        .then(res=>res.json())
        .then(result=>{
            alert(result.message);
            departureinput.value="",
            destinationinput.value="";
            datetimeinput.value="";
            seatno.value="";
            priceseat.value="";
            vechiletype.value="";
            luggagesize.value="";
            petallow.value="";
        })
        .catch(err=>{
            console.error('Error:', err);
        })
    })

})


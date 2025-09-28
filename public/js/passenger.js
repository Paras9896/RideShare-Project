let profile=document.querySelector('.profile');
let postride=document.getElementById("apostride");
let afindride=document.getElementById("afindride");
let contentdiv=document.getElementById("contentdiv");
let profilesection=document.querySelector(".profile-section");
let ahome=document.getElementById("ahome");
let ridebtn=document.getElementById("ridebtn");
let frominput=document.getElementById("frominput");
let toinput=document.getElementById("toinput");
let matchridediv=document.getElementById("matchridediv");
let mybookcard=document.getElementById("mybookingcard");
let showbookingdiv=document.getElementById("showbookingdiv");
let navusername=document.getElementById('navusername');
let usernamefirstletter=document.getElementById('usernamefirstletter');
let profileusername=document.getElementById('profileusername');
let profileemail=document.getElementById('profileemail');
let profileuserfirst=document.getElementById('profileuserfirst');
let findridediv=document.getElementById("findridediv");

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

profile.addEventListener('click', function() {
    contentdiv.style.display="none";
    profilesection.style.display="block";
});
ahome.addEventListener("click",()=>{
    profilesection.style.display="none";
    showbookingdiv.style.display='none';
    findridediv.style.display="none";
    contentdiv.style.display="flex";
})

ridebtn.addEventListener("click",()=>{
    let obj={
        from:frominput.value,
        to:toinput.value
    }
    fetch("/api/postpassengerdata",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(obj)
    })
    .then(res=>res.json())
    .then(result=>{
        if(result.message==="Matching rides found"){
                let matchdatadiv=document.getElementById("matchdatadiv");
                matchdatadiv.innerHTML="";
                contentdiv.style.display="none";
                matchridediv.style.display="block";
                result.data.forEach(ride=>{
                    matchdatadiv.innerHTML+=`
                        <h2 id="routehead"><strong>Route Summary</strong></h2>
                        <p><strong>Email:</strong>${ride.email}</p>
                        <p><strong>From:</strong>${ride.departure}</p>
                        <p><strong>To:</strong>${ride.destination}</p>
                        <p><strong>Date&Time:</strong>${ride.datetime}</p>
                        <p><strong>Price per Seat:</strong>${ride.price}</p>
                        <p><strong>Available Seats:</strong>${ride.seats}</p>
                        <p><strong>Vechile Type:</strong>${ride.vechile}</p>
                        <p><strong>Luggage:</strong>${ride.luggage}</p>
                        <p><strong>Pet Allowance:</strong>${ride.pet}</p>
                        <button class="ridebookbtn" data-id="${ride._id}" data-seats="${ride.seats}" data-email="${ride.email}" data-departure="${ride.departure}" data-destination="${ride.destination}" data-price="${ride.price}" >BooK Ride</button>
                    `;
                    document.querySelectorAll(".ridebookbtn").forEach(button=>{
                        button.addEventListener('click',(e)=>{
                            const rideId = e.target.getAttribute("data-id");
                            const availableSeats = parseInt(e.target.getAttribute("data-seats"));
                            const driveremail=e.target.getAttribute("data-email");
                            const destination=e.target.getAttribute("data-destination");
                            const departure=e.target.getAttribute("data-departure");
                            const price=e.target.getAttribute("data-price");
                            const bookrideinnerdiv=document.getElementById('bookrideinnerdiv');
                            const bookridediv=document.getElementById('bookridediv');
                            bookrideinnerdiv.innerHTML="";
                            matchridediv.style.display="none";
                            bookridediv.style.display="block";
                            bookrideinnerdiv.innerHTML=`
                                <h2 id="routehead">Book Ride</h2>
                                <p>Available Seats: ${availableSeats}</p>
                                <p>Enter seats:</p>
                                <input type="number" placeholder="Enter no of Seats" id="bookseatinput" min="1"><br><br>
                                <p>Price per Seat: ${price}</p>
                                <p>Total Price:<span id="totalprice">0</span></p>
                                <button type="submit" class="submitseatbtn" data-id="${ride._id}" data-seats="${availableSeats}">Submit</button>
                            `;
                            const seatinput=document.getElementById("bookseatinput");
                            const totalprice=document.getElementById("totalprice");
                            seatinput.addEventListener('input',()=>{
                                const seatcount=parseInt(seatinput.value)||0;
                                totalprice.textContent=seatcount*price;
                            })
                            document.querySelectorAll(".submitseatbtn").forEach(submitbtn=>{
                                submitbtn.addEventListener('click',(f)=>{
                                    const requiredSeats = parseInt(document.getElementById('bookseatinput').value);
                                    const available = parseInt(f.target.getAttribute("data-seats"));
                                    if (!requiredSeats || requiredSeats <= 0) {
                                        alert("Please enter a valid number of seats.");
                                        return;
                                    }
                                    if (requiredSeats > available) {
                                        alert(`Only ${available} seats are available!`);
                                        return;
                                    }
                                    else{
                                        let obj={       
                                            rideId: rideId,
                                            passengerseat:seatinput.value,
                                            driveremail:driveremail,
                                            departure:departure,
                                            destination:destination,
                                            PricePerSeat:price,
                                            TotalPrice:totalprice.textContent
                                        }
                                        fetch('/api/post-passengerseat',{
                                            method:"POST",
                                            headers:{
                                                "Content-Type":"application/json"
                                            },
                                            credentials: "include",
                                            body:JSON.stringify(obj)
                                        })
                                        .then(res=>res.json())
                                        .then(result=>{
                                            if(result.message==="passenger booking successfully"){
                                                alert(`Your ride Book Successfully!`);
                                                bookridediv.style.display='none';
                                                contentdiv.style.display='flex';
                                            }
                                        })
                                        .catch(err=>{
                                            console.error('Error fetching book ride:',err);
                                        })

                                    }
                                })
                            })
                        })
                    })
                })
            console.error('Error fetching ride data:',err);
            
        }
    })
    .catch(err=>{
        console.error('Error:', err);
    })
})

afindride.addEventListener("click",()=>{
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
mybookcard.addEventListener('click',()=>{
    fetch('/api/getbookingride')
    .then(res=>res.json())
    .then(response=>{
        console.log("API Response:", response);
        let showbookingridediv=document.getElementById("showbookingridediv");
        showbookingridediv.innerHTML="";
        profilesection.style.display='none';
        showbookingdiv.style.display='block';

        if (!response.success || !Array.isArray(response.data)) {
            console.error("No bookings found or invalid response");
            return;
        }

        const rides = response.data; 

        rides.forEach(ride=>{
            showbookingridediv.innerHTML+=`
                <div class="bookcard" book-id="${ride._id}">
                    <h2 id="mybookinghead">My Booking</h2><br>
                    <p><strong>Id No:</strong>${ride._id}</p>
                    <p><strong>Departure:</strong>${ride.departure}</p>
                    <p><strong>Destination:</strong>${ride.destination}</p>
                    <p><strong>Driver Email:</strong>${ride.driveremail}</p>
                    <p><strong>Your Email:</strong>${ride.email}</p>
                    <p><strong>Price Per Seat:</strong>${ride.PricePerSeat}</p>
                    <p><strong>Total Price:</strong>${ride.TotalPrice}</p><hr>
                </div>
            `;
        })
    })
    .catch(err=>{
        console.error('Error:',err);
    })
})
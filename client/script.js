console.log("JS loaded");

let customer_fname = document.querySelector("#customer_fname");
let customer_sname = document.querySelector("#customer_sname");
let customer_email = document.querySelector("#customer_email");
let customer_phone = document.querySelector("#customer_phone");

let select_class = document.querySelector("#select_class");
let select_date = document.querySelector("#select_date");
let select_time = document.querySelector("#select_time"); 
let submit_booking = document.querySelector("#submit_booking");

const min_time =  "09:00";
const max_time =  "22:00";

const min_date = "2025-01-01";
const max_date = "2025-12-31";

function checkFirstName() {
    if (!customer_fname.value || customer_fname.minLength < 1) {
        alert("Check your First Name");
        return false
    }
    else {
        return true;
    }
}

function checkLastName() {
    if (!customer_sname.value || customer_sname.minLength < 1) {
        alert("Check your Last Name");
        return false
    }
    else {
        return true;
    }
   
}

function checkEmail() {
    if (!customer_email.value) {
        alert("Check your Email");
        return false
    } 
    else {
        return true; 
    }
}

function checkPhone() {
    if (!customer_phone.value || customer_phone.value.length !== 11) {
        alert("Check your Phone Number")
        return false; 
    }
    else {
        return true;
    }

}

function checkTime() {
    if (select_time.value < min_time || select_time.value > max_time || !select_time.value) {
        alert("Check the Booking Time");
        return false;
    }
    else {
        return true;
    }
}

function checkDate() {
    if (select_date.value < min_date || select_date.value > max_date || !select_date.value) {
        alert("Check the Booking Date");
        return false;
    }
    else {
        return true; 
    }
}

function int() {
    submit_booking.addEventListener("click", () => {

        if (checkFirstName() &&
            checkLastName() &&
            checkEmail() &&
            checkPhone() &&
            checkDate() &&
            checkTime()
        ){
            let payload = {
                fname: customer_fname.value,
                sname: customer_sname.value,
                email: customer_email.value,
                phone: customer_phone.value,
                class: select_class.value,
                date: select_date.value,
                time: select_time.value
            }
            console.log(payload); 
            sendBookingRequest(payload);
        }
    });
    
    

}

async function sendBookingRequest(payload) {
    let response = await fetch("/bookings", {
        method: "POST",
        headers: {"Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });

    if (response.ok) {
        let result = await response.json();
        console.log(result.status);
        console.log(result.data);
    }

    else {
        console.log("error, POST request failed!");
    }
}

int();

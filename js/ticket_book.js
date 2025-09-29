
///Login Fileds Are Checking ///
function log_in(){
    let userName=document.getElementById("log_user_name").value;
    let userPassword=document.getElementById("log_password").value

    let storedData=JSON.parse(localStorage.getItem("userDetails")) ;  
    let check=false

      if (!storedData) {
        alert("No registered users found. Please register first.");
        return;
    }

    storedData.map((data)=>{

        if(!data){
            alert("Fileds Are Empty");
            return;
        }
        else if(data.userName===userName && data.userPassword===userPassword){
            check=true;
        }

        })
        if(check){
            alert("Login Successful");
             window.location.href = './booking_form.html';   
        }
        else{
            alert("Login UnSuccessful");
        }   
    }

///Reg_Form Fileds Are Checking ///
function reg_form(){
    let reg_fullname=document.getElementById("reg_fullname").value;
    let reg_email=document.getElementById("reg_mail").value;
    let reg_username=document.getElementById("reg_username").value;
    let reg_password=document.getElementById("reg_password").value;
    let reg_con_password=document.getElementById("reg_con_password").value;
    let reg_checkbox=document.getElementById("reg_checkbox").checked;

    if(!reg_username || !reg_fullname || !reg_password
        || !reg_con_password || !reg_email || !reg_checkbox )
        {
            alert("Please All Details");
        }
        else  {
            if(reg_password !== reg_con_password){
            alert("Passwords do not match!");
            return;
                 }
           let userData={
            fullName:reg_username,
            email:reg_email,
            userName:reg_username,
            userPassword:reg_password,
            con_password:reg_con_password
           }

           let users=JSON.parse(localStorage.getItem("userDetails")) || [];
           users.push(userData);
            localStorage.setItem("userDetails",JSON.stringify(users));
            alert("Registration Successful!");
        
        }; 
    }
// Booking Data // 

function conform(){
    let pass_name=document.getElementById("pass_name").value;
    let pass_age=document.getElementById("pass_age").value;
    let pass_bording=document.getElementById("pass_bording").value;
    let pass_destination=document.getElementById("pass_destination").value;
    let travel_date=document.getElementById("travel_date").value

    // Checking For the Empty Filds //
     if(!pass_name || !pass_age ||
        !pass_bording || !pass_destination || !travel_date){
        alert("Fill The All Details");
        return;
    }

    // Create a object //
    let pass_details={
        pass_name:pass_name,
        pass_age:pass_age,
        pass_bording:pass_bording,
        pass_destination:pass_destination,
        travel_date:travel_date
    }
    if (pass_age > 70 || pass_age < 10) {
    alert("Age must be between 10 and 100.");
    return;
}

    // Local Storage create and get The Value //
         let pass_user_detail=JSON.parse(localStorage.getItem("passengerDetails")) ||[];

        if(pass_user_detail.length>=30){
            alert("Sorry All Seats Are Filed");
            return;
        }

        let ageCount_lower=0;
        let ageCount_upper=0;

        if(pass_age >= 40 && pass_age <= 100){
            pass_user_detail.map((p)=>{
                if(p.pass_age >= 40 && p.pass_age <= 100){
                    ageCount_lower++;
                }
            })
        }


        if(pass_age >= 10 && pass_age <= 39){
            pass_user_detail.map((p)=>{
                if(p.pass_age >= 10 && p.pass_age <= 39){
                    ageCount_upper++;
                }
            })
        }
        if(ageCount_upper >=15){
            alert("Upper is full")
        }
        if(ageCount_lower>=15){
            alert("Lower Seat is full")
        }
        
        pass_user_detail.push(pass_details);
        localStorage.setItem("passengerDetails",JSON.stringify(pass_user_detail));
        console.log(pass_details);

      window.location.href="sheets.html";  
}




window.onload = function () {

   
    let stored_pass_details = JSON.parse(localStorage.getItem("passengerDetails")) || [];
    let incrr=0;
    //  let pass_data=JSON.parse(localStorage.getItem("passengerDetails"));
    //     document.getElementsByClassName("upper1")[incrr].innerText = `Name: ${pass_data[incrr].pass_name}, Age: ${pass_data[incrr].pass_age}`;
    //     incrr++;

    function popMessage(){
        let pass_data = JSON.parse(localStorage.getItem("passengerDetails"));

    if (incrr < pass_data.length) {
        document.getElementById("upper1").innerText =
            `Name: ${pass_data[incrr].pass_name}, Age: ${pass_data[incrr].pass_age}`;
        incrr++; 
    } else {
        alert("No more passengers");
    }
    }
    popMessage();
    

    let upper = 0;
    let lower = 0;

    stored_pass_details.map((ele) => {
        let age = parseInt(ele.pass_age);

        if ((age >= 40 && age <= 100) ) {
             if(upper<15){
                document.getElementsByClassName("upper")[upper].style.backgroundColor = "yellow";
                upper++;
            }
            
        }
         if ((age >= 10 && age <= 39)) {
            if(lower<15){
                document.getElementsByClassName("lower")[lower].style.backgroundColor = "green";
                lower++;
            }
           
            
        }
    });
}

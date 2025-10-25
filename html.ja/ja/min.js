// document.getElementById('demo').innerHTML=""

// document.getElementById('demo').style.textAlign="center"

// document.getElementById('demo').style.backgroundColor="red"

// //////////////////////////////////////////////////////////
// function convertdollar (){
// var dollar = document.getElementById("dollar").value;
// var result = document.getElementById("result");
    

// if (dollar == "") {
    // result.innerHTML = "Enter a value";
    // return false;
    // }else if (isNaN(dollar)) {
    // result.innerHTML = "Enter a valid number";
    // return false;
    // }else if (dollar < 0) {
    // result.innerHTML = "Enter a positive number";
    // return false;
    // }else {
        // result.innerHTML = dollar*50+"Egyptian Pound";
        // return false;

    // }
// }

// ============================================================
function vaildate(){

var userName = document.getElementById("username").value;  

var email = document.getElementById("email").value;

var password = document.getElementById("password").value;

var confirmPassword = document.getElementById("confirmpassword").value;

var result = document.getElementById("result");

if (userName == "" && email == "" && password == "" && confirmPassword == ""){
    result.innerHTML = "Enter Data In From";
    return false;
}


    }
    
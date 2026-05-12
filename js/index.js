let attempts = 3;

function login(){

    let user = document.getElementById("user").value;
    let password = document.getElementById("password").value;

    let Correctuser = "admin";
    let Correctpassword = "12345";

    if(user === Correctuser &&
       password === Correctpassword){

        document.getElementById("message").textContent =
        "Welcome to Netflix";

        document.getElementById("message").style.color =
        "lightgreen";

    }else{

        attempts--;

        if(attempts > 0){

            document.getElementById("message").textContent =
            " Incorrect password. Remaining attempts: "
            + intentos;

            document.getElementById("message").style.color =
            "orange";

        }else{

            document.getElementById("message").textContent =
            " Blocked account";

            document.getElementById("message").style.color =
            "red";

            document.getElementById("button").disabled = true;
        }
    }
}
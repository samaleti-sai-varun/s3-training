const form=document.querySelector("#signupform")

const fullname = document.querySelector("#fullname");
const email=document.querySelector("#email");
const password=document.querySelector("#password");
const confirmpassword=document.querySelector("#confirmpassword");
const phonenumber=document.querySelector("#phonenumber");

const nameError= document.querySelector("#nameError");
const emailError= document.querySelector("#emailError");
const passwordError= document.querySelector("#passwordError");
const confirmPasswordError= document.querySelector("#confirmPasswordError");
const phonenumberError=document.querySelector("#phonenumberError");

form.addEventListener("submit",(event)=>{
    event.preventDefault();

    nameError.textContent="";
    emailError.textContent="";
    passwordError.textContent="";
    confirmPasswordError.textContent="";
    phonenumberError.textContent="";

    let isValid=true;

    //fullname validation
    if(fullname.value.trim() === "")
    {
        nameError.textContent="Full Name is required";
        isValid=false;
    } 
    else if(fullname.value.trim().length < 4)
    {
        nameError.textContent="Name must be at least 4 characters";
        isValid=false;
    }
    else if(!/^[A-Za-z ]+$/.test(fullname.value))
    {
        nameError.textContent = "Name should contain only letters";
        isValid=false;
    }

    //email validation
    if(email.value.trim() ==="")
    {
        emailError.textContent="Email is required";
        isValid=false;
    }
    else if(!/^\S+@\S+\.\S+$/.test(email.value))
    {
        emailError.textContent = "Enter a valid email address";
        isValid=false;
    }

    //password validation
    if(password.value.trim() === "")
    {
        passwordError.textContent="Password is required";
        isValid=false;
    }
    else if(password.value.length < 8)
    {
        passwordError.textContent = "Password must be at least 8 characters";
        isValid=false;
    }
    else if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password.value))
    {
        passwordError.textContent="Use uppercase, lowercase, number and special character";
        isValid=false;
    }

    //confirm password validation
    if(confirmpassword.value.trim() === "")
    {
        confirmPasswordError.textContent="Re-entering the password is required";
        isValid=false;
    }
    else if(password.value !== confirmpassword.value)
    {
        confirmPasswordError.textContent="Passwords do not match";
        isValid=false;
    }

    //phone number validation
    if(phonenumber.value !== "" && !/^[0-9]{10}$/.test(phonenumber.value))
    {
        phonenumberError.textContent="Enter a valid 10-digit phone number";
        isValid=false;
    }


    if(isValid)
    {
        alert("Registration Successful!");
        form.reset();
    }
});

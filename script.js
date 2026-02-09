const nameRegex = /^[A-Za-zÀ-ỹ\s1-9]+$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passRegex = /^(?=.*[a-z])(?=.*[A-Z]).{8,32}$/;


const name = document.getElementById("username");
const email = document.getElementById("email");
const pass = document.getElementById("password");
const confirm = document.getElementById("confirm");
const btn = document.getElementById("submitBtn");


function validate() {
let valid = true;


if (!nameRegex.test(username.value)) {
nameError.innerText = "Invalid name";
valid = false;
} else nameError.innerText = "";

if(username.value.trim() ===""){
nameError.innerText="Name must not be empty"
}


if (!emailRegex.test(email.value)) {
emailError.innerText = "Invalid Email";
valid = false;
} else emailError.innerText = "";


if (!passRegex.test(pass.value)) {
passError.innerText = "8-32 character, contain lower&upper case";
valid = false;
} else passError.innerText = "";


if (pass.value !== confirm.value) {
confirmError.innerText = "Password not match";
valid = false;
} else confirmError.innerText = "";


btn.disabled = !valid;
}


[username, email, pass, confirm].forEach(i => i.oninput = validate);


document.getElementById("registerForm").onsubmit = e => {
e.preventDefault();
alert("Đăng ký thành công 🎉");
};
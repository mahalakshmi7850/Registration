function login() {
  var user = document.getElementById("username").value;
  var pass = document.getElementById("password").value;
  var msg = document.getElementById("loginMsg");

  if (user == "admin" && pass == "1234") {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("formBox").style.display = "block";
  } else {
    msg.innerHTML = "Invalid Username or Password";
  }
}

function submitForm() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var age = document.getElementById("age").value;
  var phone = document.getElementById("phone").value;
  var dob = document.getElementById("dob").value;
  var gender = document.getElementById("gender").value;
  var dept = document.getElementById("dept").value;
  var event = document.getElementById("event").value;
  var address = document.getElementById("address").value;
  var msg = document.getElementById("formMsg");

  if (name == "" || email == "" || age == "" || phone == "" ||
      dob == "" || gender == "" || dept == "" || event == "" || address == "") {
    msg.innerHTML = "Please fill all fields";
    return;
  }

  if (age >= 30) {
    msg.innerHTML = "Age should be below 30";
    return;
  }

  if (phone.length != 10 || isNaN(phone)) {
    msg.innerHTML = "Phone number should be 10 digits";
    return;
  }

  document.getElementById("formBox").style.display = "none";
  document.getElementById("successBox").style.display = "block";
}
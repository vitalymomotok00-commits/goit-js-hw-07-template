const loginForm = document.querySelector(".login-form");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(loginForm);
  const email = formData.get("email").trim();
  const password = formData.get("password").trim();

  if (email === "" || password === "") {
    alert("All form fields must be filled in");
    return;
  }

  const formDataObj = {
    email,
    password,
  };

  console.log(formDataObj);
  loginForm.reset();
});
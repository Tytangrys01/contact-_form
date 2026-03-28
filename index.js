const isSelected = false;
const validateForm = () => {
  //track validation
  let not_validated = false;
  const inputs = document.querySelectorAll("input, textarea");
  const errors = document.querySelectorAll(".error");
  inputs.forEach((input) => input.classList.remove("invalid"));
  errors.forEach((error) => (error.textContent = ""));

  //firstname validation
  const firstname = document.querySelector(".firstname");
  const firstname_err = document.querySelector(".firstname-err");
  if (firstname.value == "") {
    firstname_err.textContent = "First name is required";
    firstname.classList.add("invalid");
    not_validated = true;
  }
  const lastname = document.querySelector(".lastname");
  const lastname_err = document.querySelector(".lastname-err");
  if (lastname.value == "") {
    lastname_err.textContent = "Last name is required";
    lastname.classList.add("invalid");
    not_validated = true;
  }

  //email validation
  const email_regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const email = document.querySelector(".email");
  const email_err = document.querySelector(".email-err");
  if (email.value.trim() == "") {
    email_err.textContent = "This field is required";
    email.classList.add("invalid");
    not_validated = true;
  } else if (!email_regex.test(email.value.trim())) {
    email_err.textContent = "Please enter a valid email address";
    email.classList.add("invalid");
    not_validated = true;
  }

  //query validation
  const query_err = document.querySelector(".query-err");

  const isAnySelected =
    document.querySelector(".general").classList.contains("selected") ||
    document.querySelector(".support").classList.contains("selected");

  if (!isAnySelected) {
    query_err.textContent = "Please select a query type";
    not_validated = true;
  }

  //message validation
  const message = document.querySelector(".message");
  const message_err = document.querySelector(".message-err");

  if (message.value == "") {
    message_err.textContent = "This field is required";
    message.classList.add("invalid");
    not_validated = true;
  }

  if (!not_validated) {
    alert("Form submitted successfully!");
  }
  const consent_err = document.querySelector(".consent + .error");

  if (!isConsented) {
    consent_err.textContent = "To submit this form, please consent";
    not_validated = true;
  }
};

document.querySelector("#myform").addEventListener("submit", (e) => {
  e.preventDefault();
  validateForm();
});

const general = document.querySelector(".general");
const general_img = general.querySelector(".general span img");
const support = document.querySelector(".support");
const support_img = support.querySelector(".support span img");

general.addEventListener("click", () => {
  general_img.style.display = "block";
  general.classList.add("selected");
  support_img.style.display = "none";
  support.classList.remove("selected");
  isSelected = true;
});
support.addEventListener("click", () => {
  support_img.style.display = "block";
  support.classList.add("selected");
  general_img.style.display = "none";
  general.classList.remove("selected");
  isSelected = true;
});
let isConsented = false;

const consent = document.querySelector(".consent");
const consentBox = consent.querySelector("div");
const consentImg = consentBox.querySelector("img");

consent.addEventListener("click", () => {
  isConsented = !isConsented;

  if (isConsented) {
    consentImg.style.display = "block";
  } else {
    consentImg.style.display = "none";
  }
});

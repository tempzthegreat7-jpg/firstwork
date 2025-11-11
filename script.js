const nameField = document.getElementById("name-field");
const classField = document.getElementById("class-input");
const buttonSubmit = document.getElementById("sign-in");
const submissionResult = document.getElementById("result");
let storedPersonData = JSON.parse(localStorage.getItem("Name-Classes")) || [];

function showName() {
  return nameField.value;
}

nameField.addEventListener("input", showName);

function showClass() {
  return classField.value;
}

classField.addEventListener("input", showClass);

function checkIfEmpty(fullName, className) {
  if (fullName.value === "" || className.value === "") {
    return true;
  } else {
    return false;
  }
}

function submitToStorage(fullName, className, time) {
  //checking if fields are empty
  let isEmpty = checkIfEmpty(fullName, className);

  const hours = new Date().getHours();
  const minutes = new Date().getMinutes().toString().padStart(2, "0");

  time = `${hours}:${minutes}`;

  if (isEmpty === true) {
    alert("Please Fill in all Fields");
    return;
  }

  //Checking if a name is already signed-in

  let itemsForStorage = JSON.parse(localStorage.getItem("Name-Classes")) || [];
  let newStuff = itemsForStorage.map((person) => person.fullname);
  let hasStuff = newStuff.includes(nameField.value);
  if (hasStuff) {
    alert("This Person Has Signed In");
    return;
  }

  //Submitting to local storage

  storedPersonData.push({
    fullname: fullName.value,
    classname: className.value,
    signInTime: time,
  });

  submissionResult.style.color = "#1ec9fd";
  submissionResult.innerText = "Loading....";

  localStorage.setItem("Name-Classes", JSON.stringify(storedPersonData));

  setTimeout(() => {
    submissionResult.style.color = "green";
    submissionResult.innerText = "Successfully Signed In!";
  }, Math.floor(Math.random() * 4000));
}

function checkIfNameExists(name) {
  const itemsForStorage =
    JSON.parse(localStorage.getItem("Name-Classes")) || [];
  itemsForStorage.forEach((person) => {
    return person.fullname;
  });
}

buttonSubmit.addEventListener("click", () => {
  submitToStorage(nameField, classField);
});

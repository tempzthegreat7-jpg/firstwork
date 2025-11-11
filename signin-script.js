// Variable assigning
const displayName = document.querySelector(".display-names");
const personName = document.getElementsByClassName("name");
const personClass = document.getElementsByClassName("class");
const isEmpty = document.querySelector(".isEmpty");
const filterName = document.getElementById("filter-name");
const filterClass = document.getElementById("filter-class");
const counter = document.getElementById("count");
let countValue = document.getElementById("value");

const parsedPersonData = JSON.parse(localStorage.getItem("Name-Classes")) || [];

//Check if anyone has signed in
if (parsedPersonData.length < 1) {
  isEmpty.textContent = "No one Has Signed In....";
} else {
  isEmpty.textContent = "";
}

//Signout system
function signOut(item) {
  item.remove();

  let signOutName = item.firstChild.textContent;

  displayDeleteInfo(signOutName);

  const targetDiv = item;
  const divFullName = targetDiv.firstChild.textContent;

  const matchedObject = parsedPersonData.find(
    (i) => i.fullname === divFullName
  );

  remove(matchedObject);
}

//remove item from storage
function remove(item) {
  let itemsFromStorage = parsedPersonData;

  itemsFromStorage = itemsFromStorage.filter((i) => i !== item);

  localStorage.setItem("Name-Classes", JSON.stringify(itemsFromStorage));
}

// display if someone has signed out
function displayDeleteInfo(name) {
  const pDisplay = document.createElement("p");
  pDisplay.className = "signOutDisplay";
  pDisplay.appendChild(
    document.createTextNode(
      `${name} Has Signed Out at ${new Date().getHours()} : ${new Date()
        .getMinutes()
        .toString()
        .padStart(2, "0")}`
    )
  );
  displayName.appendChild(pDisplay);
}

// display the person's card
function displayDataToDOM(fullName, className, time) {
  const div = document.createElement("div");
  div.className = "name-display";

  const nameParagraph = document.createElement("p");
  nameParagraph.className = "name";
  nameParagraph.appendChild(document.createTextNode(fullName));

  const classParagraph = document.createElement("p");
  classParagraph.className = "class";
  classParagraph.appendChild(document.createTextNode(className));

  const timeParagraph = document.createElement("p");
  timeParagraph.className = "time";
  timeParagraph.appendChild(document.createTextNode(time));

  const button = document.createElement("button");
  button.appendChild(document.createTextNode("Sign Out"));
  button.addEventListener("click", (e) => {
    signOut(e.target.parentElement);
  });

  div.appendChild(nameParagraph);
  div.appendChild(classParagraph);
  div.appendChild(timeParagraph);
  div.appendChild(button);
  displayName.appendChild(div);
}

parsedPersonData.forEach((person) => {
  displayDataToDOM(person.fullname, person.classname, person.signInTime);
});

//searching out particular name

function filterSearch(value) {
  const divs = document.querySelectorAll(".name-display");
  const textValue = value.toLowerCase();

  divs.forEach((div) => {
    const divName = div.firstChild.textContent.toLowerCase();

    if (divName.indexOf(textValue) != -1) {
      div.style.display = "flex";
    } else {
      div.style.display = "none";
    }
  });
}

// filter by class
function filterSelect(value) {
  const theArr = parsedPersonData;

  selectValue = value;

  let filteredData;

  let strNumValue;
  if (selectValue === "all") {
    displayName.innerHTML = "";
    filteredData = theArr;
    filteredData.forEach((data) => {
      displayDataToDOM(data.fullname, data.classname, data.signInTime);
    });
    numValue = filteredData.length;
    strNumValue = String(numValue);
    countValue.innerText = "";
    countValue.innerText = strNumValue;
  } else {
    filteredData = theArr.filter((person) => {
      return person.classname === selectValue;
    });
    displayName.innerHTML = "";
    numValue = filteredData.length;
    strNumValue = String(numValue);
    countValue.innerText = "";
    countValue.innerText = strNumValue;

    filteredData.forEach((data) => {
      displayDataToDOM(data.fullname, data.classname, data.signInTime);
    });
  }
}

//Event listeners
filterClass.addEventListener("input", () => {
  filterSelect(filterClass.value);
});

filterName.addEventListener("input", () => {
  filterSearch(filterName.value);
});

let ourForm = document.querySelector("#ourForm");
let ourField = document.querySelector("#ourField");
let ourList = document.querySelector("#ourList");

ourForm.addEventListener("submit", (e)=>{
  e.preventDefault();
  createItem(ourField.value);
});

function createItem(x){
  let ourHTML = `<li class="list-item"> <input type="checkbox"> ${x} <button onclick="deleteItem(this)">Delete</button></li>`;
  if (ourField.value == ""){
    alert("You need to add something in the list");
    ourHTML.remove();
  }

  ourList.insertAdjacentHTML("beforeend", ourHTML);
  ourField.value = "";
  ourField.focus();
}

function deleteItem(x) {
  x.parentElement.remove();
}
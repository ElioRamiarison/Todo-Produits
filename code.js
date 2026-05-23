const inputBox = document.getElementById("inputBox");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const DeleteImg = document.querySelector(".sary img");
console.log(DeleteImg);

// console.log(titre);

function addTodo() {
  const inputText = inputBox.value.trim();

  if (inputText === "") {
    // addBtn.disabled = true;
    alert("ERREUR");
  } else {
    const titre = document.getElementById("titre");
    titre.style.display = "block";

    const li = document.createElement("li");
    const p = document.createElement("p");
    p.innerText = inputText;
    li.appendChild(p);

    const actions = document.createElement("div");
    actions.classList.add("actions");

    const editBtn = document.createElement("button");
    editBtn.innerText = "✓";
    addBtn.value = "Add";

    editBtn.classList.add("editBtn");
    actions.appendChild(editBtn);

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "✕";
    deleteBtn.classList.add("deleteBtn");
    actions.appendChild(deleteBtn);

    li.appendChild(actions);
    todoList.appendChild(li);
    inputBox.value = "";

    /// suprimer boutton local//////
    editBtn.addEventListener("click", () => {
      alert("Modifier ?");
      inputBox.value = p.innerText;
      li.remove();
      addBtn.value = "Edit";
    });

    deleteBtn.addEventListener("click", () => {
      alert("Supprimer ?");
      li.remove();
    });
  }
}

addBtn.addEventListener("click", () => {
  // console.log(titre.style.display);
  addTodo();
});

// Code Mode sombre et claire

let listeBtn = document.querySelectorAll(".input-liste input");
let fond = document.querySelector(".jiaby");
// console.log(fond);

for (let i = 0; i < listeBtn.length; i++) {
  listeBtn[i].addEventListener("change", (event) => {
    if (event.target.value === "2") {
      fond.style.background = "";
    } else {
      fond.style.background = "";
    }
  });
}

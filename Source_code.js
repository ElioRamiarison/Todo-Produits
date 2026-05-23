// const inputBox = document.getElementById("inputBox");
// const addBtn = document.getElementById("addBtn");
// const todoList = document.getElementById("todoList");

// function addTodo() {
//   const inputText = inputBox.value;

//   if (inputText === "") {
//     alert("Erreur");
//   } else {
//     const li = document.createElement("li");
//     const p = document.createElement("p");

//     p.innerHTML = inputText;
//     li.appendChild(p);
//     todoList.appendChild(li);
//     inputBox.value = "";

//     ////////// bouton /////
//     const ediBtn = document.createElement("button");
//     ediBtn.innerText = "✓";
//     ediBtn.classList.add("btn", "editBtn");
//     ediBtn.style.backgroundColor = "green";
//     addBtn.value = "Add";
//     // ediBtn.style.marginLeft = "10rem";
//     li.appendChild(ediBtn);

//     ediBtn.addEventListener("click", () => {
//       inputBox.value = p.innerText;
//       li.remove();
//       addBtn.value = "Edit";
//     });

//     const deleteBtn = document.createElement("button");
//     deleteBtn.innerText = "✕";
//     deleteBtn.classList.add("btn", "deleteBtn");
//     deleteBtn.style.backgroundColor = "red";
//     li.appendChild(deleteBtn);

//     deleteBtn.addEventListener("click", () => {
//       li.remove();
//     });

//     //////////////////////////////

//     // const deleteBtn = document.createElement("button");
//     // deleteBtn.textContent = "X";
//     // deleteBtn.style.marginLeft = "10px";
//     // deleteBtn.addEventListener("click", () => {
//     //   li.remove();
//     // });

//     // li.appendChild(deleteBtn);

//     // todoList.appendChild(li);

//     // inputBox.value = "";
//     //////////////////////////////
//   }
// }

// addBtn.addEventListener("click", () => {
//   addTodo();
// });

let listeBtn = document.querySelectorAll(".input-liste input");
let fond = document.querySelector(".jiaby");
console.log(fond);

for (let i = 0; i < listeBtn.length; i++) {
  listeBtn[i].addEventListener("change", (event) => {
    if (event.target.value === "2") {
      fond.style.background = "red";
    } else {
      fond.style.background = "green";
    }
  });
}

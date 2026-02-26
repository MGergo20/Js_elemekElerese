window.addEventListener("load", function () {
  elemekElerese1();
  elemekElerese2();
  elemekElerese3();
  elemekElerese4();
  elemekElerese5();
  elemekElerese6();
});

function elemekElerese1() {
  const elemekElerese1Elem = document.querySelectorAll("section h2")[0];
  elemekElerese1Elem.innerHTML;
  console.log(elemekElerese1Elem);
}
function elemekElerese2() {
  const elemekElerese2Elem = document.getElementById("ide");
  elemekElerese2Elem.innerHTML = "<p>Jó reggelt!</p>";
}
function elemekElerese3() {
  const elemekElerese3Elem = document.querySelector(".ide");
  elemekElerese3Elem.innerHTML = "<p>Jó reggelt!</p>";
}
function elemekElerese4() {
  const listaElem = document.querySelector(".lista");
  let szoveg = "<ul>";
  for (let i = 0; i < 5; i++) {
    let lista = Math.floor(Math.random() * 21 + 10);
    szoveg += `<li>${lista}</li>`;
  }
  szoveg += "</ul>";
  listaElem.innerHTML = szoveg;
}
function elemekElerese5() {
  document.querySelector(".lista").classList.add("formazott");
}
function elemekElerese6() {
  const listaElem = document.querySelector(".lista");
  listaElem.addEventListener("click", fvnev);
  function fvnev() {
    document.querySelector(".kattintasutan").appendChild(listaElem);
  }
}

const imie = document.querySelector("#imie");
const wynik= document.querySelector("#wynik");
const btn = document.querySelector("button");
btn.addEventListener("click", function () {
  let imie_tekst = imie.value
  //wynik.innerHTML = "witaj " + imie_tekst
  wynik.innerHTML =
    `
    <h1>witaj ${imie_tekst} !!!</h1>
    <h2>Miło cię widzieć</h2>
    `
})
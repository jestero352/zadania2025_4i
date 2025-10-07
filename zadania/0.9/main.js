const  cale = document.querySelector(`#cale`)
const wynik = document.querySelector(`#wynik`)
const btn = document.querySelector(`button`)

btn.addEventListener('click', function(){
  let cal = parseFloat(cale.value);
  let mm = cal * 25.3995;
  wynik.innerHTML = `
  podana długość w calach: <b>${cal}</b><br>
  wartość w milimetrach: <b>${mm}</b><br>`

})
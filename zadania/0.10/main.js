const  stopnie = document.querySelector(`#stopnie`)
const wynik = document.querySelector(`#wynik`)
const btn = document.querySelector(`button`)

btn.addEventListener('click', function(){
  let stopien = parseFloat(stopnie.value)
  let rad = (stopien * Math.PI / 180)
  wynik.innerHTML = `
  podana długość w stopniach: <b>${stopien}</b><br>
  wartość w radach: <b>${rad}</b><br>`
})
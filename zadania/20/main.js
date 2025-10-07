const  liczba_a = document.querySelector(`#liczba_a`)
const  wynik = document.querySelector(`#wynik`)
const  btn = document.querySelector(`button`)

btn.addEventListener('click', function(){
  let a = parseFloat(liczba_a.value);
  let k = (a*a)
  let sz = (a*a*a)

  wynik.innerHTML = `
  Podniesiony do kwadratu: <b>${k}</b><br>
  Podniesiony do Szescianu: <b>${sz}</b><br>`
})
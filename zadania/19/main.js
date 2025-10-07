const  liczba_x = document.querySelector(`#x`)
const  wynik = document.querySelector(`#wynik`)
const  btn = document.querySelector(`button`)

btn.addEventListener('click', function(){
  let x = parseFloat(liczba_x.value);
  let wyn = ((x**2)/(1+Math.abs(x))**2)

  wynik.innerHTML = `
  x = <b>${x}</b>
  wyn = <b>${wyn}</b>
  `
})
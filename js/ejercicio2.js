let contador= 0;
const numero = document.querySelector('.numero');
const btonincrementar =document.querySelector('#incrementar');
const btnrestar= document.querySelector('#decrementar');
const btnreset = document.querySelector('#resetear');

btonincrementar.addEventListener('click', () => {
    contador = contador + 1;
    numero.textContent = contador;

    numero.animate(
[
   {
      color: "green",
      transform: "translateY(20px)"
   },
   {
      color: "green",
      transform: "translateY(0)"
   }
],
{
   duration: 500
});
})

btnrestar.addEventListener('click', ()=>{
    contador = contador - 1;

    numero.textContent= contador

    numero.animate(
[
   {color: "red", transform: "translateY(0)"},
   {color: "red",transform: "translateY(20px)"}
],
{
   duration: 500
});
})

btnreset.addEventListener('click' , ()=> {
    contador = 0

    numero.textContent= contador
    numero.animate(
[
   { transform: "scale(1)"},
   { transform: "scale(1.2)"}
],
{
   duration: 400
});
})
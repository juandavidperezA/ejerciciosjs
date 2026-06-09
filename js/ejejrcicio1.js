const boton = document.getElementById('boton');

boton.addEventListener('click', ()=>{
    const rojo = Math.floor(Math.random()*256);
    const verde = Math.floor(Math.random()*256);
    const azul = Math.floor(Math.random()*256);
    
    const color = `rgb(${rojo},${verde},${azul})`

    document.body.style.backgroundColor = color
})
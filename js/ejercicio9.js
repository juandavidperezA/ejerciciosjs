const input = document.getElementById('segundosInput');
const boton= document.getElementById('btnIniciar');
const pantalla = document.getElementById('pantalla');
const estado = document.getElementById('estado');

let intervalo;


function iniciar (){
    let tiempo= Number(input.value)

    if(isNaN(tiempo) || tiempo <= 0){
        estado.textContent='ingresa un numero valido';
        estado.classList.remove('terminado')
        estado.classList.remove('empezado')
        estado.classList.add('error')
        return false;
    }

    clearInterval(intervalo);

    pantalla.textContent = tiempo;
    estado.textContent= "";

    intervalo = setInterval(() => {
        tiempo--;

        pantalla.textContent= tiempo;
        
        if(tiempo <= 0){
           clearInterval(intervalo)
           pantalla.textContent= '0'
           estado.textContent= '¡tiempo cumplido!'
           estado.classList.remove('empezado')
           estado.classList.add('terminado')

           
        setTimeout(() => {
            estado.textContent=""
            estado.classList.remove('terminado')
        }, 1000);
        }
        
    }, 1000);
    

    return true;
}

boton.addEventListener('click', ()=>{
    const ok = iniciar()

    if(ok){
        estado.textContent ='iniciando cronometro'
        estado.classList.remove('terminado')
        estado.classList.add ('empezado')
    }
})

document.addEventListener('keydown', (e)=>{
    if(e.key === 'Enter'){
        const ok = iniciar();
    
        if (ok){
        estado.textContent ='iniciando cronometro'
        estado.classList.remove('terminado')
        estado.classList.add ('empezado')
        }
    }
})
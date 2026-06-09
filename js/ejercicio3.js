const contraseña = document.getElementById('password');
const mensaje = document.getElementById('mensaje');

contraseña.addEventListener('input', ()=>{
    contraseña.value

    const Ncaracteres= contraseña.value.length;

    if(Ncaracteres >= 8){
        mensaje.textContent= 'la clave cumple con los requisitos'

        contraseña.classList.remove('invalido')
        contraseña.classList.add('valido')

        mensaje.classList.remove('m-invalido')
        mensaje.classList.add('m-valido')
    }else if(Ncaracteres < 8 ){
        mensaje.textContent= 'te faltan mas caracteres'

        contraseña.classList.remove('valido')
        contraseña.classList.add('invalido')

        mensaje.classList.remove('m-valido')
        mensaje.classList.add('m-invalido')
    }
})
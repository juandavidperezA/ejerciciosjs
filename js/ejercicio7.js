const btnmodo= document.getElementById('btncambio')

btnmodo.addEventListener('click', ()=>{

    document.body.classList.toggle('oscuro')
    
    if(document.body.classList.contains('oscuro')){
        localStorage.setItem(
            "modo", "oscuro"
        )
    }else{
        localStorage.setItem(
            "modo", "claro"
        )
    }
})

    const modoguardado= localStorage.getItem('modo')

    if(modoguardado === 'oscuro'){
        document.body.classList.add('oscuro')
    }
const galeria = document.getElementById('galeria');
const principal = document.getElementById('imagenPrincipal');
const nombre = document.getElementById('nombre')

galeria.addEventListener('click', (event)=>{

    if(event.target.tagName === 'IMG'){

    principal.src = event.target.src;
        const card =
        event.target.closest(".card");

        const nombrePokemon =
        card.querySelector("h3");

        nombre.textContent =
        nombrePokemon.textContent;

    }
})
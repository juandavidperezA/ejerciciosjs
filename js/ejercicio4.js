buscador.addEventListener('input', () => {

    const frutas = document.querySelectorAll("li");

    frutas.forEach((fruta) => {

        const textoFruta = fruta.textContent.toLowerCase();

        const textoBusqueda = buscador.value.toLowerCase();

        if(textoFruta.includes(textoBusqueda)){

            fruta.style.display = "block";

        }else{

            fruta.style.display = "none";

        }

    });

});
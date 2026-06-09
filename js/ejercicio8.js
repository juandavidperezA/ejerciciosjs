const btn = document.querySelectorAll('[data-producto]');



const favoritos =

JSON.parse(localStorage.getItem("favoritos")) || [];



console.log(favoritos);



btn.forEach((boton)=>{



    const producto = boton.dataset.producto;



    // Al cargar la página: pinta los que ya están guardados

    if(favoritos.includes(producto)){

        boton.classList.add("favorito");

    }



    boton.addEventListener('click', ()=>{



        const producto = boton.dataset.producto;



        // SI NO existe → lo agrega

        if(!favoritos.includes(producto)){



            favoritos.push(producto);



            boton.classList.add("favorito");



        } 

        // SI existe → lo quita

        else {



            const index = favoritos.indexOf(producto);

            favoritos.splice(index, 1);



            boton.classList.remove("favorito");

        }



        // Guardar siempre actualizado

        localStorage.setItem(

            "favoritos",

            JSON.stringify(favoritos)

        );



        console.log(favoritos);



    });



});
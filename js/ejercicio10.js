const datos = ["Colombia", "Chile", "Peru", "Mexico", "Argentina"];

const lista = document.getElementById('lista');
const input = document.getElementById('buscador');

function mostrarResultados() {

    let texto = input.value.toLowerCase();

    let resultados = datos.filter(item =>
        item.toLowerCase().includes(texto)
    );

    lista.innerHTML = "";

    resultados.forEach(item => {

        let li = document.createElement('li');

        li.textContent = item;

        li.addEventListener('click', () => {

            input.value = item;
            lista.innerHTML = "";

        });

        lista.appendChild(li);

    });

}

// Mostrar opciones al hacer click
input.addEventListener('click', mostrarResultados);

// Filtrar mientras escribe
input.addEventListener('input', mostrarResultados);

// Cerrar lista al hacer click fuera
document.addEventListener('click', (e) => {

    if (e.target !== input && !lista.contains(e.target)) {
        lista.innerHTML = '';
    }

});
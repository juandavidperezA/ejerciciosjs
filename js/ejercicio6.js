const usuarios= [

    {
        nombre: "Juan",
        rol: "Frontend",
        biografia: "Le gusta crear interfaces."
    },

    {
        nombre: "Maria",
        rol: "Backend",
        biografia: "Trabaja con servidores."
    },

    {
        nombre: "Carlos",
        rol: "Diseñador",
        biografia: "Diseña experiencias visuales."
    },

    {
        nombre: "Laura",
        rol: "Tester",
        biografia: "Busca errores."
    }

];

const lista = document.getElementById('listaUsuarios')

usuarios.forEach((usuario) => {
    const card = document.createElement('div')

    card.classList.add('card')

    card.innerHTML = 
    `<h2>${usuario.nombre}</h2> 
    <h3>${usuario.rol}</h3>
    <p>${usuario.biografia}</p>`

    lista.appendChild(card)
})
const productos = [
    {
        nombre: "Ramo de Rosas",
        descripcion: "Ramo con 22 rosas blancas ",
        precio: "$322",
        imagen: "1.jpeg"
    },
    {
        nombre: "Ramo de Tulipanes",
        descripcion: "Ramo con 17 tulipanes blancos ",
        precio: "$879",
        imagen: "2.jpg"
    },
    {
        nombre: "Ramo de Lirios ",
        descripcion: "Ramo con 7 lirios colos rosados con blanco ",
        precio: "$299.99",
        imagen: "3.jpg"
    },
    {
        nombre: "Ramo de gerberas ",
        descripcion: "Ramo con  8 gerberas de colores variados  ",
        precio: "$199.99",
        imagen: "4.jpeg"
    },
    { 
        nombre: "Ramo de Dalias y rosas",
        descripcion: "Ramo de rosas blñancas y dalias rosas (con treinta flores en total)",
        precio: "$1,199.50",
        imagen: "5.jpeg"
    }
];

// Inyectar productos en el HTML
const contenedor = document.getElementById("catalogo");

productos.forEach(prod => {
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("card");

    tarjeta.innerHTML = `
        <img src="${prod.imagen}" alt="${prod.nombre}">
        <h2>${prod.nombre}</h2>
        <p>${prod.descripcion}</p>
        <p class="precio">${prod.precio}</p>
        <button class="boton">Comprar</button>
    `;

    contenedor.appendChild(tarjeta);
});
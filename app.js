const carrito = [];
const ulCarrito = document.getElementById("carrito")
const totalTxt = document.getElementById("total")
const badge = document.getElementById("badge")
const panel = document.getElementById("panel")
const cerrarBtn = document.getElementById("cerrar")

document.querySelectorAll(".add").forEach(btn => {
    btn.addEventListener("click", () => {
        const nombre = btn.dataset.nombre;
        const precio = Number(btn.dataset.precio);

        carrito.push({ nombre, precio });
        console.log(carrito.length)
        render();
        panel.classList.add("show")
    });
});

function render() {
  
  ulCarrito.innerHTML = "";
  

  let preciototal = 0;
  
  carrito.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.nombre} - ${item.precio}`;
    ulCarrito.appendChild(li);
    preciototal += item.precio;
    
  });
  totalTxt.textContent = `Total ${preciototal}`;
  badge.textContent = carrito.length;
}

cerrarBtn.onclick = () => panel.classList.remove("show");

const productos = Array.from(document.querySelectorAll(".card"));
const inputbuscar = document.getElementById("buscar");

function filtrarproducto(texto) {
    const formatText = texto.toLowerCase();

    productos.forEach((card) => {
        const nombre = card.querySelector("h3").textContent.toLowerCase();
        console.log(nombre)
        const coincide = nombre.includes(formatText)
        card.style.display = coincide ? "block" : "none";
    })
}

inputbuscar.addEventListener("input", (valor) => {
    filtrarproducto(valor.target.value.trim());
});






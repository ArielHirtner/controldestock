// array de productos

let productos = JSON.parse(localStorage.getItem("productos")) || [
    {
        nombre: "coca cola 2.25l",
        categoria: "Bebidas",
        stock: 12,
        compra: 3800,
        venta: 4600,
    },
    {
        nombre: "Galletita oreo 115g",
        categoria: "Galletitas",
        stock: 12,
        compra: 1500,
        venta: 2300
    }
]
// guardar
function GuardarProductos() {
    localStorage.setItem("productos",JSON.stringify(productos))
}
// cargartabla
function cargarTabla(){
    const tabla = document.getElementById("tabla-productos");
    if(!tabla) return
    tabla.innerHTML = ""
    let stockTotal = 0 
    let gananciaTotal = 0
    productos.forEach((producto, index) => {
    const ganancia = (producto.venta - producto.compra) * producto.stock
    stockTotal += producto.stock
    gananciaTotal += ganancia
    tabla.innerHTML += `<tr>
                        <td>${producto.nombre}</td>
                        <td>${producto.stock}</td>
                        <td>${producto.compra}</td>
                        <td>${producto.venta}</td>
                        <td>${ganancia}</td>
                        <td><button class="editar" data-id="${index}">Editar</button>
                        <button class="eliminar" data-id="${index}">Eliminar</button>
                        </td>
                        </tr>`
    })
    actualizarResumen(stockTotal,gananciaTotal)
}
// resumen
function actualizarResumen(stockTotal, gananciaTotal){
    const totalProductos = document.getElementById("total_productos");
    const stock = document.getElementById("stock-total");
    const ganancia = document.getElementById("ganancia-total");
    if(totalProductos)
        totalProductos.textContent = productos.length
    if(stock)
        stock.textContent = productos.length
    if(ganancia)
        ganancia.textContent = "$" + gananciaTotal
}

// eliminar
document.addEventListener("click", (e) => {
    if (e.target.classList.contains("eliminar")){
        const id = e.target.dataset.id;
        productos.splice(id, 1);
        GuardarProductos();
        cargarTabla();
        swal.fire("Eliminado", "Producto eliminado", "success");
    }

});

// agregarproducto

const formulario = document.querySelector(".formproducto")
if(formulario) {
    formulario.addEventListener("submit",(e) => {
        e.preventDefault()
        const nombre = document.getElementById("nombre").value
        const categoria = document.getElementById("categoria").value
        const stock = Number(document.getElementById("stock").value)
        const compra = Number(document.getElementById("compra").value)
        const venta = Number(document.getElementById("venta").value)

        const nuevoProducto = {nombre, categoria, stock, compra, venta}
        productos.push(nuevoProducto)
        GuardarProductos()
        swal.fire({
            icon: "success",
            title: "Producto agregado",
            timer: 1500,
            showConfirmButton: false
        });

        formulario.reset()

    })
}
// iniciar
cargarTabla()



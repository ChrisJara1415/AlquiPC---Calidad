// Se captura el evento del botón continuar
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Evita que recargue la página

        generarFactura(); // Llamamos la función que hará la magia
    })
})

function generarFactura() {
    // Datos cliente
    const nombre = document.getElementById("name").value;
    const id = document.getElementById("id").value;
    const email = document.getElementById("email").value;
    const telefono = document.getElementById("phone").value;

    // Datos del servicio
    const servicio = document.getElementById("servicio").value;
    const cantidadEquipos = parseInt(document.getElementById("pcNumber").value);
    const dias = parseInt(document.getElementById("days").value);
    const diasAdicionales = parseInt(document.getElementById("addDays").value);

    // Validaciones básicas
    if (cantidadEquipos < 2) {
        alert("Debe alquilar mínimo 2 equipos.");
        return;
    }

    if (!nombre || !id || !email || !telefono) {
        alert("Debe llenar todos los datos del cliente.");
        return;
    }

    // Ahora pasamos a cálculos
    calcularFactura({ nombre, id, email, telefono, servicio, cantidadEquipos, dias, diasAdicionales });
}

function calcularFactura(datos) {
    const VALOR_DIA = 35000;

    let valorBase = datos.cantidadEquipos * datos.dias * VALOR_DIA
    let valorAdicional = datos.cantidadEquipos * datos.diasAdicionales * VALOR_DIA

    // Descuento del 2% en días adicionales
    let descuentoAdicional = valorAdicional * 0.02
    valorAdicional -= descuentoAdicional

    // Ajuste según servicio
    let ajuste = 0;
    if (datos.servicio === "fuera") {
        ajuste = (valorBase + valorAdicional) * 0.05; // recargo 5%
    } else if (datos.servicio === "establecimiento") {
        ajuste = -(valorBase + valorAdicional) * 0.05; // descuento 5%
    }

    let total = valorBase + valorAdicional + ajuste;

    mostrarFactura(datos, valorBase, valorAdicional, descuentoAdicional, ajuste, total);
}

function mostrarFactura(datos, valorBase, valorAdicional, descuentoAdicional, ajuste, total) {
    const facturaDiv = document.getElementById("factura");

    facturaDiv.innerHTML = `
    <div class="card p-3 shadow">
        <h3 class="text-center">Factura de Servicio</h3>
        <p><strong>Cliente:</strong> ${datos.nombre}</p>
        <p><strong>ID Cliente:</strong> ${datos.id}</p>
        <p><strong>Teléfono:</strong> ${datos.telefono}</p>
        <p><strong>Email:</strong> ${datos.email}</p>
            <hr>
        <p><strong>Servicio:</strong> ${datos.servicio}</p>
        <p><strong>Número de equipos:</strong> ${datos.cantidadEquipos}</p>
        <p><strong>Días iniciales:</strong> ${datos.dias} → $${valorBase.toLocaleString()}</p>
        <p><strong>Días adicionales:</strong> ${datos.diasAdicionales} → $${valorAdicional.toLocaleString()} (descuento aplicado: $${descuentoAdicional.toLocaleString()})</p>
        <p><strong>Ajustes por servicio:</strong> $${ajuste.toLocaleString()}</p>
            <hr>
        <h4 class="text-start">Total a pagar: $${total.toLocaleString()}</h4>
        <p class="text-center">Factura generada por ALQUIPC - SENA</p>
    </div>
    `;
}
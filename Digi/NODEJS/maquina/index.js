fetch("./maquina.json")
    .then((respuesta) => respuesta.json())
    .then((maquina) => {
        const salida = document.getElementById("salida");

        salida.textContent = [
            maquina.Nombre,
            maquina.Estado,
            maquina.Configuracion.ultima_actualizacion,
            maquina.inventario[0].producto.precio,
            maquina.inventario[1].stock_actual,
            maquina.inventario[2].producto.categoria,
            maquina.Configuracion.pago.efectivo.monedas[4],
            maquina.Configuracion.pago.efectivo.billetes[2],
            maquina.Configuracion.pago.efectivo.monedas.length,
            maquina.Configuracion.pago.efectivo.billetes.length,
            maquina.inventario.length,
            maquina.inventario[0].producto.codigo,
            maquina.inventario[1].producto.precio,
            maquina.inventario[2].stock_max
        ].join("<br/>");
    })
    .catch((error) => {
        document.getElementById("salida").textContent = "Error: " + error;
    });
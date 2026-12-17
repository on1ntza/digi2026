fetch("./bicicletas.json")
    .then((respuesta) => respuesta.json())
    .then((estacion) => {
        const salida = document.getElementById("salida");

        let simples = [estacion.id,
            estacion.nombre,
            estacion.estado,
            estacion.reserva_previa,
            estacion.ultima_actualizacion,
            estacion.ubicacion.direccion,
            estacion.ubicacion.ciudad,
            estacion.ubicacion.zona,
            estacion.tarifas.moneda,
            estacion.tarifas.precio_desbloqueo].join("<br>");

        let intermedios = [estacion.bicicletas.length,
            estacion.bicicletas[0].bicicleta.codigo,
            estacion.bicicletas[1].bicicleta.modelo,
            estacion.bicicletas[2].bicicleta.tipo,
            estacion.bicicletas[3].estado,
            estacion.bicicletas[0].bateria_pct,
            estacion.bicicletas[1].precio_minuto,
            estacion.bicicletas[estacion.bicicletas.length - 1].bicicleta.codigo,
            estacion.bicicletas[estacion.bicicletas.length - 1].bicicleta.modelo,
            estacion.bicicletas
                .filter((bici) => bici.estado === "mantenimiento")
                .map((bici) => bici.bateria_pct),
            estacion.bicicletas
                .filter((bici) => bici.bicicleta.tipo === "cargo")
                .map((bici) => bici.precio_minuto),
                estacion.bicicletas.map((bici) => bici.bicicleta.codigo).join(","),
                estacion.bicicletas.filter((bici) => bici.estado == "disponible").map((bici) => `ID: ${bici.bicicleta.codigo}, Modelo: ${bici.bicicleta.modelo}`).join("; "),
            Math.max(...estacion.bicicletas.map((bici) => bici.bateria_pct)),
            estacion.bicicletas.some((bici) => bici.bateria_pct < 20),
            estacion.bicicletas.map((bici) => bici.precio_minuto).reduce((suma, precio) => (suma + precio), 0) / estacion.bicicletas.length].join("<br/>");

        salida.innerHTML = simples + intermedios;
    }).catch((error) => {
        document.getElementById("salida").textContent = "Error: " + error;
});
let estacion = require("./bicicletas.json");

// Enunciados básicos
//     Muestra el identificador de la estación.
        console.log(estacion.id);
//     Muestra el nombre completo de la estación.
        console.log(estacion.nombre);
//     Muestra el estado actual de la estación.
        console.log(estacion.estado);
//     Indica si la estación permite reserva previa.
        console.log(estacion.reserva_previa);
//     Muestra la fecha de la última actualización.
        console.log(estacion.ultima_actualizacion);
//     Muestra la dirección donde está ubicada.
        console.log(estacion.ubicacion.direccion);
//     Muestra la ciudad de la estación.
        console.log(estacion.ubicacion.ciudad);
//     Muestra la zona en la que se encuentra.
        console.log(estacion.ubicacion.zona);
//     Muestra la moneda utilizada en las tarifas.
        console.log(estacion.tarifas.moneda);
//     Muestra el precio de desbloqueo.
        console.log(estacion.tarifas.precio_desbloqueo);
//Enunciados intermedios
//     ¿Cuántas bicicletas hay registradas en la estación?
        console.log(estacion.bicicletas.length);
//     Muestra el código de la primera bicicleta.
        console.log(estacion.bicicletas[0].bicicleta.codigo)
//     Muestra el modelo de la segunda bicicleta.
        console.log(estacion.bicicletas[1].bicicleta.modelo)
//     Muestra el tipo de la tercera bicicleta.
        console.log(estacion.bicicletas[2].bicicleta.tipo)
//     Muestra el estado de la cuarta bicicleta.
        console.log(estacion.bicicletas[3].estado)
//     Muestra el porcentaje de batería de la primera bicicleta.
        console.log(estacion.bicicletas[0].bateria_pct)
//     Muestra el precio por minuto de la segunda bicicleta.
        console.log(estacion.bicicletas[1].precio_minuto)
//     Muestra el código y el modelo de la última bicicleta, cada uno en un console.log diferente.
        console.log(estacion.bicicletas[estacion.bicicletas.length-1].bicicleta.codigo)
        console.log(estacion.bicicletas[estacion.bicicletas.length-1].bicicleta.modelo)
//     Muestra la batería de la bicicleta que está en mantenimiento.
        estacion.bicicletas
            .filter((bici) => bici.estado === "mantenimiento")
            .forEach((bici) => console.log(bici.bateria_pct));
//     Muestra el precio por minuto de la bicicleta de tipo "cargo".
        estacion.bicicletas
            .filter((bici) => bici.bicicleta.tipo === "cargo")
            .forEach((bici) => console.log(bici.precio_minuto));
//Retos
//     Muestra por consola un array con todos los códigos de las bicicletas.
        let codigos = estacion.bicicletas.map((bici)=>bici.bicicleta.codigo);
        console.log(codigos);
//     Muestra por consola un array solo con las bicicletas cuyo estado sea "disponible".
        let bicicletas = estacion.bicicletas.filter((bici) => bici.estado == "disponible");
        console.log(bicicletas);
//     Muestra el código de la bicicleta que tiene mayor batería.
        const maxBateria = Math.max(...estacion.bicicletas.map((bici) => bici.bateria_pct));
        console.log(maxBateria);
//     Indica si existe alguna bicicleta con batería inferior a 20%.
        let existe=estacion.bicicletas.some((bici)=>bici.bateria_pct < 20);
        console.log(existe);
//     Calcula el precio medio por minuto de las cuatro bicicletas.
       const media = estacion.bicicletas.map((bici)=>bici.precio_minuto).reduce((suma, precio) => (suma + precio), 0)/estacion.bicicletas.length;
        console.log(media);
let maquina = require("./maquina.json");
// Nombre de la máquina.
console.log(maquina.Nombre);
//Estado de la máquina.
console.log(maquina.Estado);
//Fecha de última actualización.
console.log(maquina.Configuracion.ultima_actualizacion)
//Precio del agua mineral.
console.log(maquina.inventario[0].producto.precio)
//Stock actual del refresco de cola.
console.log(maquina.inventario[1].stock_actual);
//Categoría de la barrita de chocolate.
console.log(maquina.inventario[2].producto.categoria)
//Moneda de valor 2 euros.
console.log(maquina.Configuracion.pago.efectivo.monedas[4]);
//Billete de 20 euros.
console.log(maquina.Configuracion.pago.efectivo.billetes[2]);
//cantidad de monedas
console.log(maquina.Configuracion.pago.efectivo.monedas.length);
//cantidad de billetes
console.log(maquina.Configuracion.pago.efectivo.billetes.length);
//cantidad de productos
console.log(maquina.inventario.length);
//codigo del agua mineral
console.log(maquina.inventario[0].producto.codigo);
//precio del refresco
console.log(maquina.inventario[1].producto.precio);
//stock maximo de la barrita
console.log(maquina.inventario[2].stock_max);

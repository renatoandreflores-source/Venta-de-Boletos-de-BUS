let stock = 40;

let totalRecaudado = 0;

let vendidosEconómico = 0;
let vendidosSemi = 0;
let vendidosCama = 0;
let vendidosVIP = 0;

function comprar() {

  let asiento = document.getElementById("asiento").value;

  let cantidad = Number(document.getElementById("cantidad").value);

  if(asiento == 1) {

    precio = 50;

    vendidosEconómico = vendidosEconómico + cantidad;

  }

  else if(asiento == 2){

    precio = 70;

    vendidosSemi = vendidosSemi + cantidad;

  }

  else if(asiento == 3){

    precio = 90;

    vendidosCama = vendidosCama + cantidad;

  }

  else if(asiento == 4){

    precio = 120;

    vendidosVIP = vendidosVIP + cantidad;

  }

  else{

    precio = 0;

  }

  if(cantidad > stock || cantidad <= 0) {

    document.getElementById("respuesta").innerHTML = "No hay stock suficiente";

  }

  else {

    let total = precio * cantidad;

    if(cantidad > 5){

      total = total - (total * 15 / 100);

    }

    stock = stock - cantidad;

    totalRecaudado = totalRecaudado + total;

    document.getElementById("respuesta").innerHTML =
    
    "Total: S/. " + total +
    "<br>Stock restante: " + stock +

    "<br><br>Boletos vendidos:" +

    "<br>Económico: " + vendidosEconómico +

    "<br>Semi-Cama: " + vendidosSemi +

    "<br>Cama: " + vendidosCama +

    "<br>VIP: " + vendidosVIP +

    "<br><br>Total recaudado: S/. " + totalRecaudado;
  }

}
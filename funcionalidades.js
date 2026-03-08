function verificarPago(){

let nombre = document.getElementById("nombre").value;
let fecha = document.getElementById("fecha").value;
let hobbies = document.getElementById("hobbies").value;
let pago = document.getElementById("pago").value;
let mensaje = document.getElementById("mensaje");

if(nombre === "" || fecha === "" || hobbies === ""){
mensaje.innerHTML="⚠️ Por favor complete todos los campos.";
mensaje.style.color="orange";
return;
}

if(pago==="no"){
mensaje.innerHTML="❌ Usted aún no ha completado su pago.";
mensaje.style.color="red";
}else{
mensaje.innerHTML="✅ Registro completado. ¡Bienvenido al GameJam!";
mensaje.style.color="green";
}

}
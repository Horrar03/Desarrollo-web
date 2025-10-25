var edad = Number(prompt("Igrese su edad: "))
// Ejemplo simple
if (edad > 20) {
    console.log("Tu edad es mayor a 20 años")
} 
else if (edad === 20) {
    console.log("Tu edad es de 20 años")
} 
else {
    console.log("Tu edad es menor o igual a 20 años")
}

// Ejemplo con rangos
if (edad >= 0 && edad < 20) {
    console.log("Eres menor de 20 años")
} 
else if (edad >= 20 && edad <= 40) {
    console.log("Tienes entre 20 y 40 años")
} 
else {
    console.log("Tienes mas de 40 años")
}

// Ejemplo con switch
switch (new Date().getDay()) {
    case 6:
        text = "Hoy es Sabado";
        break;

    case 0:
        text = "Hoy es Domingo";
        break;

    default:
        text = "Hoy es un dia entre semana";
        break;
}

document.write(text);


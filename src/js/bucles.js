//Bucle for
for (let i = 0 ; i  < 6 ; i++ ){
    console.log("Paso: " +i)
}


//Bucle while
n = 0;
x = 3;

while (n < 3) {
    n ++;
    console.log("Valor de n: " +n)
}

//Bucle do while
do {
    x --;
    console.log("Valor de n: " +x)
} while (x != 0);


//Bucle for each
var numeros = [20, 30, 25, 5, 1];

numeros.forEach((numero, indice, numeros) => {
    document.write(numero + "<br>");
    document.write(indice + ",");
})
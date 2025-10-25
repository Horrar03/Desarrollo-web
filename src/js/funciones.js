var num1 = 2, num2= 1
console.log("La suma es de: " +suma(num1, num2))
console.log("La resta es de: " +resta(num1, num2))
console.log("La multiplicacion es de: " +multiplicacion())
console.log("La division es de: " +division(10, 2))

function suma(a, b){
    return a + b;
}

function resta(a, b){
    return a - b;
}

function multiplicacion(){
    return num1 * num2;
}

function division(num1, num2){
    return this.num1 / num2;
}
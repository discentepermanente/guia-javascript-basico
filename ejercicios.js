console.log()
console.log('-----------------------------------------------');
{
// Ejercicio 1
// Declara tus variables aquí 
const  nombre  = "Franklin Barahona" ; 
let  edad  =  56 ;

// Imprime el mensaje de presentación 
console.log("Hola, mi nombre es " + nombre + " y tengo " + edad + " años.");
}
console.log('-----------------------------------------------');
console.log()


{
// Ejercicio 2
/* 
Calculadora de precio con descuento

Instrucción
Declara una constante precioOriginal con valor 150.
Declara una constante descuento con valor 20 (20%).
Calcula el precio final después del descuento.
*/

const precioOriginal = 150;
const descuento = 20; // porcentaje

// Calcula el monto del descuento
const montoDescuento = (descuento * precioOriginal)/100;

// Calcula el precio final
const precioFinal = precioOriginal - montoDescuento;

console.log(`Precio original: $${precioOriginal}`);
console.log(`Descuento ($${descuento}%): $${montoDescuento}`);
console.log(`Precio final: $${precioFinal}`);
}
console.log('-----------------------------------------------');
console.log()


{
// Ejercicio 3
/*
¿Es mayor de edad?

Instrucción
Declara una variable edad.

Usa una estructura if / else para determinar si la persona es mayor de edad (18+).
*/

let edad = 20; // Cambia este valor para probar

if ( edad >= 18) {
  console.log('La persona es mayor de edad.');
} else {
  console.log('La persona es menor de edad.');
}
}
console.log('-----------------------------------------------');
console.log()


{
// Ejercicio 4
/*
Temas: if else if else

Instrucción
Declara una variable nota del 0 al 10.
Clasifícala según esta tabla:

Nota	Resultado
9 – 10	Excelente
7 – 8	Bueno
5 – 6	Regular
0 – 4	Reprobado
*/

let nota = 7;

if (nota >= 9) {
  console.log('¡Excelente!');
} else if (nota >=7 && nota <=8) {
  console.log('Bueno');
} else if (nota >=5 && nota <=6) {
  console.log('Regular');
} else {
  console.log('reprobado');
}
}
console.log('-----------------------------------------------');
console.log()


{
// Ejercicio 5
/*
 Instrucción
Declara una variable dia del 1 al 7.

Número	Día
	1	Lunes
	2	Martes
	3	Miércoles
	4	Jueves
	5	Viernes
	6	Sábado
	7	Domingo
Si no está entre 1–7, mostrar "Día inválido".
*/

let dia = 9;

switch (dia) {
  case 1:
    console.log('Lunes');
    break;

  case 2:
    console.log('Martes');
    break;

  case 3:
    console.log('Miércoles');
    break;

  // Completa los casos restantes
  case 4:
  	console.log('Jueves');
    break;
      	
  case 5:
  	console.log('Viernes');
    break;
    
  case 6:
  	console.log('Sábado');
    break;
    
  case 7:
  	console.log('Domingo');
    break;
    
  default:
    console.log('Día inválido');
}
}
console.log('-----------------------------------------------');


{
// Ejercicio 6
/*
Instrucción
Usa un bucle for para imprimir los números del 1 al 10.
*/

for (let i = 1; i <= 10; i++) {
  console.log(i);
}
}
console.log('-----------------------------------------------');
console.log()


{
// Ejercicio 7
/*
Temas: for acumulador

Instrucción
Usa un bucle for para sumar los números del 1 al 100.
*/

let suma = 0;

for (let i = 1; i <= 100; i++) {
  suma = suma + i;
}

console.log(`La suma de 1 a 100 es: ${suma}`);
}
console.log('-----------------------------------------------');
console.log()


{
// Ejercicio 8
/*
Cuenta regresiva
Usa un bucle while para hacer una cuenta regresiva desde 5 hasta 1.
*/

let contador = 5;

while (contador >=1) {
  console.log(contador);
  contador = contador - 1;
}

console.log('¡Despegue!');
}
console.log('-----------------------------------------------');
console.log()


{
// Ejercicio 9
/*
Números pares e impares

Temas: for if / else

Instrucción
Recorre los números del 1 al 15.

Determina si cada número es par o impar.
*/

for (let i = 1; i <= 15; i++) {
  if (i % 2 === 0) {
    console.log(`${i} es par`);
  } else {
    console.log(`${i} es impar`);
  }
}
}
console.log('-----------------------------------------------');
console.log()


{
// Ejercicio 10
/*
Temas: for const

Instrucción
Declara una constante numero y muestra su tabla de multiplicar del 1 al 10 .

*/

const numero = 9;

console.log(`--- Tabla del ${numero} ---`);

for (let i = 1; i <= 10; i++) { 
  const resultado = numero * i; 
  console.log(`${numero} x ${i} = ${resultado}`); 
}
}
console.log('-----------------------------------------------');


























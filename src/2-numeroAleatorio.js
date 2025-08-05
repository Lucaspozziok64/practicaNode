/*
  Creamos un proyecyo donde genere numeros aleatorio tomando los datos del aterminal, pero si no se le paso los datos tendremos por defecto el valor minimo 1 y el maximo 100
*/

const argumentos = process.argv;
const args = argumentos.slice(2)
console.log(args);

//valores por defecto
let min = 1;
let max = 100;

//Verificar si los datos de los argumentos son correctos

if(args.length === 2) {

  //Cambiar el tipo de dato a number
  const minimoParseado = parseInt(args[0])
  const maxParseado = parseInt(args[1])

  //quiero preguntar si mi parseado es un numero
  if(!isNaN(minimoParseado) && !isNaN(maxParseado) && minimoParseado < maxParseado) {
    min = minimoParseado;
    max = maxParseado;
  } else {
    console.log('Valores fuera de rango, se usaran los valores por defecto (1-100)')
  }

}
//Agregar la logica del nuevo aleatorio
const aleatorio = Math.floor(Math.random() * (max - min) + min);
console.log(`El numero generado es: ${aleatorio}, el rango tomado es entre: ${min} - ${max}`)
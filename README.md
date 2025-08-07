🚀 Primeros Pasos con ![Node.js](https://img.shields.io/badge/-Node.js-339933?logo=node.js&logoColor=white&style=flat) - Práctica de Backend
- 
- Este repositorio contiene mis primeros ejercicios y prácticas con Node.js, donde exploro los conceptos fundamentales del entorno de ejecución de JavaScript del lado del servidor.

###
📌 Descripción
- 
Este proyecto es parte de mi aprendizaje en Node.js donde practico:

- Configuración inicial de un proyecto Node.js
- Uso de módulos (CommonJS y ES Modules)
- Manejo básico del sistema de archivos
- Uso de paquetes externos (como colors para la terminal)
- Conceptos básicos de backend

###
🛠️ Tecnologías utilizadas
- 
- Node.js (v18+)
- NPM (Manejador de paquetes)
- colors (Paquete para colores en consola)
- ES Modules (Sistema de módulos de JavaScript)
- Módulos nativos de Node (fs, path, etc.)

###
💻 Instalación y uso
- 
1. Clona el repositorio:
````
git clone https://github.com/Lucaspozziok64/practicaNode.git
````
2. Instala Dependencias:
````
npm install
````
3. Ejecuta el proyecto:
````
node index.js
````

###
📝 Ejemplos de código

- Uso del módulo colors
````
const colors = require('colors');
// import colors from 'colors'

const mensaje = 'Este es un mensaje con colores';

console.log(mensaje.bgMagenta)
console.log(mensaje.green)
console.log(mensaje.rainbow)
console.log(mensaje.bgBlue.yellow)
````

###
📝 Lectura de archivos
````
const fs = require('fs')
// import fs from 'fs'

fs.readFile('./listaPersonajes.txt','utf8',(err, data)=> {
    if(err) {
        console.error('Ocurrio un error al intentar abrir el archivo: ',err)
        return;
    }
    console.log('Datos leidos:')
    console.log(data)
})
````

###
📚 Lo que aprendí
- 
- ✅ Configurar un proyecto Node.js básico
- ✅ Diferencias entre CommonJS y ES Modules
- ✅ Leer archivos del sistema con el módulo fs
- ✅ Usar paquetes de NPM (colors para terminal)
- ✅ Organizar código en módulos

###
🤝 ¿Cómo contribuir?
- 
Este es un proyecto de aprendizaje, pero si deseas sugerir mejoras:

1. Haz fork del repositorio
2. Crea una rama: git checkout -b feature/mejora
3. Haz commit: git commit -m "Descripción de los cambios"
4. Haz push: git push origin feature/mejora
5. Abre un Pull Request

###
👨‍💻 Autor
- 
- Lucas Figueroa
- 💼 [LinkedIn](https://linkedin.com/in/lucas-figueroa-579b0b30b)
- 📬 Contacto: lukafigueroa64@gmail.com
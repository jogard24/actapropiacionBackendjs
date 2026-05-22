Proceso de Configuración:
• ¿Qué pasos realizaste desde la creación de la carpeta hasta la ejecución del
servidor?

    rta: cree un directorio llamado gestionAcademica en el cual procedi a digitar los siguientes comandos 
    * npm init -y para crear la estructura base.
    * npm install express esto me genera la carpeta node_modules, el archivo package.   json.

    modifique el package.json en la linea del script de test a dev.
    cree un index.js para los endpoinst antes de se pone constantes para el puerto y demas

    en el bash finalmente ejecuto npm run dev para visualizar lo que me contiene el index.js

• ¿Qué función cumple el archivo package.json?

    rta: funciona como el documento de identidad el manual de instrucciones mi servidor 
    ejemplo : si clono un repositorio diferente este archivo indicara que se debera instalar npm este comando le instalara lo necesario para su funcionamiento 

• ¿Qué ocurre al ejecutar npm install?
    
    rta: este comando se encarga de instalar dependencias y librerias de js para el proyecto que estemos trabajando 

Comprensión del Servidor:
• ¿Qué significa que el servidor esté “escuchando” en un puerto?

    rta:esto quiere decir que ya hay dicha conexion del servidor al puerto 
    ejemplo: cuando el servidor esta "escuchando" quiere decir que tiene sus puertas abiertas y se encuentra activo para trabajar

• ¿Qué sucede internamente cuando accedes a http://localhost:3000/?

    rta: inicia una solicitud al servidor por ejemplo esta tocando la puerta para poder ingreasar a la informacion. el servdor recibe una peticion procesa y devuelve 

Análisis de Rutas
• ¿Qué diferencia existe entre cada ruta creada?

    cada empoint contienen rutas diferentes 
    la informacion de los endpoint segun el parametro que le pongamos 


• ¿Qué papel cumplen los parámetros request y response?

    rta: 
    Request:peticion, Contiene la información de lo que viene desde afuera datos del usuario, navegador, etc. 
    Response:respuesta,  Contiene las herramientas para que el servidor envíe información de vuelta al usuario.

Reflexión Técnica
• ¿Qué dificultades encontraste?

    las dificultades de cualquier inicio poder comprender a la primera  mecanizar de resto es practica para poder superarse.

• ¿Qué aprendiste que no habías comprendido completamente en la parte teórica?

    rta : comprendi como poder ejecutar el scrip en el package y la creacion de los endpoints, y crear una const en el cual tengo el puerto con las backtics.

• ¿Por qué es importante estructurar bien un proyecto desde el inicio?

    rta: a nivel personal evitaremos estres , frustraciones , y en el codigo evitaremos errores compilacion de solucionar posibles errores en el codigo tener buenos cimientos en el codigo representa un codigo fuerte y escalable a futuro 
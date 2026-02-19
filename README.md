# Entrega Funciones

# Paso 1: Este es el HTML que tenemos, incluyendo todos los apartados.

![HTML](imagenesreadme/HTML.png)

# Paso 2: Yo personalmente he modificado un poco el CSS a mi gusto, ya que habían cosas que no terminaban de verse como a mi me gustaría que se viesen.

![CSS](imagenesreadme/CSS.png)

# Paso 3: Esta vez voy a usar TypeScript, por lo que veremos muchas revisiones de si una variable es undefined o null. Podemos ver la creacion de la constante contadorElement, que tendrá la información del h1 que muestra el turno. También inicializaremos la variable turnoactual en 0.
Vemos también la variable turnocustomizado creada, pero eso se explicará más adelante.
Creamos las siguientes funciones:
1. conseeguirturnoactual () : void --> La variable contadorElement nos conseguirá el contenido de el elemento html, y siempre que no sea undefined ni void, cambiaremos el valor de esa variable por el turnoactual, pero no si antes pasarlo a formato String (ya que es un número) y, esto también se explicará más adelante, pero usaremos la función "padStart".
2. sumarturno () : void --> Suma 1 al turno actual, y actualiza el turno actual con la función conseguirturnoactual().
3. restarturno () : void --> Aquí añadí una restricción para que no se pudiese bajar de 0, y si se hacía, que se reiniciase el contador a 0. Resta 1 al turno actual, y actualiza el turno actual con la función conseguirturnoactual().
4. resetturno () : void --> Iguala a 0 el turno actual, y actualiza el turno actual con la función conseguirturnoactual().

![EnunciadoOb](imagenesreadme/EnunciadoOb.png)

# Paso 4: Aquí se puede ver la función que utiliza el input de texto para poner un turno personalizado, también añadí una revisión para asegurar que el usuario solo pudiese introducir números y mayores de 0.
Usamos tanto el método parseInt y usamos "as" para asegurar que lo que estamos recibiendo en la variable turnocustomizado es un HTMLInputElement, ya que si no lo hacemos, el programa no acepta sacarle un valor con ".value".
También se puede apreciar el resto del código normal, donde comprobamos que las variables que sacan contenido de los botones, no sean undefined ni null, y les añadimos un EventListener para que cuando hagan clic, llamen a la función correspondiente.

![EnunciadoExtra1](imagenesreadme/EnunciadoExtra1.png)

# Aquí podemos ver el uso del padStart() mencionado antes, que se usa para rellenar hasta la longitud 2, con "0" delante.

![padStart](imagenesreadme/padStart.png)

# El código entero en main.ts quedaría de la siguiente manera

![codigoentero](imagenesreadme/CodigoTSCompleto.png)
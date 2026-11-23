Al prescindir de interfaz grafica, se jugara a traves de la consola:
1- El jugador debe ingresar su opcion en cada ronda, llamando a una funcion e ingresando su opcion como argumento (ej: play('scissors')).
2- Se debe imprimir en la consola el resultado de cada ronda y de la partida.
    - El resultado de cada ronda debe imprimir:
        - el enfrentamiento/seleccion de ambos jugadores
        - indicar si el jugador gano o perdio la ronda, y la suma del puntaje correspondiente
        - el puntaje total posterior a la reasignacion/al finalizar la ronda

El juego sera contra la computadora, que eligira de forma aleatoria una de las 3 opciones.
1- La funcion debe generar un numero aleatorio entre 1 y 3 (incluyendo)
    - IF el numero es 1, elige piedra
    - IF el numero es 2, elige papel
    - IF el numero es 3, elige tijera

El jugador solo puedo elegir 3 opciones; piedra, papel, tijera.
1- Ingresara su opcion como argumento de la llamada de la funcion que inicia la ronda. 

** Recordatorio mientras escribo: cada FUNCION debe representar UNA ACCION **
La funcion de ronda:
0- MIENTRAS ningun puntaje sea igual a 3:
1- Llama a la funcion que obtiene la eleccion de la computadora.
2- La eleccion del jugador es obtenida en el argumento de la funcion de ronda.
3- Determina el resultado de la ronda a partir de las selecciones de ambos jugadores.
    IF el jugador eligio piedra:
        vs piedra, la ronda se empata
        vs papel, el jugador pierde
        vs tijera, el jugador gana
    IF el jugador eligio papel:
        vs piedra, el jugador gana
        vs papel, la ronda se empata
        vs tijera, el jugador pierde
    IF el jugador eligio tijera:
        vs piedra, el jugador pierde
        vs papel, el jugador gana
        vs tijera, la ronda se empata
4- Se guardan los puntos obtenidos, incrementando/reasignando la variable global que corresponda.
    - IF el jugador gano la ronda, suma un punto
    - IF la computadora gano la ronda, suma un punto
5- Imprime el resultado de la ronda en la consola.

La partida termina al mejor de 3:
    1- IF el puntaje de uno de los jugadores es igual a 3, termina la partida.
    2- Para evitar errores, esta condicion deberia estar primero.
    3- Se imprime el resultado de la partida en la consola.

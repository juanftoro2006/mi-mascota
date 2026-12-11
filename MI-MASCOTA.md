# NoA

> Quién es mi mascota, qué sabe hacer y cómo se comprueba.

## Quién es

Tres círculos concéntricos azules, con ojos, que para mí representan el "UNO". Es un mentor
de buen humor, muy inteligente y muy amable. Me acompaña para ser cada vez más disciplinado
y ordenado.

## Sus caras

| Momento | Cara |
|---|---|
| Normal | ojos abiertos y boca sonriente; parpadea sola |
| Al hablar | abre más la boca |
| Feliz (al tocarla) | se le aguan los ojos |
| Dormida | ojos cerrados y boca en línea plana |
| Concentrada (pomodoro) | gafas ámbar |
| Arrastrada | mira hacia donde la llevo |

## Lo que sabe hacer

| Función | Qué hace | Cómo compruebo que funciona |
|---|---|---|
| Pomodoro | 25 minutos de concentración, con la cuenta en el título de la pestaña | `index.html?minutos=0.2`, pulso 🍅 y a los 12 segundos me avisa |
| Notas | guarda notas cortas y las puedo borrar | escribo una, recargo y sigue ahí |
| Tareas | lista de pendientes; celebra cuando marco una | marco una, recargo y sigue marcada; "Quitar las hechas" borra solo esa |
| Saludo | saluda según la hora al abrir la página | recargo `index.html` y miro la burbuja |
| Flotar | queda en una ventanita encima de todo | pulso 🪟 y cambio a otra aplicación |

## Sus pruebas

`pruebas.html` comprueba reglas del pomodoro y del sueño, de las notas, de las tareas y del
saludo según la hora.

La rompí a propósito dos veces:

- Cambié `"01:30"` por `"01:31"` en la prueba del reloj: salió roja (esperaba 01:31, obtuvo 01:30).
- Cambié el `12` por `13` en `funciones/saludo.js`: falló "de 12 a 18 son buenas tardes".

## Lo que mi IA hizo mal

La IA falló al comprender el tipo de boca que deseaba para mi mascota. Se lo indiqué con una imagen que le entregué, pero no comprendió bien, hasta que le volví a poner la imagen con los tipos de boca. Y en el avance del desarrollo se desvió un poco y me entregó instrucciones adelantadas y con poco contexto; le pedí que revisara y se alineara de nuevo, y así fue.
La próxima vez le enviaré imágenes de lo que necesito y confirmaremos que entendió la instrucción antes de ejecutarla. Así le doy mejor contexto y evito repetir trabajo.

## Cómo abrirla

Doble clic en `index.html`. Para ver las pruebas, doble clic en `pruebas.html`.

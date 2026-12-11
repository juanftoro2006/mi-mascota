/*
 * Saludo según la hora: al abrir la página, la mascota saluda y suelta una frase suya.
 */
Mascota.agregarFuncion({
  nombre: "saludo",

  reglas: {
    // hora: número de 0 a 23. Fuera de ese rango, solo "Hola"
    saludoSegunHora(hora) {
      if (hora < 0 || hora > 23) return "Hola";
      if (hora >= 5 && hora < 12) return "Buenos días";
      if (hora >= 12 && hora < 19) return "Buenas tardes";
      return "Buenas noches"; // de 19 a 23 y de 0 a 4
    },
  },

  iniciar(M, reglas) {
    // Una sola burbuja: saludo de la hora + frase de saludo del personaje
    M.decir(`${reglas.saludoSegunHora(new Date().getHours())}. ${M.frase("saludo")}`);
  },
});

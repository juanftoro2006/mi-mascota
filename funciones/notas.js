/*
 * Notas rápidas: tu mascota te guarda notas cortas.
 * Siguen ahí al recargar porque se guardan en el navegador (M.guardar / M.leer).
 */
Mascota.agregarFuncion({
  nombre: "notas",

  // Reglas puras: no tocan la pantalla, por eso se pueden probar solas
  reglas: {
    // Devuelve una lista NUEVA con la nota al principio; ignora textos vacíos
    agregar(notas, texto, id) {
      const limpio = String(texto).trim();
      return limpio ? [{ id, texto: limpio }, ...notas] : notas;
    },
    // Devuelve una lista nueva sin la nota con ese id
    borrar(notas, id) {
      return notas.filter((nota) => nota.id !== id);
    },
  },

  iniciar(M, reglas) {
    let notas = M.leer("notas", []);

    const estilo = document.createElement("style");
    estilo.textContent = `
      .notas-forma { display: flex; gap: 6px; }
      .notas-forma input { flex: 1; min-width: 0; }
      .notas-lista { list-style: none; padding: 0; max-height: 220px; overflow-y: auto; }
      .notas-lista li { display: flex; gap: 8px; justify-content: space-between; margin-top: 6px; }
      .notas-lista span { overflow-wrap: anywhere; }
    `;
    document.head.append(estilo);

    const panel = M.panel("Notas");

    // Un <form> permite guardar con el botón o con Enter sin código extra
    const forma = document.createElement("form");
    forma.className = "notas-forma";
    const campo = document.createElement("input");
    campo.placeholder = "Escribe una nota";
    campo.setAttribute("aria-label", "Nueva nota");
    const guardar = document.createElement("button");
    guardar.textContent = "Guardar";
    forma.append(campo, guardar);

    const lista = document.createElement("ul");
    lista.className = "notas-lista";
    panel.cuerpo.append(forma, lista);

    // Un solo lugar donde cambian las notas: se guardan y se vuelven a pintar
    function actualizar(nuevas) {
      notas = nuevas;
      M.guardar("notas", notas);
      pintar();
    }

    function pintar() {
      lista.replaceChildren(
        ...notas.map((nota) => {
          const li = document.createElement("li");
          const texto = document.createElement("span");
          texto.textContent = nota.texto; // textContent: nunca ejecuta lo que escribas
          const borrar = document.createElement("button");
          borrar.type = "button";
          borrar.textContent = "🗑";
          borrar.setAttribute("aria-label", "Borrar nota");
          borrar.addEventListener("click", () => actualizar(reglas.borrar(notas, nota.id)));
          li.append(texto, borrar);
          return li;
        })
      );
    }

    forma.addEventListener("submit", (evento) => {
      evento.preventDefault(); // que el formulario no recargue la página
      const nuevas = reglas.agregar(notas, campo.value, Date.now());
      if (nuevas === notas) return; // estaba vacío
      actualizar(nuevas);
      campo.value = "";
      M.reaccionar("feliz", 1500);
      M.decir("¡Anotado! ¡Sí puedes, Juan!");
    });

    M.boton({ etiqueta: "📝 Notas", alPulsar: () => panel.alternar() });
    pintar();
  },
});

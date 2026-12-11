/*
 * Tareas que celebran: lista de pendientes; al tachar una, la mascota lo festeja.
 * Las tareas y su estado se guardan en el navegador (M.guardar / M.leer).
 */
Mascota.agregarFuncion({
  nombre: "tareas",

  // Reglas puras: reciben una lista y devuelven una NUEVA, sin tocar la pantalla
  reglas: {
    agregar(tareas, texto, id) {
      const limpio = String(texto).trim();
      return limpio ? [...tareas, { id, texto: limpio, hecha: false }] : tareas;
    },
    // Marca o desmarca solo la tarea con ese id
    alternar(tareas, id) {
      return tareas.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t));
    },
    quitarHechas(tareas) {
      return tareas.filter((t) => !t.hecha);
    },
  },

  iniciar(M, reglas) {
    // Frases de celebración, con la voz de NoA
    const FRASES = [
      "Eso Juan, bien hecho. Lo lograste. ¡Vamos por más!",
      "¡Sí puedes, Juan!",
      "¡¡¡Esooo!!!",
      "¡¡¡Listo... listo!!!",
    ];
    let tareas = M.leer("tareas", []);

    const estilo = document.createElement("style");
    estilo.textContent = `
      .tareas-forma { display: flex; gap: 6px; }
      .tareas-forma input { flex: 1; min-width: 0; }
      .tareas-lista { list-style: none; padding: 0; max-height: 220px; overflow-y: auto; }
      .tareas-lista label { display: flex; gap: 8px; margin-top: 6px; }
      .tareas-lista span { overflow-wrap: anywhere; }
      .tareas-lista input:checked + span { text-decoration: line-through; opacity: 0.6; }
    `;
    document.head.append(estilo);

    const panel = M.panel("Tareas");

    const forma = document.createElement("form");
    forma.className = "tareas-forma";
    const campo = document.createElement("input");
    campo.placeholder = "Escribe una tarea";
    campo.setAttribute("aria-label", "Nueva tarea");
    const agregar = document.createElement("button");
    agregar.textContent = "Agregar";
    forma.append(campo, agregar);

    const lista = document.createElement("ul");
    lista.className = "tareas-lista";
    const quitar = document.createElement("button");
    quitar.type = "button";
    quitar.textContent = "Quitar las hechas";
    panel.cuerpo.append(forma, lista, quitar);

    function actualizar(nuevas) {
      tareas = nuevas;
      M.guardar("tareas", tareas);
      pintar();
    }

    function celebrar() {
      M.reaccionar("feliz", 1800);
      M.sonar("fin");
      M.decir(FRASES[Math.floor(Math.random() * FRASES.length)]);
    }

    function pintar() {
      lista.replaceChildren(
        ...tareas.map((tarea) => {
          const li = document.createElement("li");
          const etiqueta = document.createElement("label");
          const casilla = document.createElement("input");
          casilla.type = "checkbox";
          casilla.checked = tarea.hecha;
          casilla.addEventListener("change", () => {
            actualizar(reglas.alternar(tareas, tarea.id));
            if (casilla.checked) celebrar(); // solo al marcar, no al desmarcar
          });
          const texto = document.createElement("span");
          texto.textContent = tarea.texto; // textContent evita XSS
          etiqueta.append(casilla, texto);
          li.append(etiqueta);
          return li;
        })
      );
      // El botón solo aparece si hay alguna hecha
      quitar.hidden = !tareas.some((t) => t.hecha);
    }

    forma.addEventListener("submit", (evento) => {
      evento.preventDefault();
      const nuevas = reglas.agregar(tareas, campo.value, Date.now());
      if (nuevas === tareas) return;
      actualizar(nuevas);
      campo.value = "";
    });
    quitar.addEventListener("click", () => actualizar(reglas.quitarHechas(tareas)));

    M.boton({ etiqueta: "✅ Tareas", alPulsar: () => panel.alternar() });
    pintar();
  },
});

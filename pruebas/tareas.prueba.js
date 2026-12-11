// Reglas de las tareas (funciones/tareas.js)

prueba("una tarea nueva queda al final y sin hacer", () => {
  igual(reglasDe("tareas").agregar([], "  estudiar ", 1), [{ id: 1, texto: "estudiar", hecha: false }]);
});

prueba("una tarea vacía no se agrega", () => {
  igual(reglasDe("tareas").agregar([], "  ", 1), []);
});

prueba("marcar cambia solo la tarea elegida", () => {
  const antes = [{ id: 1, texto: "a", hecha: false }, { id: 2, texto: "b", hecha: false }];
  igual(reglasDe("tareas").alternar(antes, 2).map((t) => t.hecha), [false, true]);
});

prueba("quitar las hechas deja las pendientes", () => {
  const antes = [{ id: 1, texto: "a", hecha: true }, { id: 2, texto: "b", hecha: false }];
  igual(reglasDe("tareas").quitarHechas(antes), [{ id: 2, texto: "b", hecha: false }]);
});

// Reglas de las notas rápidas (funciones/notas.js)

prueba("una nota nueva queda de primera y sin espacios sobrantes", () => {
  const notas = reglasDe("notas").agregar([{ id: 1, texto: "vieja" }], "  nueva  ", 2);
  igual(notas, [{ id: 2, texto: "nueva" }, { id: 1, texto: "vieja" }]);
});

prueba("una nota vacía no se guarda", () => {
  igual(reglasDe("notas").agregar([], "   ", 1), []);
});

prueba("borrar quita solo la nota elegida", () => {
  const notas = reglasDe("notas").borrar([{ id: 1, texto: "a" }, { id: 2, texto: "b" }], 1);
  igual(notas, [{ id: 2, texto: "b" }]);
});

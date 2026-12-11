// Regla del saludo según la hora. Se escribe ANTES que funciones/saludo.js

prueba("de 5 a 11 son buenos días", () => {
  igual(reglasDe("saludo").saludoSegunHora(5), "Buenos días");
  igual(reglasDe("saludo").saludoSegunHora(11), "Buenos días");
});

prueba("de 12 a 18 son buenas tardes", () => {
  igual(reglasDe("saludo").saludoSegunHora(12), "Buenas tardes");
  igual(reglasDe("saludo").saludoSegunHora(18), "Buenas tardes");
});

prueba("de 19 a 4 son buenas noches", () => {
  igual(reglasDe("saludo").saludoSegunHora(19), "Buenas noches");
  igual(reglasDe("saludo").saludoSegunHora(23), "Buenas noches");
  igual(reglasDe("saludo").saludoSegunHora(0), "Buenas noches");
  igual(reglasDe("saludo").saludoSegunHora(4), "Buenas noches");
});

prueba("una hora que no existe solo dice hola", () => {
  igual(reglasDe("saludo").saludoSegunHora(24), "Hola");
  igual(reglasDe("saludo").saludoSegunHora(-1), "Hola");
});

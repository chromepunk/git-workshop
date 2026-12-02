let puntos = 0;
const contador = document.querySelector("#contador");
const boton = document.querySelector("#boton");
const mensaje = document.querySelector("#mensaje");

boton.addEventListener("click", () => {
  puntos += 2;
  contador.textContent = puntos;
  if (puntos >= 20) {
    mensaje.textContent = "¡Objetivo alcanzado!";
  }
});


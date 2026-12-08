let puntos = 0;
const contador = document.querySelector("#contador");
const boton = document.querySelector("#boton");
const mensaje = document.querySelector("#mensaje");

boton.addEventListener("click", () => {
  puntos += 1;
  contador.textContent = puntos;

  if (puntos === 5) {
    mensaje.textContent = "¡Enhorabuena!";
  }
  else{
    mensaje.textContent = "";
  }
});
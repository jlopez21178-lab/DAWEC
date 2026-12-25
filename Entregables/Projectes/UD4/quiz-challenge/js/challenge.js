// Moduls necesaris
import Game from "../API/Game.js";

// Variables
const enunciat = document.getElementById("enunciat");
const contenidorResposta = document.getElementById("respostaContainer");
const info = document.getElementById("info");
const explicacio = document.getElementById("explicacio");
const seguent = document.getElementById("seguent");
const puntuacio = document.getElementById("puntuacio");

let joc;
let pregunta = [];

// Funcions
function mostrarInformacio() {
  pregunta.carregarExplicacio(explicacio);

  info.hidden = false;
  seguent.hidden = false;
}

function resetejarPregunta() {
  contenidorResposta.innerHTML = "";
  explicacio.innerHTML = "";

  info.hidden = true;
  seguent.hidden = true;
}

// Event listeners

// Quan es carrega la pàgina, crea un nou joc i carrega les preguntes de la categoria seleccionada
document.addEventListener("DOMContentLoaded", async () => {
  joc = new Game();

  await joc.carregarPreguntes(joc.categoria);
  pregunta = await joc.getPregunta();

  setTimeout(() => {
    console.log(pregunta);
    console.log(joc.preguntes);
    pregunta.carregarPregunta(enunciat, contenidorResposta);

  }, 500);
});

// Al clicar el botó de següent, reseteja la pregunta i carrega la següent pregunta del joc. Si no hi ha més preguntes, mostra els resultats.
seguent.addEventListener("click", () => {
  resetejarPregunta();

  pregunta = joc.seguentPregunta();

  if (!pregunta) {
    mostrarResultats();
    return;
  }

  pregunta.carregarPregunta(enunciat, contenidorResposta);
});

// Al clicar una resposta, bloqueja les opcions i mostra l'explicació
contenidorResposta.addEventListener("change", (e) => {
  const resposta = e.target;

  const ok = pregunta.checkResposta(resposta.value);

  pregunta.bloquetjarOpcions();
  pregunta.coloretjarResposta(resposta, ok);

  joc.calcularPuntuacio(ok);
  joc.visualitzarPuntuacio(puntuacio);

  mostrarInformacio();
});
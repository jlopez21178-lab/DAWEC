import Game from "../API/Game.js";

const enunciat = document.getElementById("enunciat");
const contenidorResposta = document.getElementById("respostaContainer");
const info = document.getElementById("info");
const explicacio = document.getElementById("explicacio");
const seguent = document.getElementById("seguent");

let joc;
let pregunta = [];

contenidorResposta.addEventListener("change", (e) => {
  const resposta = e.target;

  const ok = pregunta.checkResposta(resposta.value);

  pregunta.bloquetjarOpcions();
  pregunta.coloretjarResposta(resposta, ok);
  mostrarInformacio();
});

function mostrarInformacio() {
  info.hidden = false;
  pregunta.carregarExplicacio(explicacio);
  seguent.hidden = false;
}

document.addEventListener("DOMContentLoaded", async () => {
  joc = new Game();

  await joc.carregarPreguntes(joc.categoria);
  pregunta = await joc.getPregunta();

  pregunta.carregarPregunta(enunciat, contenidorResposta);
});

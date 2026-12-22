class Game {
  constructor() {
    this.puntuacio = 0;
    const param = new URLSearchParams(window.location.search);
    this.nom = param.get("nom");
    this.categoria = param.get("categoria");
    this.dificultat = param.get("dificultat");

    this.preguntes = 0;
  }

  static PUNTUACIONS = {
    correcta: 100,
    incorrecta: -50,
    senseTemps: -75,
  };

  sumarPuntuacio(punts) {
    this.puntuacio = Math.max(0, this.puntuacio + punts);
  }
}

class Pregunta {
  constructor(object) {
    this.categoria = object.categoria;
    this.dificultat = object.dificultat;
    this.enunciat = object.enunciat;
    this.respostes = [...object.respostes];
    this.correcta = object.correcta;
    this.explicacio = object.explicacio;
  }

  checkResposta(resposta) {
    return this.correcta === resposta;
  }

  crearTarjeta() {
    const element = document.createElement("div");
    // TODO que puedan haber mas o menos preguntas.
    element.innerHTML = `
      <h1>${this.enunciat}</h1>
      <div class="respostaContainer">
        <label><input type="radio" name="resposta" value="0">${this.respostes[0]}</label>
        <label><input type="radio" name="resposta" value="1">${this.respostes[1]}</label>
        <label><input type="radio" name="resposta" value="2">${this.respostes[2]}</label>
        <label><input type="radio" name="resposta" value="3">${this.respostes[3]}</label>
      </div>
      `;
    return element;
  }
}

const joc = new Game();
const btnComençar = document.getElementById("btnComençar");

async function carregarPreguntes(categoria) {
  if (!categoria?.trim()) return;

  const url = "../asset/preguntes.json";

  const convertirPregunta = (object) => new Pregunta(object);

  try {
    const resposta = await fetch(url);

    if (!resposta.ok)
      throw new Error(`Error al carregar el json. ${resposta.status}`);

    const resultat = await resposta.json();

    return [
      ...resultat
        .filter((preg) => preg.categoria === categoria)
        .map(convertirPregunta),
    ];
  } catch (error) {
    console.log(error);
  }
  console.log(preguntes);
}

async function iniciarJoc() {
  btnComençar.style.display = "none";

  const preguntes = await carregarPreguntes("Videojocs");
  const contenidorPregunta = document.getElementById("contenidorPregunta");

  console.log(preguntes);
  contenidorPregunta.replaceChildren(preguntes[0].crearTarjeta());
}


btnComençar.addEventListener("click", iniciarJoc);

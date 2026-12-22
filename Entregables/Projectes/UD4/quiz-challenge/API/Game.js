import Pregunta from "./Pregunta.js";

export default class Game {
  constructor() {
    this.puntuacio = 0;
    const param = new URLSearchParams(window.location.search);
    this.nom = param.get("nom");
    this.categoria = param.get("categoria");
    this.dificultat = param.get("dificultat");

    this.preguntes = [];
    this.index = 0;
  }

  static PUNTUACIONS = {
    correcta: 100,
    incorrecta: -50,
    senseTemps: -75,
  };

  getPregunta = () => this.preguntes[this.index];

  calcularPuntuacio(ok) {
    const punts = ok ? PUNTUACIONS.correcta : PUNTUACIONS.incorrecta;
    this.puntuacio = Math.max(0, this.puntuacio + punts);
  }

  visualitzarPuntuacio() {
    const puntuacio = document.getElementById("puntuacio");
    puntuacio.textContent = this.puntuacio;
  }

  seguentPregunta() {
    if (++this.index >= this.preguntes.length) {
      contenidorPregunta.hidden = true;
      this.pararTemporitzadors();
      this.mostrarResultats();
    }
  }

  pararTemporitzadors() {}

  async carregarPreguntes(categoria) {
    if (!categoria?.trim()) return;

    const url = "../asset/preguntes.json";

    const convertirPregunta = (object) => new Pregunta(object);

    try {
      const resposta = await fetch(url);

      if (!resposta.ok)
        throw new Error(`Error al carregar el json. ${resposta.status}`);

      const resultat = await resposta.json();

      this.preguntes = [
        ...resultat
          .filter((preg) => preg.categoria === categoria)
          .map(convertirPregunta),
      ];
    } catch (error) {
      console.log(error);
    }
  }
}

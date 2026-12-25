// Moduls necesaris
import Pregunta from "./Pregunta.js";

export default class Game {
  constructor() {
    // Recuperem els paràmetres de la URL
    const param = new URLSearchParams(window.location.search);

    // Inicialitzem les propietats del joc
    this.puntuacio = 0;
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

  // Mètodes de la classe Game
  calcularPuntuacio(ok) {
    const punts = ok ? Game.PUNTUACIONS.correcta : Game.PUNTUACIONS.incorrecta;
    this.puntuacio = Math.max(0, this.puntuacio + punts);
  }

  visualitzarPuntuacio = (puntuacio) => puntuacio.textContent = this.puntuacio;

  getPregunta = () => this.preguntes[this.index];

  seguentPregunta() {
    if (++this.index >= this.preguntes.length) {
      contenidorPregunta.hidden = true;
      this.pararTemporitzadors();
      this.mostrarResultats();

      return;
    }
    return this.getPregunta();
  }

  pararTemporitzadors() { }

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
          .filter((preg) => preg.categoria === this.categoria && preg.dificultat === this.dificultat)
          .map(convertirPregunta),
      ];
    } catch (error) {
      console.log(error);
    }
  }
}

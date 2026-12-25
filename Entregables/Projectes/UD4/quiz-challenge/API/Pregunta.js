export default class Pregunta {
  constructor(object) {
    // Inicialitzem les propietats de la pregunta a partir de l'objecte rebut
    this.categoria = object.categoria;
    this.dificultat = object.dificultat;
    this.enunciat = object.enunciat;
    this.respostes = [...object.respostes];
    this.correcta = object.correcta;
    this.explicacio = object.explicacio;
  }

  // Metodes de la classe Pregunta
  checkResposta = (resposta) => this.correcta == resposta;

  carregarPregunta(enunciat, contenidor) {
    enunciat.textContent = this.enunciat;
    this.respostes.forEach((resposta, index) => {
      const label = document.createElement("label");
      label.innerHTML = `<input type="radio" name="resposta" value="${index}">${resposta}`;
      contenidor.append(label);
    });
  }

  // L'explicacio no es carrega fins que l'usuari ha seleccionat una resposta, per això es passa com a paràmetre l'element on s'ha de mostrar
  carregarExplicacio = (explicacio) => explicacio.textContent = this.explicacio;

  bloquetjarOpcions() {
    document
      .querySelectorAll("input[name=resposta]")
      .forEach((resposta) => (resposta.disabled = true));
  }

  coloretjarResposta(opcio, ok) {
    opcio.classList.toggle("correcte", ok);
    opcio.classList.toggle("error", !ok);

    // Si la resposta és incorrecta, marquem la correcta
    if (!ok) document.querySelectorAll("input[name=resposta]")[this.correcta].classList.add("correcte");
  }
}

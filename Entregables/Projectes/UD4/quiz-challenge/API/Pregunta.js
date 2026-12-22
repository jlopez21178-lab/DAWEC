export default class Pregunta {
  constructor(object) {
    this.categoria = object.categoria;
    this.dificultat = object.dificultat;
    this.enunciat = object.enunciat;
    this.respostes = [...object.respostes];
    this.correcta = object.correcta;
    this.explicacio = object.explicacio;
  }

  checkResposta = (resposta) => this.correcta == resposta;

  carregarPregunta(enunciat, contenidor) {
    enunciat.textContent = this.enunciat;
    this.respostes.forEach((resposta, index) => {
      const label = document.createElement("label");
      label.innerHTML = `<input type="radio" name="resposta" value="${index}">${resposta}`;
      contenidor.append(label);
    });
    explicacio.textContent = this.explicacio;
  }

  carregarExplicacio(explicacio) {
    explicacio.textContent = this.explicacio;
  }

  bloquetjarOpcions() {
    document
      .querySelectorAll("input[name=resposta]")
      .forEach((resposta) => (resposta.disabled = true));
  }

  coloretjarCorrecte() {
    document
      .querySelectorAll("input[name=resposta]")
      [this.correcta].classList.add("correcte");
  }

  coloretjarResposta(opcio, ok) {
    opcio.classList.toggle("correcte", ok);
    opcio.classList.toggle("error", !ok);

    if (!ok) this.coloretjarCorrecte();
  }
}

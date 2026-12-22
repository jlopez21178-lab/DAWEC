const form = document.querySelector("form");

function mostraCorrecte(input) {
  const formControl = input.parentNode;
  formControl.className = "form-control";
}

function mostraError(input, mensatge) {
  const formControl = input.parentNode;
  const small = formControl.querySelector("small");

  formControl.classList.add("error");
  small.textContent = `Error: ${mensatge}`;
}

function validNom(input) {
  const nom = input.value;

  if (!nom?.trim()) {
    mostraError(input, "Has d'omplir aquest camp.");
    return false;
  }

  if (nom.length < 3 || nom.length > 15) {
    mostrarError(
      input,
      "El nom d'usuari ha de contenir entre 3 i 15 caracters",
    );
    return false;
  }

  mostraCorrecte(input);
  return true;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (validNom(form.nom)) form.submit();
});

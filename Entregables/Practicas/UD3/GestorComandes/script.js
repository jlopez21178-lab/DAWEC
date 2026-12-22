// Pràctica UD03 - Gestor de comandes

// Construir en consola el nucli d’una aplicació de comandes.
// Ha d’estar separat en classes i funcions pures, i ha de poder exportar i importar l’estat en JSON.

// Model de dades
const textInicial = `[
  {
    "id":101,
    "client":"Aina",
    "estat":"pendent",
    "linies":[{"producte":"Teclat",
               "preu":39.95,
               "quantitat":2},
              {"producte":"Ratolí",
               "preu":24.5,
               "quantitat":1}]
  }, 
  {
    "id":102,
    "client":"Biel",
    "estat":"enviada",
    "linies":[{"producte":"Monitor",
              "preu":189.9,
              "quantitat":1}]
  }
]`;

// Requisits obligatoris (RO)
// ● Classe LiniaComanda amb producte, preu i quantitat; mètode subtotal().
// ● Classe Comanda amb id, client, estat i línies; mètodes total(), totalUnitats() i resum().
// ● Mètodes estàtics desDeObjecte per reconstruir totes les instàncies imbricades.
// ● Funció importarComandes(text): parse segur, validació i missatges d’error.
// ● afegirComanda, eliminarComanda i canviarEstat han de retornar arrays nous.
// ● Cerca per client, filtre per estat i ordenació per total sense mutar l’original.
// ● Informe amb facturació total, comanda més cara, nombre de comandes per estat i productes venuts.
// ● Exportació final amb JSON.stringify(..., null, 2).

// Fases (F)
// 1. Definiu i proveu LiniaComanda amb casos normals i incorrectes.
// 2. Definiu Comanda i comproveu els càlculs amb reduce.
// 3. Importeu el text inicial i reconstruïu instàncies.
// 4. Implementeu les operacions immutables una a una.
// 5. Genereu els informes amb map, filter, find, reduce i ordenació.
// 6. Exporteu, torneu a importar i verifiqueu que es conserven dades i comportament.

// Resultats de comprovació (RC)
// ● La comanda 101 suma 104,40 € i 3 unitats.
// ● La comanda 102 suma 189,90 € i és la més cara.
// ● La facturació total inicial és 294,30 €.
// ● L’array inicial no canvia després de canviar l’estat d’una comanda.
// ● Després d’exportar i importar, cada element torna a ser instanceof Comanda.

// Recorda: La tasca s'ha de lliurar en el termini previst.

// Ampliacions opcionals (AO)
// ● Aplicar un descompte percentual sense modificar les línies originals.
// ● Agrupar la facturació per client amb reduce.
// ● Evitar transicions d’estat il·lògiques: una comanda cancel·lada no pot passar a enviada.
// ● Crear un toJSON en Comanda per controlar exactament l’exportació.
// ● Implementar una funció clonarMitjançantJSON i explicar per què no és una còpia general segura.

// RO1
class LiniaComanda {
  constructor(producte, preu, quantitat) {
    this.isValid(producte, preu, quantitat);

    this.producte = producte;
    this.preu = preu;
    this.quantitat = quantitat;
  }

  isValid(producte, preu, quantitat) {
    if (!producte?.trim())
      throw new Error("El nom del producte no pot estar buit");
    if (preu < 0 || quantitat < 0)
      throw new RangeError("El preu/quantitat no poden ser negatius");
  }

  subtotal() {
    return this.preu * this.quantitat;
  }

  // RO3
  static desDeObjecte(objecte) {
    return new LiniaComanda(objecte.producte, objecte.preu, objecte.quantitat);
  }
}

// RO2
class Comanda {
  constructor(id, client, estat, linies) {
    this.isValid(id, client, estat);

    this.id = id;
    this.client = client;
    this.estat = estat;
    this.linies = linies;
  }

  isValid(id, client, estat) {
    if (id < 0 || !Number.isInteger(id))
      throw new RangeError("L'id ha de ser un nombre positiu enter");
    if (!client?.trim() || !estat?.trim())
      throw new Error("El client i/o l'estat no pot estar buits");
  }

  // AO1
  total(descompte = 100) {
    // se usa el metodo max porque si por error alguien introduce mas de 100% de descuento devolveria un resultado negativo
    return Math.max(
      this.linies.reduce((total, linia) => (total += linia.subtotal()), 0) *
        (descompte / 100),
      0,
    );
  }

  totalUnitats() {
    return this.linies.reduce((total, linia) => (total += linia.quantitat), 0);
  }

  resum() {
    return `Comanda: ${this.id} - ${this.estat}\nClient: ${this.client}\nQuantitat total: ${this.totalUnitats()}\nPreu total: ${this.total()}`;
  }

  // RO3
  static desDeObjecte(objecte) {
    return new Comanda(
      objecte.id,
      objecte.client,
      objecte.estat,
      objecte.linies.map((o) => LiniaComanda.desDeObjecte(o)),
    );
  }

  // AO4
  toJSON() {
    return {
      id: this.id,
      client: this.client,
      estat: this.estat,
      linies: this.linies,
    };
  }
}

// RO4
function importarComandes(text) {
  let comandes = null;

  try {
    comandes = JSON.parse(text);
    comandes = comandes.map((c) => Comanda.desDeObjecte(c));
  } catch (error) {
    console.error(error);
  }

  return comandes;
}

// RO8
function exportarComandes(comandes) {
  return JSON.stringify(comandes, null, 2);
}

// AO5
function clonarMitjançantJSON(llista) {
  return JSON.parse(JSON.stringify(llista)).map((object) =>
    Comanda.desDeObjecte(object),
  );
}

// RO5
function afegirComanda(llista, comanda) {
  return [llista, comanda];
}

function eliminarComanda(llista, comanda) {
  const index = cercarComanda(llista, comanda);

  let novaLlista = [];
  for (let i = 0; i < llista.length; i++)
    if (i != index) novaLlista.push(llista[i]);

  return novaLlista;
}

// AO3
const ordre = { pendent: 1, enviat: 2, completat: 3, eliminat: 100 };

function canviarEstat(llista, comanda, estat) {
  return llista.map((c) =>
    c.id == comanda.id && ordre[c.estat] < ordre[estat]
      ? new Comanda(c.id, c.client, estat, c.linies)
      : c,
  );
}

function cercarComanda(llista, comanda) {
  return llista.findIndex((list) => list.id == comanda.id);
}

// RO6
function cercarPerClient(llista, client) {
  return llista.find((c) => c.client == client);
}

function filtrePerEstat(llista, estat) {
  return llista.filter((c) => c.estat == estat);
}

function ordenacioPerTotal(llista) {
  const copia = llista.map((c) => Comanda.desDeObjecte(c));

  return copia.sort((a, b) => b.total() - a.total());
}

// RO7
function informe(llista) {
  console.log(
    `Facturacio total inicial: ${llista.reduce((total, c) => (total += c.total()), 0)}`,
  );

  console.log(`Comanda més cara:\n${ordenacioPerTotal(llista)[0].resum()}`);

  console.log(
    `Total unitats venudes: ${llista.reduce((total, c) => (total += c.totalUnitats()), 0)}`,
  );
  console.log(
    `Nombre de comandes per estat:
  Pendents: ${filtrePerEstat(llista, "pendent").length}
  Enviats: ${filtrePerEstat(llista, "enviada").length}
  Completats: ${filtrePerEstat(llista, "completat").length}
  Eliminats: ${filtrePerEstat(llista, "eliminat").length}
  `,
  );
}

// AO2
function facturacioPerClient(llista, client) {
  return llista.reduce(
    (tot, c) => (c.client == client ? (tot += c.total()) : tot),
    0,
  );
}

// F1
const linia = new LiniaComanda("Teclat", 10.99, 3);

// F2
let comanda = new Comanda(1, "Aina", "pendent", linia);

// F3
let lista = importarComandes(textInicial);
// console.log(lista);

// F4
// console.log(`Array ordenat:`, ordenacioPerTotal(lista));

// RC1 - RC2 - R3
console.log("RC1-RC2-RC3");
informe(lista);

// // RC4
// console.log("RC4")
// console.log("");
// console.log("Abans de cambiar l'estat - llista original:");
// console.log(lista.map((c) => console.log(c.resum())));

// const nouEstat = canviarEstat(lista, lista[0], "eliminada");

// console.log("");
// console.log("Despres de moficiar l'estat - llista original");
// console.log(lista.map((c) => console.log(c.resum())));

// console.log("");
// console.log("Despres de moficiar l'estat - llista nova");
// console.log(nouEstat.map((c) => console.log(c.resum())));

// RO5
console.log("RC5");
console.log(
  `Es comanda abans de l'import-export: ${lista.every((c) => c instanceof Comanda)}`,
);

const exportat = exportarComandes(lista);
const importat = importarComandes(exportat);

console.log(
  `Es comanda despres de l'import-export: ${importat.every((c) => c instanceof Comanda)}`,
);

// AO3
console.log("AO3");
console.log(lista.map((c) => `${c.id} - ${c.estat}`));
lista = canviarEstat(lista, lista[0], "eliminat");
console.log(lista.map((c) => `${c.id} - ${c.estat}`));
lista = canviarEstat(lista, lista[0], "enviat");
console.log(lista.map((c) => `${c.id} - ${c.estat}`));

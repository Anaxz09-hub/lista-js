let valores = [
    "Maçã",
    "Banana",
    "Uva",
    "Morango",
    "Abacaxi",
    "Laranja",
    "Melancia",
    "Manga",
    "Pera",
    "Limão"
];

let lista = document.getElementById("lista");

valores.forEach(function(valor, indice) {

    let item = document.createElement("li");

    item.textContent = valor;

    if (indice % 2 == 0) {
        item.style.backgroundColor = "lightblue";
    } else {
        item.style.backgroundColor = "lightgray";
    }

    item.style.padding = "10px";

    lista.appendChild(item);

});
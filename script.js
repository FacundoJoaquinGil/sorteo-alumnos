var alumnos = [
    "",
    "Ávila, Marcelo Antonio",
    "Alvarado, Micaela Belén",
    "Bazán, Daiana Agostina",
    "Busto, Marianella Janet",
    "Cejas, Lautaro Tomas",
    "Diaz, Enzo Luis Omar",
    "Gómez, Maria Emilia",
    "Gómez Villalobo, Sergio",
    "González, Jesus Valentin",
    "González Nuñez, Gerardo R.",
    "Herrera, Ariel Benjamín",
    "Leal, Tobías Alejo",
    "Márquez, Esmeralda Nataly",
    "Molina, Lautaro Saul",
    "Morales, Leandro",
    "Orosco, Lucas Daniel",
    "Osores Vergara, Franco Fabian",
    "Rivero Arce, Denisse",
    "Rodríguez, Nicolas Alejandro",
    "Santillán, Walter Hernan",
    "Vega, Juan Jose",
    "Zapata, Gabriela Alejandra"
];

function sortear() {
    const numero = document.getElementById("numero");
    const nombre = document.getElementById("nombre");
    const loading = document.getElementById("loading");
    const placeholder = document.getElementById("placeholder");

    loading.style.display = "block";
    placeholder.style.display = "none";

    numero.style.display = "none";
    nombre.style.display = "none";

    let contador = 0;

    const intervalo = setInterval(() => {
        numero.textContent = Math.floor(Math.random() * 22) + 1;
        numero.style.display = "block";
        contador++;
    }, 100);

    setTimeout(() => {
        clearInterval(intervalo);

        loading.style.display = "none";

        const numFinal = Math.floor(Math.random() * 22) + 1;
        var alumnoFinal = alumnos[numFinal]

        numero.textContent = numFinal;
        nombre.textContent = alumnoFinal;

        document.getElementById("lbl-numero").style.display = "block";
        document.getElementById("lbl-nombre").style.display = "block";

        nombre.style.display = "block";
    }, 2000);
}
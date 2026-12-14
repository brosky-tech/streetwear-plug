console.log("Hello JS !");
const bouton = document.querySelector("#btn-marques");
const texte = document.querySelector("#texte-marques");

if (bouton) {
    bouton.addEventListener("click", function () {
        texte.classList.toggle("is-open");
        if (texte.classList.contains("is-open")) {
            bouton.textContent = "Masquer";
        } else {
            bouton.textContent = "Afficher";
        }
    });
}


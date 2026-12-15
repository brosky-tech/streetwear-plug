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
async function chargerProduits() {
    const response = await fetch("data/produits.json");
    const produits = await response.json();

    console.log(produits[0].nom) ;
    produits.forEach(produit => console.log(produit.categorie));
    }

chargerProduits();


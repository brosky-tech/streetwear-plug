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
const grille = document.querySelector(".grille");

async function chargerProduits() {
    const response = await fetch("data/produits.json");
    const produits = await response.json();

    produits.forEach((produit) => {
        let photos = `<img src="${produit.image}" alt="${produit.nom}" />`;
        let pastilles = "";

        if (produit.couleurs) {
            photos = "";
            produit.couleurs.forEach((couleur) => {
            let ouvert = "";
            if (couleur.image === produit.image) {
                ouvert = "is-open";
            }
           photos += `<img class="photo ${produit.id} ${couleur.nom} ${ouvert}" src="${couleur.image}" alt="${produit.nom} ${couleur.nom}" />`;
                pastilles += `<button class="pastille ${produit.id} ${couleur.nom} ${ouvert}"></button>`;
            });
        }

        grille.innerHTML += `
            <article>
                ${photos}
                <h3>${produit.nom}</h3>
                <p>Prix : ${produit.prix}€</p>
                <div class="pastilles">${pastilles}</div>
                <button>Ajouter au panier</button>
            </article>`;
    });

    produits.forEach((produit) => {
        if (produit.couleurs) {
            produit.couleurs.forEach((couleur) => {
                const pastille = document.querySelector(`.pastille.${produit.id}.${couleur.nom}`);
                pastille.addEventListener("click", () => {
                    document.querySelectorAll(`.${produit.id}`).forEach((element) => {
                        element.classList.remove("is-open");
                    });
                    document.querySelector(`.photo.${produit.id}.${couleur.nom}`).classList.add("is-open");
                    pastille.classList.add("is-open");
                });
            });
        }
    });
}
if (grille) {
    chargerProduits();
}
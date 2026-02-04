// Récupération des pièces depuis le fichier JSON
const reponse = await fetch("pieces-autos.json");
console.log(reponse);
const pieces = await reponse.json();

// La variable article contient l'élément 0 du tableau JSON

const boutonTrier = document.querySelector(".btn-trier");
boutonTrier.addEventListener("click", function () {

    const piecesOrdonnees = pieces;

    piecesOrdonnees.sort(function (a, b) {
        return a.prix - b.prix;
    });

    document.querySelector(".fiches").innerHTML = '';
    genererPieces(piecesOrdonnees);
    
});

const boutonFiltrer = document.querySelector(".btn-filtrer");
boutonFiltrer.addEventListener("click", function () {

    const piecesFiltrees = pieces.filter(function (piece) {
        return piece.prix <= 35;
    });

    document.querySelector(".fiches").innerHTML = '';
    genererPieces(piecesFiltrees);
    
    console.log(piecesFiltrees);

});

const boutonDescription = document.querySelector(".btn-description");
boutonDescription.addEventListener("click", function () {

    const piecesAvecDescription = pieces.filter(function (piece) {
        return piece.description !== null;
    });

    console.log(piecesAvecDescription);

});

const boutonEffacer = document.querySelector(".btn-effacer");
boutonEffacer.addEventListener("click", function () {

    document.querySelector(".fiches").innerHTML = '';

});

function genererPieces(pieces) {

    for (let i = 0; i < pieces.length; i++) {

        const article = pieces[i];

        const pieceElement = document.createElement("article");

        // Création de l'élément img avec son chemin src // Il manque le alt
        const imageElement = document.createElement("img");
        imageElement.src = article.image;

        // Création de l'élément p avec son texte
        const nomElement = document.createElement("h2");
        nomElement.innerText = article.nom;

        const prixElement = document.createElement("p");
        // `` = Concaténation d'un texte et d'une variable
        // ? = Opérateur ternaire, permet de vérifier une condition pour afficher quelque chose en fontion du résultat
        prixElement.innerText = `Prix: ${article.prix} € (${article.prix < 35 ? "€" : "€€€"})`;

        const categorieElement = document.createElement("p");
        // ?? = Opérateur nullish, permet de remplacer une variable null ou indéfinie par un texte de remplacement
        categorieElement.innerText = article.categorie ?? "(aucune catégorie)";

        const descriptionElement = document.createElement("p");
        descriptionElement.innerText = article.description ?? "Pas de discription pour le moment";

        const disponibiliteElement = document.createElement("p");
        disponibiliteElement.innerText = `${article.disponibilite = true ? "Disponible" : "Non disponible}"}`;

        const sectionFiches = document.querySelector(".fiches"); // On va chercher la balise .fiches dans le code HTML

        sectionFiches.appendChild(pieceElement);

        // Ajout des balises créées dans la balise .fiches
        pieceElement.appendChild(imageElement);
        pieceElement.appendChild(nomElement);
        pieceElement.appendChild(prixElement);
        pieceElement.appendChild(categorieElement);
        pieceElement.appendChild(descriptionElement);
        pieceElement.appendChild(disponibiliteElement);

    }
};

genererPieces(pieces);


var range = document.querySelector('.range'); // Ecoute la valeur de range
document.querySelector(".range-number").innerHTML = range.value; // Permet l'affichage au premier chargement
range.addEventListener('input', function() {

    document.querySelector(".range-number").innerHTML = '';
    document.querySelector(".range-number").innerHTML = range.value;

    const piecesAvecRange = pieces.filter(function (piece) {

        return piece.prix <= range.value;

    });

    document.querySelector(".fiches").innerHTML = '';
    genererPieces(piecesAvecRange);
    

});

/*const rangePrix = document.querySelector(".range");
const copieRange = range.value;

range.addEventListener("input", function () {

    const prixAvecRange = pieces.filter(function (piece) {

        return piece.prix <= copieRange;

    });

    

    document.querySelector(".range-number").innerHTML = '';
    console.log(prixAvecRange);
    genererPieces(prixAvecRange);

});*/
const { createElement } = require("react");

//Recuperer les elements depuis le fichier JSON
const reponse = await fetch("pieces-autos.json");
const pieces = await reponse.json();
// Creation des element;

for (let i = 0; i < pieces.length; i++) {
    const article = pieces[i];  // creation de article pour les pieces automobile

    // recuperation de l'element qui va qui va contenir les pieces
    const sectionFich = document.querySelector(".fiches");
    const pieceElement = document.createElement("article")

    const imageElement = document.createElement("img");

    // on accede a la l'indice i de la liste de pieces pour configurer la source de l'image
    imageElement.src = article.image;

    const nomElement = document.createElement("h2");
    nomElement.innerText = article.nom;
    const prixElement = document.createElement("p");
    prixElement.innerText = `Prix : ${article.prix}€(${article.prix < 35 ? "€" : "€€€"})`;
    // ajouter le prix dans le DOM
    document.body.appendChild(prixElement);
    const categorieElement = document.createElement("p");

    // Si la categorie n'est pas renseignée, afficher "aucune catégorie"
    categorieElement.innerText = article.categorie ?? "aucune catégorie";
    const descriptionElement = document.createElement("p");

    descriptionElement.innerText = article.description ?? "Aucune description pour le moment";

    const disponibiliteElement = document.createElement("p");
    disponibiliteElement.innerText = ` ${article.disponibilite ? "En stock" : "Rupture de stock"}`;


    // Ajouter les elements dans la section des fiches au DOM
    sectionFich.appendChild(pieceElement)
    pieceElement.appendChild(imageElement);
    pieceElement.appendChild(nomElement);
    pieceElement.appendChild(prixElement);
    pieceElement.appendChild(categorieElement);

    pieceElement.appendChild(disponibiliteElement)
    pieceElement.appendChild(descriptionElement)
}
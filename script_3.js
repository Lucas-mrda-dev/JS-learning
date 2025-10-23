let nombreEtages = Number(prompt("De quel nombre veux-tu calculer la factorielle ?"));

for (let etage = 1; etage <= nombreEtages; etage++) {
    let ligne = ""; 

for (let i = 0; i < nombreEtages - etage; i++) {
    ligne += " ";
}

for (let i = 0; i < etage; i++) {
    ligne += "#";
}

    console.log(ligne);
}
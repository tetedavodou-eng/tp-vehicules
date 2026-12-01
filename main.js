// Lancer ce fichier dans le terminal : node main.js



console.log('==== Garage de Lyon et de rhone ====');

import { vehicules } from "./vehicules.js";

console.log(vehicules);

const premiereVoiture =vehicules[0];
console.log("1.1" ,` ${premiereVoiture.marque} ${premiereVoiture.modele} (${premiereVoiture.annee}).(${premiereVoiture.prix}€)`);
const etat = premiereVoiture.disponible ? "disponible" : "vendu";
console.log("1.2" , etat);
console.log("1.3" , vehicules[6].annee >= 2020 && "recent" );

console.log("1.4" , premiereVoiture.entretien?.garage ??  "aucun entretien " );


console.log(vehicules[1].entretien?.garage ?? "aucun entretien");

console.log(vehicules[4].km  ?? "Non concerné");

 const decrirevehicule = (vehicules) => `${vehicules.marque} ${vehicules.modele} (${vehicules.annee})`;
 console.log(decrirevehicule(premiereVoiture));

 const estabordable = (vehicules) => vehicules.prix < 15000;
 console.log(estabordable(premiereVoiture));
 console.log(estabordable(vehicules[2]));

 const appliquerRemise = (prix,pourcentage = 10) => prix * (1 - pourcentage / 100);
 console.log(appliquerRemise(6900));
 console.log(appliquerRemise(6900 ,20));


 const creerVehicule = (type, marque, modele) => ({ type, marque, modele , disponible: true });
 console.log(creerVehicule("moto", "Kawasaki", "Z650"));

 const pourchaque = (liste,action) => {
  for (const element of liste) {
    action(element);
  }
}

const appliquerSi =( liste ,test , action) => {
    for (const element of liste) {
        if (test(element)) {
            action(element);
        }
    }  
}
appliquerSi(vehicules, estabordable, (vehicules) => console.log(decrirevehicule(vehicules)));


const { marque, modele,  prix } = vehicules[2];
console.log(marque, modele, prix);



const etiquette = ({type, marque, modele}) => `${type} ${marque} ${modele} `;
console.log(etiquette(vehicules[2]));

const [v1, v2,...autres] = vehicules;
console.log(v1.modele, v2.modele, autres.length);


const vendu = {...v1, disponible: false};
console.log(vendu.disponible, v1.disponible);



  
// ===== Partie 1 · Afficher un véhicule =====


// ===== Partie 2 · Fonctions =====


// ===== Partie 3 · Destructuring, spread et immutabilité =====


// ===== Partie 4 · Interroger la collection =====


// ===== Partie 5 · Modules =====
// (créez utils.js, puis importez ici)


// ===== Bonus =====

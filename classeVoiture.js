// Message de début
console.log("=== Ici commence ma classe Voiture ===");

// Définition de la classe Voiture
class Voiture {
  // Constructeur qui entamer toutes les propriétés de la voiture
  constructor(roue, volant, pedale, boiteVitesse, couleur, nombrePorte, nombreSiege) {
    this.roue = roue;           // Propriété : nombre de roues
    this.volant = volant;       // Propriété : type de volant
    this.pedale = pedale;       // Propriété : nombre de pédales
    this.boiteVitesse = boiteVitesse; // Propriété : type de boîte de vitesse
    this.couleur = couleur;     // Propriété : couleur de la voiture
    this.nombrePorte = nombrePorte;   // Propriété : nombre de portes
    this.nombreSiege = nombreSiege;   // Propriété : nombre de sièges
  }

  // Méthode : faire démarrer la voiture
  demarrer() {
    console.log("La voiture démarre 🚗");
  }

  // Méthode : activer le klaxon
  klaxonner() {
    console.log("vrum Vrum ! 🔔");
  }

  // Méthode : allumer les feux avant et arrière
  allumerFeux() {
    console.log("Les feux sont allumés 💡");
  }

  // Méthode : actionner les essuie-glaces
  essuyerGlace() {
    console.log("Les essuie-glaces fonctionnent 🌧️");
  }
}

// Création d'une instance de la classe Voiture avec des paramètres
const maVoiture = new Voiture("4 roues", "volant", "3 pédales", "manuelle", "rouge", 4, 5);

// Appels des méthodes de la voiture
maVoiture.demarrer();      // La voiture démarre
maVoiture.klaxonner();     // Active le klaxon
maVoiture.allumerFeux();   // Allume les feux
maVoiture.essuyerGlace();  // Active les essuie-glaces

console.log("Ma voiture a " + maVoiture.nombrePorte + " portes.");

console.log("Ma voiture a " + maVoiture.nombreSiege + " sièges.");

let voiture2 = new Voiture(4, 3,"automatique", "bleue", 2, 4);

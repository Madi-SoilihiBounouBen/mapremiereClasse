/**
 * J'apprends à créer des classes JavaScript
 */

/**
 * Comment déclarer une classe ?
 * Pour déclarer 
 * 1. je commence par le mot-clé classe.
 * 2. je donne un nom à la classe. Le nom de la classe doit commencer par une lettre majuscule.
 * 3. Je définis les propriétés et les méthodes de la classe
 */

console.log("=== Ici commence ma classe ===")
// Ma classe Personne
class Personne{
    /**
     * Propriétés de la classe Personne
     * Je définis le constructeur de la classe Personne
     * Le proprété d'une personne sont :
     * - nom*
     * - village
     * - année de naissance
    */
    constructor(nomPersonne, villagePersonne, anneeNaissance){
        this.nom = nomPersonne;
        this.village = villagePersonne;
        this.annee = anneeNaissance;
    }

    // Méthodes
    bienvenue(){
    alert("Bienvenue " + this.nom);
    
}

    calculAge(){
            let anneeCourante = new Date().getFullYear();
            return anneeCourante - this.annee;
        }
}   


// J'utilise la classe Personne pour créer une instance (exemplaire) de Personne. Notre personne s'apppelle Ali. Il habite à Combani. Il est née en 1999.
let personne1 = new Personne("Ali", "Combani", 1999);

personne1.bienvenue();
console.log("Personne2 :", personne1);
console.log("Personne1 :", personne1.calculAge());

let personne2 = new Personne ("Fatima", "Chiconi", 2014);
console.log("Personne2 :", personne2);
console.log("Persone2 :", personne2.calculAge());
alert("Vous avez " + personne2.calculAge() + " ans");

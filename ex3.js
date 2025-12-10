
const notes = [12, 8, 15, 17, 9, 14, 19];
function moyenne(tableau) {
        const somme = tableau.reduce(function(accumulateur, valeurActuelle) {
        return accumulateur + valeurActuelle;}, 0);
    return somme / tableau.length; }

const notesValides = notes.filter(function(note) {
    return note >= 10; });

const afficher = (listeNotes) => {
    const moyenneCalculee = moyenne(listeNotes);
    
    console.log(listeNotes);
    console.log(moyenneCalculee);
};
afficher(notesValides);

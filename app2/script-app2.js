const tache = {
    id: 1,
    titre: "Maquette",
    statut: "todo",
    joursRestants: 0,
}
console.log(tache.titre);

const couleurs = ["rouge", "vert", "bleu"];
console.log(couleurs[1]);
couleurs.push("jaune");
console.log(couleurs);
couleurs.pop();
console.log(couleurs.length);
console.log(couleurs.includes("vert"));

const titre = document.querySelector("h1");
console.log(titre);
titre.classList.add("titre-principal");
titre.setAttribute("data-titre", "true");
titre.style.color = "red";

const titre2 = document.getElementById("titre2");
const titre3 = document.getElementsByClassName("titre3");

const li = document.createElement("li");
li.textContent = "Nouvelle tâche";
liste.appendChild(li);
li.remove();
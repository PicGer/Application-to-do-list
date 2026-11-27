// Données de départ

const tachesDeDepart = [                                                         /* Les crochets représentent le tableau */
    {id: 1, titre : "Maquette", statut: "done", joursRestants: 0},      /* Les accolades représentent les fichiers à l'intérieur du tableau */
    {id: 2, titre : "API", statut: "doing", joursRestants: -2},         /* Les accolades représentent les fichiers à l'intérieur du tableau */
    {id: 3, titre : "Tests", statut: "todo", joursRestants: 5},         /* Les accolades représentent les fichiers à l'intérieur du tableau */
    {id: 4, titre : "Déploiement", statut: "todo", joursRestants: 1},   /* Les accolades représentent les fichiers à l'intérieur du tableau */ 
];
 
const tachesSauvegardees = localStorage.getItem("mesTaches");           /* Recherche les tâches déjà enregistrées dans le navigateur.*/

let tache = tachesSauvegardees                                          /* Utilise les tâches sauvegardées si elles existent.*/
    ? JSON.parse(tachesSauvegardees)
    : tachesDeDepart;                                                   /* Sinon, utilise les quatre tâches de départ.*/

let prochainId = Math.max(                                              /* Cherche le plus grand identifiant déjà utilisé. */
    0,
    ...tache.map((element) => element.id)
) + 1;                                                                  /* puis ajoute 1 pour préparer celui de la prochaine tâche.*/

function sauvegarderTaches() {                                          /* Enregistre le tableau dans le navigateur.*/
    localStorage.setItem("mesTaches", JSON.stringify(tache));
}
// Séléction des éléments 

const list = document.querySelector("#liste-taches");                   /* Cherche le formulaire dont l'id est "liste-tache". */
const compteur = document.querySelector("#compteur-taches");            /* Cherche le formulaire dont l'id est "compteur-taches". */
const formulaire = document.querySelector("#todo-form");                /* Cherche le formulaire dont l'id est "todo-form". */
const input = document.querySelector("#todo-input");                    /* Cherche le formulaire dont l'id est "todo-input". */

// Création d'une liste pour une tâche

function creerElementTache(tache) {                                     /* Créer une tâche avec ses propriétés et construit une ligne HTML pour elle. */
    const li = document.createElement("li");                            /* Créer un élément vide. */

    li.dataset.id = tache.id;                                           /* Associe la tâche à la ligne avec data-id. */
    
    if(tache.statut === "done") {                                       /* Vérifie si le statut de la tâche est "done". */
        li.classList.add("tache-terminee");
    } else if(tache.joursRestants < 0) {                                /* Sinon, vérifie si la tâche est en retard. */
        li.classList.add("tache-en-retard");                            /* Ajoute la class CSS qui colore le texte en rouge. */
    }                                                                                                                                                


// Création et fonction du bouton tâches

    const boutonTache = document.createElement("button");                   /* Créer un bouton qui contiendra le texte de la tâche. */
    boutonTache.type = "button";                                            /* Précise que c'est un bouton simple. */
    boutonTache.classList.add("texte-tache");                               /* Ajoute la classe utilisée par le CSS et par JS. */

    boutonTache.textContent =                                               /* Affiche les informations de cette tâche dans le bouton. */
            `${tache.titre} - ${tache.statut} - ${tache.joursRestants} jours restants`;

    boutonTache.setAttribute(
        "aria-pressed",                                                     /* Indique si la tâche est terminée. */
        String(tache.statut === "done")                                     /* String transforme true ou false en texte. */
    );

    const boutonSupprimer = document.createElement("button");               /* Créer un bouton qui supprimera la tâche. */
    boutonSupprimer.type = "button";                                        /* Précise que c'est un bouton simple. */
    boutonSupprimer.classList.add("bouton-supprimer");                      /* Ajoute la classe utilisée par le CSS et par JS. */

    boutonSupprimer.textContent = "Supprimer";                              /* Ecrire supprimer sur le bouton. */

    boutonSupprimer.setAttribute(
        "aria-label",                                                       /* Précise le nom de la tâche. */
        `Supprimer la tâche ${tache.titre}`                                 /* Affiche supprimer la tâche. */
    );
    li.appendChild(boutonTache);                                            /* Place le bouton contenant le texte dans la ligne "li". */
    li.appendChild(boutonSupprimer);                                        /* Place le bouton Supprimer dans la même ligne "li". */

    return li;                                                              /* Retourne le résultat à l'endroit qui a appelé la fonction. */
}
                                                             
// Mettre à jour le compteur

function mettreAJourCompteur() {                                        /* Déclare une fonction qui met à jours les tâches non terminées. */
    const tacheRestantes = tache.filter((tache) => {                    /* Parcourt les tâches et garde celles qui correspondent. */
    return tache.statut !== "done";                                     /* Retourne la tâche si son statut est différent de "done". */
});
    const nombre = tacheRestantes.length;                               /* .length donne le nombre de tâches restantes. */
    if (nombre <= 1) {                                                  /* Vérifie s'il reste zéro ou une tâche. */
        compteur.textContent = `${nombre} tâche restante`;              /* Affiche le texte au singulier: X tâche. */
    }else {                                                             /* Sinon il reste au moins 2 tâches. */
        compteur.textContent = `${nombre} tâches restantes`;            /* Affiche le texte au pluriel: X tâches. */                                               
    }
}
// Afficher toutes les tâches

function afficherTaches() {                                             /* Déclare une fonction qui construit la liste des tâches. */
    list.textContent = "";
                                                                        /* Vide l'affichage actuel pour éviter les doublons. Le tableau JS reste intact*/
    tache.forEach((tache) => {                                          /* Parcours les tâches une par une. */
        const ligne = creerElementTache(tache);                         /* Créer une ligne HTML pour la tâche actuelle. */
        list.appendChild(ligne);                                        /* Ajoute cette ligne dans la liste visible. */
    });
    mettreAJourCompteur();                                              /* Recalcule le nombre de tâches restantes. */
}

// Ajouter une tâche 

formulaire.addEventListener("submit", (event) => {                      /* Surveille l'envoi du Formulaire. */
    event.preventDefault();                                             /* Empêche le navigateur de recharger la page. */

    const titre = input.value.trim();                                   /* Récupère le texte saisi. Trim() retire les espaces au début et à la fin. */
    if (titre === "") {                                                 /* Vérifie si le champ est vide après le nettoyage. */
        input.value = "";                                               /*Vide le champs s'il ne contient que des espaces. */
        input.focus();                                                  /* Replace le curseur dans le champ. */
        return;                                                         /* Arrête la fonction sans ajouter de tâche. */
    }
    const nouvelleTache = {
        id: prochainId, titre: titre, statut: "todo", joursRestants: 0  /* Créer un objet "Nouvelle tâche" avec ses propriétés. */
    };
    
prochainId += 1;                                                        /* Augmente le numéro pour la prochaine tâche. */
tache.push(nouvelleTache);                                              /* Ajoute la nouvelle tâche à la fin du tableau. */
sauvegarderTaches();                                                    /* Enregistre le tableau dans le navigateur. */
afficherTaches();                                                       /* Actualise la liste et le compteur. */
input.value = "";                                                       /* Vide le champs après l'ajout. */
input.focus();                                                          /* Replace le curseur dans le champs. */
});

// Terminer ou supprimer une tâche

list.addEventListener("click", (event) => {                             /* Surveille les clicks dans toute la liste. */
    const li = event.target.closest("li");                              /* Recherche la ligne <li> la plus proche de l'élément clické. */
    if(!li) {
        return;                                                         /* Arrête la fonction si le click ne concerne aucune ligne. */
    }
    const id = Number(li.dataset.id);                                   /* Récupère l'identifiant et transforme le en nombre. */
    if (event.target.classList.contains("bouton-supprimer")) {          /* Vérifie si l'on a clické sur le bouton supprimer. */
        tache = tache.filter((tache) => {                              /* Garde toutes les taches sauf celle avec cet id. */
            return tache.id !== id;                                     /* Retourne le résultat. */
        }); 
    } else if (event.target.classList.contains("texte-tache")) {      /* Vérifie si on a clické sur le texte d'une tâche. */      
        tache = tache.map((tache) => {                                  /* Parcours les tâches et créer un nouveau tableau. */
            if (tache.id === id) {                                      /* Vérifie si c'est la tâche "id" qui a été cliquée. */
                const nouveauStatut =                                   /* Si la tâche est terminée on lui donne un nouveau statut. */
                    tache.statut === "done" ? "todo" : "done";          /* Statut fait ou à faire. */
                return {
                    ...tache,                                           /* Copie la tâche et remplace seulement son statut. */
                    statut: nouveauStatut
            };
        }
            return tache;                                               /* Les autres tâches restent inchangées. */
        });
    } else {
        return;                                                         /* Ne fait rien si le click ne concerne aucun de ces 2 boutons. */
    }
    sauvegarderTaches();                                                /* Enregistre le changement. */
    afficherTaches();                                                   /* Actualise la liste des tâches et le compteur. */
});

// Premier affichage au chargement

afficherTaches();                                                       /* Affiche les tâches lorsque la page s'ouvre. */

























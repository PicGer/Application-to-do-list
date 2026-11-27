// Récupération des éléments du HTML

const newTaskInput = document.getElementById("new-task");     // Champ de saisie.
const addTaskButton = document.getElementById("add-task");    // Bouton Ajouter.
const taskList = document.getElementById("task-list");        // Liste des tâches.


// Ajouter une tâche au clic sur le bouton

addTaskButton.addEventListener("click", function () {

    const taskText = newTaskInput.value.trim();              // Récupère le texte sans les espaces au début et à la fin.

    if (taskText === "") {                                   // Vérifie si le texte est vide.
        newTaskInput.value = "";                             // Vide le champ s'il ne contient que des espaces.
        newTaskInput.focus();                                // Replace le curseur dans le champ.
        return;                                              // Arrête la fonction sans ajouter de tâche.
    }

    const taskItem = document.createElement("li");           // Crée une ligne de liste.
    const taskCheckbox = document.createElement("input");    // Crée un élément input.
    const taskLabel = document.createElement("label");       // Crée un label pour le texte.

    taskCheckbox.type = "checkbox";                          // Transforme l'input en case à cocher.
    taskLabel.textContent = taskText;                        // Place le texte saisi dans le label.
    taskLabel.classList.add("task-title");                   // Ajoute la classe prévue dans ton CSS.

    taskLabel.prepend(taskCheckbox);                         // Place la case au début du label.
    taskItem.appendChild(taskLabel);                         // Place le label dans la ligne.
    taskList.appendChild(taskItem);                          // Ajoute la ligne à la liste visible.

    newTaskInput.value = "";                                 // Vide le champ après l'ajout.
    newTaskInput.focus();                                    // Replace le curseur dans le champ.
});


// Marquer une tâche comme terminée

taskList.addEventListener("change", function (event) {

    if (event.target.type === "checkbox") {                  // Vérifie que l'élément modifié est une case à cocher.

        const taskItem = event.target.closest("li");          // Retrouve la ligne de la tâche.

        if (taskItem) {                                      // Vérifie que la ligne existe.

            taskItem.classList.toggle(
                "completed",
                event.target.checked
            );                                               // Ajoute la classe si la case est cochée et la retire sinon.
        }
    }
});


// Tableau d'exemples affiché dans la console

let tasks = [
    "Faire les courses",
    "Nettoyer la maison",
    "Rendre visite à un ami",
    "Etudier mes cours"
];

for (let i = 0; i < tasks.length; i++) {
    console.log(`Tâche n°${i + 1} : ${tasks[i]}`);            // Affiche chaque tâche dans la console.
}
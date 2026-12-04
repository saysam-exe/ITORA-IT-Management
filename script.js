const clientForm = document.querySelector("#clientForm");
const clientTable = document.querySelector("#clientTable");
const rechercheClient = document.querySelector("#rechercheClient");
const filtreTypeClient = document.querySelector("#filtreTypeClient");
const equipmentClient = document.querySelector("#equipmentClient");
const rechercheClientEquipement = document.querySelector("#rechercheClientEquipement");
const resultatsClientsEquipement = document.querySelector("#resultatsClientsEquipement");
const equipmentForm = document.querySelector("#equipmentForm");
const rechercheEquipement = document.querySelector("#rechercheEquipement");
const incidentForm = document.querySelector("#incidentForm");
const incidentClient = document.querySelector("#incidentClient");
const incidentEquipment = document.querySelector("#incidentEquipment");
const incidentTable = document.querySelector("#incidentTable");
// Fenêtre de modification ITORA
const modalModification = document.querySelector("#modalModification");
const modalTitre = document.querySelector("#modalTitre");
const formulaireModification = document.querySelector("#formulaireModification");
const champsModification = document.querySelector("#champsModification");
const fermerModal = document.querySelector("#fermerModal");
const annulerModification = document.querySelector("#annulerModification");
// Gestion des interventions
const interventionForm = document.getElementById("interventionForm");
const interventionClient = document.getElementById("interventionClient");
const interventionEquipment = document.getElementById("interventionEquipment");
const interventionDate = document.getElementById("interventionDate");
const interventionResult = document.getElementById("interventionResult");
const interventionTable = document.getElementById("interventionTable");
// Récupérer les clients enregistrés
let clients = JSON.parse(localStorage.getItem("clients")) || [];
let equipements = JSON.parse(localStorage.getItem("equipements")) || [];
let incidents = JSON.parse(localStorage.getItem("incidents")) || [];
let interventions = JSON.parse(localStorage.getItem("interventions")) || [];

// Ouvrir la fenêtre de modification
function ouvrirModal(titre, champs) {
    modalTitre.textContent = titre;
    champsModification.innerHTML = champs;
    modalModification.style.display = "flex";
}

// Fermer la fenêtre
function fermerFenetreModal() {
    modalModification.style.display = "none";
    formulaireModification.reset();
    champsModification.innerHTML = "";
}

// Boutons de fermeture
fermerModal.addEventListener("click", fermerFenetreModal);
annulerModification.addEventListener("click", fermerFenetreModal);

// Recherche de clients pour les équipements
function afficherResultatsClientsEquipement() {

    const recherche = rechercheClientEquipement.value.toLowerCase().trim();

    resultatsClientsEquipement.innerHTML = "";

    const clientsFiltres = clients.filter(client =>
        client.nom.toLowerCase().includes(recherche)
    );

    clientsFiltres.forEach(client => {

        const option = document.createElement("div");

        option.textContent = client.nom;
        option.classList.add("resultat-client");

        option.addEventListener("click", function() {

            equipmentClient.value = client.nom;
            rechercheClientEquipement.value = client.nom;
            resultatsClientsEquipement.innerHTML = "";

        });

        resultatsClientsEquipement.appendChild(option);

    });
}

// Quand on écrit dans la recherche
rechercheClientEquipement.addEventListener("input", function() {
    equipmentClient.value = "";
    afficherResultatsClientsEquipement();
});

// Quand on clique dans le champ
rechercheClientEquipement.addEventListener("focus", afficherResultatsClientsEquipement);

// Fonction pour charger les clients dans la liste déroulante

function chargerClients() {

    // Liste des clients pour les incidents
    incidentClient.innerHTML = '<option value="">Choisir un client</option>';

    clients.forEach(function(client) {

        const optionIncident = document.createElement("option");

        optionIncident.value = client.nom;
        optionIncident.textContent = client.nom;

        incidentClient.appendChild(optionIncident);

    });

    // Liste des clients pour les interventions
    interventionClient.innerHTML = '<option value="">Choisir un client</option>';

    clients.forEach(function(client) {

        const optionIntervention = document.createElement("option");

        optionIntervention.value = client.nom;
        optionIntervention.textContent = client.nom;

        interventionClient.appendChild(optionIntervention);

    });

}
// Filtrer les équipements selon le client choisi pour une intervention

interventionClient.addEventListener("change", function() {

    const clientSelectionne = interventionClient.value;

    interventionEquipment.innerHTML =
        '<option value="">Choisir un équipement</option>';

    equipements.forEach(function(equipement) {

        if (equipement.client === clientSelectionne) {

            const option = document.createElement("option");

            option.value = equipement.nom;
            option.textContent = equipement.nom;

            interventionEquipment.appendChild(option);

        }

    });

});

// Filtrer les équipements selon le client choisi
incidentClient.addEventListener("change", function() {

    const clientSelectionne = incidentClient.value;

    incidentEquipment.innerHTML =
        '<option value="">Choisir un équipement</option>';

    equipements.forEach(function(equipement) {

        if (equipement.client === clientSelectionne) {

            const option = document.createElement("option");

            option.value = equipement.nom;
            option.textContent = equipement.nom;

            incidentEquipment.appendChild(option);

        }

    });

});




function afficherEquipements() {

    const equipmentTable = document.querySelector("#equipmentTable");

    equipmentTable.innerHTML = "";

    const recherche = rechercheEquipement.value.toLowerCase();

    const equipementsFiltres = equipements.filter(function(equipement) {
    return (
        equipement.nom.toLowerCase().includes(recherche) ||
        equipement.client.toLowerCase().includes(recherche)
    );
    });

    equipementsFiltres.forEach(function(equipement) {
    const index = equipements.indexOf(equipement);

        const ligne = document.createElement("tr");

        ligne.innerHTML = `
             <td>${equipement.nom}</td>
            <td>${equipement.client}</td>
            <td>
                <button class="btn-modifier" onclick="modifierEquipement(${index})">
                    Modifier
                </button>

                <button class="btn-supprimer" onclick="supprimerEquipement(${index})">
                    Supprimer
                </button>
             </td>
        `;

        equipmentTable.appendChild(ligne);

    });

}

function modifierEquipement(index) {

    const equipement = equipements[index];

    ouvrirModal("Modifier un équipement", `
        <label>Nom de l'équipement</label>
        <input type="text" id="editNomEquipement" value="${equipement.nom}" required>

        <label>Client associé</label>
        <input
            type="text"
            id="rechercheClientEditEquipement"
            value="${equipement.client}"
            placeholder="Rechercher un client..."
            autocomplete="off"
        >

        <div id="resultatsClientEditEquipement"></div>

        <input
            type="hidden"
            id="editClientEquipement"
            value="${equipement.client}"
            required
        >
    `);

    const recherche = document.querySelector("#rechercheClientEditEquipement");
    const resultats = document.querySelector("#resultatsClientEditEquipement");
    const clientSelectionne = document.querySelector("#editClientEquipement");

    function afficherClients() {

        const texte = recherche.value.toLowerCase().trim();

        resultats.innerHTML = "";

        const clientsFiltres = clients.filter(client =>
            client.nom.toLowerCase().includes(texte)
        );

        clientsFiltres.forEach(client => {

            const option = document.createElement("div");

            option.textContent = client.nom;
            option.classList.add("resultat-client");

            option.addEventListener("click", function() {

                recherche.value = client.nom;
                clientSelectionne.value = client.nom;
                resultats.innerHTML = "";

            });

            resultats.appendChild(option);

        });
    }

    recherche.addEventListener("input", function() {
        clientSelectionne.value = "";
        afficherClients();
    });

    recherche.addEventListener("focus", afficherClients);

    formulaireModification.onsubmit = function(event) {

        event.preventDefault();

        if (!clientSelectionne.value) {
            alert("Veuillez sélectionner un client.");
            return;
        }

        equipement.nom = document.querySelector("#editNomEquipement").value;
        equipement.client = clientSelectionne.value;

        localStorage.setItem("equipements", JSON.stringify(equipements));

        afficherEquipements();
        actualiserDashboard();

        fermerFenetreModal();
    };
}
// Afficher les incidents

function afficherIncidents() {

    incidentTable.innerHTML = "";

    incidents.forEach(function(incident) {

        const ligne = document.createElement("tr");

        ligne.innerHTML = `
            <td>${incident.client}</td>
            <td>${incident.equipement}</td>
            <td>${incident.description}</td>
            <td>${incident.priorite || "Non définie"}</td>
            <td>${incident.statut}</td>

            <td>
                <button class="btn-modifier" onclick="modifierIncident(${incidents.indexOf(incident)})">
                     Modifier
                </button>

                <button class="btn-supprimer" onclick="supprimerIncident(${incidents.indexOf(incident)})">
                    Supprimer
                </button>
            </td>

        `;

        incidentTable.appendChild(ligne);

    });

}

function modifierIncident(index) {

    const incident = incidents[index];

    ouvrirModal("Modifier un incident", `
        <label>Client</label>
        <select id="editClientIncident" required>
            ${clients.map(client => `
        <option value="${client.nom}" ${client.nom === incident.client ? "selected" : ""}>
            ${client.nom}
        </option>
            `).join("")}
        </select>

        <label>Équipement</label>
        <select id="editEquipementIncident" required>
            ${equipements
                .filter(equipement => equipement.client === incident.client)
                .map(equipement => `
                    <option value="${equipement.nom}" ${equipement.nom === incident.equipement ? "selected" : ""}>
                        ${equipement.nom}
                    </option>
                `).join("")}
        </select>

        <label>Description</label>
        <input type="text" id="editDescriptionIncident" value="${incident.description}" required>

        <label>Priorité</label>
        <select id="editPrioriteIncident">
            <option value="Haute" ${incident.priorite === "Haute" ? "selected" : ""}>Haute</option>
            <option value="Moyenne" ${incident.priorite === "Moyenne" ? "selected" : ""}>Moyenne</option>
            <option value="Basse" ${incident.priorite === "Basse" ? "selected" : ""}>Basse</option>
        </select>

        <label>Statut</label>
        <select id="editStatutIncident">
            <option value="En attente" ${incident.statut === "En attente" ? "selected" : ""}>En attente</option>
            <option value="En cours" ${incident.statut === "En cours" ? "selected" : ""}>En cours</option>
            <option value="Résolu" ${incident.statut === "Résolu" ? "selected" : ""}>Résolu</option>
        </select>
    `);

    

    formulaireModification.onsubmit = function(event) {

        event.preventDefault();

        incident.client = document.querySelector("#editClientIncident").value;
        incident.equipement = document.querySelector("#editEquipementIncident").value;
        incident.description = document.querySelector("#editDescriptionIncident").value;
        incident.priorite = document.querySelector("#editPrioriteIncident").value;
        incident.statut = document.querySelector("#editStatutIncident").value;

        localStorage.setItem("incidents", JSON.stringify(incidents));

        afficherIncidents();
        actualiserDashboard();

        fermerFenetreModal();
    };
}

// Fonction pour afficher les clients dans le tableau
function afficherClients() {

    clientTable.innerHTML = "";

    clients.forEach(function(client, index) {

        const ligne = document.createElement("tr");

        ligne.innerHTML = `
            <td>${client.nom}</td>
            <td>${client.type}</td>
            <td>${client.telephone}</td>
            <td>${client.email}</td>
            <td>
               <button class="btn-modifier" onclick="modifierClient(${index})">
                    Modifier
                </button>

                <button class="btn-supprimer" onclick="supprimerClient(${index})">
                    Supprimer
                </button>
            </td>
        `;

        clientTable.appendChild(ligne);

    });

} // Fin de afficherClients()


// Fonction indépendante
function modifierClient(index) {

    const client = clients[index];

    ouvrirModal("Modifier un client", `
        <label>Nom du client</label>
        <input type="text" id="editNom" value="${client.nom}" required>

        <label>Type de client</label>
        <input type="text" id="editType" value="${client.type}" required>

        <label>Téléphone</label>
        <input type="text" id="editTelephone" value="${client.telephone}" required>

        <label>Email</label>
        <input type="email" id="editEmail" value="${client.email}" required>
    `);

    formulaireModification.onsubmit = function(event) {

        event.preventDefault();

        client.nom = document.querySelector("#editNom").value;
        client.type = document.querySelector("#editType").value;
        client.telephone = document.querySelector("#editTelephone").value;
        client.email = document.querySelector("#editEmail").value;

        localStorage.setItem("clients", JSON.stringify(clients));

        afficherClients();
        chargerClients();
        actualiserDashboard();

        fermerFenetreModal();

    };
}

function filtrerClients() {

    const recherche = rechercheClient.value.toLowerCase();
    const typeSelectionne = filtreTypeClient.value;

    clientTable.innerHTML = "";

    clients.forEach(function(client, index) {

        const correspondRecherche = client.nom.toLowerCase().includes(recherche);

        const correspondType = typeSelectionne === "Tous" || client.type === typeSelectionne;

        if (correspondRecherche && correspondType) {

            const ligne = document.createElement("tr");

            ligne.innerHTML = `
                <td>${client.nom}</td>
                <td>${client.type}</td>
                <td>${client.telephone}</td>
                <td>${client.email}</td>
                <td>
                    <button onclick="supprimerClient(${index})">
                        Supprimer
                    </button>
                </td>
            `;

            clientTable.appendChild(ligne);

        }

    });

}

rechercheEquipement.addEventListener("input", function() {
    afficherEquipements();
});

rechercheClient.addEventListener("input", filtrerClients);

filtreTypeClient.addEventListener("change", filtrerClients);
function supprimerClient(index) {

    const client = clients[index];

    const possedeEquipements = equipements.some(function(equipement) {
        return equipement.client.trim() === client.nom.trim();
    });

    if (possedeEquipements) {
        alert("Impossible de supprimer ce client : il possède encore des équipements.");
        return;
    }

    const confirmation = confirm("Voulez-vous vraiment supprimer ce client ?");

    if (confirmation) {

        clients.splice(index, 1);

        localStorage.setItem("clients", JSON.stringify(clients));

        afficherClients();
        chargerClients();
        actualiserDashboard();

    }

}



// Ajouter un nouveau client
clientForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const type = document.querySelector("#clientType").value;
    const nom = document.querySelector("#clientName").value;
    const telephone = document.querySelector("#clientPhone").value;
    const email = document.querySelector("#clientEmail").value;

    const client = {
        type: type,
        nom: nom,
        telephone: telephone,
        email: email
    };

    // Ajouter le client
    clients.push(client);

    // Enregistrer les clients
    localStorage.setItem("clients", JSON.stringify(clients));

    // Actualiser les affichages
    afficherClients();
    chargerClients();
    actualiserDashboard();

    // Vider le formulaire
    clientForm.reset();

    console.table(clients);

});

// Ajouter un équipement
equipmentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const nom = document.querySelector("#equipmentName").value;
    const client = equipmentClient.value;

    const equipement = {
        nom: nom,
        client: client
    };

    equipements.push(equipement);

    localStorage.setItem("equipements", JSON.stringify(equipements));

    afficherEquipements();
    actualiserDashboard();

    equipmentForm.reset();

});

//supprimerEquipement
function supprimerEquipement(index) {

    const equipement = equipements[index];

    const utiliseDansIncident = incidents.some(function(incident) {
        return incident.equipement === equipement.nom;
    });

    const utiliseDansIntervention = interventions.some(function(intervention) {
        return intervention.equipement === equipement.nom;
    });

    if (utiliseDansIncident || utiliseDansIntervention) {
        alert("Impossible de supprimer cet équipement : il est associé à un incident ou à une intervention.");
        return;
    }

    const confirmation = confirm("Voulez-vous vraiment supprimer cet équipement ?");

    if (confirmation) {

        equipements.splice(index, 1);

        localStorage.setItem("equipements", JSON.stringify(equipements));

        afficherEquipements();
        actualiserDashboard();

    }

}

// Ajouter un incident
incidentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const client = incidentClient.value;
    const equipement = incidentEquipment.value;
    const description = document.querySelector("#incidentDescription").value;

const incident = {
    client: client,
    equipement: equipement,
    description: description,
    priorite: incidentPriority.value,
    statut: "En attente"
};

    incidents.push(incident);

    localStorage.setItem("incidents", JSON.stringify(incidents));

    afficherIncidents();
    actualiserDashboard();

    incidentForm.reset();

    incidentEquipment.innerHTML =
        '<option value="">Choisir un équipement</option>';

});


function modifierStatut(index, nouveauStatut) {

    incidents[index].statut = nouveauStatut;

    localStorage.setItem("incidents", JSON.stringify(incidents));

    afficherIncidents();
    actualiserDashboard()

}


function supprimerIncident(index) {

    const confirmation = confirm("Voulez-vous vraiment supprimer cet incident ?");

    if (confirmation) {

        incidents.splice(index, 1);

        localStorage.setItem("incidents", JSON.stringify(incidents));

        afficherIncidents();

    }

}


// GESTION DES INTERVENTIONS
// ENREGISTRER UNE INTERVENTION

interventionForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const intervention = {
        client: interventionClient.value,
        equipement: interventionEquipment.value,
        description: document.querySelector("#interventionDescription").value,
        date: interventionDate.value,
        resultat: interventionResult.value
    };

    interventions.push(intervention);

    localStorage.setItem("interventions", JSON.stringify(interventions));

    afficherInterventions();
    actualiserDashboard();

    console.log("Intervention enregistrée :", intervention);

    interventionForm.reset();

    interventionEquipment.innerHTML =
        '<option value="">Choisir un équipement</option>';

});

// Afficher les interventions

function afficherInterventions() {

    interventionTable.innerHTML = "";

    interventions.forEach(function(intervention, index) {

        const ligne = document.createElement("tr");

        ligne.innerHTML = `
    <td>${intervention.client}</td>
    <td>${intervention.equipement}</td>
    <td>${intervention.description}</td>
    <td>${intervention.date}</td>

    <td>
        <select onchange="modifierResultatIntervention(${index}, this.value)">
            <option value="En attente" ${intervention.resultat === "En attente" ? "selected" : ""}>En attente</option>
            <option value="En cours" ${intervention.resultat === "En cours" ? "selected" : ""}>En cours</option>
            <option value="Terminée" ${intervention.resultat === "Terminée" ? "selected" : ""}>Terminée</option>
        </select>
    </td>

    <td>
        <button class="btn-modifier" onclick="modifierIntervention(${index})">
             Modifier
        </button>

        <button class="btn-supprimer" onclick="supprimerIntervention(${index})">
            Supprimer
        </button>
    </td>
    `;

        interventionTable.appendChild(ligne);

    });

}

function modifierIntervention(index) {

    const intervention = interventions[index];

    const nouveauClient = prompt(
        "Modifier le client :",
        intervention.client
    );

    if (nouveauClient === null || nouveauClient.trim() === "") {
        return;
    }

    const nouvelEquipement = prompt(
        "Modifier l'équipement :",
        intervention.equipement
    );

    if (nouvelEquipement === null || nouvelEquipement.trim() === "") {
        return;
    }

    const nouvelleDescription = prompt(
        "Modifier la description :",
        intervention.description
    );

    if (nouvelleDescription === null || nouvelleDescription.trim() === "") {
        return;
    }

    const nouvelleDate = prompt(
        "Modifier la date :",
        intervention.date
    );

    if (nouvelleDate === null || nouvelleDate.trim() === "") {
        return;
    }

    const nouveauResultat = prompt(
        "Nouveau résultat (En attente, En cours, Terminée) :",
        intervention.resultat
    );

    if (nouveauResultat === null || nouveauResultat.trim() === "") {
        return;
    }

    intervention.client = nouveauClient;
    intervention.equipement = nouvelEquipement;
    intervention.description = nouvelleDescription;
    intervention.date = nouvelleDate;
    intervention.resultat = nouveauResultat;

    localStorage.setItem("interventions", JSON.stringify(interventions));

    afficherInterventions();
    actualiserDashboard();
}

function modifierResultatIntervention(index, nouveauResultat) {

    interventions[index].resultat = nouveauResultat;

    localStorage.setItem("interventions", JSON.stringify(interventions));

    afficherInterventions();

    actualiserDashboard();
}

function supprimerIntervention(index) {

    const confirmation = confirm("Voulez-vous vraiment supprimer cette intervention ?");

    if (confirmation) {

        interventions.splice(index, 1);

        localStorage.setItem("interventions", JSON.stringify(interventions));

        afficherInterventions();
        actualiserDashboard();

    }

}

function actualiserDashboard() {

    document.querySelector("#totalClients").textContent = clients.length;

    document.querySelector("#totalEquipements").textContent = equipements.length;

    document.querySelector("#totalIncidents").textContent = incidents.length;

    document.querySelector("#totalInterventions").textContent = interventions.length;
    
    const incidentsNonResolus = incidents.filter(incident =>
    incident.statut !== "Résolu"
).length;

document.querySelector("#incidentsNonResolus").textContent = incidentsNonResolus;

const interventionsEnAttente = interventions.filter(intervention =>
    intervention.resultat === "En attente"
).length;

document.querySelector("#interventionsEnAttente").textContent = interventionsEnAttente;

const interventionsTerminees = interventions.filter(intervention =>
    intervention.resultat === "Terminée"
).length;

document.querySelector("#interventionsTerminees").textContent = interventionsTerminees;

const incidentsPrioritaires = incidents.filter(incident =>
    incident.priorite === "Haute" && incident.statut !== "Résolu"
).length;

document.querySelector("#incidentsPrioritaires").textContent = incidentsPrioritaires;

}












// Afficher les clients au chargement
afficherClients();
chargerClients();
// Afficher les équipements au chargement
afficherEquipements();
// Afficher les incidents au chargement
afficherIncidents();
afficherInterventions();
actualiserDashboard();
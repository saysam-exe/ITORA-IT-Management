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
const listeTechniciens = document.querySelector("#listeTechniciens");
const technicienForm = document.querySelector("#technicienForm");
const listeContactsDM = document.querySelector("#listeContactsDM");
const rechercheTechnicienDM = document.querySelector("#rechercheTechnicienDM");
const chatDMTitre = document.querySelector("#chatDMTitre");
const chatDMStatut = document.querySelector("#chatDMStatut");
const chatDMMessages = document.querySelector("#chatDMMessages");
const chatDMForm = document.querySelector("#chatDMForm");
const chatDMInput = document.querySelector("#chatDMInput");

let technicienSelectionneDM = null;
// MESSAGES DES DISCUSSIONS PRIVÉES
let messagesPrivesDM = JSON.parse(localStorage.getItem("messagesPrivesDM")) || [];
// Récupérer les clients enregistrés
let clients = JSON.parse(localStorage.getItem("clients")) || [];
let equipements = JSON.parse(localStorage.getItem("equipements")) || [];
let incidents = JSON.parse(localStorage.getItem("incidents")) || [];
let interventions = JSON.parse(localStorage.getItem("interventions")) || [];
let techniciens = JSON.parse(localStorage.getItem("techniciens")) || [];
let messagesChat = JSON.parse(localStorage.getItem("messagesChat")) || [];
let conversationSelectionnee = null;

// AFFICHER LES CONTACTS TECHNICIENS DANS LE CHAT
function afficherContactsDM() {

    listeContactsDM.innerHTML = "";

    const recherche = rechercheTechnicienDM.value.toLowerCase().trim();

    const techniciensFiltres = techniciens.filter(function (technicien) {
        return technicien.nom.toLowerCase().includes(recherche);
    });

    techniciensFiltres.forEach(function (technicien) {

        const contact = document.createElement("div");
        contact.className = "chat-contact-item";
        const avatar = document.createElement("img");
        avatar.src = "assets/avatar-technicien.png";
        avatar.alt = "Avatar technicien";
        avatar.className = "chat-contact-avatar";

        const nom = document.createElement("span");
        nom.textContent = technicien.nom;

        contact.appendChild(avatar);
        contact.appendChild(nom);
        contact.style.cursor = "pointer";

        contact.addEventListener("click", function () {

            technicienSelectionneDM = technicien.nom;

            chatDMTitre.textContent = "Discussion avec " + technicien.nom;
            chatDMStatut.textContent = "Discussion privée";

            afficherMessagesPrivesDM();

        });

        listeContactsDM.appendChild(contact);
    });

}

// AFFICHER LES MESSAGES PRIVÉS
function afficherMessagesPrivesDM() {

    chatDMMessages.innerHTML = "";

    const messages = messagesPrivesDM.filter(function (message) {
        return message.technicien === technicienSelectionneDM;
    });

    if (messages.length === 0) {
        chatDMMessages.textContent = "Aucun message. Commencez la discussion.";
        return;
    }

    messages.forEach(function (message) {

        const bloc = document.createElement("div");
        bloc.className = "chat-message";

        const auteur = document.createElement("strong");
        auteur.textContent = message.auteur;

        const contenu = document.createElement("p");
        contenu.textContent = message.contenu;

        const date = document.createElement("small");
        date.textContent = message.date;

        bloc.appendChild(auteur);
        bloc.appendChild(contenu);
        bloc.appendChild(date);

        chatDMMessages.appendChild(bloc);
    });

    chatDMMessages.scrollTop = chatDMMessages.scrollHeight;
}

rechercheTechnicienDM.addEventListener("input", afficherContactsDM);

// ENVOYER UN MESSAGE PRIVÉ
chatDMForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const contenu = chatDMInput.value.trim();

    if (contenu === "" || technicienSelectionneDM === null) {
        return;
    }

    messagesPrivesDM.push({
        technicien: technicienSelectionneDM,
        auteur: "Moi",
        contenu: contenu,
        date: new Date().toLocaleString("fr-FR")
    });

    localStorage.setItem("messagesPrivesDM", JSON.stringify(messagesPrivesDM));

    chatDMInput.value = "";

    afficherMessagesPrivesDM();

});

function chargerTechniciensIntervention() {

    const selectTechnicien = document.querySelector("#interventionTechnicien");

    selectTechnicien.innerHTML =
        '<option value="">Choisir un technicien</option>';

    techniciens.forEach(function (technicien) {

        if (technicien.statut === "Actif") {

            const option = document.createElement("option");

            option.value = technicien.nom + " " + technicien.prenom;
            option.textContent = technicien.nom + " " + technicien.prenom;

            selectTechnicien.appendChild(option);
        }

    });

}

function afficherNotification(message, type = "info") {

    const container = document.querySelector("#notificationContainer");

    const notification = document.createElement("div");

    notification.className = `notification ${type}`;
    notification.textContent = message;

    container.appendChild(notification);

    setTimeout(function () {
        notification.remove();
    }, 3500);
}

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

    formulaireModification.querySelector('button[type="submit"]').textContent = "Enregistrer";

    formulaireModification.onsubmit = null;
}

// Fermer la fenêtre en cliquant sur le fond
modalModification.addEventListener("click", function (e) {

    if (e.target === modalModification) {
        fermerFenetreModal();
    }

});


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

        option.addEventListener("click", function () {

            equipmentClient.value = client.nom;
            rechercheClientEquipement.value = client.nom;
            resultatsClientsEquipement.innerHTML = "";

        });

        resultatsClientsEquipement.appendChild(option);

    });
}

// Quand on écrit dans la recherche
rechercheClientEquipement.addEventListener("input", function () {
    equipmentClient.value = "";
    afficherResultatsClientsEquipement();
});

// Quand on clique dans le champ
rechercheClientEquipement.addEventListener("focus", afficherResultatsClientsEquipement);

// Fonction pour charger les clients dans la liste déroulante

function chargerClients() {

    // Liste des clients pour les incidents
    incidentClient.innerHTML = '<option value="">Choisir un client</option>';

    clients.forEach(function (client) {

        const optionIncident = document.createElement("option");

        optionIncident.value = client.nom;
        optionIncident.textContent = client.nom;

        incidentClient.appendChild(optionIncident);

    });

    // Liste des clients pour les interventions
    interventionClient.innerHTML = '<option value="">Choisir un client</option>';

    clients.forEach(function (client) {

        const optionIntervention = document.createElement("option");

        optionIntervention.value = client.nom;
        optionIntervention.textContent = client.nom;

        interventionClient.appendChild(optionIntervention);

    });

}
// Filtrer les équipements selon le client choisi pour une intervention

interventionClient.addEventListener("change", function () {

    const clientSelectionne = interventionClient.value;

    interventionEquipment.innerHTML =
        '<option value="">Choisir un équipement</option>';

    equipements.forEach(function (equipement) {

        if (equipement.client === clientSelectionne) {

            const option = document.createElement("option");

            option.value = equipement.nom;
            option.textContent = equipement.nom;

            interventionEquipment.appendChild(option);

        }

    });

});

// Filtrer les équipements selon le client choisi
incidentClient.addEventListener("change", function () {

    const clientSelectionne = incidentClient.value;

    incidentEquipment.innerHTML =
        '<option value="">Choisir un équipement</option>';

    equipements.forEach(function (equipement) {

        if (equipement.client === clientSelectionne) {

            const option = document.createElement("option");

            option.value = equipement.nom;
            option.textContent = equipement.nom;

            incidentEquipment.appendChild(option);

        }

    });

});





function afficherEquipements(equipementSelectionne = null, statutFiltre = null) {

    const equipmentTable = document.querySelector("#equipmentTable");

    equipmentTable.innerHTML = "";

    const recherche = rechercheEquipement.value.toLowerCase();

    const equipementsFiltres = equipements.filter(function (equipement) {

        const correspondRecherche =
            equipement.nom.toLowerCase().includes(recherche) ||
            equipement.client.toLowerCase().includes(recherche);

        const correspondStatut =
            statutFiltre === null || equipement.statut === statutFiltre;

        return correspondRecherche && correspondStatut;

    });
    equipementsFiltres.forEach(function (equipement) {

        const index = equipements.indexOf(equipement);

        const ligne = document.createElement("tr");

        ligne.innerHTML = `
            <td>${equipement.nom}</td>
            <td>${equipement.client}</td>
            <td>${equipement.statut || "Non renseigné"}</td>
            <td>
                <button class="btn-modifier" onclick="modifierEquipement(${index})">
                    Modifier
                </button>

                <button class="btn-supprimer" onclick="supprimerEquipement(${index})">
                    Supprimer
                </button>
            </td>
        `;

        if (
            equipementSelectionne !== null &&
            index === Number(equipementSelectionne)
        ) {
            ligne.classList.add("equipement-selectionne");
        }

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
        <label>État de l'équipement</label>

        <select id="editStatutEquipement" required>
            <option value="En service" ${equipement.statut === "En service" ? "selected" : ""}>En service</option>
            <option value="En réparation" ${equipement.statut === "En réparation" ? "selected" : ""}>En réparation</option>
            <option value="Hors service" ${equipement.statut === "Hors service" ? "selected" : ""}>Hors service</option>
        </select>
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

            option.addEventListener("click", function () {

                recherche.value = client.nom;
                clientSelectionne.value = client.nom;
                resultats.innerHTML = "";

            });

            resultats.appendChild(option);

        });
    }

    recherche.addEventListener("input", function () {
        clientSelectionne.value = "";
        afficherClients();
    });

    recherche.addEventListener("focus", afficherClients);

    formulaireModification.onsubmit = function (event) {

        event.preventDefault();

        if (!clientSelectionne.value) {
            alert("Veuillez sélectionner un client.");
            return;
        }

        equipement.nom = document.querySelector("#editNomEquipement").value;
        equipement.client = clientSelectionne.value;
        equipement.statut = document.querySelector("#editStatutEquipement").value;

        localStorage.setItem("equipements", JSON.stringify(equipements));

        afficherNotification("Équipement modifié avec succès.", "succes");

        afficherEquipements();
        actualiserDashboard();

        fermerFenetreModal();
    };
}

function actualiserStatistiquesIncidents() {

    const total = incidents.length;

    const resolus = incidents.filter(function (incident) {
        return incident.statut === "Résolu";
    }).length;

    const enCours = incidents.filter(function (incident) {
        return incident.statut === "En cours";
    }).length;

    document.querySelector("#totalIncidentsPage").textContent = total;
    document.querySelector("#incidentsResolusPage").textContent = resolus;
    document.querySelector("#incidentsEnCoursPage").textContent = enCours;

}
// Afficher les incidents

function afficherIncidents(ouvertsSeulement = false, incidentSelectionne = null) {

    incidentTable.innerHTML = "";

    const incidentsAfficher = incidents.filter((incident, index) => {

        if (ouvertsSeulement) {
            return incident.statut !== "Résolu";
        }

        return true;
    });

    incidentsAfficher.forEach(function (incident) {

        const index = incidents.indexOf(incident);

        const ligne = document.createElement("tr");

        ligne.innerHTML = `
            <td>${incident.client}</td>
            <td>${incident.equipement}</td>
            <td>${incident.description}</td>
            <td>${incident.priorite || "Non définie"}</td>
            <td>${incident.statut}</td>

            <td>
                <button class="btn-modifier" onclick="modifierIncident(${index})">
                    Modifier
                </button>

                <button class="btn-supprimer" onclick="supprimerIncident(${index})">
                    Supprimer
                </button>
            </td>
        `;

        if (
            incidentSelectionne !== null &&
            index === Number(incidentSelectionne)
        ) {
            ligne.classList.add("incident-selectionne");
        }

        incidentTable.appendChild(ligne);

        if (incidentSelectionne !== null) {
            ligne.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }
    });
    actualiserStatistiquesIncidents();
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



    formulaireModification.onsubmit = function (event) {

        event.preventDefault();

        incident.client = document.querySelector("#editClientIncident").value;
        incident.equipement = document.querySelector("#editEquipementIncident").value;
        incident.description = document.querySelector("#editDescriptionIncident").value;
        incident.priorite = document.querySelector("#editPrioriteIncident").value;
        incident.statut = document.querySelector("#editStatutIncident").value;

        localStorage.setItem("incidents", JSON.stringify(incidents));

        afficherConversations();

        afficherNotification("Incident modifié avec succès.", "succes");

        afficherIncidents();
        actualiserDashboard();

        fermerFenetreModal();
    };
}

// Fonction pour afficher les clients dans le tableau
function afficherClients() {

    clientTable.innerHTML = "";

    clients.forEach(function (client, index) {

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

    formulaireModification.onsubmit = function (event) {

        event.preventDefault();

        client.nom = document.querySelector("#editNom").value;
        client.type = document.querySelector("#editType").value;
        client.telephone = document.querySelector("#editTelephone").value;
        client.email = document.querySelector("#editEmail").value;

        localStorage.setItem("clients", JSON.stringify(clients));

        afficherNotification("Client modifié avec succès.", "succes");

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

    clients.forEach(function (client, index) {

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

rechercheEquipement.addEventListener("input", function () {
    afficherEquipements();
});

rechercheClient.addEventListener("input", filtrerClients);

filtreTypeClient.addEventListener("change", filtrerClients);

function supprimerClient(index) {

    const client = clients[index];

    const possedeEquipements = equipements.some(function (equipement) {
        return equipement.client.trim() === client.nom.trim();
    });

    if (possedeEquipements) {
        afficherNotification("Impossible de supprimer ce client : il possède encore des équipements.", "erreur");
        return;
    }

    ouvrirModal("Confirmer la suppression", `
        <div class="message-suppression">
            <p>Voulez-vous vraiment supprimer ce client ?</p>
            <p><strong>Client :</strong> ${client.nom}</p>
            <p>Cette action est définitive.</p>
        </div>
    `);

    const boutonSupprimer = formulaireModification.querySelector('button[type="submit"]');

    boutonSupprimer.textContent = "Supprimer";
    boutonSupprimer.classList.add("btn-supprimer");

    formulaireModification.onsubmit = function (event) {

        event.preventDefault();

        clients.splice(index, 1);

        localStorage.setItem("clients", JSON.stringify(clients));

        afficherClients();
        chargerClients();
        actualiserDashboard();
        afficherNotification("Client supprimé avec succès.", "succes");
        fermerFenetreModal();
    };
}


// Ajouter un nouveau client
clientForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const type = document.querySelector("#clientType").value;
    const nom = document.querySelector("#clientName").value;
    const telephone = document.querySelector("#clientPhone").value;
    const email = document.querySelector("#clientEmail").value;

    const client = {
        type: type,
        nom: nom,
        telephone: telephone,
        email: email,
        dateCreation: new Date().toISOString()
    };

    // Ajouter le client
    clients.push(client);

    // Enregistrer les clients
    localStorage.setItem("clients", JSON.stringify(clients));

    afficherNotification("Client ajouté avec succès.", "succes");
    // Actualiser les affichages
    afficherClients();
    chargerClients();
    actualiserDashboard();
    actualiserGraphiqueEvolution();

    // Vider le formulaire
    clientForm.reset();

    console.table(clients);

});

// Ajouter un équipement
equipmentForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const nom = document.querySelector("#equipmentName").value;
    const client = equipmentClient.value;

    const equipement = {
        nom: nom,
        client: client,
        statut: document.querySelector("#equipmentStatus").value,
        dateCreation: new Date().toISOString()
    };

    equipements.push(equipement);

    localStorage.setItem("equipements", JSON.stringify(equipements));

    afficherNotification("Équipement ajouté avec succès.", "succes");

    afficherEquipements();
    actualiserDashboard();
    actualiserGraphiqueEvolution();

    equipmentForm.reset();

});

//supprimerEquipement
function supprimerEquipement(index) {

    const equipement = equipements[index];

    const utiliseDansIncident = incidents.some(function (incident) {
        return incident.equipement === equipement.nom;
    });

    const utiliseDansIntervention = interventions.some(function (intervention) {
        return intervention.equipement === equipement.nom;
    });

    if (utiliseDansIncident || utiliseDansIntervention) {
        afficherNotification("Impossible de supprimer cet équipement : il est associé à un incident ou à une intervention.", "erreur");
        return;
    }

    ouvrirModal("Confirmer la suppression", `
        <div class="message-suppression">
            <p>Voulez-vous vraiment supprimer cet équipement ?</p>
            <p><strong>Équipement :</strong> ${equipement.nom}</p>
            <p>Cette action est définitive.</p>
        </div>
    `);

    const boutonSupprimer = formulaireModification.querySelector('button[type="submit"]');

    boutonSupprimer.textContent = "Supprimer";
    boutonSupprimer.classList.add("btn-supprimer");

    formulaireModification.onsubmit = function (event) {

        event.preventDefault();

        equipements.splice(index, 1);

        localStorage.setItem("equipements", JSON.stringify(equipements));

        afficherEquipements();
        actualiserDashboard();
        afficherNotification("Équipement supprimé avec succès.", "succes");
        fermerFenetreModal();
    };
}

// Ajouter un incident
incidentForm.addEventListener("submit", function (event) {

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

    afficherConversations();

    afficherNotification("Incident ajouté avec succès.", "succes");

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

    const incident = incidents[index];

    ouvrirModal("Confirmer la suppression", `
        <div class="message-suppression">
            <p>Voulez-vous vraiment supprimer cet incident ?</p>
            <p><strong>Client :</strong> ${incident.client}</p>
            <p><strong>Équipement :</strong> ${incident.equipement}</p>
            <p>Cette action est définitive.</p>
        </div>
    `);

    const boutonSupprimer = formulaireModification.querySelector('button[type="submit"]');

    boutonSupprimer.textContent = "Supprimer";
    boutonSupprimer.classList.add("btn-supprimer");

    formulaireModification.onsubmit = function (event) {

        event.preventDefault();

        incidents.splice(index, 1);

        afficherNotification("Incident supprimé avec succès.", "succes");

        localStorage.setItem("incidents", JSON.stringify(incidents));

        afficherIncidents();
        actualiserDashboard();

        fermerFenetreModal();
    };
}

// GESTION DES INTERVENTIONS
// ENREGISTRER UNE INTERVENTION

interventionForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const intervention = {
        client: interventionClient.value,
        equipement: interventionEquipment.value,
        description: document.querySelector("#interventionDescription").value,
        technicien: document.querySelector("#interventionTechnicien").value,
        priorite: document.querySelector("#interventionPriorite").value,
        dateLimite: document.querySelector("#interventionDateLimite").value,
        resultat: interventionResult.value
    };

    interventions.push(intervention);

    localStorage.setItem("interventions", JSON.stringify(interventions));

    afficherNotification("Intervention ajoutée avec succès.", "succes");

    afficherInterventions();
    afficherMissionsDashboard();
    actualiserStatistiquesInterventions();
    actualiserDashboard();

    console.log("Intervention enregistrée :", intervention);

    interventionForm.reset();

    interventionEquipment.innerHTML =
        '<option value="">Choisir un équipement</option>';

});

// Afficher les interventions


function afficherInterventions() {

    interventionTable.innerHTML = "";

    // Trier les interventions par date limite
    const interventionsTriees = interventions
        .map(function (intervention, index) {
            return { intervention, index };
        })
        .sort(function (a, b) {
            return new Date(a.intervention.dateLimite || "9999-12-31") -
                new Date(b.intervention.dateLimite || "9999-12-31");
        });

    interventionsTriees.forEach(function (element) {

        const intervention = element.intervention;
        const index = element.index;

        const ligne = document.createElement("tr");

        ligne.innerHTML = `
            <td>${intervention.client}</td>
            <td>${intervention.equipement}</td>
            <td>${intervention.description}</td>
            <td>${intervention.technicien || ""}</td>
            <td>${intervention.priorite || ""}</td>
            <td>${intervention.dateLimite
                ? intervention.dateLimite.split("-").reverse().join("/")
                : ""}</td>

            <td>${intervention.resultat}</td>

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

let filtreMissionActuel = "Toutes";

function afficherMissionsDashboard() {

    const missionsDashboard = document.querySelector("#missionsDashboard");

    missionsDashboard.innerHTML = "";

    if (interventions.length === 0) {
        missionsDashboard.innerHTML = `
            <p class="missions-empty">Aucune mission pour le moment.</p>
        `;
        return;
    }

    const interventionsFiltrees = interventions.filter(function (intervention) {

        if (filtreMissionActuel === "Toutes") {
            return true;
        }

        if (filtreMissionActuel === "Urgente") {
            return intervention.priorite === "Urgente";
        }

        if (filtreMissionActuel === "En cours") {
            return intervention.resultat === "En cours";
        }

        if (filtreMissionActuel === "Terminée") {
            return intervention.resultat === "Terminée";
        }

    });

    interventionsFiltrees
        .slice()
        .sort(function (a, b) {
            return new Date(a.dateLimite || "9999-12-31") -
                new Date(b.dateLimite || "9999-12-31");
        })
        .slice(0, 4)
        .forEach(function (intervention) {

            const mission = document.createElement("div");

            mission.classList.add("mission-item");

            if (intervention.priorite === "Basse") {
                mission.classList.add("carte-basse");
            } else if (intervention.priorite === "Moyenne") {
                mission.classList.add("carte-moyenne");
            } else if (intervention.priorite === "Urgente") {
                mission.classList.add("carte-urgente");
            }

            if (intervention.resultat === "Terminée") {
                mission.classList.add("statut-terminee");
            }

            console.log("Statut :", intervention.resultat);
            console.log("Classes :", mission.className);

            mission.innerHTML = `
    <div class="mission-contenu">

        <div class="mission-informations">
            <h4>${intervention.description}</h4>
            <p>Client : ${intervention.client}</p>
            <p>Technicien : ${intervention.technicien || "Non assigné"}</p>

            <span class="mission-priorite ${intervention.priorite === "Urgente" ? "priorite-urgente" : intervention.priorite === "Moyenne" ? "priorite-moyenne" : "priorite-basse"}">
                ${intervention.priorite || "Non définie"}
            </span>

            <p>Date limite : ${intervention.dateLimite || "Non définie"}</p>

            <span class="mission-statut ${intervention.resultat === "Terminée" ? "statut-terminee" :
                    intervention.resultat === "En cours" ? "statut-en-cours" :
                        "statut-attente"
                }">
                ${intervention.resultat}
            </span>
        </div>

        <div class="mission-notes">
            <h4>Notes</h4>
            <textarea
                placeholder="Écrire une note..."
            >${intervention.notes || ""}</textarea>
        </div>

    </div>
`;
            const dateAujourdhui = new Date();
            dateAujourdhui.setHours(0, 0, 0, 0);

            const dateLimite = intervention.dateLimite
                ? new Date(intervention.dateLimite + "T00:00:00")
                : null;

            if (
                dateLimite &&
                dateLimite < dateAujourdhui &&
                intervention.resultat !== "Terminée"
            ) {
                mission.classList.add("mission-en-retard");

                mission.innerHTML += `
        <p class="mission-retard">⚠ Mission en retard</p>
    `;
            }

            missionsDashboard.appendChild(mission);
            const zoneNote = mission.querySelector("textarea");

            zoneNote.addEventListener("input", function () {

                intervention.notes = zoneNote.value;

                localStorage.setItem("interventions", JSON.stringify(interventions));

            });

        });

}

document.querySelectorAll(".filtre-mission").forEach(function (bouton) {

    bouton.addEventListener("click", function () {

        filtreMissionActuel = bouton.dataset.filtre;

        document.querySelectorAll(".filtre-mission").forEach(function (item) {
            item.classList.remove("active");
        });

        bouton.classList.add("active");

        afficherMissionsDashboard();

    });

});

function modifierIntervention(index) {

    const intervention = interventions[index];

    ouvrirModal("Modifier une intervention", `
        <label>Client</label>
        <select id="editClientIntervention" required>
            ${clients.map(client => `
                <option value="${client.nom}" ${client.nom === intervention.client ? "selected" : ""}>
                    ${client.nom}
                </option>
            `).join("")}
        </select>

        <label>Équipement</label>
        <select id="editEquipementIntervention" required>
            ${equipements
            .filter(equipement => equipement.client === intervention.client)
            .map(equipement => `
                    <option value="${equipement.nom}" ${equipement.nom === intervention.equipement ? "selected" : ""}>
                        ${equipement.nom}
                    </option>
                `).join("")}
        </select>

        <label>Description</label>
        <input type="text" id="editDescriptionIntervention" value="${intervention.description}" required>

        <label>Technicien</label>
        <select id="editTechnicienIntervention" required>
            ${techniciens
            .filter(technicien => technicien.statut === "Actif")
            .map(technicien => {
                const nomComplet = technicien.nom + " " + technicien.prenom;
                return `
                        <option value="${nomComplet}" ${nomComplet === intervention.technicien ? "selected" : ""}>
                            ${nomComplet}
                        </option>
                    `;
            }).join("")}
        </select>

        <label>Priorité</label>
        <select id="editPrioriteIntervention" required>
            <option value="Basse" ${intervention.priorite === "Basse" ? "selected" : ""}>Basse</option>
            <option value="Moyenne" ${intervention.priorite === "Moyenne" ? "selected" : ""}>Moyenne</option>
            <option value="Urgente" ${intervention.priorite === "Urgente" ? "selected" : ""}>Urgente</option>
        </select>

        <label>Date limite</label>
        <input type="date" id="editDateLimiteIntervention" value="${intervention.dateLimite || intervention.date || ""}" required>

        <label>Résultat</label>
        <select id="editResultatIntervention" required>
            <option value="En attente" ${intervention.resultat === "En attente" ? "selected" : ""}>En attente</option>
            <option value="En cours" ${intervention.resultat === "En cours" ? "selected" : ""}>En cours</option>
            <option value="Terminée" ${intervention.resultat === "Terminée" ? "selected" : ""}>Terminée</option>
        </select>
    `);

    document.querySelector("#editClientIntervention").addEventListener("change", function () {

        const nouveauClient = this.value;

        const selectEquipement = document.querySelector("#editEquipementIntervention");

        const equipementsFiltres = equipements.filter(function (equipement) {
            return equipement.client === nouveauClient;
        });

        selectEquipement.innerHTML = equipementsFiltres.map(function (equipement) {
            return `
                <option value="${equipement.nom}">
                    ${equipement.nom}
                </option>
            `;
        }).join("");

    });

    formulaireModification.onsubmit = function (event) {

        event.preventDefault();

        intervention.client = document.querySelector("#editClientIntervention").value;
        intervention.equipement = document.querySelector("#editEquipementIntervention").value;
        intervention.description = document.querySelector("#editDescriptionIntervention").value;
        intervention.technicien = document.querySelector("#editTechnicienIntervention").value;
        intervention.priorite = document.querySelector("#editPrioriteIntervention").value;
        intervention.dateLimite = document.querySelector("#editDateLimiteIntervention").value;
        intervention.resultat = document.querySelector("#editResultatIntervention").value;

        delete intervention.date;

        localStorage.setItem("interventions", JSON.stringify(interventions));

        afficherNotification("Intervention modifiée avec succès.", "succes");

        afficherInterventions();
        afficherMissionsDashboard();
        actualiserStatistiquesInterventions();
        actualiserDashboard();

        fermerFenetreModal();
    };
}

function modifierResultatIntervention(index, nouveauResultat) {

    interventions[index].resultat = nouveauResultat;

    localStorage.setItem("interventions", JSON.stringify(interventions));

    afficherInterventions();

    actualiserDashboard();
}

function supprimerIntervention(index) {

    const intervention = interventions[index];

    ouvrirModal("Confirmer la suppression", `
        <div class="message-suppression">
            <p>Voulez-vous vraiment supprimer cette intervention ?</p>
            <p><strong>Client :</strong> ${intervention.client}</p>
            <p><strong>Équipement :</strong> ${intervention.equipement}</p>
            <p>Cette action est définitive.</p>
        </div>
    `);

    const boutonSupprimer = formulaireModification.querySelector('button[type="submit"]');

    boutonSupprimer.textContent = "Supprimer";
    boutonSupprimer.classList.add("btn-supprimer");

    formulaireModification.onsubmit = function (event) {

        event.preventDefault();

        interventions.splice(index, 1);

        afficherNotification("Intervention supprimée avec succès.", "succes");

        localStorage.setItem("interventions", JSON.stringify(interventions));

        afficherInterventions();
        afficherMissionsDashboard();
        actualiserStatistiquesInterventions();
        actualiserDashboard();

        fermerFenetreModal();
    };
}

function gererHistoriqueHealthScore(scoreActuel) {

    const moisActuel = new Date().toISOString().slice(0, 7);

    let historique = JSON.parse(
        localStorage.getItem("historiqueHealthScore")
    ) || {};

    const moisPrecedent = new Date();
    moisPrecedent.setMonth(moisPrecedent.getMonth() - 1);

    const cleMoisPrecedent = moisPrecedent.toISOString().slice(0, 7);

    const ancienScore = historique[cleMoisPrecedent];

    historique[moisActuel] = scoreActuel;

    localStorage.setItem(
        "historiqueHealthScore",
        JSON.stringify(historique)
    );

    const affichage = document.querySelector("#healthScoreEvolution");

    if (ancienScore === undefined) {
        affichage.textContent = "↑ +5 points depuis le dernier mois";
        affichage.className = "health-score-evolution positif";
        return;
    }

    const difference = scoreActuel - ancienScore;

    if (difference > 0) {
        affichage.textContent = `↑ +${difference} points depuis le dernier mois`;
    } else if (difference < 0) {
        affichage.textContent = `↓ ${difference} points depuis le dernier mois`;
    } else {
        affichage.textContent = "→ Aucun changement depuis le dernier mois";
    }
}

function actualiserDashboard() {

    document.querySelector("#totalClients").textContent = clients.length;

    document.querySelector("#totalEquipements").textContent = equipements.length;

    const incidentsOuverts = incidents.filter(incident =>
        incident.statut !== "Résolu"
    ).length;

    document.querySelector("#totalIncidents").textContent = incidentsOuverts;

    document.querySelector("#totalInterventions").textContent = interventions.length;

    // État des équipements

    const equipementsEnService = equipements.filter(equipement =>
        equipement.statut === "En service"
    ).length;

    const equipementsEnReparation = equipements.filter(equipement =>
        equipement.statut === "En réparation"
    ).length;

    const equipementsHorsService = equipements.filter(equipement =>
        equipement.statut === "Hors service"
    ).length;

    document.querySelector("#totalTickets").textContent = incidents.length;
    document.querySelector("#equipementsEnReparation").textContent = equipementsEnReparation;

    document.querySelector("#totalTechniciensPage").textContent = techniciens.length;


    // CALCUL AUTOMATIQUE DU IT HEALTH SCORE

    let pointsEquipements = 0;
    let pointsMaintenance = 0;
    let pointsDisponibles = 0;

    // 1. État des équipements : 70 points

    const equipementsEvalues = equipements.filter(equipement =>
        ["En service", "En réparation", "Hors service"].includes(equipement.statut)
    );

    equipementsEvalues.forEach(equipement => {

        if (equipement.statut === "En service") {
            pointsEquipements += 70;
        }

        else if (equipement.statut === "En réparation") {
            pointsEquipements += 35;
        }

    });

    if (equipementsEvalues.length > 0) {

        pointsEquipements = pointsEquipements / equipementsEvalues.length;
        pointsDisponibles += 70;

    }


    // 2. Maintenance : 30 points

    const interventionsEvaluees = interventions.filter(intervention =>
        ["En attente", "En cours", "Terminée"].includes(intervention.resultat)
    );

    interventionsEvaluees.forEach(intervention => {

        if (intervention.resultat === "Terminée") {
            pointsMaintenance += 30;
        }

        else if (intervention.resultat === "En cours") {
            pointsMaintenance += 15;
        }

    });

    if (interventionsEvaluees.length > 0) {

        pointsMaintenance = pointsMaintenance / interventionsEvaluees.length;
        pointsDisponibles += 30;

    }

    // 3. Affichage du score

    const scoreTotal = Math.round(pointsEquipements + pointsMaintenance);

    const indicateurScore = document.querySelector("#itHealthScore");

    if (pointsDisponibles > 0) {

        const scorePourcentage = Math.round(
            (scoreTotal / pointsDisponibles) * 100
        );

        indicateurScore.textContent = scorePourcentage + " / 100";

        gererHistoriqueHealthScore(scorePourcentage);

        indicateurScore.style.setProperty("--score", scorePourcentage);

    } else {

        indicateurScore.textContent = "--";

        document.querySelector("#healthScoreEvolution").textContent =
            "En attente de données";

        indicateurScore.style.setProperty("--score", 0);

    }
    afficherAlertesDashboard();

}


function afficherAlertesDashboard() {

    const conteneur = document.querySelector("#alertesDashboard");

    if (!conteneur) return;

    const alertes = [];

    // Incidents urgents
    incidents.forEach(incident => {

        if (incident.priorite === "Haute" && incident.statut !== "Résolu") {
            alertes.push({
                type: "urgent",
                titre: "Incident urgent",
                description: `${incident.equipement} · ${incident.description}`,
                statut: "Urgent",
                destination: "incidents"
            });
        }

        else if (incident.priorite === "Moyenne" && incident.statut !== "Résolu") {
            alertes.push({
                type: "attention",
                titre: "Incident à surveiller",
                incidentId: incidents.indexOf(incident),
                description: `${incident.equipement} · ${incident.description}`,
                statut: "À surveiller"
            });
        }

    });

    // Équipements en panne ou en réparation
    equipements.forEach(equipement => {

        if (equipement.statut === "Hors service") {
            alertes.push({
                type: "urgent",
                titre: "Équipement hors service",
                equipementId: equipements.indexOf(equipement),
                description: `${equipement.nom} · ${equipement.client}`,
                statut: "En panne",
                destination: "equipements"
            });
        }

        else if (equipement.statut === "En réparation") {
            alertes.push({
                type: "attention",
                titre: "Équipement en réparation",
                equipementId: equipements.indexOf(equipement),
                description: `${equipement.nom} · ${equipement.client}`,
                statut: "En réparation",
                destination: "equipements"
            });
        }

    });

    // Affichage des alertes
    if (alertes.length === 0) {

        conteneur.innerHTML = `
        <p class="aucune-alerte">
            <i data-lucide="check-circle"></i>
            Aucune alerte importante
        </p>
    `;

    } else {

        conteneur.innerHTML = alertes.map(alerte => `
        <div class="alerte-item ${alerte.type}"
             data-target="${alerte.destination}"
             data-incident-id="${alerte.incidentId ?? ""}"
             data-equipement-id="${alerte.equipementId ?? ""}">

            <div class="alerte-infos">
                <strong>${alerte.titre}</strong>
                <span>${alerte.description}</span>
            </div>

            <span class="alerte-statut">${alerte.statut}</span>
        </div>
    `).join("");

    }
    // Actualiser les icônes
    if (window.lucide) {
        lucide.createIcons();
    }

    conteneur.querySelectorAll(".alerte-item[data-target]").forEach(alerte => {
        alerte.addEventListener("click", () => {

            const destination = alerte.dataset.target;

            const lienSidebar = document.querySelector(
                `.sidebar-menu a[href="#${destination}"]`
            );

            if (lienSidebar) {
                lienSidebar.click();
                window.scrollTo({ top: 0, behavior: "smooth" });

                if (destination === "equipements") {
                    afficherEquipements(alerte.dataset.equipementId);
                }

                if (destination === "incidents") {
                    afficherIncidents(false, Number(alerte.dataset.incidentId));
                }
            }
        });
    });
}

// =====================================
// ITORA - EVOLUTION DU PARC INFORMATIQUE
// =====================================

let graphiqueEvolution = null;

function actualiserGraphiqueEvolution() {

    const canvas = document.querySelector("#evolutionChart");

    if (!canvas) return;

    // Les 6 derniers mois
    const maintenant = new Date();
    const mois = [];

    for (let i = 5; i >= 0; i--) {

        const date = new Date(
            maintenant.getFullYear(),
            maintenant.getMonth() - i,
            1
        );

        mois.push(date);

    }

    const labels = mois.map(date =>
        date.toLocaleDateString("fr-FR", {
            month: "short",
            year: "numeric"
        })
    );


    const donneesClients = [12, 15, 18, 22, 27, 32];
    // Calcul du nombre cumulé de clients
    //calcule automatique
    // const donneesClients = mois.map(date => {

    //     const finDuMois = new Date(
    //         date.getFullYear(),
    //         date.getMonth() + 1,
    //         0, 23, 59, 59, 999
    //     );

    //     return clients.filter(client =>
    //         client.dateCreation &&
    //         new Date(client.dateCreation) <= finDuMois
    //     ).length;

    // });

    // Calcul du nombre cumulé d'équipements
    //calcul automatique
    // const donneesEquipements = mois.map(date => {

    //     const finDuMois = new Date(
    //         date.getFullYear(),
    //         date.getMonth() + 1,
    //         0, 23, 59, 59, 999
    //     );

    //     return equipements.filter(equipement =>
    //         equipement.dateCreation &&
    //         new Date(equipement.dateCreation) <= finDuMois
    //     ).length;

    // });
    const donneesEquipements = [28, 35, 42, 51, 63, 78];

    // Éviter de créer plusieurs graphiques
    if (graphiqueEvolution) {
        graphiqueEvolution.destroy();
    }

    graphiqueEvolution = new Chart(canvas, {

        type: "line",

        data: {
            labels: labels,

            datasets: [

                {
                    label: "Clients",
                    data: donneesClients,
                    borderColor: "#00AAFF",
                    backgroundColor: "rgba(0, 170, 255, 0.12)",
                    borderWidth: 3,
                    tension: 0.4,
                    fill: true
                },

                {
                    label: "Équipements",
                    data: donneesEquipements,
                    borderColor: "#FF4696",
                    backgroundColor: "rgba(255, 70, 150, 0.10)",
                    borderWidth: 3,
                    tension: 0.4,
                    fill: true
                }

            ]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: false
                }
            },

            scales: {
                x: {
                    ticks: {
                        color: "#A9C9F5"
                    },
                    grid: {
                        color: "rgba(150, 170, 210, 0.08)"
                    }
                },

                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0,
                        color: "#A9C9F5"
                    },
                    grid: {
                        color: "rgba(150, 170, 210, 0.12)"
                    }
                }
            }
        }

    });

}

// Afficher les clients au chargement
afficherClients();
chargerClients();
// Afficher les équipements au chargement
afficherEquipements();
// Afficher les incidents au chargement
afficherIncidents();
afficherInterventions();
afficherMissionsDashboard();
actualiserStatistiquesInterventions()
afficherTechniciens();
chargerTechniciensIntervention();
actualiserStatistiquesTechniciens();
actualiserDashboard();
actualiserGraphiqueEvolution();
// NAVIGATION ENTRE LES PAGES ITORA

const liensMenu = document.querySelectorAll(".sidebar-menu a");

const pages = document.querySelectorAll(".page-section");

liensMenu.forEach(function (lien) {

    lien.addEventListener("click", function (e) {

        e.preventDefault();
        window.scrollTo(0, 0);

        const pageCible = lien.getAttribute("href").substring(1);

        pages.forEach(function (page) {
            page.classList.remove("active");
        });

        const page = document.getElementById(pageCible);

        // Actualiser le contenu de la page sélectionnée
        if (pageCible === "equipements") {
            afficherEquipements();
        }

        if (pageCible === "incidents") {
            afficherIncidents();
        }

        if (page) {
            page.classList.add("active");
        }

        liensMenu.forEach(function (item) {
            item.classList.remove("active");
        });

        lien.classList.add("active");

    });

});
/* ==================================
   ITORA - MENU MOBILE
================================== */
const menuToggle = document.getElementById("menuToggle");
const sidebarMobile = document.querySelector(".sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

// OUVRIR LE MENU

menuToggle.addEventListener("click", function () {

    sidebarMobile.classList.add("active");
    sidebarOverlay.classList.add("active");
    menuToggle.classList.add("menu-hidden");

});

// FERMER EN CLIQUANT SUR LE FOND

sidebarOverlay.addEventListener("click", function () {

    sidebarMobile.classList.remove("active");
    sidebarOverlay.classList.remove("active");
    menuToggle.classList.remove("menu-hidden");

});

// FERMER APRÈS AVOIR CHOISI UNE PAGE

liensMenu.forEach(function (lien) {

    lien.addEventListener("click", function () {

        sidebarMobile.classList.remove("active");
        sidebarOverlay.classList.remove("active");
        menuToggle.classList.remove("menu-hidden");

    });

});
// DATE ET HEURE DU DASHBOARD

function actualiserDateHeure() {

    const maintenant = new Date();

    const date = maintenant.toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    const heure = maintenant.toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    document.getElementById("dateJour").textContent = date;
    document.getElementById("heureActuelle").textContent = heure;
}

actualiserDateHeure();

setInterval(actualiserDateHeure, 1000);

// AFFICHER LES TECHNICIENS

function afficherTechniciens() {

    listeTechniciens.innerHTML = "";

    techniciens.forEach(function (technicien) {

        const index = techniciens.indexOf(technicien);

        const ligne = document.createElement("tr");

        ligne.innerHTML = `
            <td>${technicien.nom}</td>
            <td>${technicien.prenom}</td>
            <td>${technicien.email}</td>
            <td>${technicien.telephone}</td>
            <td>${technicien.specialite}</td>
            <td>${technicien.statut}</td>
            <td>
                <button class="btn-modifier" onclick="modifierTechnicien(${index})">
                    Modifier
                </button>

                <button class="btn-supprimer" onclick="supprimerTechnicien(${index})">
                    Supprimer
                </button>
            </td>
        `;

        listeTechniciens.appendChild(ligne);

    });

}

// MODIFIER UN TECHNICIEN

function modifierTechnicien(index) {

    const technicien = techniciens[index];

    ouvrirModal("Modifier un technicien", `

        <label>Nom</label>
        <input type="text" id="modifNomTechnicien" value="${technicien.nom}" required>

        <label>Prénom</label>
        <input type="text" id="modifPrenomTechnicien" value="${technicien.prenom}" required>

        <label>Email</label>
        <input type="email" id="modifEmailTechnicien" value="${technicien.email}" required>

        <label>Téléphone</label>
        <input type="tel" id="modifTelephoneTechnicien" value="${technicien.telephone}" required>

        <label>Spécialité</label>
        <input type="text" id="modifSpecialiteTechnicien" value="${technicien.specialite}" required>

        <label>Statut</label>
        <select id="modifStatutTechnicien">
            <option value="Actif" ${technicien.statut === "Actif" ? "selected" : ""}>Actif</option>
            <option value="Inactif" ${technicien.statut === "Inactif" ? "selected" : ""}>Inactif</option>
        </select>

    `);

    formulaireModification.onsubmit = function (event) {

        event.preventDefault();

        technicien.nom = document.querySelector("#modifNomTechnicien").value;
        technicien.prenom = document.querySelector("#modifPrenomTechnicien").value;
        technicien.email = document.querySelector("#modifEmailTechnicien").value;
        technicien.telephone = document.querySelector("#modifTelephoneTechnicien").value;
        technicien.specialite = document.querySelector("#modifSpecialiteTechnicien").value;
        technicien.statut = document.querySelector("#modifStatutTechnicien").value;

        localStorage.setItem("techniciens", JSON.stringify(techniciens));

        afficherTechniciens();
        actualiserStatistiquesTechniciens();
        actualiserDashboard();

        afficherNotification("Technicien modifié avec succès.", "succes");

        fermerFenetreModal();

    };

}
// SUPPRIMER UN TECHNICIEN

function supprimerTechnicien(index) {

    const technicien = techniciens[index];

    ouvrirModal("Supprimer un technicien", `
        <p>Voulez-vous vraiment supprimer le technicien
        <strong>${technicien.prenom} ${technicien.nom}</strong> ?</p>
    `);

    const boutonEnregistrer = formulaireModification.querySelector('button[type="submit"]');

    boutonEnregistrer.textContent = "Supprimer";
    boutonEnregistrer.classList.add("btn-supprimer");

    formulaireModification.onsubmit = function (event) {

        event.preventDefault();

        techniciens.splice(index, 1);

        localStorage.setItem("techniciens", JSON.stringify(techniciens));

        afficherTechniciens();
        actualiserStatistiquesTechniciens();
        actualiserDashboard();

        afficherNotification("Technicien supprimé avec succès.", "succes");

        fermerFenetreModal();

    };

}
// ACTUALISER LES STATISTIQUES DES TECHNICIENS

function actualiserStatistiquesTechniciens() {

    document.querySelector("#totalTechniciens").textContent = techniciens.length;

    const techniciensActifs = techniciens.filter(function (technicien) {
        return technicien.statut === "Actif";
    }).length;

    document.querySelector("#techniciensActifs").textContent = techniciensActifs;
    document.querySelector("#techniciensActifs").textContent = techniciensActifs;

}
// ACTUALISER LES STATISTIQUES DES INTERVENTIONS

function actualiserStatistiquesInterventions() {

    // Total des interventions
    document.querySelector("#totalInterventionsPage").textContent = interventions.length;

    // Interventions terminées
    const interventionsTerminees = interventions.filter(function (intervention) {
        return intervention.resultat === "Terminée";
    }).length;

    document.querySelector("#interventionsTerminees").textContent = interventionsTerminees;

    // Interventions en cours
    const interventionsEnCours = interventions.filter(function (intervention) {
        return intervention.resultat === "En cours";
    }).length;

    document.querySelector("#interventionsEnCours").textContent = interventionsEnCours;

}
// AJOUTER UN TECHNICIEN

technicienForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const technicien = {
        nom: document.querySelector("#nomTechnicien").value,
        prenom: document.querySelector("#prenomTechnicien").value,
        email: document.querySelector("#emailTechnicien").value,
        telephone: document.querySelector("#telephoneTechnicien").value,
        specialite: document.querySelector("#specialiteTechnicien").value,
        statut: document.querySelector("#statutTechnicien").value
    };

    techniciens.push(technicien);

    localStorage.setItem("techniciens", JSON.stringify(techniciens));

    afficherTechniciens();
    actualiserDashboard();

    technicienForm.reset();

    afficherNotification("Technicien ajouté avec succès.", "succes");

});

document.querySelectorAll(".dashboard-card[data-target]").forEach(carte => {
    carte.addEventListener("click", () => {
        const destination = carte.dataset.target;

        const lienSidebar = document.querySelector(
            `.sidebar-menu a[href="#${destination}"]`
        );

        if (lienSidebar) {
            lienSidebar.click();

            if (carte.dataset.filter === "ouverts") {
                afficherIncidents(true);
            }

            if (carte.dataset.filter === "reparation") {
                afficherEquipements(null, "En réparation");
            }
        }
    });
});

// ==================================
// ITORA - CHAT ET MESSAGES
// ==================================

const listeConversations = document.querySelector("#listeConversations");
const rechercheSolution = document.querySelector("#rechercheSolution");
const rechercheConversation = document.querySelector("#rechercheConversation");
const chatForm = document.querySelector("#chatForm");
const chatMessageInput = document.querySelector("#chatMessageInput");
const chatMessages = document.querySelector("#chatMessages");


// CONVERSATION DE DEMONSTRATION
if (incidents.length > 0) {

    const incidentDemo = incidents[0];

    const conversationDemo =
        incidentDemo.client + "|" +
        incidentDemo.equipement + "|" +
        incidentDemo.description;

    messagesChat.push(
        {
            conversation: conversationDemo,
            auteur: "Thomas",
            contenu: "Bonjour, le PC du client ne démarre plus. L'écran reste noir.",
            date: "08/12/2026 09:32"
        },
        {
            conversation: conversationDemo,
            auteur: "Lucas",
            contenu: "Tu as vérifié l'alimentation et les branchements de l'écran ?",
            date: "08/12/2026 09:34"
        },
        {
            conversation: conversationDemo,
            auteur: "Thomas",
            contenu: "Oui, je vais tester avec un autre écran.",
            date: "08/12/2026 09:36"
        },
        {
            conversation: conversationDemo,
            auteur: "Lucas",
            contenu: "Vérifie aussi la mémoire RAM si le problème persiste.",
            date: "08/12/2026 09:38"
        },
        {
            conversation: conversationDemo,
            auteur: "Thomas",
            contenu: "C'était la RAM ! Le PC redémarre normalement. Merci !",
            date: "08/12/2026 09:45"
        }
    );

    localStorage.setItem("messagesChat", JSON.stringify(messagesChat));
}

console.log("Incidents :", incidents);
console.log("Messages Chat :", messagesChat);
// Afficher les conversations
function afficherConversations() {

    listeConversations.innerHTML = "";

    const recherche = rechercheConversation.value.toLowerCase().trim();

    incidents.forEach(function (incident) {

        const cle = incident.client + "|" +
            incident.equipement + "|" +
            incident.description;

        const texte = (
            incident.client + " " +
            incident.equipement + " " +
            incident.description
        ).toLowerCase();

        if (!texte.includes(recherche)) return;

        const bouton = document.createElement("button");
        bouton.type = "button";
        bouton.className = "chat-conversation-item";
        bouton.textContent =
            incident.client + " — " +
            incident.equipement + " | " +
            incident.statut;

        bouton.addEventListener("click", function () {

            document.querySelectorAll(".chat-conversation-item").forEach(function (item) {
                item.classList.remove("active");
            });

            bouton.classList.add("active");

            conversationSelectionnee = cle;

            document.querySelector("#chatTitre").textContent =
                incident.client + " — " + incident.equipement;

            const chatStatut = document.querySelector("#chatStatut");

            chatStatut.textContent = incident.statut;
            chatStatut.className = "chat-statut";

            const statut = incident.statut.trim().toLowerCase();

            if (statut === "résolu" || statut === "resolu") {
                chatStatut.classList.add("chat-statut-resolu");
            } else if (statut === "en cours") {
                chatStatut.classList.add("chat-statut-encours");
            } else {
                chatStatut.classList.add("chat-statut-attente");
            }

            document.querySelector("#chatSousTitre").textContent =
                incident.description + " | " + incident.statut;

            afficherMessages();

        });

        listeConversations.appendChild(bouton);
    });

    if (listeConversations.innerHTML === "") {
        listeConversations.textContent = "Aucun incident trouvé.";
    }
}

// Afficher les messages
function afficherMessages() {

    chatMessages.innerHTML = "";

    const messages = messagesChat.filter(function (message) {
        return message.conversation === conversationSelectionnee;
    });

    if (messages.length === 0) {
        chatMessages.textContent = "Aucun message pour le moment.";
        return;
    }

    messages.forEach(function (message) {

        const bloc = document.createElement("div");
        bloc.className = message.auteur === "Moi"
            ? "chat-message message-moi"
            : "chat-message message-recu";

        const auteur = document.createElement("strong");
        auteur.textContent = message.auteur;

        const contenu = document.createElement("p");
        contenu.textContent = message.contenu;

        const date = document.createElement("small");
        date.textContent = message.date || "";

        bloc.appendChild(auteur);
        bloc.appendChild(contenu);
        bloc.appendChild(date);

        chatMessages.appendChild(bloc);
    });

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Envoyer un message
chatForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const contenu = chatMessageInput.value.trim();

    if (contenu === "" || conversationSelectionnee === null) {
        return;
    }

    messagesChat.push({
        conversation: conversationSelectionnee,
        auteur: "Moi",
        contenu: contenu,
        date: new Date().toLocaleString("fr-FR")
    });

    localStorage.setItem("messagesChat", JSON.stringify(messagesChat));

    chatMessageInput.value = "";

    afficherMessages();
});

// Recherche
rechercheConversation.addEventListener("input", afficherConversations);

// Recherche dans les messages
rechercheSolution.addEventListener("input", function () {

    const recherche = rechercheSolution.value.toLowerCase().trim();

    if (conversationSelectionnee === null) {
        return;
    }

    const messagesFiltres = messagesChat.filter(function (message) {
        return message.conversation === conversationSelectionnee &&
            message.contenu.toLowerCase().includes(recherche);
    });

    chatMessages.innerHTML = "";

    messagesFiltres.forEach(function (message) {

        const bloc = document.createElement("div");
        bloc.className = "chat-message";

        const auteur = document.createElement("strong");
        auteur.textContent = message.auteur;

        const contenu = document.createElement("p");
        contenu.textContent = message.contenu;

        const date = document.createElement("small");
        date.textContent = message.date || "";

        bloc.appendChild(auteur);
        bloc.appendChild(contenu);
        bloc.appendChild(date);

        chatMessages.appendChild(bloc);
    });

});

// CALCUL DES STATISTIQUES DU CHAT
function actualiserStatistiquesChat() {

    const totalConversations = incidents.length;

    const totalEnCours = incidents.filter(function (incident) {
        return incident.statut.trim().toLowerCase() === "en cours";
    }).length;

    const totalResolus = incidents.filter(function (incident) {
        const statut = incident.statut.trim().toLowerCase();
        return statut === "résolu" || statut === "resolu";
    }).length;

    document.querySelector("#chatTotalConversations").textContent = totalConversations;
    document.querySelector("#chatTotalEnCours").textContent = totalEnCours;
    document.querySelector("#chatTotalResolus").textContent = totalResolus;
}

// Chargement initial
afficherConversations();
actualiserStatistiquesChat();
afficherContactsDM();
// Effacer la recherche de solutions
document.querySelector("#effacerRechercheSolution").addEventListener("click", function () {

    rechercheSolution.value = "";

    afficherMessages();

});

// ITORA - SAUVEGARDE DU MODE DE GESTION

const choixModeGestion = document.querySelectorAll('input[name="modeGestion"]');
const boutonEnregistrerMode = document.getElementById("enregistrerModeGestion");

// Récupérer le mode déjà enregistré
const modeEnregistre = localStorage.getItem("modeGestion");

if (modeEnregistre) {
    choixModeGestion.forEach(function (choix) {
        if (choix.value === modeEnregistre) {
            choix.checked = true;
        }
    });
}

// Enregistrer le nouveau choix
boutonEnregistrerMode.addEventListener("click", function () {

    const choixSelectionne = document.querySelector('input[name="modeGestion"]:checked');

    if (!choixSelectionne) {
        alert("Veuillez choisir un mode de gestion.");
        return;
    }

    localStorage.setItem("modeGestion", choixSelectionne.value);
    adapterMenuModeGestion();

    afficherNotification("Mode de gestion enregistré avec succès !", "succes");
});
// ITORA - ADAPTATION DU MENU SELON LE MODE

const menuClients = document.getElementById("menuClients");

function adapterMenuModeGestion() {

    const mode = localStorage.getItem("modeGestion");
    const pageClients = document.querySelector(".page-clients");

    if (mode === "entreprise") {
        menuClients.style.display = "none";
        pageClients.style.display = "none";
    } else {
        menuClients.style.display = "flex";
        pageClients.style.display = "";
    }
}

// Appliquer le mode enregistré
adapterMenuModeGestion();


// ==========================
// CONNEXION ITORA
// ==========================

const pageConnexion = document.getElementById("pageConnexion");
const loginForm = document.getElementById("loginForm");


loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (email === "" || password === "") {
        afficherNotification("Veuillez remplir tous les champs.", "erreur");
        return;
    }

    const rememberMe = document.getElementById("rememberMe").checked;

    if (rememberMe) {
        localStorage.setItem("itoraConnecte", "true");
    } else {
        localStorage.removeItem("itoraConnecte");
        sessionStorage.setItem("itoraConnecte", "true");
    }
    pageConnexion.style.display = "none";

    afficherNotification("Connexion réussie ! Bienvenue sur ITORA.", "succes");
});

// Vérifier la session au chargement de la page
// Vérifier si l'utilisateur est connecté
if (
    localStorage.getItem("itoraConnecte") === "true" ||
    sessionStorage.getItem("itoraConnecte") === "true"
) {
    pageConnexion.style.display = "none";
} else {
    pageConnexion.style.display = "flex";
}
// ==========================
// DECONNEXION ITORA
// ==========================

const logoutButton = document.getElementById("logoutButton");

logoutButton.addEventListener("click", function () {

    localStorage.removeItem("itoraConnecte");
    sessionStorage.removeItem("itoraConnecte");

    pageConnexion.style.display = "flex";

    document.getElementById("loginForm").reset();

    afficherNotification("Vous êtes déconnecté.", "info");
});

// Afficher / masquer le mot de passe

const togglePassword = document.getElementById("togglePassword");
const loginPassword = document.getElementById("loginPassword");

// Masquer l'œil au départ
togglePassword.style.display = "none";

// Afficher l'œil quand on écrit
loginPassword.addEventListener("input", function () {
    togglePassword.style.display =
        loginPassword.value.length > 0 ? "block" : "none";
});

togglePassword.addEventListener("click", function () {
    if (loginPassword.type === "password") {
        loginPassword.type = "text";

        togglePassword.innerHTML = `
            <svg viewBox="0 0 24 24" width="17" height="17"
                fill="none" stroke="currentColor"
                stroke-width="1.5" stroke-linecap="round"
                stroke-linejoin="round">
                <path d="M3 3l18 18"/>
                <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/>
                <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a14 14 0 0 1-3.1 3.8"/>
                <path d="M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7a10 10 0 0 0 4-.8"/>
            </svg>`;
    } else {
        loginPassword.type = "password";

        togglePassword.innerHTML = `
            <svg viewBox="0 0 24 24" width="17" height="17"
                fill="none" stroke="currentColor"
                stroke-width="1.5" stroke-linecap="round"
                stroke-linejoin="round">
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/>
                <circle cx="12" cy="12" r="3"/>
            </svg>`;
    }
});


// ==========================
// MOT DE PASSE OUBLIE
// ==========================

const forgotPassword = document.getElementById("forgotPassword");
const forgotPasswordModal = document.getElementById("forgotPasswordModal");
const closeRecovery = document.getElementById("closeRecovery");
const recoveryButton = document.getElementById("recoveryButton");
const recoveryEmail = document.getElementById("recoveryEmail");

// Ouvrir la fenêtre
forgotPassword.addEventListener("click", function (event) {
    event.preventDefault();
    forgotPasswordModal.style.display = "flex";

    recoveryEmail.value = document.getElementById("loginEmail").value;
});

// Fermer la fenêtre
closeRecovery.addEventListener("click", function () {
    forgotPasswordModal.style.display = "none";
});

// Envoyer la demande
recoveryButton.addEventListener("click", function () {
    const email = recoveryEmail.value.trim();

    if (email === "") {
        afficherNotification("Veuillez saisir votre adresse email.", "erreur");
        return;
    }

    if (!recoveryEmail.checkValidity()) {
        afficherNotification("Veuillez saisir une adresse email valide.", "erreur");
        return;
    }

    afficherNotification(
        "Demande enregistrée. La réinitialisation réelle nécessitera un serveur.",
        "info"
    );

    forgotPasswordModal.style.display = "none";
});


// ==========================
// NAVIGATION CONNEXION / INSCRIPTION
// ==========================

const registerCard = document.getElementById("registerCard");
const openRegister = document.getElementById("openRegister");
const backToLogin = document.getElementById("backToLogin");

// Ouvrir l'inscription
openRegister.addEventListener("click", function (event) {
    event.preventDefault();

    document.querySelector(".login-card").style.display = "none";
    forgotPasswordModal.style.display = "none";
    registerCard.style.display = "block";
});

// Revenir à la connexion
backToLogin.addEventListener("click", function (event) {
    event.preventDefault();

    registerCard.style.display = "none";
    document.querySelector(".login-card").style.display = "block";
});


// ==========================
// FORMULAIRE D'INSCRIPTION
// ==========================

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const entreprise = document.getElementById("registerCompany").value.trim();
    const nom = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!entreprise || !nom || !email || !password || !confirmPassword) {
        afficherNotification("Veuillez remplir tous les champs.", "erreur");
        return;
    }

    if (password.length < 8) {
        afficherNotification("Le mot de passe doit contenir au moins 8 caractères.", "erreur");
        return;
    }

    if (password !== confirmPassword) {
        afficherNotification("Les mots de passe ne correspondent pas.", "erreur");
        return;
    }

    document.getElementById("loginEmail").value = email;

    registerForm.reset();
    registerCard.style.display = "none";
    document.querySelector("#pageConnexion .login-card").style.display = "block";

    afficherNotification("Formulaire validé ! La création réelle du compte nécessitera un serveur.", "succes");
});

// ==========================
// MODIFICATION DU PROFIL
// ==========================

const editProfileBtn = document.getElementById("editProfileBtn");
const saveProfileBtn = document.getElementById("saveProfileBtn");
const cancelProfileBtn = document.getElementById("cancelProfileBtn");
const profileActions = document.getElementById("profileActions");
const editProfessionalBtn = document.getElementById("editProfessionalBtn");
const professionalActions = document.getElementById("professionalActions");
const saveProfessionalBtn = document.getElementById("saveProfessionalBtn");
const cancelProfessionalBtn = document.getElementById("cancelProfessionalBtn");
const profileFields = [
    {
        display: document.getElementById("profileName"),
        input: document.getElementById("editProfileName"),
        defaultValue: "Samuel Bekhit"
    },
    {
        display: document.getElementById("profileEmail"),
        input: document.getElementById("editProfileEmail"),
        defaultValue: "Non renseignée"
    },
    {
        display: document.getElementById("profilePhone"),
        input: document.getElementById("editProfilePhone"),
        defaultValue: "Non renseigné"
    },
    {
        display: document.getElementById("profileLocation"),
        input: document.getElementById("editProfileLocation"),
        defaultValue: "Non renseignée"
    },
    {
        display: document.getElementById("profileCompany"),
        input: document.getElementById("editProfileCompany"),
        defaultValue: "ITORA"
    },
    {
        display: document.getElementById("profileJob"),
        input: document.getElementById("editProfileJob"),
        defaultValue: "Administrateur"
    }
];

const professionalFields = [
    {
        display: document.getElementById("profileCompany"),
        input: document.getElementById("editProfileCompany")
    },
    {
        display: document.getElementById("profileJob"),
        input: document.getElementById("editProfileJob")
    },
    {
        display: document.getElementById("profileAccountType"),
        input: document.getElementById("editProfileAccountType")
    },
    {
        display: document.getElementById("profileAccountStatus"),
        input: document.getElementById("editProfileAccountStatus")
    }
];

editProfessionalBtn.addEventListener("click", function () {
    professionalFields.forEach(function (field) {
        field.input.value = field.display.textContent;
        field.input.hidden = false;
        field.display.hidden = true;
    });

    professionalActions.hidden = false;
    editProfessionalBtn.hidden = true;
});
// Enregistrer les informations professionnelles
saveProfessionalBtn.addEventListener("click", function () {

    const champVide = professionalFields.some(function (field) {
        return field.input.value.trim() === "";
    });

    if (champVide) {
        afficherNotification("Veuillez remplir tous les champs.", "erreur");
        return;
    }

    // Récupérer les informations déjà enregistrées
    const profilEnregistre = JSON.parse(
        localStorage.getItem("itoraProfil") || "[]"
    );

    // Ajouter les informations professionnelles
    professionalFields.forEach(function (field, index) {
        const valeur = field.input.value.trim();

        field.display.textContent = valeur;
        field.input.hidden = true;
        field.display.hidden = false;

        profilEnregistre[index + 6] = valeur;
    });

    // Sauvegarder toutes les informations
    localStorage.setItem("itoraProfil", JSON.stringify(profilEnregistre));

    professionalActions.hidden = true;
    editProfessionalBtn.hidden = false;

    afficherNotification("Informations professionnelles sauvegardées.", "succes");
});

// Annuler les modifications professionnelles
cancelProfessionalBtn.addEventListener("click", function () {

    professionalFields.forEach(function (field) {
        field.input.value = field.display.textContent;
        field.input.hidden = true;
        field.display.hidden = false;
    });

    professionalActions.hidden = true;
    editProfessionalBtn.hidden = false;
});

// Charger les informations du profil enregistrées
const profilEnregistre = JSON.parse(
    localStorage.getItem("itoraProfil")
);

if (profilEnregistre) {

    // Charger les informations personnelles
    profileFields.forEach(function (field, index) {
        if (profilEnregistre[index] !== undefined) {
            field.display.textContent = profilEnregistre[index];
        }
    });

    // Charger les informations professionnelles
    professionalFields.forEach(function (field, index) {
        if (profilEnregistre[index + 6] !== undefined) {
            field.display.textContent = profilEnregistre[index + 6];
        }
    });
}

// Enregistrer les modifications du profil
saveProfileBtn.addEventListener("click", function () {

    const nouvellesInformations = [];

    const email = document.getElementById("editProfileEmail");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        afficherNotification("Veuillez saisir une adresse e-mail valide.", "erreur");
        return;
    }

    const champVide = profileFields.slice(0, 4).some(function (field) {
        return field.input.value.trim() === "";
    });

    if (champVide) {
        afficherNotification("Veuillez remplir tous les champs.", "erreur");
        return;
    }

    profileFields.forEach(function (field) {
        const valeur = field.input.value.trim();
        field.display.textContent = valeur;
        nouvellesInformations.push(valeur);
    });

    if (nouvellesInformations.length !== profileFields.length) {
        return;
    }

    localStorage.setItem("itoraProfil", JSON.stringify(nouvellesInformations));

    actualiserIdentiteProfil();

    profileFields.forEach(function (field) {
        field.input.hidden = true;
        field.display.hidden = false;
    });

    profileActions.hidden = true;
    editProfileBtn.hidden = false;

    afficherNotification("Profil mis à jour avec succès.", "succes");
});
// Actualiser l'identité du profil
function actualiserIdentiteProfil() {
    const nom = document.getElementById("profileName").textContent.trim();

    document.getElementById("profileIdentityName").textContent = nom;
    document.getElementById("userNameDisplay").textContent = nom;
    const initiales = nom
        .split(" ")
        .filter(mot => mot.length > 0)
        .map(mot => mot[0])
        .join("")
        .toUpperCase();

    document.getElementById("profileAvatarInitials").textContent = initiales;
}

actualiserIdentiteProfil();
// Annuler les modifications du profil
cancelProfileBtn.addEventListener("click", function () {

    profileFields.forEach(function (field) {
        field.input.value = field.display.textContent;
        field.input.hidden = true;
        field.display.hidden = false;
    });

    profileActions.hidden = true;
    editProfileBtn.hidden = false;
});

// Ouvrir la modification
editProfileBtn.addEventListener("click", function () {

    profileFields.forEach(function (field) {
        field.input.value =
            field.display.textContent === field.defaultValue
                ? ""
                : field.display.textContent;

        field.display.hidden = true;
        field.input.hidden = false;
    });

    profileActions.hidden = false;
    editProfileBtn.hidden = true;
});

// ==========================
// MODIFICATION DU MOT DE PASSE
// ==========================

const changePasswordBtn = document.getElementById("changePasswordBtn");
const passwordModal = document.getElementById("passwordModal");
const closePasswordModal = document.getElementById("closePasswordModal");

const closePasswordX = document.getElementById("closePasswordX");

changePasswordBtn.addEventListener("click", function () {
    passwordModal.style.display = "flex";
});

closePasswordModal.addEventListener("click", function () {
    passwordModal.style.display = "none";
    reinitialiserPasswordModal();
});

closePasswordX.addEventListener("click", function () {
    passwordModal.style.display = "none";
    reinitialiserPasswordModal();
});

passwordModal.addEventListener("click", function (event) {
    if (event.target === passwordModal) {
        passwordModal.style.display = "none";
        reinitialiserPasswordModal();
    }

});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && passwordModal.style.display === "flex") {
        passwordModal.style.display = "none";
        reinitialiserPasswordModal();
    }
});

// Réinitialiser les champs à la fermeture
function reinitialiserPasswordModal() {
    ["oldPassword", "newPassword", "confirmNewPassword"].forEach(function (id) {
        const input = document.getElementById(id);
        input.value = "";
        input.type = "password";
    });

    document.querySelectorAll(".toggle-profile-password").forEach(function (button) {
        button.textContent = "Afficher";
    });
}

// Afficher / masquer les mots de passe du profil

const toggleProfilePasswords = document.querySelectorAll(".toggle-profile-password");

toggleProfilePasswords.forEach(function (button) {
    button.addEventListener("click", function () {
        const targetId = button.dataset.target;
        const passwordInput = document.getElementById(targetId);

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            button.textContent = "Masquer";
        } else {
            passwordInput.type = "password";
            button.textContent = "Afficher";
        }
    });
});
// Enregistrer le nouveau mot de passe
const savePasswordBtn = document.getElementById("savePasswordBtn");

savePasswordBtn.addEventListener("click", function () {
    const ancien = document.getElementById("oldPassword").value;
    const nouveau = document.getElementById("newPassword").value;
    const confirmation = document.getElementById("confirmNewPassword").value;

    if (!ancien || !nouveau || !confirmation) {
        afficherNotification("Veuillez remplir tous les champs.", "erreur");
        return;
    }

    if (nouveau.length < 8) {
        afficherNotification("Le nouveau mot de passe doit contenir au moins 8 caractères.", "erreur");
        return;
    }

    if (nouveau !== confirmation) {
        afficherNotification("Les nouveaux mots de passe ne correspondent pas.", "erreur");
        return;
    }

    if (ancien === nouveau) {
        afficherNotification("Le nouveau mot de passe doit être différent de l'ancien.", "erreur");
        return;
    }
    afficherNotification("Validation réussie. Le changement réel nécessitera un serveur.", "info");

    passwordModal.style.display = "none";
    reinitialiserPasswordModal();

    document.getElementById("oldPassword").value = "";
    document.getElementById("newPassword").value = "";
    document.getElementById("confirmNewPassword").value = "";
});
// Ouvrir la page Profil depuis l'icône en haut
const openProfileBtn = document.getElementById("openProfileBtn");

openProfileBtn.addEventListener("click", function () {
    document.querySelectorAll(".page-section").forEach(function (page) {
        page.classList.remove("active");
    });

    document.getElementById("profil").classList.add("active");
});
// ==========================
// NAVIGATION DU PROFIL
// ==========================

const profileTabs = document.querySelectorAll(".profile-tab");
const profileTabContents = document.querySelectorAll(".profile-tab-content");

profileTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {

        // Retirer la sélection actuelle
        profileTabs.forEach(function (item) {
            item.classList.remove("active");
        });

        profileTabContents.forEach(function (content) {
            content.classList.remove("active");
        });

        // Activer la rubrique sélectionnée
        tab.classList.add("active");

        const target = document.getElementById(tab.dataset.tab);

        if (target) {
            target.classList.add("active");
        }
    });
});
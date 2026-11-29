/**
 * CONFIGURATION DE L'APPLICATION AIPE FERRIÈRES-EN-BRIE (V8)
 * Remplacez API_URL par l'URL /exec de votre Google Apps Script déployé (V5).
 */
const API_URL = "https://script.google.com/macros/s/AKfycbyOkbHVL8dKjeQKUttSy2OkCkTk3JqhG_TiiD6cYV9a3fkso3_DDkYyjWUxMgIcS1AdCw/exec";

const DEFAULT_CONSEIL_MOIS = "La météo des émotions : Le soir au dîner, proposez à votre enfant de décrire sa journée avec un temps météo (soleil, nuage, éclair, arc-en-ciel) pour l'aider à mettre des mots sur ses ressentis sans jugement.";

const DEMO_DATA = {
  conseilMois: DEFAULT_CONSEIL_MOIS,
  actualites: [
    { ID: "ACT-001", Titre: "Bienvenue sur l'application AIPE Ferrières-en-Brie", Contenu: "L'Association Indépendante des Parents d'Élèves (AIPE) représente les familles aux conseils d'école du groupe scolaire de la Taffarette (Maternelle et Élémentaire) et organise des manifestations festives pour le bien-être des enfants et des parents.", Categorie: "Info", Statut: "Actif", Date_Pub: "2026-11-28", Auteur_RPE: "AIPE Ferrières" },
    { ID: "ACT-002", Titre: "Menus de la semaine (suivi @aipe.77164)", Contenu: "Les menus de la semaine et informations de restauration/vie scolaire sont partagés régulièrement via notre compte Instagram @aipe.77164 et le Portail Famille de la mairie.", Categorie: "Cantine & Menus", Statut: "Actif", Date_Pub: "2026-11-28", Auteur_RPE: "AIPE Ferrières" }
  ],
  agenda: [
    { ID: "AGE-001", Titre: "Conseil d'école — Groupe scolaire de la Taffarette", Date: "2026-12-10", Date_Fin: "2026-12-10", Heure: "18:00", Lieu: "Groupe scolaire de la Taffarette (Ferrières-en-Brie)", Ecole: "Les deux", Description: "Réunion institutionnelle réunissant l'équipe enseignante, la mairie et les représentants de parents d'élèves AIPE.", Modalites: "Questions des parents à transmettre aux RPE en amont", Statut: "Actif", Auteur_RPE: "AIPE Ferrières" },
    { ID: "AGE-002", Titre: "Kermesse des écoles", Date: "2027-06-19", Date_Fin: "2027-06-19", Heure: "14:00", Lieu: "Cour de l'Élémentaire", Ecole: "Les deux", Description: "Stands de jeux, tombola, buvette et spectacles des enfants.", Modalites: "Entrée libre", Statut: "Actif", Auteur_RPE: "AIPE Ferrières" }
  ],
  prevention: [
    { ID: "PREV-001", Theme: "Mon corps m'appartient", Niveau: "Maternelle", Titre_Fiche: "Les règles d'or de mon intimité", Contenu_Adulte_Enfant: "Expliquer avec des mots simples la règle du maillot de bain et l'importance du consentement dès le plus jeune âge.\n\nLes parties du corps couvertes par le maillot de bain sont privées : personne n'a le droit de les toucher ou de les regarder, sauf un parent ou un médecin pour la santé et l'hygiène, en expliquant toujours pourquoi.", Ressource_Livre_Lien: "Livre : « Non c'est non ! » de Christine Naumann-Villemin", Statut: "Actif", Auteur_RPE: "AIPE Ferrières", Images_Drive: "", Pieces_Jointes: "" },
    { ID: "PREV-002", Theme: "Mes émotions", Niveau: "Maternelle", Titre_Fiche: "La météo des émotions", Contenu_Adulte_Enfant: "Apprendre à identifier et nommer la colère, la tristesse, la peur ou la joie à travers des repères visuels simples.\n\nNommer l'émotion (« Je vois que tu es très en colère ») aide l'enfant à retrouver son calme et à se sentir compris.", Ressource_Livre_Lien: "Livre : « La couleur des émotions » d'Anna Llenas", Statut: "Actif", Auteur_RPE: "AIPE Ferrières", Images_Drive: "", Pieces_Jointes: "" },
    { ID: "PREV-003", Theme: "Le respect des autres", Niveau: "Elementaire", Titre_Fiche: "Dire non au harcèlement et aux moqueries", Contenu_Adulte_Enfant: "Sensibiliser aux différences, encourager l'empathie et apprendre à stopper une situation blessante dans la cour.\n\nLe harcèlement, c'est quand un enfant subit de façon répétée des moqueries, des insultes, des coups ou est mis à l'écart. Ce n'est jamais de la faute de la victime.", Ressource_Livre_Lien: "Numéro 3018 / Plateforme ministérielle nonauharcelement.education.gouv.fr", Statut: "Actif", Auteur_RPE: "Camille Vigier", Images_Drive: "", Pieces_Jointes: "" },
    { ID: "PREV-004", Theme: "Je peux demander de l'aide", Niveau: "Elementaire", Titre_Fiche: "Le réseau des adultes de confiance", Contenu_Adulte_Enfant: "Identifier les adultes repères (parents, enseignants, animateurs, RPE) vers qui se tourner sans crainte.\n\nSi un premier adulte n'est pas disponible ou ne comprend pas, on en parle à un deuxième adulte de sa liste jusqu'à être entendu.", Ressource_Livre_Lien: "Guide pratique AIPE & Affichage cour de récréation", Statut: "Actif", Auteur_RPE: "AIPE Ferrières", Images_Drive: "", Pieces_Jointes: "" }
  ],
  faq: [
    { ID: "FAQ-001", Categorie: "Cantine / Périscolaire", Question: "Comment inscrire mon enfant aux activités périscolaires et à la cantine ?", Reponse: "Les inscriptions s'effectuent en ligne via le portail famille de la mairie de Ferrières-en-Brie ou auprès du service enfance.", Ressource_Lien: "https://ferrieresenbrie.fr/espace-famille", Statut: "Actif", Auteur_RPE: "AIPE Ferrières" }
  ],
  ecoles: [
    { ID: "ECO-001", Etablissement: "École Maternelle de Ferrières-en-Brie", Adresse: "Rue du Pressoir, 77164 Ferrières-en-Brie", Telephone: "Mme. PRATCH - 01 64 66 12 00", Email: "ce.0770542m@ac-creteil.fr", Horaires: "Lundi, Mardi, Jeudi, Vendredi : 8h30-11h30 / 13h30-16h30", Infos_Utiles: "Accueil périscolaire dès 7h30 et jusqu'à 19h00. Cantine scolaire sur place.", Contacts_Institutionnels: "Mairie : 01 64 66 30 00" }
  ],
  rpe: [
    { ID: "RPE-001", Prenom_Nom: "Murielle Schulze Patout & Équipe AIPE", Role: "Contact & Représentants des Parents d'Élèves", Ecole_Rattachement: "Maternelle & Élémentaire", Presentation: "Association Indépendante des Parents d'Élèves (AIPE) engagée pour représenter les familles aux conseils d'école de la Taffarette et organiser des moments conviviaux.", Contact_Email: "aipe.ferrieres@gmail.com • 06 19 86 66 99", Missions_Projets: "Conseils d'école Maternelle/Élémentaire, relais des questions des parents, manifestations.", Statut: "Actif" }
  ]
};

let appData = JSON.parse(JSON.stringify(DEMO_DATA));
let currentAgendaFilter = "Tous";
let currentPrevTheme = "Mon corps m'appartient";
let currentPrevLevel = "Maternelle";
let adminSession = null;
let adminDashboardData = null;
let currentAdminTab = "questions";
let editingContext = null;

// États des éditeurs inline (Accueil, Prévention, Accordéon Agenda)
let isEditingConseil = false;
let homeNewsEditState = null;
let showPrevInlineForm = false;
let agendaAddCollapsed = true;

// Gestion des images collées par les RPE (stockées sur Google Drive)
let pastedImagesRegistry = {
  inline: [],
  admin: []
};

document.addEventListener("DOMContentLoaded", () => {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
  renderAll();
  if (API_URL) {
    fetchPublicData();
  }
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closePreventionBubble();
    closeEventBubble();
  }
});

function normalizeEventRecord(ev) {
  const clean = { ...ev };
  const d1 = String(clean.Date || "").slice(0, 10);
  let d2 = String(clean.Date_Fin || "").slice(0, 10);
  if (!d2 || d2.startsWith("1899") || d2.startsWith("1900") || d2 < d1) {
    d2 = d1;
  }
  clean.Date = d1;
  clean.Date_Fin = d2;

  let h = String(clean.Heure || "").trim();
  if (h.startsWith("1899") || h.startsWith("1900")) {
    h = "";
  }
  clean.Heure = h;
  return clean;
}

function applyPublicPayload(json) {
  if (!json) return;
  const normalizedAgenda = (json.agenda || []).map(normalizeEventRecord);
  appData = {
    ...appData,
    ...json,
    agenda: normalizedAgenda,
    conseilMois: (json.conseilMois && json.conseilMois.trim()) ? json.conseilMois : (appData.conseilMois || DEFAULT_CONSEIL_MOIS)
  };
  renderAll();
}

async function fetchPublicData() {
  try {
    const res = await fetch(`${API_URL}?action=getPublicData`);
    const json = await res.json();
    if (json.status === "success") {
      applyPublicPayload(json);
    }
  } catch (e) {
    console.warn("Mode hors-ligne ou démonstration actif.");
  }
}

function navigate(sectionId) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
  const target = document.getElementById(`sec-${sectionId}`);
  if (target) target.classList.add("active");
  const navBtn = document.getElementById(`nav-${sectionId}`);
  if (navBtn) navBtn.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderAll() {
  updateHeaderRpeBadge();
  renderHome();
  renderCalendarGrid();
  renderAgenda();
  renderPrevention();
  renderFAQ();
  renderEcolesAndRPE();
}

function updateHeaderRpeBadge() {
  const btn = document.getElementById("header-rpe-btn");
  if (!btn) return;
  if (adminSession) {
    btn.classList.add("logged-in");
    btn.textContent = "👤 " + adminSession.nomAffiche.split(" ")[0];
  } else {
    btn.classList.remove("logged-in");
    btn.textContent = "🔒 RPE";
  }
}

function getEcoleBadge(ecole) {
  if (ecole === "Maternelle") return `<span class="badge badge-mat">🔵 Maternelle</span>`;
  if (ecole === "Elementaire") return `<span class="badge badge-elem">🟠 Élémentaire</span>`;
  return `<span class="badge badge-both">🟢 Maternelle & Élémentaire</span>`;
}

function formatIsoFr(iso) {
  if (!iso || iso.length < 10) return iso || "";
  const parts = iso.slice(0, 10).split("-");
  if (parts.length !== 3) return iso;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function formatEventDateRange(ev) {
  const norm = normalizeEventRecord(ev);
  const d1 = norm.Date;
  const d2 = norm.Date_Fin;
  if (d2 && d2 !== d1 && d2 > d1) {
    return `Du ${formatIsoFr(d1)} au ${formatIsoFr(d2)}`;
  }
  return formatIsoFr(d1);
}

function formatEventDateTimeLine(ev) {
  const norm = normalizeEventRecord(ev);
  const rangeStr = formatEventDateRange(norm);
  return norm.Heure ? `${rangeStr} à ${norm.Heure}` : rangeStr;
}

// --- 1. ACCUEIL ---

function renderHome() {
  renderConseilMois();

  const evContainer = document.getElementById("home-events-list");
  const events = (appData.agenda || []).slice(0, 3);
  evContainer.innerHTML = events.length ? events.map(ev => `
    <div class="card event-card-clickable" onclick="openEventBubble('${escapeAttr(ev.ID)}')">
      <div class="card-header">
        <span class="card-title">${escapeHtml(ev.Titre)}</span>
        ${getEcoleBadge(ev.Ecole)}
      </div>
      <p style="font-size:0.85rem; color:var(--primary-dark); font-weight:600;">📆 ${escapeHtml(formatEventDateTimeLine(ev))} • 📍 ${escapeHtml(ev.Lieu)}</p>
    </div>
  `).join("") : `<p style="color:var(--text-muted);">Aucun événement à venir.</p>`;

  const newsAdminBar = document.getElementById("home-news-admin-bar");
  if (newsAdminBar) {
    newsAdminBar.innerHTML = adminSession
      ? `<button class="btn-add-inline" onclick="openHomeNewsForm('add')">➕ Publier une actualité</button>`
      : "";
  }

  renderHomeNewsEditor();

  const newsContainer = document.getElementById("home-news-list");
  const news = (appData.actualites || []).slice(0, 5);
  newsContainer.innerHTML = news.length ? news.map(n => `
    <div class="card">
      <div class="card-header">
        <span class="card-title">${escapeHtml(n.Titre)}</span>
        <span class="badge badge-info">${escapeHtml(n.Categorie || "Info")}</span>
      </div>
      <p style="font-size:0.9rem; margin-bottom:6px;">${escapeHtml(n.Contenu)}</p>
      <p style="font-size:0.76rem; color:var(--text-muted);">Publié le ${escapeHtml(n.Date_Pub)} par ${escapeHtml(n.Auteur_RPE || "RPE")}</p>
      ${adminSession ? `
        <div class="admin-actions">
          <button class="btn-edit" onclick="openHomeNewsForm('edit', '${escapeAttr(n.ID)}')">✏️ Modifier</button>
          <button class="btn-del" onclick="deleteHomeNews('${escapeAttr(n.ID)}')">🗑️ Supprimer</button>
        </div>
      ` : ""}
    </div>
  `).join("") : `<p style="color:var(--text-muted);">Aucune actualité publiée.</p>`;
}

function renderConseilMois() {
  const container = document.getElementById("conseil-mois-container");
  if (!container) return;
  const texte = appData.conseilMois || DEFAULT_CONSEIL_MOIS;

  if (adminSession && isEditingConseil) {
    container.innerHTML = `
      <div class="card conseil-box">
        <div class="card-header">
          <span class="card-title">✏️ Modifier le Conseil prévention du mois</span>
        </div>
        <form onsubmit="saveConseilMois(event)">
          <div class="form-group">
            <textarea id="conseil-mois-input" class="form-control" rows="3" required>${escapeHtml(texte)}</textarea>
          </div>
          <div class="admin-actions">
            <button type="submit" class="btn-primary">Enregistrer le conseil</button>
            <button type="button" class="chip" onclick="toggleEditConseil(false)">Annuler</button>
          </div>
        </form>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="card conseil-box">
      <div class="card-header">
        <span class="card-title">💡 Conseil prévention du mois</span>
        <span class="badge badge-both">Parent-Enfant</span>
      </div>
      <p style="font-size:0.9rem;">${escapeHtml(texte)}</p>
      ${adminSession ? `
        <div class="admin-actions">
          <button class="btn-edit" onclick="toggleEditConseil(true)">✏️ Modifier le conseil du mois</button>
        </div>
      ` : ""}
    </div>
  `;
}

function toggleEditConseil(state) {
  isEditingConseil = state;
  renderConseilMois();
}

async function saveConseilMois(e) {
  e.preventDefault();
  if (!adminSession) return;
  const val = document.getElementById("conseil-mois-input").value.trim();
  if (!val) return;

  appData.conseilMois = val;
  isEditingConseil = false;
  renderConseilMois();

  if (API_URL) {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({
          action: "updateConseilMois",
          identifiant: adminSession.identifiant,
          motDePasse: adminSession.motDePasse,
          texte: val
        })
      });
      const json = await res.json();
      if (json.status === "success" && json.adminData) {
        adminDashboardData = json.adminData;
      }
    } catch (err) {
      console.warn("Erreur sauvegarde conseil du mois", err);
    }
  }
}

function openHomeNewsForm(mode, id) {
  if (!adminSession) return;
  if (mode === "add") {
    homeNewsEditState = { mode: "add", item: { Titre: "", Categorie: "Info", Contenu: "" } };
  } else {
    const found = (appData.actualites || []).find(x => String(x.ID) === String(id));
    if (!found) return;
    homeNewsEditState = { mode: "edit", item: found };
  }
  renderHomeNewsEditor();
}

function closeHomeNewsForm() {
  homeNewsEditState = null;
  renderHomeNewsEditor();
}

function renderHomeNewsEditor() {
  const box = document.getElementById("home-news-editor");
  if (!box) return;
  if (!adminSession || !homeNewsEditState) {
    box.innerHTML = "";
    return;
  }
  const isEdit = homeNewsEditState.mode === "edit";
  const it = homeNewsEditState.item;
  box.innerHTML = `
    <div class="edit-modal-box">
      <h4 style="margin-bottom:10px; color:var(--primary-dark);">${isEdit ? "✏️ Modifier l'actualité" : "➕ Publier une nouvelle actualité"}</h4>
      <form onsubmit="submitHomeNewsForm(event)">
        <div class="form-group">
          <label>Titre *</label>
          <input type="text" name="Titre" class="form-control" value="${escapeHtml(it.Titre || "")}" required>
        </div>
        <div class="form-group">
          <label>Catégorie</label>
          <input type="text" name="Categorie" class="form-control" value="${escapeHtml(it.Categorie || "Info")}">
        </div>
        <div class="form-group">
          <label>Contenu *</label>
          <textarea name="Contenu" class="form-control" rows="3" required>${escapeHtml(it.Contenu || "")}</textarea>
        </div>
        <div class="admin-actions">
          <button type="submit" class="btn-primary">${isEdit ? "Enregistrer les modifications" : "Publier maintenant"}</button>
          <button type="button" class="chip" onclick="closeHomeNewsForm()">Annuler</button>
        </div>
      </form>
    </div>
  `;
}

async function submitHomeNewsForm(e) {
  e.preventDefault();
  if (!adminSession || !homeNewsEditState) return;
  const formData = new FormData(e.target);
  const item = Object.fromEntries(formData.entries());
  const isEdit = homeNewsEditState.mode === "edit";
  const targetId = isEdit ? homeNewsEditState.item.ID : null;

  if (!API_URL) {
    syncLocalDemoAfterChange("Actualites", isEdit ? "edit" : "add", targetId, item);
    homeNewsEditState = null;
    renderAll();
    return;
  }

  const payload = isEdit
    ? { action: "editItem", identifiant: adminSession.identifiant, motDePasse: adminSession.motDePasse, table: "Actualites", id: targetId, item }
    : { action: "addItem", identifiant: adminSession.identifiant, motDePasse: adminSession.motDePasse, table: "Actualites", item };

  const res = await fetch(API_URL, { method: "POST", body: JSON.stringify(payload) });
  const json = await res.json();
  if (json.status === "success") {
    adminDashboardData = json.adminData;
    homeNewsEditState = null;
    await fetchPublicData();
  } else {
    alert("❌ " + json.message);
  }
}

async function deleteHomeNews(id) {
  if (!adminSession) return;
  if (!confirm("Supprimer définitivement cette actualité ?")) return;
  await adminDeleteItem("Actualites", id);
}

// --- 2. AGENDA ---

function filterAgenda(filter, btn) {
  currentAgendaFilter = filter;
  document.querySelectorAll("#sec-agenda .chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  renderAgenda();
}

function renderAgenda() {
  const container = document.getElementById("agenda-list");
  let list = appData.agenda || [];
  if (currentAgendaFilter !== "Tous") {
    list = list.filter(ev => ev.Ecole === currentAgendaFilter);
  }
  container.innerHTML = list.length ? list.map(ev => `
    <div class="card event-card-clickable" onclick="openEventBubble('${escapeAttr(ev.ID)}')">
      <div class="card-header">
        <span class="card-title">${escapeHtml(ev.Titre)}</span>
        ${getEcoleBadge(ev.Ecole)}
      </div>
      <p style="font-size:0.88rem; font-weight:600; color:var(--primary-dark); margin-bottom:6px;">
        📆 ${escapeHtml(formatEventDateTimeLine(ev))} • 📍 ${escapeHtml(ev.Lieu)}
      </p>
      <p style="font-size:0.9rem; margin-bottom:8px;">${escapeHtml(ev.Description)}</p>
      <p style="font-size:0.82rem; background:#F2F8FA; padding:6px 10px; border-radius:8px;">
        <strong>Modalités :</strong> ${escapeHtml(ev.Modalites || "Ouvert à tous")}
      </p>
      <div class="prev-card-footer-hint">
        <span>🔍 Cliquer pour ouvrir le détail${adminSession ? " / Modifier / Supprimer" : ""}</span>
      </div>
    </div>
  `).join("") : `<div class="card"><p>Aucun événement trouvé pour ce filtre.</p></div>`;
}

// --- BULLE DÉTAILLÉE ÉVÉNEMENT (LECTURE + ÉDITION / SUPPRESSION RPE) ---

let isEditingEventInBubble = false;

function openEventBubble(eventId, startInEditMode = false) {
  const pool = (adminDashboardData && adminDashboardData.agenda) ? adminDashboardData.agenda : (appData.agenda || []);
  const raw = pool.find(item => String(item.ID).trim() === String(eventId).trim());
  if (!raw) return;
  const ev = normalizeEventRecord(raw);
  isEditingEventInBubble = Boolean(startInEditMode && adminSession);

  const body = document.getElementById("event-modal-body");

  if (isEditingEventInBubble && adminSession) {
    body.innerHTML = `
      <div style="padding-right:40px; margin-bottom:10px;">
        <span class="badge badge-both">Espace RPE</span>
      </div>
      <h3 id="event-modal-title" style="font-size:1.18rem; color:var(--primary-dark); margin-bottom:12px;">
        ✏️ Modifier l'événement
      </h3>
      <form onsubmit="submitEventBubbleEdit(event, '${escapeAttr(ev.ID)}')">
        <div class="form-group">
          <label>Titre de l'événement *</label>
          <input type="text" name="Titre" class="form-control" value="${escapeHtml(ev.Titre)}" required>
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label>Date de début *</label>
            <input type="date" id="bubble-ev-date-start" name="Date" class="form-control" value="${escapeHtml(ev.Date)}" required onchange="syncBubbleEventEndDate()">
          </div>
          <div class="form-group">
            <label>Date de fin *</label>
            <input type="date" id="bubble-ev-date-end" name="Date_Fin" class="form-control" value="${escapeHtml(ev.Date_Fin || ev.Date)}" min="${escapeHtml(ev.Date)}" required>
          </div>
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label>Heure *</label>
            <input type="text" name="Heure" class="form-control" value="${escapeHtml(ev.Heure || '18:00')}" required>
          </div>
          <div class="form-group">
            <label>École concernée</label>
            <select name="Ecole" class="form-control">
              <option value="Maternelle" ${ev.Ecole === "Maternelle" ? "selected" : ""}>Maternelle</option>
              <option value="Elementaire" ${ev.Ecole === "Elementaire" ? "selected" : ""}>Élémentaire</option>
              <option value="Les deux" ${ev.Ecole === "Les deux" ? "selected" : ""}>Les deux</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>Lieu *</label>
          <input type="text" name="Lieu" class="form-control" value="${escapeHtml(ev.Lieu)}" required>
        </div>
        <div class="form-group">
          <label>Description *</label>
          <textarea name="Description" class="form-control" rows="3" required>${escapeHtml(ev.Description)}</textarea>
        </div>
        <div class="form-group">
          <label>Modalités de participation</label>
          <input type="text" name="Modalites" class="form-control" value="${escapeHtml(ev.Modalites || '')}">
        </div>
        <div class="admin-actions">
          <button type="submit" id="bubble-ev-save-btn" class="btn-primary">💾 Enregistrer les modifications</button>
          <button type="button" class="chip" onclick="openEventBubble('${escapeAttr(ev.ID)}', false)">Annuler</button>
        </div>
      </form>
    `;
  } else {
    body.innerHTML = `
      <div style="padding-right:42px; margin-bottom:10px; display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
        ${getEcoleBadge(ev.Ecole)}
      </div>
      <h3 id="event-modal-title" style="font-size:1.22rem; color:var(--primary-dark); margin-bottom:10px; line-height:1.3;">
        ${escapeHtml(ev.Titre)}
      </h3>
      <p style="font-size:0.92rem; font-weight:700; color:var(--primary-dark); margin-bottom:12px;">
        📆 ${escapeHtml(formatEventDateTimeLine(ev))}<br>
        📍 ${escapeHtml(ev.Lieu)}
      </p>
      <div style="font-size:0.95rem; white-space:pre-line; line-height:1.6; color:var(--text); margin-bottom:14px;">
        ${escapeHtml(ev.Description)}
      </div>
      <p style="font-size:0.86rem; background:var(--primary-light); padding:10px 13px; border-radius:10px; color:var(--primary-dark);">
        ℹ️ <strong>Modalités :</strong> ${escapeHtml(ev.Modalites || "Ouvert à tous")}
      </p>
      ${ev.Auteur_RPE ? `<p style="font-size:0.76rem; color:var(--text-muted); margin-top:12px;">Publié par ${escapeHtml(ev.Auteur_RPE)}</p>` : ""}
      ${adminSession ? `
        <div class="admin-actions" style="margin-top:16px; padding-top:12px; border-top:1px solid var(--border);">
          <button type="button" class="btn-edit" onclick="openEventBubble('${escapeAttr(ev.ID)}', true)">✏️ Modifier cet événement</button>
          <button type="button" class="btn-del" id="bubble-ev-del-btn" onclick="deleteEventFromBubble('${escapeAttr(ev.ID)}')">🗑️ Supprimer</button>
        </div>
      ` : ""}
    `;
  }

  const backdrop = document.getElementById("event-modal-backdrop");
  backdrop.classList.add("open");
  document.body.style.overflow = "hidden";
}

function syncBubbleEventEndDate() {
  const s = document.getElementById("bubble-ev-date-start");
  const e = document.getElementById("bubble-ev-date-end");
  if (!s || !e) return;
  e.min = s.value;
  if (!e.value || e.value < s.value) {
    e.value = s.value;
  }
}

function closeEventBubble() {
  const backdrop = document.getElementById("event-modal-backdrop");
  if (backdrop) {
    backdrop.classList.remove("open");
    document.body.style.overflow = "";
    isEditingEventInBubble = false;
  }
}

function handleEventBackdropClick(e) {
  if (e.target && e.target.id === "event-modal-backdrop") {
    closeEventBubble();
  }
}

async function submitEventBubbleEdit(e, eventId) {
  e.preventDefault();
  if (!adminSession) return;
  const btn = document.getElementById("bubble-ev-save-btn");
  if (btn && btn.disabled) return;
  if (btn) {
    btn.disabled = true;
    btn.textContent = "⏳ Enregistrement...";
  }

  const formData = new FormData(e.target);
  const item = Object.fromEntries(formData.entries());
  if (!item.Date_Fin || item.Date_Fin < item.Date) {
    item.Date_Fin = item.Date;
  }

  try {
    if (!API_URL) {
      syncLocalDemoAfterChange("Agenda", "edit", eventId, item);
      selectedDateStr = item.Date;
      openEventBubble(eventId, false);
      return;
    }

    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "editItem",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        table: "Agenda",
        id: eventId,
        item
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminDashboardData = json.adminData;
      selectedDateStr = item.Date;
      if (json.publicData) {
        applyPublicPayload(json.publicData);
      } else {
        await fetchPublicData();
      }
      openEventBubble(eventId, false);
    } else {
      alert("❌ " + json.message);
    }
  } catch (err) {
    alert("❌ Erreur réseau lors de la mise à jour.");
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "💾 Enregistrer les modifications";
    }
  }
}

async function deleteEventFromBubble(eventId) {
  if (!adminSession) return;
  if (!confirm("Supprimer définitivement cet événement de l'agenda ?")) return;
  const btn = document.getElementById("bubble-ev-del-btn");
  if (btn && btn.disabled) return;
  if (btn) {
    btn.disabled = true;
    btn.textContent = "⏳ Suppression...";
  }

  try {
    if (!API_URL) {
      syncLocalDemoAfterChange("Agenda", "delete", eventId, null);
      closeEventBubble();
      return;
    }

    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "deleteItem",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        table: "Agenda",
        id: eventId
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminDashboardData = json.adminData;
      closeEventBubble();
      if (json.publicData) {
        applyPublicPayload(json.publicData);
      } else {
        await fetchPublicData();
      }
      if (document.getElementById("sec-admin").classList.contains("active")) {
        renderAdminTab(currentAdminTab);
      }
    } else {
      alert("❌ " + json.message);
    }
  } catch (err) {
    alert("❌ Erreur réseau lors de la suppression.");
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "🗑️ Supprimer";
    }
  }
}

// --- 3. PRÉVENTION + BULLE DÉTAILLÉE + COPIER-COLLER IMAGES DRIVE ---

function parseImageUrls(raw) {
  return String(raw || "")
    .split(/[\n;]+/)
    .map(s => s.trim())
    .filter(Boolean);
}

function parseAttachments(raw) {
  return String(raw || "")
    .split(/\n+/)
    .map(s => s.trim())
    .filter(Boolean)
    .map(line => {
      const parts = line.split("|");
      if (parts.length >= 2) {
        return { label: parts[0].trim(), url: parts.slice(1).join("|").trim() };
      }
      return { label: "Consulter la pièce jointe", url: line };
    });
}

function selectPreventionTheme(theme, el) {
  currentPrevTheme = theme;
  document.querySelectorAll(".theme-card").forEach(c => c.classList.remove("active"));
  el.classList.add("active");
  renderPrevention();
  if (API_URL) {
    fetch(API_URL, { method: "POST", body: JSON.stringify({ action: "trackPrevention" }) }).catch(() => {});
  }
}

function selectPreventionLevel(level) {
  currentPrevLevel = level;
  document.getElementById("lvl-mat").classList.toggle("active", level === "Maternelle");
  document.getElementById("lvl-elem").classList.toggle("active", level === "Elementaire");
  renderPrevention();
}

function togglePrevInlineForm() {
  showPrevInlineForm = !showPrevInlineForm;
  if (showPrevInlineForm) {
    pastedImagesRegistry.inline = [];
  }
  renderPrevention();
}

function renderPrevention() {
  const adminBar = document.getElementById("prevention-admin-bar");
  if (adminBar) {
    adminBar.innerHTML = adminSession
      ? `<button class="btn-add-inline" onclick="togglePrevInlineForm()">${showPrevInlineForm ? "Fermer" : "➕ Ajouter une fiche"}</button>`
      : "";
  }

  const editorBox = document.getElementById("prevention-inline-editor");
  if (editorBox) {
    if (adminSession && showPrevInlineForm) {
      editorBox.innerHTML = `
        <div class="edit-modal-box">
          <h4 style="margin-bottom:10px; color:var(--primary-dark);">➕ Ajouter une fiche Prévention</h4>
          <form onsubmit="submitPreventionInline(event)">
            <div class="form-row-2">
              <div class="form-group">
                <label>Thématique *</label>
                <select name="Theme" class="form-control">
                  <option value="Mon corps m'appartient" ${currentPrevTheme === "Mon corps m'appartient" ? "selected" : ""}>Mon corps m'appartient</option>
                  <option value="Mes émotions" ${currentPrevTheme === "Mes émotions" ? "selected" : ""}>Mes émotions</option>
                  <option value="Le respect des autres" ${currentPrevTheme === "Le respect des autres" ? "selected" : ""}>Le respect des autres</option>
                  <option value="Je peux demander de l'aide" ${currentPrevTheme === "Je peux demander de l'aide" ? "selected" : ""}>Je peux demander de l'aide</option>
                </select>
              </div>
              <div class="form-group">
                <label>Niveau *</label>
                <select name="Niveau" class="form-control">
                  <option value="Maternelle" ${currentPrevLevel === "Maternelle" ? "selected" : ""}>Maternelle</option>
                  <option value="Elementaire" ${currentPrevLevel === "Elementaire" ? "selected" : ""}>Élémentaire</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label>Titre de la fiche *</label>
              <input type="text" name="Titre_Fiche" class="form-control" required placeholder="Ex : Dire non quand on n'est pas d'accord">
            </div>
            <div class="form-group">
              <label>Contenu détaillé (affiché dans la bulle parent-enfant) *</label>
              <textarea name="Contenu_Adulte_Enfant" class="form-control" rows="4" required></textarea>
            </div>
            <div class="form-group">
              <label>Livre ou ressource officielle (optionnel)</label>
              <input type="text" name="Ressource_Livre_Lien" class="form-control" placeholder="Ex : Livre conseillé ou numéro utile">
            </div>
            ${buildPasteImagesWidgetHtml("inline", "")}
            <div class="form-group">
              <label>Pièces jointes (1 par ligne, format : Titre | https://...)</label>
              <textarea name="Pieces_Jointes" class="form-control" rows="2" placeholder="Ex : Affiche explicative PDF | https://drive.google.com/..."></textarea>
            </div>
            <div class="admin-actions">
              <button type="submit" class="btn-primary">Publier la fiche prévention</button>
              <button type="button" class="chip" onclick="togglePrevInlineForm()">Annuler</button>
            </div>
          </form>
        </div>
      `;
    } else {
      editorBox.innerHTML = "";
    }
  }

  const container = document.getElementById("prevention-content");
  const fiches = (appData.prevention || []).filter(p => p.Theme === currentPrevTheme && p.Niveau === currentPrevLevel);
  container.innerHTML = fiches.length ? fiches.map(f => {
    const imgs = parseImageUrls(f.Images_Drive);
    const atts = parseAttachments(f.Pieces_Jointes);
    const previewText = String(f.Contenu_Adulte_Enfant || "");
    const shortPreview = previewText.length > 180 ? previewText.slice(0, 177) + "..." : previewText;
    const extrasBadge = [
      imgs.length ? `🖼️ ${imgs.length} image${imgs.length > 1 ? "s" : ""}` : "",
      atts.length ? `📎 ${atts.length} pièce${atts.length > 1 ? "s" : ""} jointe${atts.length > 1 ? "s" : ""}` : ""
    ].filter(Boolean).join(" • ");

    return `
      <div class="card card-clickable" onclick="openPreventionBubble('${escapeAttr(f.ID)}')" style="border-left: 5px solid ${currentPrevLevel === 'Maternelle' ? 'var(--mat-color)' : 'var(--elem-color)'};">
        <div class="card-header">
          <span class="card-title">${escapeHtml(f.Titre_Fiche)}</span>
          ${getEcoleBadge(f.Niveau)}
        </div>
        <p style="font-size:0.93rem; margin-bottom:10px;">${escapeHtml(shortPreview)}</p>
        ${f.Ressource_Livre_Lien ? `<p style="font-size:0.84rem; background:var(--primary-light); padding:8px 12px; border-radius:8px; color:var(--primary-dark);">📚 <strong>Pour aller plus loin :</strong> ${escapeHtml(f.Ressource_Livre_Lien)}</p>` : ""}
        <div class="prev-card-footer-hint">
          <span>🔍 Cliquer pour ouvrir la bulle détaillée</span>
          ${extrasBadge ? `<span>${escapeHtml(extrasBadge)}</span>` : ""}
        </div>
      </div>
    `;
  }).join("") : `<div class="card"><p>Aucune fiche disponible pour ce niveau sur cette thématique.</p></div>`;
}

function openPreventionBubble(ficheId) {
  const fiches = appData.prevention || [];
  const f = fiches.find(item => String(item.ID).trim() === String(ficheId).trim());
  if (!f) return;

  const images = parseImageUrls(f.Images_Drive);
  const attachments = parseAttachments(f.Pieces_Jointes);

  const body = document.getElementById("prev-modal-body");
  body.innerHTML = `
    <div style="padding-right:42px; margin-bottom:10px; display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
      ${getEcoleBadge(f.Niveau)}
      <span class="badge badge-info">${escapeHtml(f.Theme || "")}</span>
    </div>
    <h3 id="prev-modal-title" style="font-size:1.22rem; color:var(--primary-dark); margin-bottom:12px; line-height:1.3;">
      ${escapeHtml(f.Titre_Fiche)}
    </h3>
    <div style="font-size:0.95rem; white-space:pre-line; line-height:1.65; color:var(--text); margin-bottom:14px;">
      ${escapeHtml(f.Contenu_Adulte_Enfant)}
    </div>
    ${images.length ? `
      <div class="prev-modal-images">
        ${images.map(url => `<img src="${escapeAttr(url)}" alt="Illustration prévention" loading="lazy">`).join("")}
      </div>
    ` : ""}
    ${f.Ressource_Livre_Lien ? `
      <p style="font-size:0.88rem; background:var(--primary-light); padding:10px 13px; border-radius:10px; color:var(--primary-dark); margin-top:10px;">
        📚 <strong>Pour aller plus loin :</strong> ${escapeHtml(f.Ressource_Livre_Lien)}
      </p>
    ` : ""}
    ${attachments.length ? `
      <div class="prev-attachments-list">
        <strong style="font-size:0.88rem; color:var(--text);">📎 Pièces jointes & documents :</strong>
        ${attachments.map(att => `
          <a class="prev-attachment-link" href="${escapeAttr(att.url)}" target="_blank" rel="noopener">
            📄 ${escapeHtml(att.label)}
          </a>
        `).join("")}
      </div>
    ` : ""}
    ${f.Auteur_RPE ? `<p style="font-size:0.76rem; color:var(--text-muted); margin-top:14px;">Fiche proposée par ${escapeHtml(f.Auteur_RPE)}</p>` : ""}
  `;

  const backdrop = document.getElementById("prev-modal-backdrop");
  backdrop.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closePreventionBubble() {
  const backdrop = document.getElementById("prev-modal-backdrop");
  if (backdrop) {
    backdrop.classList.remove("open");
    document.body.style.overflow = "";
  }
}

function handlePreventionBackdropClick(e) {
  if (e.target && e.target.id === "prev-modal-backdrop") {
    closePreventionBubble();
  }
}

// Widget de copier-coller d'images vers Google Drive (réservé aux RPE)
function buildPasteImagesWidgetHtml(scope, initialValue) {
  pastedImagesRegistry[scope] = parseImageUrls(initialValue);
  const thumbsHtml = pastedImagesRegistry[scope].map((url, idx) => `
    <div class="paste-thumb-item">
      <img src="${escapeAttr(url)}" alt="Image ${idx + 1}">
      <button type="button" class="paste-thumb-remove" onclick="removePastedImage('${scope}', ${idx})" title="Retirer">×</button>
    </div>
  `).join("");

  return `
    <div class="form-group">
      <label>Images de la bulle (copier-coller direct par les RPE → Google Drive)</label>
      <div class="paste-dropzone" tabindex="0" onpaste="handlePreventionImagePaste(event, '${scope}')">
        📋 Cliquez ici puis faites <strong>Ctrl+V</strong> (ou <strong>Cmd+V</strong>) pour coller une image
      </div>
      <p id="paste-status-${scope}" style="font-size:0.8rem; color:var(--primary-dark); margin-top:6px; font-weight:600;"></p>
      <div id="paste-thumbs-${scope}" class="paste-thumbs">${thumbsHtml}</div>
      <textarea id="prev-images-field-${scope}" name="Images_Drive" class="form-control" rows="2" style="margin-top:8px; font-size:0.82rem;" placeholder="Liens des images stockées dans Google Drive (rempli automatiquement au collage)" oninput="syncManualImageUrls('${scope}')">${escapeHtml(initialValue || "")}</textarea>
    </div>
  `;
}

function syncManualImageUrls(scope) {
  const field = document.getElementById(`prev-images-field-${scope}`);
  if (!field) return;
  pastedImagesRegistry[scope] = parseImageUrls(field.value);
  refreshPastedThumbs(scope, false);
}

function refreshPastedThumbs(scope, updateTextarea = true) {
  const urls = pastedImagesRegistry[scope] || [];
  if (updateTextarea) {
    const field = document.getElementById(`prev-images-field-${scope}`);
    if (field) field.value = urls.join("\n");
  }
  const thumbs = document.getElementById(`paste-thumbs-${scope}`);
  if (!thumbs) return;
  thumbs.innerHTML = urls.map((url, idx) => `
    <div class="paste-thumb-item">
      <img src="${escapeAttr(url)}" alt="Image ${idx + 1}">
      <button type="button" class="paste-thumb-remove" onclick="removePastedImage('${scope}', ${idx})" title="Retirer">×</button>
    </div>
  `).join("");
}

function removePastedImage(scope, index) {
  if (!pastedImagesRegistry[scope]) return;
  pastedImagesRegistry[scope].splice(index, 1);
  refreshPastedThumbs(scope, true);
}

async function handlePreventionImagePaste(e, scope) {
  if (!adminSession) return;
  const items = (e.clipboardData && e.clipboardData.items) || [];
  let imageFound = false;

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (item.type && item.type.startsWith("image/")) {
      e.preventDefault();
      imageFound = true;
      const file = item.getAsFile();
      if (!file) continue;

      const statusEl = document.getElementById(`paste-status-${scope}`);
      if (statusEl) statusEl.textContent = "⏳ Envoi de l'image vers le dossier Google Drive de l'application...";

      const reader = new FileReader();
      reader.onload = async () => {
        const dataUrl = String(reader.result);
        const base64Data = dataUrl.split(",")[1];

        if (!API_URL) {
          pastedImagesRegistry[scope].push(dataUrl);
          refreshPastedThumbs(scope, true);
          if (statusEl) statusEl.textContent = "✅ Image collée (aperçu local démo — connectez API_URL pour le stockage Drive).";
          return;
        }

        try {
          const ext = (item.type.split("/")[1] || "png").replace(/[^a-z0-9]/gi, "");
          const res = await fetch(API_URL, {
            method: "POST",
            body: JSON.stringify({
              action: "uploadPreventionImage",
              identifiant: adminSession.identifiant,
              motDePasse: adminSession.motDePasse,
              fileName: `prevention_${Date.now()}.${ext}`,
              mimeType: item.type,
              base64Data
            })
          });
          const json = await res.json();
          if (json.status === "success" && json.imageUrl) {
            pastedImagesRegistry[scope].push(json.imageUrl);
            refreshPastedThumbs(scope, true);
            if (statusEl) statusEl.textContent = "✅ Image enregistrée dans le dossier Google Drive (« " + (json.folderName || "AIPE_Prevention_Images") + " »).";
          } else {
            if (statusEl) statusEl.textContent = "❌ " + (json.message || "Échec de l'envoi vers Google Drive.");
          }
        } catch (err) {
          if (statusEl) statusEl.textContent = "❌ Erreur réseau lors de l'envoi vers Google Drive.";
        }
      };
      reader.readAsDataURL(file);
    }
  }

  if (!imageFound) {
    const statusEl = document.getElementById(`paste-status-${scope}`);
    if (statusEl) statusEl.textContent = "ℹ️ Aucune image détectée dans le presse-papiers (copiez une image ou capture d'écran puis collez ici).";
  }
}

async function submitPreventionInline(e) {
  e.preventDefault();
  if (!adminSession) return;
  const formData = new FormData(e.target);
  const item = Object.fromEntries(formData.entries());

  if (!API_URL) {
    syncLocalDemoAfterChange("Prevention", "add", null, item);
    currentPrevTheme = item.Theme;
    currentPrevLevel = item.Niveau;
    showPrevInlineForm = false;
    renderAll();
    return;
  }

  const res = await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "addItem",
      identifiant: adminSession.identifiant,
      motDePasse: adminSession.motDePasse,
      table: "Prevention",
      item
    })
  });
  const json = await res.json();
  if (json.status === "success") {
    adminDashboardData = json.adminData;
    currentPrevTheme = item.Theme;
    currentPrevLevel = item.Niveau;
    showPrevInlineForm = false;
    await fetchPublicData();
  } else {
    alert("❌ " + json.message);
  }
}

// --- 4. FAQ & BOÎTE À QUESTIONS ---

function renderFAQ() {
  const container = document.getElementById("faq-list");
  const items = appData.faq || [];
  container.innerHTML = items.length ? items.map(q => `
    <div class="card">
      <div class="card-header">
        <span class="card-title">❓ ${escapeHtml(q.Question)}</span>
        <span class="badge badge-info">${escapeHtml(q.Categorie || "Général")}</span>
      </div>
      <p style="font-size:0.92rem; color:var(--text); margin-top:6px;">${escapeHtml(q.Reponse)}</p>
      ${q.Ressource_Lien ? `<p style="margin-top:8px; font-size:0.84rem;"><a href="${escapeHtml(q.Ressource_Lien)}" target="_blank" rel="noopener">🔗 Consulter la ressource associée</a></p>` : ""}
    </div>
  `).join("") : `<p>Aucune question fréquente enregistrée.</p>`;
}

function renderEcolesAndRPE() {
  const ecolesContainer = document.getElementById("ecoles-list");
  ecolesContainer.innerHTML = (appData.ecoles || []).map(ec => `
    <div class="card">
      <div class="card-header">
        <span class="card-title">${escapeHtml(ec.Etablissement)}</span>
      </div>
      <p style="font-size:0.88rem; margin-bottom:4px;"><strong>🕒 Horaires :</strong> ${escapeHtml(ec.Horaires)}</p>
      <p style="font-size:0.88rem; margin-bottom:4px;"><strong>📞 Contact :</strong> ${escapeHtml(ec.Telephone)} • ${escapeHtml(ec.Email)}</p>
      <p style="font-size:0.88rem; margin-bottom:6px;"><strong>ℹ️ Infos utiles :</strong> ${escapeHtml(ec.Infos_Utiles)}</p>
      <p style="font-size:0.82rem; background:#F2F8FA; padding:8px; border-radius:8px;"><strong>Contacts institutionnels :</strong> ${escapeHtml(ec.Contacts_Institutionnels)}</p>
    </div>
  `).join("");

  const rpeContainer = document.getElementById("rpe-list");
  rpeContainer.innerHTML = (appData.rpe || []).map(r => `
    <div class="card">
      <div class="card-header">
        <span class="card-title">${escapeHtml(r.Prenom_Nom)}</span>
        ${getEcoleBadge(r.Ecole_Rattachement)}
      </div>
      <p style="font-size:0.82rem; font-weight:700; color:var(--primary-dark); margin-bottom:6px;">${escapeHtml(r.Role)}</p>
      <p style="font-size:0.9rem; margin-bottom:6px;">${escapeHtml(r.Presentation)}</p>
      <p style="font-size:0.84rem; color:var(--text-muted);"><strong>Missions & Contact :</strong> ${escapeHtml(r.Missions_Projets)} • ${escapeHtml(r.Contact_Email || "")}</p>
    </div>
  `).join("");
}

async function submitPublicQuestion(e) {
  e.preventDefault();
  const btn = document.getElementById("q-submit-btn");
  const feedback = document.getElementById("q-feedback");
  const payload = {
    action: "submitQuestion",
    ecole: document.getElementById("q-ecole").value,
    pseudo: document.getElementById("q-pseudo").value,
    question: document.getElementById("q-text").value
  };

  btn.disabled = true;
  btn.textContent = "Envoi en cours...";

  if (!API_URL) {
    setTimeout(() => {
      feedback.style.color = "var(--primary-dark)";
      feedback.textContent = "✅ Mode démo : Votre question a bien été enregistrée pour modération par les RPE.";
      document.getElementById("question-form").reset();
      btn.disabled = false;
      btn.textContent = "Envoyer ma question aux RPE";
    }, 400);
    return;
  }

  try {
    const res = await fetch(API_URL, { method: "POST", body: JSON.stringify(payload) });
    const json = await res.json();
    if (json.status === "success") {
      feedback.style.color = "var(--primary-dark)";
      feedback.textContent = "✅ Merci ! Votre question a été transmise aux RPE pour modération.";
      document.getElementById("question-form").reset();
    } else {
      feedback.style.color = "#B8253C";
      feedback.textContent = "❌ " + json.message;
    }
  } catch (err) {
    feedback.style.color = "#B8253C";
    feedback.textContent = "❌ Erreur de connexion. Veuillez réessayer.";
  } finally {
    btn.disabled = false;
    btn.textContent = "Envoyer ma question aux RPE";
  }
}

// --- 5. ADMINISTRATION RPE ---

async function loginAdmin(e) {
  e.preventDefault();
  const identifiant = document.getElementById("adm-user").value;
  const motDePasse = document.getElementById("adm-pass").value;
  const errEl = document.getElementById("adm-login-error");
  errEl.textContent = "";

  if (!API_URL) {
    if ((identifiant === "admin.aipe" && motDePasse === "AIPE2026!") || (identifiant === "claire.b" && motDePasse === "RPE2026!")) {
      adminSession = { identifiant, motDePasse, nomAffiche: identifiant === "claire.b" ? "Claire B. (RPE)" : "Admin AIPE" };
      adminDashboardData = {
        actualites: JSON.parse(JSON.stringify(appData.actualites)),
        agenda: JSON.parse(JSON.stringify(appData.agenda)),
        prevention: JSON.parse(JSON.stringify(appData.prevention)),
        faq: JSON.parse(JSON.stringify(appData.faq)),
        ecoles: JSON.parse(JSON.stringify(appData.ecoles)),
        rpe: JSON.parse(JSON.stringify(appData.rpe)),
        questions: [{ ID: "QUE-001", Date: "2026-11-28", Pseudo_Optionnel: "Parent Taffarette", Ecole: "Les deux", Question: "Comment adhérer à l'AIPE cette année ?", Statut_Moderation: "En attente", Reponse_RPE: "", Repondu_Par: "" }],
        stats: [{ Cle: "Visites_Totales", Valeur: 42 }, { Cle: "Questions_Recues", Valeur: 3 }, { Cle: "Consultations_Prevention", Valeur: 19 }]
      };
      showAdminDashboard();
    } else {
      errEl.textContent = "Identifiant ou code d'accès incorrect (Démo : claire.b / RPE2026!).";
    }
    return;
  }

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({ action: "loginAdmin", identifiant, motDePasse })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminSession = { identifiant, motDePasse, ...json.admin };
      adminDashboardData = json.adminData;
      showAdminDashboard();
    } else {
      errEl.textContent = json.message;
    }
  } catch (err) {
    errEl.textContent = "Erreur de connexion au serveur Google Apps Script.";
  }
}

function logoutAdmin() {
  adminSession = null;
  adminDashboardData = null;
  editingContext = null;
  isEditingConseil = false;
  homeNewsEditState = null;
  showPrevInlineForm = false;
  document.getElementById("admin-login-box").style.display = "block";
  document.getElementById("admin-dashboard").style.display = "none";
  renderAll();
}

function showAdminDashboard() {
  document.getElementById("admin-login-box").style.display = "none";
  document.getElementById("admin-dashboard").style.display = "block";
  document.getElementById("adm-welcome").textContent = "👤 Connecté : " + adminSession.nomAffiche;
  
  const statsContainer = document.getElementById("admin-stats");
  const numericStats = (adminDashboardData.stats || []).filter(s => s.Cle !== "Conseil_Mois");
  statsContainer.innerHTML = numericStats.map(s => `
    <div class="stat-card">
      <div class="stat-val">${escapeHtml(s.Valeur)}</div>
      <div class="stat-lbl">${escapeHtml(String(s.Cle).replace(/_/g, " "))}</div>
    </div>
  `).join("");

  renderAll();
  renderAdminTab(currentAdminTab);
}

function switchAdminTab(tab, btn) {
  currentAdminTab = tab;
  editingContext = null;
  if (btn) {
    document.querySelectorAll("#admin-dashboard .chip").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
  }
  renderAdminTab(tab);
}

function startEditItem(table, id) {
  const keyMap = {
    Actualites: "actualites",
    Agenda: "agenda",
    Prevention: "prevention",
    FAQ: "faq",
    Ecoles: "ecoles",
    RPE: "rpe"
  };
  const list = (adminDashboardData && adminDashboardData[keyMap[table]]) || [];
  const found = list.find(x => String(x.ID).trim() === String(id).trim());
  if (!found) {
    alert("Impossible de charger cet élément pour modification.");
    return;
  }
  editingContext = { table, id: String(found.ID), item: found };
  renderAdminTab(table);
  const targetBox = document.getElementById("admin-edit-anchor") || document.getElementById("admin-tab-content");
  if (targetBox) {
    targetBox.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function cancelEditItem() {
  editingContext = null;
  renderAdminTab(currentAdminTab);
}

function renderAdminTab(tab) {
  if (!adminSession) return;
  const container = document.getElementById("admin-tab-content");

  if (tab === "questions") {
    const qs = adminDashboardData.questions || [];
    container.innerHTML = qs.length ? qs.map(q => `
      <div class="card">
        <div class="card-header">
          <span class="card-title">${escapeHtml(q.Pseudo_Optionnel || "Anonyme")} (${escapeHtml(q.Ecole)})</span>
          <span class="badge ${q.Statut_Moderation === 'En attente' ? 'badge-elem' : 'badge-both'}">${escapeHtml(q.Statut_Moderation)}</span>
        </div>
        <p style="font-size:0.9rem; margin-bottom:10px;"><strong>Question :</strong> ${escapeHtml(q.Question)}</p>
        ${q.Statut_Moderation === "En attente" ? `
          <textarea id="rep-${escapeAttr(q.ID)}" class="form-control" rows="2" placeholder="Rédiger la réponse RPE..."></textarea>
          <div style="margin:8px 0; font-size:0.85rem;">
            <label><input type="checkbox" id="pub-faq-${escapeAttr(q.ID)}" checked> Publier cette question/réponse dans la FAQ publique</label>
          </div>
          <div class="admin-actions">
            <button class="btn-secondary" onclick="adminAnswerQuestion('${escapeAttr(q.ID)}')">Valider la réponse</button>
            <button class="btn-del" onclick="adminDeleteItem('Boite_Questions', '${escapeAttr(q.ID)}')">Supprimer le message</button>
          </div>
        ` : `
          <p style="font-size:0.85rem; color:var(--primary-dark);"><strong>Réponse (${escapeHtml(q.Repondu_Par)}) :</strong> ${escapeHtml(q.Reponse_RPE)}</p>
          <div class="admin-actions">
            <button class="btn-del" onclick="adminDeleteItem('Boite_Questions', '${escapeAttr(q.ID)}')">Supprimer le message</button>
          </div>
        `}
      </div>
    `).join("") : `<div class="card"><p>Aucune question reçue pour le moment.</p></div>`;
    return;
  }

  const config = {
    Actualites: {
      listKey: "actualites",
      label: "Actualité",
      titleField: "Titre",
      subField: "Categorie",
      fields: [
        { name: "Titre", label: "Titre", type: "text", required: true },
        { name: "Categorie", label: "Catégorie", type: "text", defaultVal: "Info" },
        { name: "Contenu", label: "Contenu", type: "textarea", required: true }
      ]
    },
    Agenda: {
      listKey: "agenda",
      label: "Événement",
      titleField: "Titre",
      subField: "Date",
      fields: [
        { name: "Titre", label: "Titre de l'événement", type: "text", required: true },
        { name: "Date", label: "Date de début (AAAA-MM-JJ)", type: "date", required: true },
        { name: "Date_Fin", label: "Date de fin (optionnel si 1 seul jour)", type: "date" },
        { name: "Heure", label: "Heure", type: "text", defaultVal: "18:00", required: true },
        { name: "Lieu", label: "Lieu", type: "text", required: true },
        { name: "Ecole", label: "École concernée", type: "select", options: ["Maternelle", "Elementaire", "Les deux"] },
        { name: "Description", label: "Description", type: "textarea", required: true },
        { name: "Modalites", label: "Modalités de participation", type: "text" }
      ]
    },
    Prevention: {
      listKey: "prevention",
      label: "Fiche Prévention",
      titleField: "Titre_Fiche",
      subField: "Niveau",
      fields: [
        { name: "Theme", label: "Thématique", type: "select", options: ["Mon corps m'appartient", "Mes émotions", "Le respect des autres", "Je peux demander de l'aide"] },
        { name: "Niveau", label: "Niveau", type: "select", options: ["Maternelle", "Elementaire"] },
        { name: "Titre_Fiche", label: "Titre de la fiche", type: "text", required: true },
        { name: "Contenu_Adulte_Enfant", label: "Contenu détaillé (bulle parent-enfant)", type: "textarea", required: true },
        { name: "Ressource_Livre_Lien", label: "Livre ou ressource officielle", type: "text" },
        { name: "Images_Drive", label: "Images Google Drive", type: "paste_images" },
        { name: "Pieces_Jointes", label: "Pièces jointes (1 par ligne : Titre | URL)", type: "textarea" }
      ]
    },
    FAQ: {
      listKey: "faq",
      label: "Entrée FAQ",
      titleField: "Question",
      subField: "Categorie",
      fields: [
        { name: "Categorie", label: "Catégorie", type: "text", required: true },
        { name: "Question", label: "Question", type: "text", required: true },
        { name: "Reponse", label: "Réponse validée", type: "textarea", required: true },
        { name: "Ressource_Lien", label: "Lien ressource complémentaire (optionnel)", type: "text" }
      ]
    },
    Ecoles: {
      listKey: "ecoles",
      label: "Établissement scolaire",
      titleField: "Etablissement",
      subField: "Horaires",
      fields: [
        { name: "Etablissement", label: "Nom de l'établissement", type: "text", required: true },
        { name: "Adresse", label: "Adresse", type: "text" },
        { name: "Telephone", label: "Téléphone", type: "text" },
        { name: "Email", label: "Email / Contact", type: "text" },
        { name: "Horaires", label: "Horaires", type: "text" },
        { name: "Infos_Utiles", label: "Informations utiles", type: "textarea" },
        { name: "Contacts_Institutionnels", label: "Contacts institutionnels", type: "text" }
      ]
    },
    RPE: {
      listKey: "rpe",
      label: "Membre / Contact RPE",
      titleField: "Prenom_Nom",
      subField: "Role",
      fields: [
        { name: "Prenom_Nom", label: "Prénom & Nom / Équipe", type: "text", required: true },
        { name: "Role", label: "Rôle", type: "text", required: true },
        { name: "Ecole_Rattachement", label: "École de rattachement", type: "select", options: ["Maternelle & Élémentaire", "Maternelle", "Elementaire"] },
        { name: "Presentation", label: "Présentation", type: "textarea" },
        { name: "Contact_Email", label: "Contact (Email / Téléphone)", type: "text" },
        { name: "Missions_Projets", label: "Missions et projets", type: "textarea" }
      ]
    }
  }[tab];

  if (!config) return;

  const isEditing = editingContext && editingContext.table === tab;
  const currentVals = isEditing ? editingContext.item : {};

  const formFieldsHtml = config.fields.map(f => {
    let val = isEditing ? (currentVals[f.name] ?? "") : (f.defaultVal ?? "");
    if (f.type === "date" && val) {
      val = String(val).slice(0, 10);
    }
    if (f.type === "paste_images") {
      return buildPasteImagesWidgetHtml("admin", val);
    }
    if (f.type === "textarea") {
      return `<div class="form-group"><label>${f.label}</label><textarea name="${f.name}" class="form-control" rows="3" ${f.required ? "required" : ""}>${escapeHtml(val)}</textarea></div>`;
    }
    if (f.type === "select") {
      const opts = (f.options || []).map(o => `<option value="${escapeHtml(o)}" ${String(val).trim() === String(o).trim() ? "selected" : ""}>${escapeHtml(o)}</option>`).join("");
      return `<div class="form-group"><label>${f.label}</label><select name="${f.name}" class="form-control">${opts}</select></div>`;
    }
    return `<div class="form-group"><label>${f.label}</label><input type="${f.type}" name="${f.name}" class="form-control" value="${escapeHtml(val)}" ${f.required ? "required" : ""}></div>`;
  }).join("");

  const formHtml = `
    <div id="admin-edit-anchor" class="${isEditing ? "edit-modal-box" : "card"}">
      <h4 style="margin-bottom:10px; color:var(--primary-dark);">${isEditing ? `✏️ Modifier : ${config.label} #${escapeHtml(editingContext.id)}` : `➕ Ajouter : ${config.label}`}</h4>
      <form onsubmit="adminSaveItem(event, '${tab}', ${isEditing ? `'${escapeAttr(editingContext.id)}'` : "null"})">
        ${formFieldsHtml}
        <div class="admin-actions">
          <button type="submit" class="btn-primary">${isEditing ? "Enregistrer les modifications" : "Publier l'élément"}</button>
          ${isEditing ? `<button type="button" class="chip" onclick="cancelEditItem()">Annuler</button>` : ""}
        </div>
      </form>
    </div>
  `;

  const items = adminDashboardData[config.listKey] || [];
  const listHtml = items.map(it => {
    const hasStatut = Object.prototype.hasOwnProperty.call(it, "Statut");
    const subInfo = tab === "Agenda" ? formatEventDateRange(it) : (it[config.subField] || "");
    return `
      <div class="card">
        <div class="card-header">
          <span class="card-title">${escapeHtml(it[config.titleField] || ("Élément #" + it.ID))}</span>
          ${hasStatut ? `<span class="badge ${it.Statut === 'Actif' ? 'badge-both' : 'badge-info'}">${escapeHtml(it.Statut)}</span>` : ""}
        </div>
        <p style="font-size:0.82rem; color:var(--text-muted);">${escapeHtml(subInfo)} ${it.Auteur_RPE ? "• Par " + escapeHtml(it.Auteur_RPE) : ""}</p>
        <div class="admin-actions">
          <button type="button" class="btn-edit" onclick="startEditItem('${tab}', '${escapeAttr(it.ID)}')">✏️ Modifier</button>
          ${hasStatut ? `<button type="button" class="chip" onclick="adminToggleStatus('${tab}', '${escapeAttr(it.ID)}', '${it.Statut === 'Actif' ? 'Inactif' : 'Actif'}')">${it.Statut === "Actif" ? "Désactiver" : "Activer"}</button>` : ""}
          <button type="button" class="btn-del" onclick="adminDeleteItem('${tab}', '${escapeAttr(it.ID)}')">🗑️ Supprimer</button>
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML = formHtml + `<h4 style="margin:14px 0 8px;">Éléments existants (${items.length})</h4>` + (listHtml || `<p style="color:var(--text-muted);">Aucun élément dans cette catégorie.</p>`);
}

function syncLocalDemoAfterChange(table, actionType, id, item) {
  const keyMap = {
    Actualites: "actualites",
    Agenda: "agenda",
    Prevention: "prevention",
    FAQ: "faq",
    Ecoles: "ecoles",
    RPE: "rpe",
    Boite_Questions: "questions"
  };
  const key = keyMap[table];
  if (!key || !adminDashboardData[key]) return;

  if (actionType === "add") {
    const maxId = adminDashboardData[key].reduce((m, x) => Math.max(m, Number(String(x.ID).replace(/[^0-9]/g, "")) || 0), 0);
    const newObj = { ID: maxId + 1, ...item, Statut: "Actif", Date_Pub: new Date().toISOString().slice(0, 10), Auteur_RPE: adminSession.nomAffiche };
    adminDashboardData[key].push(newObj);
  } else if (actionType === "edit") {
    adminDashboardData[key] = adminDashboardData[key].map(x => String(x.ID).trim() === String(id).trim() ? { ...x, ...item, Auteur_RPE: adminSession.nomAffiche } : x);
  } else if (actionType === "delete") {
    adminDashboardData[key] = adminDashboardData[key].filter(x => String(x.ID).trim() !== String(id).trim());
  }

  if (appData[key]) {
    appData[key] = adminDashboardData[key].filter(x => !Object.prototype.hasOwnProperty.call(x, "Statut") || x.Statut === "Actif");
    renderAll();
  }
}

async function adminSaveItem(e, table, editId) {
  e.preventDefault();
  const formData = new FormData(e.target);
  const item = Object.fromEntries(formData.entries());

  if (table === "Agenda" && !item.Date_Fin) {
    item.Date_Fin = item.Date;
  }

  if (!API_URL) {
    syncLocalDemoAfterChange(table, editId !== null ? "edit" : "add", editId, item);
    editingContext = null;
    alert("✅ Mode démo : Enregistré localement.");
    renderAdminTab(table);
    return;
  }

  const payload = editId !== null
    ? { action: "editItem", identifiant: adminSession.identifiant, motDePasse: adminSession.motDePasse, table, id: editId, item }
    : { action: "addItem", identifiant: adminSession.identifiant, motDePasse: adminSession.motDePasse, table, item };

  const submitBtn = e.target.querySelector('button[type="submit"]');
  if (submitBtn) {
    if (submitBtn.disabled) return;
    submitBtn.disabled = true;
    submitBtn.textContent = "⏳ Enregistrement...";
  }
  try {
    const res = await fetch(API_URL, { method: "POST", body: JSON.stringify(payload) });
    const json = await res.json();
    if (json.status === "success") {
      adminDashboardData = json.adminData;
      editingContext = null;
      if (json.publicData) {
        applyPublicPayload(json.publicData);
      } else {
        await fetchPublicData();
      }
      renderAdminTab(table);
    } else {
      alert("❌ " + json.message);
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Enregistrer";
    }
  }
}

async function adminDeleteItem(table, id) {
  if (!confirm("Confirmez-vous la suppression définitive de cet élément ?")) return;

  if (!API_URL) {
    syncLocalDemoAfterChange(table, "delete", id, null);
    if (document.getElementById("sec-admin").classList.contains("active")) {
      renderAdminTab(currentAdminTab);
    }
    return;
  }

  const res = await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "deleteItem",
      identifiant: adminSession.identifiant,
      motDePasse: adminSession.motDePasse,
      table,
      id
    })
  });
  const json = await res.json();
  if (json.status === "success") {
    adminDashboardData = json.adminData;
    await fetchPublicData();
    if (document.getElementById("sec-admin").classList.contains("active")) {
      renderAdminTab(currentAdminTab);
    }
  } else {
    alert("❌ " + json.message);
  }
}

async function adminToggleStatus(table, id, newStatus) {
  if (!API_URL) {
    alert("Reliez l'URL Google Apps Script dans app.js pour enregistrer ce changement dans Google Sheets.");
    return;
  }
  const res = await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "toggleStatus",
      identifiant: adminSession.identifiant,
      motDePasse: adminSession.motDePasse,
      table,
      id,
      newStatus
    })
  });
  const json = await res.json();
  if (json.status === "success") {
    adminDashboardData = json.adminData;
    await fetchPublicData();
    renderAdminTab(currentAdminTab);
  }
}

async function adminAnswerQuestion(id) {
  const reponse = document.getElementById(`rep-${id}`).value;
  const publierFAQ = document.getElementById(`pub-faq-${id}`).checked;
  if (!reponse.trim()) return alert("Veuillez saisir une réponse.");

  if (!API_URL) {
    adminDashboardData.questions = adminDashboardData.questions.map(q =>
      String(q.ID).trim() === String(id).trim() ? { ...q, Statut_Moderation: "Traité", Reponse_RPE: reponse, Repondu_Par: adminSession.nomAffiche } : q
    );
    renderAdminTab("questions");
    return;
  }

  const res = await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "answerQuestion",
      identifiant: adminSession.identifiant,
      motDePasse: adminSession.motDePasse,
      id,
      reponse,
      publierFAQ
    })
  });
  const json = await res.json();
  if (json.status === "success") {
    adminDashboardData = json.adminData;
    alert("✅ Réponse enregistrée !");
    await fetchPublicData();
    renderAdminTab("questions");
  }
}

function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/'/g, "&#39;");
}

// --- CALENDRIER FRANÇAIS : VACANCES ZONE C (2026-2027) & JOURS FÉRIÉS ---
const ZONE_C_VACATIONS = [
  { start: "2026-10-17", end: "2026-11-01", label: "Vacances de la Toussaint (Zone C)" },
  { start: "2026-12-19", end: "2027-01-03", label: "Vacances de Noël (Zone C)" },
  { start: "2027-02-06", end: "2027-02-21", label: "Vacances d'Hiver (Zone C)" },
  { start: "2027-04-03", end: "2027-04-18", label: "Vacances de Printemps (Zone C)" },
  { start: "2027-07-03", end: "2027-08-31", label: "Vacances d'Été (Zone C)" }
];

const FRENCH_HOLIDAYS = {
  "2026-11-01": "La Toussaint (jour férié)",
  "2026-11-11": "Armistice 1918 (jour férié)",
  "2026-12-25": "Noël (jour férié)",
  "2027-01-01": "Jour de l'An (jour férié)",
  "2027-03-29": "Lundi de Pâques (jour férié)",
  "2027-05-01": "Fête du Travail (jour férié)",
  "2027-05-06": "Ascension (jour férié)",
  "2027-05-07": "Pont de l'Ascension (sans classe Zone C)",
  "2027-05-08": "Victoire 1945 (jour férié)",
  "2027-05-17": "Lundi de Pentecôte (jour férié)",
  "2027-07-14": "Fête nationale (jour férié)",
  "2027-08-15": "Assomption (jour férié)"
};

let calViewDate = new Date();
let selectedDateStr = new Date().toISOString().slice(0, 10);

function formatIsoDate(y, m, d) {
  const mm = String(m + 1).padStart(2, "0");
  const dd = String(d).padStart(2, "0");
  return `${y}-${mm}-${dd}`;
}

function getVacationForDate(isoStr) {
  return ZONE_C_VACATIONS.find(v => isoStr >= v.start && isoStr <= v.end) || null;
}

function getHolidayForDate(isoStr) {
  return FRENCH_HOLIDAYS[isoStr] || null;
}

function isEventOnDate(ev, isoStr) {
  const norm = normalizeEventRecord(ev);
  if (!norm.Date) return false;
  return isoStr >= norm.Date && isoStr <= norm.Date_Fin;
}

function changeCalendarMonth(delta) {
  calViewDate = new Date(calViewDate.getFullYear(), calViewDate.getMonth() + delta, 1);
  renderCalendarGrid();
}

function selectCalendarDay(isoStr) {
  selectedDateStr = isoStr;
  renderCalendarGrid();
}

function getEventPillClass(ecole) {
  if (ecole === "Maternelle") return "ev-mat";
  if (ecole === "Elementaire") return "ev-elem";
  return "ev-both";
}

function renderCalendarGrid() {
  const labelEl = document.getElementById("cal-month-label");
  const gridEl = document.getElementById("cal-days-grid");
  if (!labelEl || !gridEl) return;

  const year = calViewDate.getFullYear();
  const month = calViewDate.getMonth();
  labelEl.textContent = calViewDate.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });

  const firstDayJs = new Date(year, month, 1).getDay();
  const startOffset = (firstDayJs + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayIso = new Date().toISOString().slice(0, 10);

  // Construire les cellules de la grille (null pour cases vides, objet jour sinon)
  const totalSlots = Math.ceil((startOffset + daysInMonth) / 7) * 7;
  const slots = [];
  for (let i = 0; i < totalSlots; i++) {
    const dayNum = i - startOffset + 1;
    if (dayNum < 1 || dayNum > daysInMonth) {
      slots.push(null);
    } else {
      slots.push({
        day: dayNum,
        iso: formatIsoDate(year, month, dayNum),
        colIndex: i % 7,
        lanes: []
      });
    }
  }

  // Trier les événements (multi-jours les plus longs en premier pour un alignement horizontal régulier)
  const events = (appData.agenda || [])
    .map(normalizeEventRecord)
    .sort((a, b) => {
      const durA = (new Date(a.Date_Fin) - new Date(a.Date));
      const durB = (new Date(b.Date_Fin) - new Date(b.Date));
      if (durB !== durA) return durB - durA;
      return String(a.Date).localeCompare(String(b.Date));
    });

  // Attribution de pistes (lanes) semaine par semaine pour que les événements multi-jours
  // s'affichent sur la même ligne horizontale et que le texte s'étende lisiblement sur les jours
  for (let weekStart = 0; weekStart < slots.length; weekStart += 7) {
    const weekSlots = slots.slice(weekStart, weekStart + 7);
    const validDays = weekSlots.filter(Boolean);
    if (!validDays.length) continue;

    const weekFirstIso = validDays[0].iso;
    const weekLastIso = validDays[validDays.length - 1].iso;

    const weekEvents = events.filter(ev => ev.Date <= weekLastIso && ev.Date_Fin >= weekFirstIso);

    weekEvents.forEach(ev => {
      const coveredIndices = [];
      weekSlots.forEach((slot, idx) => {
        if (slot && slot.iso >= ev.Date && slot.iso <= ev.Date_Fin) {
          coveredIndices.push(idx);
        }
      });
      if (!coveredIndices.length) return;

      let laneIdx = 0;
      while (coveredIndices.some(idx => weekSlots[idx].lanes[laneIdx] !== undefined)) {
        laneIdx++;
      }

      coveredIndices.forEach((idx, posInWeek) => {
        const slot = weekSlots[idx];
        const isGlobalStart = slot.iso === ev.Date;
        const isGlobalEnd = slot.iso === ev.Date_Fin;
        const isVisualStart = posInWeek === 0;
        const isVisualEnd = posInWeek === coveredIndices.length - 1;
        const spanCount = coveredIndices.length;

        slot.lanes[laneIdx] = {
          ev,
          isGlobalStart,
          isGlobalEnd,
          isVisualStart,
          isVisualEnd,
          spanCount
        };
      });
    });
  }

  let html = "";
  slots.forEach(slot => {
    if (!slot) {
      html += `<div class="cal-day empty"></div>`;
      return;
    }

    const { day, iso, lanes } = slot;
    const vac = getVacationForDate(iso);
    const ferie = getHolidayForDate(iso);

    const classes = ["cal-day"];
    if (vac) classes.push("is-vacation");
    if (ferie) classes.push("is-ferie");
    if (iso === todayIso) classes.push("is-today");
    if (iso === selectedDateStr) classes.push("is-selected");

    const topBadges = [];
    if (vac) topBadges.push(`<span class="mini-dot" style="background:#D4A017;" title="${escapeHtml(vac.label)}"></span>`);
    if (ferie) topBadges.push(`<span class="mini-dot" style="background:#E85A71;" title="${escapeHtml(ferie)}"></span>`);

    let eventsStackHtml = "";
    for (let l = 0; l < lanes.length; l++) {
      const entry = lanes[l];
      if (!entry) {
        eventsStackHtml += `<div class="cal-ev-pill" style="visibility:hidden;">&nbsp;</div>`;
        continue;
      }

      const { ev, isGlobalStart, isGlobalEnd, isVisualStart, isVisualEnd, spanCount } = entry;
      const pillClasses = ["cal-ev-pill", getEventPillClass(ev.Ecole)];

      if (spanCount > 1) {
        if (isVisualStart) pillClasses.push("span-start", "span-label-holder");
        else if (isVisualEnd) pillClasses.push("span-end", "span-continuation-text");
        else pillClasses.push("span-mid", "span-continuation-text");
      } else {
        if (!isGlobalStart && !isGlobalEnd) pillClasses.push("span-mid");
        else if (!isGlobalStart) pillClasses.push("span-end");
        else if (!isGlobalEnd) pillClasses.push("span-start");
      }

      const labelText = isVisualStart ? escapeHtml(ev.Titre) : "&nbsp;";
      eventsStackHtml += `
        <div class="${pillClasses.join(" ")}"
             title="${escapeHtml(ev.Titre)} (${escapeHtml(formatEventDateTimeLine(ev))})"
             onclick="event.stopPropagation(); selectCalendarDay('${iso}'); openEventBubble('${escapeAttr(ev.ID)}');">
          ${labelText}
        </div>
      `;
    }

    html += `
      <div class="${classes.join(" ")}" onclick="selectCalendarDay('${iso}')">
        <div class="cal-day-top">
          <span class="cal-day-num">${day}</span>
          <div class="cal-day-badges">${topBadges.join("")}</div>
        </div>
        <div class="cal-events-stack">${eventsStackHtml}</div>
      </div>
    `;
  });

  gridEl.innerHTML = html;
  renderSelectedDayDetail();
  renderAgendaAddPanel();
}

function renderSelectedDayDetail() {
  const box = document.getElementById("cal-selected-day-box");
  if (!box) return;

  const parts = selectedDateStr.split("-");
  const dObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  const niceDate = dObj.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  const vac = getVacationForDate(selectedDateStr);
  const ferie = getHolidayForDate(selectedDateStr);
  const dayEvents = (appData.agenda || []).filter(ev => isEventOnDate(ev, selectedDateStr));

  let tagsHtml = "";
  if (ferie) tagsHtml += `<span class="cal-context-tag tag-ferie">🇫🇷 ${escapeHtml(ferie)}</span>`;
  if (vac) tagsHtml += `<span class="cal-context-tag tag-vac">☀️ ${escapeHtml(vac.label)}</span>`;
  if (!ferie && !vac) tagsHtml += `<span class="badge badge-info" style="margin-bottom:6px;">Période scolaire normale (Zone C)</span>`;

  const eventsHtml = dayEvents.length
    ? dayEvents.map(ev => `
        <div class="event-card-clickable" onclick="openEventBubble('${escapeAttr(ev.ID)}')" style="background:#F7FBFD; border:1px solid var(--border); border-radius:10px; padding:10px; margin-top:8px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <strong>${escapeHtml(ev.Titre)}</strong>
            ${getEcoleBadge(ev.Ecole)}
          </div>
          <p style="font-size:0.84rem; color:var(--primary-dark); font-weight:600; margin-top:4px;">📆 ${escapeHtml(formatEventDateTimeLine(ev))} • 📍 ${escapeHtml(ev.Lieu || "")}</p>
          <p style="font-size:0.88rem; margin-top:4px;">${escapeHtml(ev.Description || "")}</p>
          <p style="font-size:0.78rem; color:var(--primary-dark); font-weight:700; margin-top:6px;">🔍 Cliquer pour ouvrir${adminSession ? " / modifier / supprimer" : ""}</p>
        </div>
      `).join("")
    : `<p style="font-size:0.86rem; color:var(--text-muted); margin-top:6px;">Aucun événement programmé à cette date.</p>`;

  const addBtnHtml = adminSession
    ? `<div class="admin-actions"><button class="btn-secondary" onclick="prefillAgendaFormDate('${selectedDateStr}')">➕ Ajouter un événement le ${selectedDateStr}</button></div>`
    : "";

  box.innerHTML = `
    <div style="font-weight:800; font-size:0.98rem; text-transform:capitalize; margin-bottom:6px;">📆 ${escapeHtml(niceDate)}</div>
    <div>${tagsHtml}</div>
    ${eventsHtml}
    ${addBtnHtml}
  `;
}

function toggleAgendaAddCollapsible() {
  agendaAddCollapsed = !agendaAddCollapsed;
  renderAgendaAddPanel();
}

function renderAgendaAddPanel() {
  const panel = document.getElementById("agenda-add-panel");
  if (!panel) return;
  if (!adminSession) {
    panel.style.display = "none";
    panel.innerHTML = "";
    return;
  }
  panel.style.display = "block";
  panel.innerHTML = `
    <div class="card" style="border-color:var(--primary);">
      <div class="collapsible-header" onclick="toggleAgendaAddCollapsible()">
        <h4 style="margin:0; color:var(--primary-dark);">➕ Ajouter un événement à l'agenda (Espace RPE)</h4>
        <span class="collapsible-toggle">${agendaAddCollapsed ? "▼ Ouvrir" : "▲ Réduire"}</span>
      </div>
      ${agendaAddCollapsed ? "" : `
        <form id="cal-add-event-form" onsubmit="submitAgendaEventFromCalendar(event)" style="margin-top:14px;">
          <div class="form-group">
            <label>Titre de l'événement *</label>
            <input type="text" name="Titre" class="form-control" required placeholder="Ex : Réunion préparation kermesse">
          </div>
          <div class="form-row-2">
            <div class="form-group">
              <label>Date de début *</label>
              <input type="date" id="cal-add-date" name="Date" class="form-control" value="${escapeHtml(selectedDateStr)}" required onchange="syncCalAddEndDate()">
            </div>
            <div class="form-group">
              <label>Date de fin *</label>
              <input type="date" id="cal-add-date-fin" name="Date_Fin" class="form-control" value="${escapeHtml(selectedDateStr)}" min="${escapeHtml(selectedDateStr)}" required>
            </div>
          </div>
          <div class="form-row-2">
            <div class="form-group">
              <label>Heure *</label>
              <input type="text" name="Heure" class="form-control" value="18:00" required>
            </div>
            <div class="form-group">
              <label>École concernée</label>
              <select name="Ecole" class="form-control">
                <option value="Maternelle">Maternelle</option>
                <option value="Elementaire">Élémentaire</option>
                <option value="Les deux" selected>Les deux</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label>Lieu *</label>
            <input type="text" name="Lieu" class="form-control" required placeholder="Ex : Groupe scolaire de la Taffarette">
          </div>
          <div class="form-group">
            <label>Description *</label>
            <textarea name="Description" class="form-control" rows="2" required></textarea>
          </div>
          <div class="form-group">
            <label>Modalités de participation</label>
            <input type="text" name="Modalites" class="form-control" placeholder="Ex : Entrée libre / Sur inscription">
          </div>
          <button type="submit" id="cal-add-submit-btn" class="btn-primary">Enregistrer l'événement dans l'agenda</button>
          <p id="cal-add-feedback" style="margin-top:8px; font-size:0.85rem; font-weight:700; color:var(--primary-dark);"></p>
        </form>
      `}
    </div>
  `;
}

function syncCalAddEndDate() {
  const startEl = document.getElementById("cal-add-date");
  const endEl = document.getElementById("cal-add-date-fin");
  if (!startEl || !endEl) return;
  endEl.min = startEl.value;
  if (!endEl.value || endEl.value < startEl.value) {
    endEl.value = startEl.value;
  }
}

function prefillAgendaFormDate(isoStr) {
  agendaAddCollapsed = false;
  renderAgendaAddPanel();
  const input = document.getElementById("cal-add-date");
  const inputFin = document.getElementById("cal-add-date-fin");
  if (input) {
    input.value = isoStr;
    input.focus();
  }
  if (inputFin) {
    inputFin.min = isoStr;
    inputFin.value = isoStr;
  }
}

let isSubmittingAgendaEvent = false;

async function submitAgendaEventFromCalendar(e) {
  e.preventDefault();
  if (!adminSession || isSubmittingAgendaEvent) return;

  const btn = document.getElementById("cal-add-submit-btn");
  const feedback = document.getElementById("cal-add-feedback");
  const formData = new FormData(e.target);
  const item = Object.fromEntries(formData.entries());
  if (!item.Date_Fin || item.Date_Fin < item.Date) {
    item.Date_Fin = item.Date;
  }

  isSubmittingAgendaEvent = true;
  if (btn) {
    btn.disabled = true;
    btn.textContent = "⏳ Enregistrement en cours...";
  }
  if (feedback) {
    feedback.textContent = "Envoi en cours vers l'agenda, merci de patienter...";
  }

  if (!API_URL) {
    syncLocalDemoAfterChange("Agenda", "add", null, item);
    selectedDateStr = item.Date;
    const parts = item.Date.split("-");
    calViewDate = new Date(Number(parts[0]), Number(parts[1]) - 1, 1);
    agendaAddCollapsed = true;
    isSubmittingAgendaEvent = false;
    renderAll();
    return;
  }

  // Mise à jour optimiste immédiate dans l'interface (affichage instantané sans attendre)
  const tempId = "TEMP-" + Date.now();
  const optimisticEvent = normalizeEventRecord({
    ID: tempId,
    ...item,
    Statut: "Actif",
    Auteur_RPE: adminSession.nomAffiche
  });
  appData.agenda = [...(appData.agenda || []), optimisticEvent];
  selectedDateStr = item.Date;
  const parts = item.Date.split("-");
  calViewDate = new Date(Number(parts[0]), Number(parts[1]) - 1, 1);
  agendaAddCollapsed = true;
  renderAll();

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "addItem",
        identifiant: adminSession.identifiant,
        motDePasse: adminSession.motDePasse,
        table: "Agenda",
        item
      })
    });
    const json = await res.json();
    if (json.status === "success") {
      adminDashboardData = json.adminData;
      if (json.publicData) {
        applyPublicPayload(json.publicData);
      } else {
        await fetchPublicData();
      }
    } else {
      appData.agenda = (appData.agenda || []).filter(ev => ev.ID !== tempId);
      renderAll();
      alert("❌ " + json.message);
    }
  } catch (err) {
    appData.agenda = (appData.agenda || []).filter(ev => ev.ID !== tempId);
    renderAll();
    alert("❌ Erreur de connexion lors de l'ajout de l'événement.");
  } finally {
    isSubmittingAgendaEvent = false;
    if (btn) {
      btn.disabled = false;
      btn.textContent = "Enregistrer l'événement dans l'agenda";
    }
  }
}

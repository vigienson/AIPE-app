/**
 * CONFIGURATION DE L'APPLICATION AIPE FERRIÈRES-EN-BRIE (V3)
 * Remplacez API_URL par l'URL /exec de votre Google Apps Script déployé.
 */
const API_URL = "https://script.google.com/macros/s/AKfycbyOkbHVL8dKjeQKUttSy2OkCkTk3JqhG_TiiD6cYV9a3fkso3_DDkYyjWUxMgIcS1AdCw/exec";

const DEMO_DATA = {
  actualites: [
    { ID: 1, Titre: "Bienvenue sur l'application AIPE Ferrières-en-Brie", Contenu: "L'Association Indépendante des Parents d'Élèves (AIPE) représente les familles aux conseils d'école du groupe scolaire de la Taffarette (Maternelle et Élémentaire) et organise des manifestations festives pour le bien-être des enfants et des parents.", Categorie: "Info", Statut: "Actif", Date_Pub: "2026-11-28", Auteur_RPE: "AIPE Ferrières" },
    { ID: 2, Titre: "Événements & Vie de l'association", Contenu: "Retrouvez l'implication des parents délégués lors des temps forts de la commune (Carnaval, Fête de la jeunesse...) et nos actions au service de la communauté éducative de Ferrières-en-Brie.", Categorie: "Vie associative", Statut: "Actif", Date_Pub: "2026-11-20", Auteur_RPE: "Murielle Schulze Patout" },
    { ID: 3, Titre: "Menus de la semaine (@aipe.77164)", Contenu: "Les menus de la semaine et actualités de restauration scolaire sont relayés régulièrement sur notre compte Instagram @aipe.77164 ainsi que sur le Portail Famille de la mairie.", Categorie: "Cantine & Menus", Statut: "Actif", Date_Pub: "2026-11-28", Auteur_RPE: "AIPE Ferrières" }
  ],
  agenda: [
    { ID: 1, Titre: "Conseil d'école — Groupe scolaire de la Taffarette", Date: "2026-12-10", Heure: "18:00", Lieu: "Groupe scolaire de la Taffarette (Ferrières-en-Brie)", Ecole: "Les deux", Description: "Réunion institutionnelle réunissant l'équipe enseignante, la mairie et les représentants de parents d'élèves AIPE.", Modalites: "Questions des parents à transmettre aux RPE en amont", Statut: "Actif", Auteur_RPE: "AIPE Ferrières" },
    { ID: 2, Titre: "Temps festif & animations des familles", Date: "2027-03-20", Heure: "14:00", Lieu: "Ferrières-en-Brie (77164)", Ecole: "Les deux", Description: "Manifestation conviviale organisée ou soutenue par l'AIPE (dans l'esprit du Carnaval et des fêtes locales) pour le bien-être des enfants et des parents.", Modalites: "Bénévoles bienvenus • Infos à venir", Statut: "Actif", Auteur_RPE: "AIPE Ferrières" }
  ],
  prevention: [
    { ID: 1, Theme: "Mon corps m'appartient", Niveau: "Maternelle", Titre_Fiche: "Les parties intimes et le maillot de bain", Contenu_Adulte_Enfant: "Expliquer simplement que les parties du corps couvertes par le maillot de bain sont privées : personne n'a le droit de les toucher ou de les regarder, sauf un parent ou un médecin pour la santé et l'hygiène, en expliquant pourquoi.", Ressource_Livre_Lien: "Livre conseillé : « Mon corps est à moi » - Mai Lan Chapiron", Statut: "Actif", Auteur_RPE: "AIPE Ferrières" },
    { ID: 2, Theme: "Mon corps m'appartient", Niveau: "Elementaire", Titre_Fiche: "Comprendre le consentement au quotidien", Contenu_Adulte_Enfant: "Le consentement, c'est demander l'accord avant de faire un câlin, un bisou ou d'emprunter un objet. Chacun a le droit de dire NON, même à un copain ou un adulte de la famille, et ce non doit être respecté.", Ressource_Livre_Lien: "Ressource : Campagne nationale sur le consentement enfant", Statut: "Actif", Auteur_RPE: "AIPE Ferrières" },
    { ID: 3, Theme: "Mes émotions", Niveau: "Maternelle", Titre_Fiche: "Accueillir les grosses colères", Contenu_Adulte_Enfant: "En maternelle, le cerveau de l'enfant ne sait pas encore réguler seul ses tempêtes émotionnelles. Nommer l'émotion (« Je vois que tu es très en colère ») aide l'enfant à retrouver son calme.", Ressource_Livre_Lien: "Livre conseillé : « La couleur des émotions » - Anna Llenas", Statut: "Actif", Auteur_RPE: "AIPE Ferrières" },
    { ID: 4, Theme: "Mes émotions", Niveau: "Elementaire", Titre_Fiche: "Stress, tristesse et confiance en soi", Contenu_Adulte_Enfant: "Apprendre à repérer les signaux dans le corps (ventre noué, cœur qui bat vite) et identifier des astuces apaisantes : respirer profondément, dessiner ou en parler à un adulte.", Ressource_Livre_Lien: "Livre conseillé : « Les émotions » - Astrapi / Bayard", Statut: "Actif", Auteur_RPE: "AIPE Ferrières" },
    { ID: 5, Theme: "Le respect des autres", Niveau: "Maternelle", Titre_Fiche: "Apprendre à vivre ensemble dans la cour", Contenu_Adulte_Enfant: "On peut être fâché sans taper ni mordre. Utiliser les mots pour dire « Stop, je n'aime pas ça » et aller chercher l'aide d'un adulte de la cour.", Ressource_Livre_Lien: "Livre conseillé : « Les mains ne sont pas faites pour taper »", Statut: "Actif", Auteur_RPE: "AIPE Ferrières" },
    { ID: 6, Theme: "Le respect des autres", Niveau: "Elementaire", Titre_Fiche: "Prévenir le harcèlement scolaire", Contenu_Adulte_Enfant: "Le harcèlement, c'est quand un enfant subit de façon répétée des moqueries, des insultes, des coups ou est mis à l'écart par un ou plusieurs camarades. Ce n'est jamais de la faute de la victime.", Ressource_Livre_Lien: "Numéro national : 3018 (Non au harcèlement)", Statut: "Actif", Auteur_RPE: "AIPE Ferrières" },
    { ID: 7, Theme: "Je peux demander de l'aide", Niveau: "Maternelle", Titre_Fiche: "Bons secrets et mauvais secrets", Contenu_Adulte_Enfant: "Un bon secret (comme une surprise d'anniversaire) rend joyeux. Un secret qui fait peur, qui rend triste ou met mal à l'aise est un mauvais secret : il faut toujours le raconter à un adulte de confiance.", Ressource_Livre_Lien: "Outil : La main des 5 adultes de confiance", Statut: "Actif", Auteur_RPE: "AIPE Ferrières" },
    { ID: 8, Theme: "Je peux demander de l'aide", Niveau: "Elementaire", Titre_Fiche: "Qui sont mes adultes de confiance ?", Contenu_Adulte_Enfant: "Identifier ensemble 5 adultes vers qui se tourner en cas de problème (parents, enseignant, animateur périscolaire, grand-parent, infirmière scolaire). Si un adulte n'écoute pas, on en parle à un autre jusqu'à être entendu.", Ressource_Livre_Lien: "Numéro : 119 (Allô Enfance en Danger)", Statut: "Actif", Auteur_RPE: "AIPE Ferrières" }
  ],
  faq: [
    { ID: 1, Categorie: "Vie de l'association", Question: "Comment contacter l'AIPE Ferrières-en-Brie et suivre ses actualités ?", Reponse: "Vous pouvez contacter l'association par mail à aipe.ferrieres@gmail.com, consulter la page dédiée sur le site de la Mairie de Ferrières-en-Brie, ou suivre nos publications sur Instagram (@aipe.77164) et Facebook.", Ressource_Lien: "https://ferrieres-en-brie.com/associations/aipe/", Statut: "Actif", Auteur_RPE: "AIPE Ferrières" },
    { ID: 2, Categorie: "Cantine & Périscolaire", Question: "Où consulter les menus de la semaine et gérer les inscriptions ?", Reponse: "Les menus de la semaine sont régulièrement partagés sur notre compte Instagram @aipe.77164. Les démarches d'inscription et de réservation (cantine, périscolaire) se font via le Portail Famille de la mairie de Ferrières-en-Brie.", Ressource_Lien: "https://www.instagram.com/aipe.77164/", Statut: "Actif", Auteur_RPE: "AIPE Ferrières" }
  ],
  ecoles: [
    { ID: 1, Etablissement: "École Maternelle — Groupe scolaire de la Taffarette", Adresse: "Ferrières-en-Brie (77164)", Telephone: "01 64 66 31 14 (Mairie)", Email: "aipe.ferrieres@gmail.com", Horaires: "8h30 - 11h30 / 13h30 - 16h30", Infos_Utiles: "Représentation des parents aux conseils d'école du groupe scolaire de la Taffarette. Portail Famille disponible sur le site de la mairie.", Contacts_Institutionnels: "Mairie de Ferrières-en-Brie (Place Auguste Trézy, 77164) • Portail Famille • Périscolaire" },
    { ID: 2, Etablissement: "École Élémentaire — Groupe scolaire de la Taffarette", Adresse: "Ferrières-en-Brie (77164)", Telephone: "01 64 66 31 14 (Mairie)", Email: "aipe.ferrieres@gmail.com", Horaires: "8h30 - 11h30 / 13h30 - 16h30", Infos_Utiles: "Lien actif entre les familles, l'équipe pédagogique et la commune (et continuité avec le collège Cousteau).", Contacts_Institutionnels: "Mairie de Ferrières-en-Brie • Service Enfance & Périscolaire • Inspection" }
  ],
  rpe: [
    { ID: 1, Prenom_Nom: "Murielle Schulze Patout & Équipe AIPE", Role: "Contact & Représentants des Parents d'Élèves", Ecole_Rattachement: "Maternelle & Élémentaire", Presentation: "Association Indépendante des Parents d'Élèves (AIPE) engagée pour représenter les familles aux conseils d'école de la Taffarette et organiser des moments conviviaux.", Contact_Email: "aipe.ferrieres@gmail.com • 06 19 86 66 99", Missions_Projets: "Conseils d'école Maternelle/Élémentaire, relais des questions des parents, manifestations (Carnaval, fêtes...).", Statut: "Actif" }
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

document.addEventListener("DOMContentLoaded", () => {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
  renderAll();
  if (API_URL) {
    fetchPublicData();
  }
});

async function fetchPublicData() {
  try {
    const res = await fetch(`${API_URL}?action=getPublicData`);
    const json = await res.json();
    if (json.status === "success") {
      appData = json;
      renderAll();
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
  renderHome();
  renderCalendarGrid();
  renderAgenda();
  renderPrevention();
  renderFAQ();
  renderEcolesAndRPE();
}

function getEcoleBadge(ecole) {
  if (ecole === "Maternelle") return `<span class="badge badge-mat">🔵 Maternelle</span>`;
  if (ecole === "Elementaire") return `<span class="badge badge-elem">🟠 Élémentaire</span>`;
  return `<span class="badge badge-both">🟢 Maternelle & Élémentaire</span>`;
}

function renderHome() {
  const evContainer = document.getElementById("home-events-list");
  const events = (appData.agenda || []).slice(0, 2);
  evContainer.innerHTML = events.length ? events.map(ev => `
    <div class="card">
      <div class="card-header">
        <span class="card-title">${escapeHtml(ev.Titre)}</span>
        ${getEcoleBadge(ev.Ecole)}
      </div>
      <p style="font-size:0.85rem; color:var(--primary); font-weight:600;">📆 ${escapeHtml(ev.Date)} à ${escapeHtml(ev.Heure)} • 📍 ${escapeHtml(ev.Lieu)}</p>
    </div>
  `).join("") : `<p style="color:var(--text-muted);">Aucun événement à venir.</p>`;

  const newsContainer = document.getElementById("home-news-list");
  const news = (appData.actualites || []).slice(0, 3);
  newsContainer.innerHTML = news.length ? news.map(n => `
    <div class="card">
      <div class="card-header">
        <span class="card-title">${escapeHtml(n.Titre)}</span>
        <span class="badge badge-info">${escapeHtml(n.Categorie || "Info")}</span>
      </div>
      <p style="font-size:0.9rem; margin-bottom:6px;">${escapeHtml(n.Contenu)}</p>
      <p style="font-size:0.76rem; color:var(--text-muted);">Publié le ${escapeHtml(n.Date_Pub)} par ${escapeHtml(n.Auteur_RPE || "RPE")}</p>
    </div>
  `).join("") : `<p style="color:var(--text-muted);">Aucune actualité publiée.</p>`;
}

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
    <div class="card">
      <div class="card-header">
        <span class="card-title">${escapeHtml(ev.Titre)}</span>
        ${getEcoleBadge(ev.Ecole)}
      </div>
      <p style="font-size:0.88rem; font-weight:600; color:var(--primary); margin-bottom:6px;">
        📆 ${escapeHtml(ev.Date)} à ${escapeHtml(ev.Heure)} • 📍 ${escapeHtml(ev.Lieu)}
      </p>
      <p style="font-size:0.9rem; margin-bottom:8px;">${escapeHtml(ev.Description)}</p>
      <p style="font-size:0.82rem; background:#F5F3EE; padding:6px 10px; border-radius:8px;">
        <strong>Modalités :</strong> ${escapeHtml(ev.Modalites || "Ouvert à tous")}
      </p>
    </div>
  `).join("") : `<div class="card"><p>Aucun événement trouvé pour ce filtre.</p></div>`;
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

function renderPrevention() {
  const container = document.getElementById("prevention-content");
  const fiches = (appData.prevention || []).filter(p => p.Theme === currentPrevTheme && p.Niveau === currentPrevLevel);
  container.innerHTML = fiches.length ? fiches.map(f => `
    <div class="card" style="border-left: 5px solid ${currentPrevLevel === 'Maternelle' ? 'var(--mat-color)' : 'var(--elem-color)'};">
      <div class="card-header">
        <span class="card-title">${escapeHtml(f.Titre_Fiche)}</span>
        ${getEcoleBadge(f.Niveau)}
      </div>
      <p style="font-size:0.93rem; margin-bottom:10px;">${escapeHtml(f.Contenu_Adulte_Enfant)}</p>
      ${f.Ressource_Livre_Lien ? `<p style="font-size:0.84rem; background:var(--primary-light); padding:8px 12px; border-radius:8px; color:var(--primary);">📚 <strong>Pour aller plus loin :</strong> ${escapeHtml(f.Ressource_Livre_Lien)}</p>` : ""}
    </div>
  `).join("") : `<div class="card"><p>Aucune fiche disponible pour ce niveau sur cette thématique.</p></div>`;
}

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
      <p style="font-size:0.82rem; background:#F5F3EE; padding:8px; border-radius:8px;"><strong>Contacts institutionnels :</strong> ${escapeHtml(ec.Contacts_Institutionnels)}</p>
    </div>
  `).join("");

  const rpeContainer = document.getElementById("rpe-list");
  rpeContainer.innerHTML = (appData.rpe || []).map(r => `
    <div class="card">
      <div class="card-header">
        <span class="card-title">${escapeHtml(r.Prenom_Nom)}</span>
        ${getEcoleBadge(r.Ecole_Rattachement)}
      </div>
      <p style="font-size:0.82rem; font-weight:700; color:var(--primary); margin-bottom:6px;">${escapeHtml(r.Role)}</p>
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
      feedback.style.color = "var(--primary)";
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
      feedback.style.color = "var(--primary)";
      feedback.textContent = "✅ Merci ! Votre question a été transmise aux RPE pour modération.";
      document.getElementById("question-form").reset();
    } else {
      feedback.style.color = "#D9534F";
      feedback.textContent = "❌ " + json.message;
    }
  } catch (err) {
    feedback.style.color = "#D9534F";
    feedback.textContent = "❌ Erreur de connexion. Veuillez réessayer.";
  } finally {
    btn.disabled = false;
    btn.textContent = "Envoyer ma question aux RPE";
  }
}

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
        questions: [{ ID: 1, Date: "2026-11-28", Pseudo_Optionnel: "Parent Taffarette", Ecole: "Les deux", Question: "Comment adhérer à l'AIPE cette année ?", Statut_Moderation: "En attente", Reponse_RPE: "", Repondu_Par: "" }],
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
  renderCalendarGrid();
  adminSession = null;
  adminDashboardData = null;
  editingContext = null;
  document.getElementById("admin-login-box").style.display = "block";
  document.getElementById("admin-dashboard").style.display = "none";
}

function showAdminDashboard() {
  renderCalendarGrid();
  document.getElementById("admin-login-box").style.display = "none";
  document.getElementById("admin-dashboard").style.display = "block";
  document.getElementById("adm-welcome").textContent = "👤 Connecté : " + adminSession.nomAffiche;
  
  const statsContainer = document.getElementById("admin-stats");
  statsContainer.innerHTML = (adminDashboardData.stats || []).map(s => `
    <div class="stat-card">
      <div class="stat-val">${escapeHtml(s.Valeur)}</div>
      <div class="stat-lbl">${escapeHtml(String(s.Cle).replace(/_/g, " "))}</div>
    </div>
  `).join("");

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
  const list = adminDashboardData[keyMap[table]] || [];
  const found = list.find(x => String(x.ID) === String(id));
  if (!found) return;
  editingContext = { table, id, item: found };
  renderAdminTab(table);
  window.scrollTo({ top: document.getElementById("admin-tab-content").offsetTop - 80, behavior: "smooth" });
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
          <textarea id="rep-${q.ID}" class="form-control" rows="2" placeholder="Rédiger la réponse RPE..."></textarea>
          <div style="margin:8px 0; font-size:0.85rem;">
            <label><input type="checkbox" id="pub-faq-${q.ID}" checked> Publier cette question/réponse dans la FAQ publique</label>
          </div>
          <div class="admin-actions">
            <button class="btn-secondary" onclick="adminAnswerQuestion(${q.ID})">Valider la réponse</button>
            <button class="btn-del" onclick="adminDeleteItem('Boite_Questions', ${q.ID})">Supprimer le message</button>
          </div>
        ` : `
          <p style="font-size:0.85rem; color:var(--primary);"><strong>Réponse (${escapeHtml(q.Repondu_Par)}) :</strong> ${escapeHtml(q.Reponse_RPE)}</p>
          <div class="admin-actions">
            <button class="btn-del" onclick="adminDeleteItem('Boite_Questions', ${q.ID})">Supprimer le message</button>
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
        { name: "Date", label: "Date (AAAA-MM-JJ)", type: "date", required: true },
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
        { name: "Contenu_Adulte_Enfant", label: "Contenu adapté (lecture parent-enfant)", type: "textarea", required: true },
        { name: "Ressource_Livre_Lien", label: "Livre ou ressource officielle", type: "text" }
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
    const val = isEditing ? (currentVals[f.name] ?? "") : (f.defaultVal ?? "");
    if (f.type === "textarea") {
      return `<div class="form-group"><label>${f.label}</label><textarea name="${f.name}" class="form-control" rows="3" ${f.required ? "required" : ""}>${escapeHtml(val)}</textarea></div>`;
    }
    if (f.type === "select") {
      const opts = (f.options || []).map(o => `<option value="${escapeHtml(o)}" ${String(val) === String(o) ? "selected" : ""}>${escapeHtml(o)}</option>`).join("");
      return `<div class="form-group"><label>${f.label}</label><select name="${f.name}" class="form-control">${opts}</select></div>`;
    }
    return `<div class="form-group"><label>${f.label}</label><input type="${f.type}" name="${f.name}" class="form-control" value="${escapeHtml(val)}" ${f.required ? "required" : ""}></div>`;
  }).join("");

  const formHtml = `
    <div class="${isEditing ? "edit-modal-box" : "card"}">
      <h4 style="margin-bottom:10px; color:var(--primary);">${isEditing ? `✏️ Modifier : ${config.label} #${editingContext.id}` : `➕ Ajouter : ${config.label}`}</h4>
      <form onsubmit="adminSaveItem(event, '${tab}', ${isEditing ? editingContext.id : "null"})">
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
    return `
      <div class="card">
        <div class="card-header">
          <span class="card-title">${escapeHtml(it[config.titleField] || ("Élément #" + it.ID))}</span>
          ${hasStatut ? `<span class="badge ${it.Statut === 'Actif' ? 'badge-both' : 'badge-info'}">${escapeHtml(it.Statut)}</span>` : ""}
        </div>
        <p style="font-size:0.82rem; color:var(--text-muted);">${escapeHtml(it[config.subField] || "")} ${it.Auteur_RPE ? "• Par " + escapeHtml(it.Auteur_RPE) : ""}</p>
        <div class="admin-actions">
          <button class="btn-edit" onclick="startEditItem('${tab}', ${it.ID})">✏️ Modifier</button>
          ${hasStatut ? `<button class="chip" onclick="adminToggleStatus('${tab}', ${it.ID}, '${it.Statut === 'Actif' ? 'Inactif' : 'Actif'}')">${it.Statut === "Actif" ? "Désactiver" : "Activer"}</button>` : ""}
          <button class="btn-del" onclick="adminDeleteItem('${tab}', ${it.ID})">🗑️ Supprimer</button>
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
    const maxId = adminDashboardData[key].reduce((m, x) => Math.max(m, Number(x.ID) || 0), 0);
    const newObj = { ID: maxId + 1, ...item, Statut: "Actif", Date_Pub: "2026-11-29", Auteur_RPE: adminSession.nomAffiche };
    adminDashboardData[key].push(newObj);
  } else if (actionType === "edit") {
    adminDashboardData[key] = adminDashboardData[key].map(x => String(x.ID) === String(id) ? { ...x, ...item, Auteur_RPE: adminSession.nomAffiche } : x);
  } else if (actionType === "delete") {
    adminDashboardData[key] = adminDashboardData[key].filter(x => String(x.ID) !== String(id));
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

  if (!API_URL) {
    syncLocalDemoAfterChange(table, editId !== null ? "edit" : "add", editId, item);
    editingContext = null;
    alert("✅ Mode démo : Modification prise en compte localement. Reliez l'URL Apps Script pour enregistrer dans Google Sheets.");
    renderAdminTab(table);
    return;
  }

  const payload = editId !== null
    ? { action: "editItem", identifiant: adminSession.identifiant, motDePasse: adminSession.motDePasse, table, id: editId, item }
    : { action: "addItem", identifiant: adminSession.identifiant, motDePasse: adminSession.motDePasse, table, item };

  const res = await fetch(API_URL, { method: "POST", body: JSON.stringify(payload) });
  const json = await res.json();
  if (json.status === "success") {
    adminDashboardData = json.adminData;
    editingContext = null;
    alert("✅ Enregistré dans la base de données (" + adminSession.nomAffiche + ") !");
    fetchPublicData();
    renderAdminTab(table);
  } else {
    alert("❌ " + json.message);
  }
}

async function adminDeleteItem(table, id) {
  if (!confirm("Confirmez-vous la suppression définitive de cet élément ?")) return;

  if (!API_URL) {
    syncLocalDemoAfterChange(table, "delete", id, null);
    renderAdminTab(currentAdminTab);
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
    fetchPublicData();
    renderAdminTab(currentAdminTab);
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
    fetchPublicData();
    renderAdminTab(currentAdminTab);
  }
}

async function adminAnswerQuestion(id) {
  const reponse = document.getElementById(`rep-${id}`).value;
  const publierFAQ = document.getElementById(`pub-faq-${id}`).checked;
  if (!reponse.trim()) return alert("Veuillez saisir une réponse.");

  if (!API_URL) {
    adminDashboardData.questions = adminDashboardData.questions.map(q =>
      String(q.ID) === String(id) ? { ...q, Statut_Moderation: "Traité", Reponse_RPE: reponse, Repondu_Par: adminSession.nomAffiche } : q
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
    fetchPublicData();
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

let calViewDate = new Date(2026, 10, 1); // Novembre 2026 par défaut
let selectedDateStr = "2026-11-29";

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

function changeCalendarMonth(delta) {
  calViewDate = new Date(calViewDate.getFullYear(), calViewDate.getMonth() + delta, 1);
  renderCalendarGrid();
}

function selectCalendarDay(isoStr) {
  selectedDateStr = isoStr;
  renderCalendarGrid();
  renderSelectedDayDetail();
}

function renderCalendarGrid() {
  const labelEl = document.getElementById("cal-month-label");
  const gridEl = document.getElementById("cal-days-grid");
  if (!labelEl || !gridEl) return;

  const year = calViewDate.getFullYear();
  const month = calViewDate.getMonth();
  labelEl.textContent = calViewDate.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });

  // Premier jour du mois (Lundi = 0 ... Dimanche = 6)
  const firstDayJs = new Date(year, month, 1).getDay();
  const startOffset = (firstDayJs + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayIso = new Date().toISOString().slice(0, 10);

  let html = "";
  for (let i = 0; i < startOffset; i++) {
    html += `<div class="cal-day empty"></div>`;
  }

  const events = appData.agenda || [];

  for (let day = 1; day <= daysInMonth; day++) {
    const iso = formatIsoDate(year, month, day);
    const vac = getVacationForDate(iso);
    const ferie = getHolidayForDate(iso);
    const dayEvents = events.filter(ev => String(ev.Date) === iso);

    const classes = ["cal-day"];
    if (vac) classes.push("is-vacation");
    if (ferie) classes.push("is-ferie");
    if (iso === todayIso) classes.push("is-today");
    if (iso === selectedDateStr) classes.push("is-selected");

    const dots = [];
    if (vac) dots.push(`<span class="mini-dot" style="background:#D4A017;" title="${escapeHtml(vac.label)}"></span>`);
    if (ferie) dots.push(`<span class="mini-dot" style="background:#E76F51;" title="${escapeHtml(ferie)}"></span>`);
    dayEvents.forEach(ev => {
      const col = ev.Ecole === "Maternelle" ? "#2E86AB" : (ev.Ecole === "Elementaire" ? "#D97757" : "#3B7A6B");
      dots.push(`<span class="mini-dot" style="background:${col};" title="${escapeHtml(ev.Titre)}"></span>`);
    });

    html += `
      <div class="${classes.join(" ")}" onclick="selectCalendarDay('${iso}')">
        <span class="cal-day-num">${day}</span>
        <div class="cal-day-dots">${dots.join("")}</div>
      </div>
    `;
  }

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
  const dayEvents = (appData.agenda || []).filter(ev => String(ev.Date) === selectedDateStr);

  let tagsHtml = "";
  if (ferie) tagsHtml += `<span class="cal-context-tag tag-ferie">🇫🇷 ${escapeHtml(ferie)}</span>`;
  if (vac) tagsHtml += `<span class="cal-context-tag tag-vac">☀️ ${escapeHtml(vac.label)}</span>`;
  if (!ferie && !vac) tagsHtml += `<span class="badge badge-info" style="margin-bottom:6px;">Période scolaire normale (Zone C)</span>`;

  const eventsHtml = dayEvents.length
    ? dayEvents.map(ev => `
        <div style="background:#FAF8F5; border:1px solid var(--border); border-radius:10px; padding:10px; margin-top:8px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <strong>${escapeHtml(ev.Titre)}</strong>
            ${getEcoleBadge(ev.Ecole)}
          </div>
          <p style="font-size:0.84rem; color:var(--primary); font-weight:600; margin-top:4px;">🕒 ${escapeHtml(ev.Heure || "")} • 📍 ${escapeHtml(ev.Lieu || "")}</p>
          <p style="font-size:0.88rem; margin-top:4px;">${escapeHtml(ev.Description || "")}</p>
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
      <h4 style="margin-bottom:10px; color:var(--primary);">➕ Ajouter un événement à l'agenda (Espace RPE)</h4>
      <form onsubmit="submitAgendaEventFromCalendar(event)">
        <div class="form-group">
          <label>Titre de l'événement *</label>
          <input type="text" name="Titre" class="form-control" required placeholder="Ex : Réunion préparation kermesse">
        </div>
        <div class="form-group">
          <label>Date *</label>
          <input type="date" id="cal-add-date" name="Date" class="form-control" value="${escapeHtml(selectedDateStr)}" required>
        </div>
        <div class="form-group">
          <label>Heure *</label>
          <input type="text" name="Heure" class="form-control" value="18:00" required>
        </div>
        <div class="form-group">
          <label>Lieu *</label>
          <input type="text" name="Lieu" class="form-control" required placeholder="Ex : Groupe scolaire de la Taffarette">
        </div>
        <div class="form-group">
          <label>École concernée</label>
          <select name="Ecole" class="form-control">
            <option value="Maternelle">Maternelle</option>
            <option value="Elementaire">Élémentaire</option>
            <option value="Les deux" selected>Les deux</option>
          </select>
        </div>
        <div class="form-group">
          <label>Description *</label>
          <textarea name="Description" class="form-control" rows="2" required></textarea>
        </div>
        <div class="form-group">
          <label>Modalités de participation</label>
          <input type="text" name="Modalites" class="form-control" placeholder="Ex : Entrée libre / Sur inscription">
        </div>
        <button type="submit" class="btn-primary">Enregistrer l'événement dans l'agenda</button>
      </form>
    </div>
  `;
}

function prefillAgendaFormDate(isoStr) {
  const input = document.getElementById("cal-add-date");
  if (input) {
    input.value = isoStr;
    input.focus();
  }
}

async function submitAgendaEventFromCalendar(e) {
  e.preventDefault();
  if (!adminSession) return;
  const formData = new FormData(e.target);
  const item = Object.fromEntries(formData.entries());

  if (!API_URL) {
    syncLocalDemoAfterChange("Agenda", "add", null, item);
    selectedDateStr = item.Date;
    const parts = item.Date.split("-");
    calViewDate = new Date(Number(parts[0]), Number(parts[1]) - 1, 1);
    renderAll();
    alert("✅ Événement ajouté à l'agenda (mode démo local). Reliez l'URL Apps Script pour sauvegarder dans Google Sheets.");
    return;
  }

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
    selectedDateStr = item.Date;
    await fetchPublicData();
    alert("✅ Événement enregistré dans l'agenda par " + adminSession.nomAffiche + " !");
  } else {
    alert("❌ " + json.message);
  }
}

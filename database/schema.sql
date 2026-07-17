-- =====================================================================
--  Plateforme de Gestion des Projets - Schéma de base de données MySQL
--  Auteur : @Dataedu0tech
--  Compatible : MySQL 5.7+ / MariaDB 10.3+ (Laragon)
-- =====================================================================

CREATE DATABASE IF NOT EXISTS gestion_projets
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE gestion_projets;

SET FOREIGN_KEY_CHECKS = 0;

-- ---------------------------------------------------------------------
-- 1. ABONNEMENTS (plans de souscription)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS subscriptions (
  id                  INT AUTO_INCREMENT PRIMARY KEY,
  nom                 VARCHAR(100) NOT NULL,          -- Free, Pro, Enterprise
  prix                DECIMAL(10,2) NOT NULL DEFAULT 0,
  duree_jours         INT NOT NULL DEFAULT 30,
  nombre_utilisateurs INT NOT NULL DEFAULT 5,
  nombre_projets      INT NOT NULL DEFAULT 3,
  fonctionnalites     JSON NULL,                      -- liste des features incluses
  created_at          DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at          DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 2. ENTREPRISES
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS companies (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  nom             VARCHAR(150) NOT NULL,
  email           VARCHAR(150) NOT NULL UNIQUE,
  telephone       VARCHAR(30),
  adresse         VARCHAR(255),
  secteur         VARCHAR(100),
  logo            VARCHAR(255),
  subscription_id INT NULL,
  statut          ENUM('actif','suspendu','essai') NOT NULL DEFAULT 'essai',
  date_creation   DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_company_subscription FOREIGN KEY (subscription_id) REFERENCES subscriptions(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 3. PAIEMENTS
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS payments (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  company_id      INT NOT NULL,
  subscription_id INT NOT NULL,
  montant         DECIMAL(10,2) NOT NULL,
  mode            ENUM('carte','mobile_money','virement','autre') DEFAULT 'carte',
  transaction_ref VARCHAR(150),
  statut          ENUM('en_attente','valide','echoue','rembourse') DEFAULT 'en_attente',
  created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_payment_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
  CONSTRAINT fk_payment_subscription FOREIGN KEY (subscription_id) REFERENCES subscriptions(id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 4. UTILISATEURS
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  nom          VARCHAR(100) NOT NULL,
  prenom       VARCHAR(100) NOT NULL,
  email        VARCHAR(150) NOT NULL UNIQUE,
  telephone    VARCHAR(30),
  password     VARCHAR(255) NOT NULL,
  photo        VARCHAR(255) DEFAULT NULL,
  role         ENUM('super_admin','admin_entreprise','chef_projet','membre','client') NOT NULL DEFAULT 'membre',
  statut       ENUM('actif','inactif','invite') NOT NULL DEFAULT 'actif',
  company_id   INT NULL,
  last_login   DATETIME NULL,
  created_at   DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_user_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 5. EQUIPES
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS teams (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  nom         VARCHAR(150) NOT NULL,
  description TEXT,
  company_id  INT NOT NULL,
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_team_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 6. MEMBRES D'EQUIPE (table pivot N-N Utilisateur <-> Equipe)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS team_members (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  team_id       INT NOT NULL,
  user_id       INT NOT NULL,
  date_ajout    DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_team_user (team_id, user_id),
  CONSTRAINT fk_tm_team FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE,
  CONSTRAINT fk_tm_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 7. PROJETS
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS projects (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  nom          VARCHAR(200) NOT NULL,
  description  TEXT,
  date_debut   DATE,
  date_fin     DATE,
  budget       DECIMAL(12,2) DEFAULT 0,
  priorite     ENUM('basse','moyenne','haute','critique') DEFAULT 'moyenne',
  statut       ENUM('planifie','en_cours','en_pause','termine','archive') DEFAULT 'planifie',
  chef_projet_id INT NOT NULL,
  team_id      INT NULL,
  company_id   INT NOT NULL,
  created_at   DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_project_chef FOREIGN KEY (chef_projet_id) REFERENCES users(id),
  CONSTRAINT fk_project_team FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE SET NULL,
  CONSTRAINT fk_project_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 8. MEMBRES DU PROJET
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS project_members (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  project_id  INT NOT NULL,
  user_id     INT NOT NULL,
  UNIQUE KEY uniq_project_user (project_id, user_id),
  CONSTRAINT fk_pm_project FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
  CONSTRAINT fk_pm_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 9. JALONS (Milestones)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS project_milestones (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  project_id  INT NOT NULL,
  titre       VARCHAR(200) NOT NULL,
  date_prevue DATE,
  statut      ENUM('en_attente','atteint','manque') DEFAULT 'en_attente',
  CONSTRAINT fk_milestone_project FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 10. TACHES (avec sous-tâches via parent_id)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS tasks (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  nom           VARCHAR(200) NOT NULL,
  description   TEXT,
  priorite      ENUM('basse','moyenne','haute','critique') DEFAULT 'moyenne',
  statut        ENUM('a_faire','en_cours','en_revision','termine') DEFAULT 'a_faire',
  date_debut    DATE,
  date_fin      DATE,
  temps_estime  DECIMAL(6,2) DEFAULT 0,   -- heures
  temps_reel    DECIMAL(6,2) DEFAULT 0,   -- heures
  parent_id     INT NULL,                 -- sous-tâche si renseigné
  project_id    INT NOT NULL,
  created_by    INT NOT NULL,
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_task_parent FOREIGN KEY (parent_id) REFERENCES tasks(id) ON DELETE CASCADE,
  CONSTRAINT fk_task_project FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
  CONSTRAINT fk_task_creator FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 11. AFFECTATION DES TACHES
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS task_assignments (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  task_id    INT NOT NULL,
  user_id    INT NOT NULL,
  assigned_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_task_user (task_id, user_id),
  CONSTRAINT fk_ta_task FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
  CONSTRAINT fk_ta_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 12. DEPENDANCES ENTRE TACHES
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS task_dependencies (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  task_id          INT NOT NULL,
  depends_on_task_id INT NOT NULL,
  CONSTRAINT fk_dep_task FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
  CONSTRAINT fk_dep_on FOREIGN KEY (depends_on_task_id) REFERENCES tasks(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 13. CHECKLISTS DE TACHES
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS task_checklists (
  id        INT AUTO_INCREMENT PRIMARY KEY,
  task_id   INT NOT NULL,
  libelle   VARCHAR(255) NOT NULL,
  fait      BOOLEAN DEFAULT FALSE,
  CONSTRAINT fk_checklist_task FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 14. COMMENTAIRES DE TACHES
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS task_comments (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  task_id    INT NOT NULL,
  user_id    INT NOT NULL,
  contenu    TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_comment_task FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
  CONSTRAINT fk_comment_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 15. PIECES JOINTES DE TACHES
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS task_attachments (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  task_id     INT NOT NULL,
  user_id     INT NOT NULL,
  nom_fichier VARCHAR(255) NOT NULL,
  url         VARCHAR(255) NOT NULL,
  taille      INT,           -- octets
  type        VARCHAR(100),
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_attachment_task FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
  CONSTRAINT fk_attachment_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 16. TEMPS PASSE SUR LES TACHES
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS time_entries (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  task_id    INT NOT NULL,
  user_id    INT NOT NULL,
  heures     DECIMAL(5,2) NOT NULL,
  date       DATE NOT NULL,
  note       VARCHAR(255),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_time_task FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
  CONSTRAINT fk_time_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 17. RAPPORTS
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS reports (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  project_id  INT NOT NULL,
  titre       VARCHAR(200) NOT NULL,
  type        ENUM('journalier','hebdomadaire','mensuel','utilisateur','projet','budgetaire') DEFAULT 'projet',
  contenu     JSON,
  genere_par  INT NOT NULL,
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_report_project FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
  CONSTRAINT fk_report_user FOREIGN KEY (genere_par) REFERENCES users(id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 18. TABLEAUX DE BORD PERSONNALISES
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS dashboards (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  user_id    INT NOT NULL,
  layout     JSON,   -- disposition des widgets
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_dashboard_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 19. NOTIFICATIONS
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS notifications (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  user_id    INT NOT NULL,
  message    VARCHAR(500) NOT NULL,
  type       ENUM('affectation','commentaire','echeance','message','paiement','systeme') DEFAULT 'systeme',
  lien       VARCHAR(255),
  lu         BOOLEAN DEFAULT FALSE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_notification_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 20. CONVERSATIONS (chat)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS conversations (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  nom        VARCHAR(150),
  type       ENUM('privee','groupe') DEFAULT 'privee',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS conversation_participants (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  conversation_id INT NOT NULL,
  user_id         INT NOT NULL,
  UNIQUE KEY uniq_conv_user (conversation_id, user_id),
  CONSTRAINT fk_cp_conv FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE,
  CONSTRAINT fk_cp_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 21. MESSAGES
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS messages (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  conversation_id INT NOT NULL,
  expediteur_id   INT NOT NULL,
  contenu         TEXT NOT NULL,
  lu              BOOLEAN DEFAULT FALSE,
  created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_message_conv FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE,
  CONSTRAINT fk_message_user FOREIGN KEY (expediteur_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 22. INTEGRATIONS TIERCES
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS integrations (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  company_id  INT NOT NULL,
  nom         VARCHAR(100) NOT NULL,      -- slack, google_drive, teams
  config      JSON,
  actif       BOOLEAN DEFAULT FALSE,
  CONSTRAINT fk_integration_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 23. GESTION DOCUMENTAIRE
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS files (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  project_id  INT NOT NULL,
  user_id     INT NOT NULL,
  nom_fichier VARCHAR(255) NOT NULL,
  url         VARCHAR(255) NOT NULL,
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_file_project FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
  CONSTRAINT fk_file_user FOREIGN KEY (user_id) REFERENCES users(id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 24. CALENDRIERS
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS calendars (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  project_id  INT NOT NULL,
  titre       VARCHAR(200) NOT NULL,
  date_debut  DATETIME NOT NULL,
  date_fin    DATETIME NOT NULL,
  couleur     VARCHAR(20) DEFAULT '#4f46e5',
  CONSTRAINT fk_calendar_project FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 25. JOURNAUX
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS activity_logs (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  user_id    INT NULL,
  action     VARCHAR(255) NOT NULL,
  cible      VARCHAR(255),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_activity_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS audit_logs (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  user_id    INT NULL,
  table_name VARCHAR(100) NOT NULL,
  record_id  INT NOT NULL,
  operation  ENUM('INSERT','UPDATE','DELETE') NOT NULL,
  ancien     JSON,
  nouveau    JSON,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_audit_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 26. PARAMETRES SYSTEME
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS settings (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  company_id INT NULL,
  cle        VARCHAR(100) NOT NULL,
  valeur     TEXT,
  UNIQUE KEY uniq_company_key (company_id, cle),
  CONSTRAINT fk_setting_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
) ENGINE=InnoDB;

SET FOREIGN_KEY_CHECKS = 1;

-- =====================================================================
-- Index utiles pour les performances
-- =====================================================================
CREATE INDEX idx_tasks_project ON tasks(project_id);
CREATE INDEX idx_tasks_parent ON tasks(parent_id);
CREATE INDEX idx_tasks_statut ON tasks(statut);
CREATE INDEX idx_projects_company ON projects(company_id);
CREATE INDEX idx_users_company ON users(company_id);
CREATE INDEX idx_notifications_user ON notifications(user_id, lu);
CREATE INDEX idx_messages_conv ON messages(conversation_id);

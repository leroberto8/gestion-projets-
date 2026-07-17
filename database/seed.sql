-- =====================================================================
-- Données de démonstration - Plateforme de Gestion des Projets
-- Mot de passe en clair pour TOUS les comptes de test : Passer123!
-- (le hash bcrypt ci-dessous correspond à "Passer123!")
-- =====================================================================
USE gestion_projets;

-- 1. Abonnements
INSERT INTO subscriptions (nom, prix, duree_jours, nombre_utilisateurs, nombre_projets, fonctionnalites) VALUES
('Free',       0.00, 30,  5,  3, '["dashboard","tasks"]'),
('Pro',       29.99, 30, 25, 20, '["dashboard","tasks","reports","chat","integrations"]'),
('Enterprise',99.99, 30, 999, 999, '["dashboard","tasks","reports","chat","integrations","audit"]');

-- 2. Entreprise de démonstration
INSERT INTO companies (nom, email, telephone, adresse, secteur, subscription_id, statut) VALUES
('Dataedu Tech', 'contact@dataedu.tech', '+237659147599', 'Yaoundé, Cameroun', 'Informatique', 2, 'actif');

-- 3. Utilisateurs (password = "Passer123!" hashé en bcrypt)
INSERT INTO users (nom, prenom, email, telephone, password, role, statut, company_id) VALUES
('Admin',   'Super',   'superadmin@dataedu.tech', '+237600000001', '$2b$10$3euPcmQFCiblsZeEu5s7p.9wVjX7SL/JiaLZlXeANRp8pP.hIQAGO', 'super_admin',      'actif', NULL),
('Mbogni',  'Robert',  'robertmbogni@dataedu.tech', '+237659147599', '$2b$10$3euPcmQFCiblsZeEu5s7p.9wVjX7SL/JiaLZlXeANRp8pP.hIQAGO', 'admin_entreprise', 'actif', 1),
('Fotso',   'Alice',   'alice.fotso@dataedu.tech', '+237600000002', '$2b$10$3euPcmQFCiblsZeEu5s7p.9wVjX7SL/JiaLZlXeANRp8pP.hIQAGO', 'chef_projet',      'actif', 1),
('Nguemo',  'Junior',  'junior.nguemo@dataedu.tech', '+237600000003', '$2b$10$3euPcmQFCiblsZeEu5s7p.9wVjX7SL/JiaLZlXeANRp8pP.hIQAGO', 'membre',           'actif', 1),
('Talla',   'Sarah',   'sarah.talla@dataedu.tech', '+237600000004', '$2b$10$3euPcmQFCiblsZeEu5s7p.9wVjX7SL/JiaLZlXeANRp8pP.hIQAGO', 'membre',           'actif', 1),
('Client',  'Externe', 'client.demo@dataedu.tech', '+237600000005', '$2b$10$3euPcmQFCiblsZeEu5s7p.9wVjX7SL/JiaLZlXeANRp8pP.hIQAGO', 'client',           'actif', 1);

-- 4. Equipe
INSERT INTO teams (nom, description, company_id) VALUES
('Equipe Développement', 'Equipe en charge des développements produits', 1);

INSERT INTO team_members (team_id, user_id) VALUES
(1, 2), (1, 3), (1, 4), (1, 5);

-- 5. Projet de démonstration
INSERT INTO projects (nom, description, date_debut, date_fin, budget, priorite, statut, chef_projet_id, team_id, company_id) VALUES
('Refonte Plateforme Web', 'Migration complète vers la nouvelle plateforme de gestion de projets', '2026-01-01', '2026-06-30', 15000.00, 'haute', 'en_cours', 3, 1, 1);

INSERT INTO project_members (project_id, user_id) VALUES
(1, 3), (1, 4), (1, 5);

-- 6. Tâches (avec une sous-tâche)
INSERT INTO tasks (nom, description, priorite, statut, date_debut, date_fin, temps_estime, parent_id, project_id, created_by) VALUES
('Conception base de données', 'Modéliser le MCD/MLD/MPD', 'haute', 'termine', '2026-01-05', '2026-01-15', 20, NULL, 1, 3),
('Développement API Backend', 'Construire les routes REST Node/Express', 'haute', 'en_cours', '2026-01-16', '2026-03-01', 80, NULL, 1, 3),
('Endpoint Authentification', 'JWT + gestion des rôles', 'critique', 'en_cours', '2026-01-16', '2026-01-25', 10, 2, 1, 3),
('Développement Frontend React', 'Construire les pages et composants', 'moyenne', 'a_faire', '2026-02-01', '2026-04-01', 100, NULL, 1, 3);

INSERT INTO task_assignments (task_id, user_id) VALUES
(1, 4), (2, 4), (3, 4), (4, 5);

INSERT INTO task_comments (task_id, user_id, contenu) VALUES
(2, 3, 'Merci de prioriser les endpoints projets et tâches cette semaine.'),
(2, 4, 'Ok, je m''en occupe dès aujourd''hui.');

INSERT INTO notifications (user_id, message, type, lien, lu) VALUES
(4, 'Vous avez été affecté à la tâche "Développement API Backend"', 'affectation', '/tasks/2', FALSE),
(5, 'Vous avez été affecté à la tâche "Développement Frontend React"', 'affectation', '/tasks/4', FALSE);

INSERT INTO conversations (nom, type) VALUES ('Equipe Développement', 'groupe');
INSERT INTO conversation_participants (conversation_id, user_id) VALUES (1,3),(1,4),(1,5);
INSERT INTO messages (conversation_id, expediteur_id, contenu) VALUES
(1, 3, 'Bonjour à tous, point d''équipe ce vendredi à 10h.');

/**
 * models/index.js
 * ---------------------------------------------------------------
 * Point d'entrée unique des modèles Sequelize. Définit toutes les
 * relations (associations) entre entités décrites dans le MCD/MLD
 * du cahier des charges, puis exporte tout depuis un seul endroit.
 * ---------------------------------------------------------------
 */
const { sequelize } = require('../config/database');

const Subscription = require('./Subscription');
const Company = require('./Company');
const Payment = require('./Payment');
const User = require('./User');
const Team = require('./Team');
const TeamMember = require('./TeamMember');
const Project = require('./Project');
const ProjectMember = require('./ProjectMember');
const ProjectMilestone = require('./ProjectMilestone');
const Task = require('./Task');
const TaskAssignment = require('./TaskAssignment');
const TaskDependency = require('./TaskDependency');
const TaskChecklist = require('./TaskChecklist');
const TaskComment = require('./TaskComment');
const TaskAttachment = require('./TaskAttachment');
const TimeEntry = require('./TimeEntry');
const Report = require('./Report');
const Dashboard = require('./Dashboard');
const Notification = require('./Notification');
const Conversation = require('./Conversation');
const ConversationParticipant = require('./ConversationParticipant');
const Message = require('./Message');
const Integration = require('./Integration');
const FileModel = require('./FileModel');
const Calendar = require('./Calendar');
const ActivityLog = require('./ActivityLog');
const AuditLog = require('./AuditLog');
const Setting = require('./Setting');

/* ---------------------- Entreprise / Abonnement ---------------------- */
Subscription.hasMany(Company, { foreignKey: 'subscription_id' });
Company.belongsTo(Subscription, { foreignKey: 'subscription_id' });

Company.hasMany(Payment, { foreignKey: 'company_id', onDelete: 'CASCADE' });
Payment.belongsTo(Company, { foreignKey: 'company_id' });
Subscription.hasMany(Payment, { foreignKey: 'subscription_id' });
Payment.belongsTo(Subscription, { foreignKey: 'subscription_id' });

/* ------------------------------ Utilisateur --------------------------- */
Company.hasMany(User, { foreignKey: 'company_id', onDelete: 'CASCADE' });
User.belongsTo(Company, { foreignKey: 'company_id' });

/* -------------------------------- Equipe ------------------------------ */
Company.hasMany(Team, { foreignKey: 'company_id', onDelete: 'CASCADE' });
Team.belongsTo(Company, { foreignKey: 'company_id' });

Team.belongsToMany(User, { through: TeamMember, foreignKey: 'team_id', otherKey: 'user_id', as: 'membres' });
User.belongsToMany(Team, { through: TeamMember, foreignKey: 'user_id', otherKey: 'team_id', as: 'equipes' });

/* -------------------------------- Projet ------------------------------- */
Company.hasMany(Project, { foreignKey: 'company_id', onDelete: 'CASCADE' });
Project.belongsTo(Company, { foreignKey: 'company_id' });

User.hasMany(Project, { foreignKey: 'chef_projet_id', as: 'projetsDiriges' });
Project.belongsTo(User, { foreignKey: 'chef_projet_id', as: 'chefProjet' });

Team.hasMany(Project, { foreignKey: 'team_id' });
Project.belongsTo(Team, { foreignKey: 'team_id' });

Project.belongsToMany(User, { through: ProjectMember, foreignKey: 'project_id', otherKey: 'user_id', as: 'membres' });
User.belongsToMany(Project, { through: ProjectMember, foreignKey: 'user_id', otherKey: 'project_id', as: 'projets' });

Project.hasMany(ProjectMilestone, { foreignKey: 'project_id', onDelete: 'CASCADE', as: 'jalons' });
ProjectMilestone.belongsTo(Project, { foreignKey: 'project_id' });

/* --------------------------------- Tâche -------------------------------- */
Project.hasMany(Task, { foreignKey: 'project_id', onDelete: 'CASCADE' });
Task.belongsTo(Project, { foreignKey: 'project_id' });

Task.hasMany(Task, { foreignKey: 'parent_id', as: 'sousTaches', onDelete: 'CASCADE' });
Task.belongsTo(Task, { foreignKey: 'parent_id', as: 'tacheParente' });

User.hasMany(Task, { foreignKey: 'created_by', as: 'tachesCreees' });
Task.belongsTo(User, { foreignKey: 'created_by', as: 'createur' });

Task.belongsToMany(User, { through: TaskAssignment, foreignKey: 'task_id', otherKey: 'user_id', as: 'assignes' });
User.belongsToMany(Task, { through: TaskAssignment, foreignKey: 'user_id', otherKey: 'task_id', as: 'tachesAssignees' });

Task.belongsToMany(Task, {
  through: TaskDependency,
  foreignKey: 'task_id',
  otherKey: 'depends_on_task_id',
  as: 'dependances',
});

Task.hasMany(TaskChecklist, { foreignKey: 'task_id', onDelete: 'CASCADE', as: 'checklist' });
TaskChecklist.belongsTo(Task, { foreignKey: 'task_id' });

Task.hasMany(TaskComment, { foreignKey: 'task_id', onDelete: 'CASCADE', as: 'commentaires' });
TaskComment.belongsTo(Task, { foreignKey: 'task_id' });
User.hasMany(TaskComment, { foreignKey: 'user_id' });
TaskComment.belongsTo(User, { foreignKey: 'user_id', as: 'auteur' });

Task.hasMany(TaskAttachment, { foreignKey: 'task_id', onDelete: 'CASCADE', as: 'piecesJointes' });
TaskAttachment.belongsTo(Task, { foreignKey: 'task_id' });
User.hasMany(TaskAttachment, { foreignKey: 'user_id' });
TaskAttachment.belongsTo(User, { foreignKey: 'user_id' });

Task.hasMany(TimeEntry, { foreignKey: 'task_id', onDelete: 'CASCADE', as: 'tempsPasse' });
TimeEntry.belongsTo(Task, { foreignKey: 'task_id' });
User.hasMany(TimeEntry, { foreignKey: 'user_id' });
TimeEntry.belongsTo(User, { foreignKey: 'user_id' });

/* -------------------------------- Rapports ------------------------------ */
Project.hasMany(Report, { foreignKey: 'project_id', onDelete: 'CASCADE' });
Report.belongsTo(Project, { foreignKey: 'project_id' });
User.hasMany(Report, { foreignKey: 'genere_par' });
Report.belongsTo(User, { foreignKey: 'genere_par', as: 'auteur' });

User.hasOne(Dashboard, { foreignKey: 'user_id', onDelete: 'CASCADE' });
Dashboard.belongsTo(User, { foreignKey: 'user_id' });

/* ------------------------------ Notifications ---------------------------- */
User.hasMany(Notification, { foreignKey: 'user_id', onDelete: 'CASCADE' });
Notification.belongsTo(User, { foreignKey: 'user_id' });

/* --------------------------------- Chat ---------------------------------- */
Conversation.belongsToMany(User, {
  through: ConversationParticipant,
  foreignKey: 'conversation_id',
  otherKey: 'user_id',
  as: 'participants',
});
User.belongsToMany(Conversation, {
  through: ConversationParticipant,
  foreignKey: 'user_id',
  otherKey: 'conversation_id',
  as: 'conversations',
});

Conversation.hasMany(Message, { foreignKey: 'conversation_id', onDelete: 'CASCADE' });
Message.belongsTo(Conversation, { foreignKey: 'conversation_id' });
User.hasMany(Message, { foreignKey: 'expediteur_id' });
Message.belongsTo(User, { foreignKey: 'expediteur_id', as: 'expediteur' });

/* ----------------------------- Divers / Système --------------------------- */
Company.hasMany(Integration, { foreignKey: 'company_id', onDelete: 'CASCADE' });
Integration.belongsTo(Company, { foreignKey: 'company_id' });

Project.hasMany(FileModel, { foreignKey: 'project_id', onDelete: 'CASCADE', as: 'fichiers' });
FileModel.belongsTo(Project, { foreignKey: 'project_id' });

Project.hasMany(Calendar, { foreignKey: 'project_id', onDelete: 'CASCADE', as: 'evenements' });
Calendar.belongsTo(Project, { foreignKey: 'project_id' });

User.hasMany(ActivityLog, { foreignKey: 'user_id' });
ActivityLog.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(AuditLog, { foreignKey: 'user_id' });
AuditLog.belongsTo(User, { foreignKey: 'user_id' });

Company.hasMany(Setting, { foreignKey: 'company_id', onDelete: 'CASCADE' });
Setting.belongsTo(Company, { foreignKey: 'company_id' });

module.exports = {
  sequelize,
  Subscription,
  Company,
  Payment,
  User,
  Team,
  TeamMember,
  Project,
  ProjectMember,
  ProjectMilestone,
  Task,
  TaskAssignment,
  TaskDependency,
  TaskChecklist,
  TaskComment,
  TaskAttachment,
  TimeEntry,
  Report,
  Dashboard,
  Notification,
  Conversation,
  ConversationParticipant,
  Message,
  Integration,
  FileModel,
  Calendar,
  ActivityLog,
  AuditLog,
  Setting,
};

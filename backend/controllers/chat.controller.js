/**
 * controllers/chat.controller.js
 * ---------------------------------------------------------------
 * Messagerie instantanée : conversations privées/groupe et messages.
 * Les messages en temps réel sont diffusés via Socket.IO (voir server.js).
 * ---------------------------------------------------------------
 */
const { Conversation, ConversationParticipant, Message, User } = require('../models');
const { success, error } = require('../utils/response.util');

// GET /api/chat/conversations — conversations de l'utilisateur connecté
exports.getConversations = async (req, res, next) => {
  try {
    const conversations = await Conversation.findAll({
      include: [
        { model: User, as: 'participants', attributes: ['id', 'nom', 'prenom', 'photo'], through: { attributes: [] } },
      ],
      where: {
        id: (
          await ConversationParticipant.findAll({ where: { user_id: req.user.id }, attributes: ['conversation_id'] })
        ).map((cp) => cp.conversation_id),
      },
    });
    return success(res, conversations);
  } catch (err) { next(err); }
};

// POST /api/chat/conversations — créer une conversation (privée ou groupe)
exports.createConversation = async (req, res, next) => {
  try {
    const { nom, type, participant_ids } = req.body;
    const conversation = await Conversation.create({ nom, type: type || 'privee' });

    const ids = new Set([...(participant_ids || []), req.user.id]);
    await conversation.addParticipants([...ids]);

    return success(res, conversation, 'Conversation créée.', 201);
  } catch (err) { next(err); }
};

// GET /api/chat/conversations/:id/messages
exports.getMessages = async (req, res, next) => {
  try {
    const messages = await Message.findAll({
      where: { conversation_id: req.params.id },
      include: [{ model: User, as: 'expediteur', attributes: ['id', 'nom', 'prenom', 'photo'] }],
      order: [['created_at', 'ASC']],
    });
    return success(res, messages);
  } catch (err) { next(err); }
};

// POST /api/chat/conversations/:id/messages — envoi via REST (fallback si pas de websocket)
exports.sendMessage = async (req, res, next) => {
  try {
    const { contenu } = req.body;
    const message = await Message.create({
      conversation_id: req.params.id,
      expediteur_id: req.user.id,
      contenu,
    });

    const io = req.app.get('io');
    if (io) io.to(`conversation_${req.params.id}`).emit('nouveau_message', message);

    return success(res, message, 'Message envoyé.', 201);
  } catch (err) { next(err); }
};

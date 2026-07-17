const bcrypt = require('bcryptjs');
const { sequelize } = require('../config/database');
const User = require('../models/User');

const DEMO_EMAILS = [
  'superadmin@dataedu.tech',
  'robertmbogni@dataedu.tech',
  'alice.fotso@dataedu.tech',
  'junior.nguemo@dataedu.tech',
  'sarah.talla@dataedu.tech',
  'client.demo@dataedu.tech',
];

const NEW_PASSWORD = 'Passer123!';

async function run() {
  try {
    await sequelize.authenticate();
    console.log('✅ Connecté à la base de données.');

    const hashedPassword = await bcrypt.hash(NEW_PASSWORD, 10);
    console.log('🔑 Nouveau hash généré :', hashedPassword);

    const [count] = await User.update(
      { password: hashedPassword },
      { where: { email: DEMO_EMAILS } }
    );

    console.log(`✅ ${count} compte(s) mis à jour avec le mot de passe "${NEW_PASSWORD}".`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Erreur :', err.message);
    process.exit(1);
  }
}

run();
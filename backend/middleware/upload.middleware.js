/**
 * middleware/upload.middleware.js
 * ---------------------------------------------------------------
 * Configuration Multer pour l'upload de fichiers (pièces jointes,
 * photos de profil, logos d'entreprise). Les fichiers sont stockés
 * localement dans /backend/uploads.
 * ---------------------------------------------------------------
 */
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  },
});

const maxSizeMB = Number(process.env.MAX_FILE_SIZE_MB || 10);

const upload = multer({
  storage,
  limits: { fileSize: maxSizeMB * 1024 * 1024 },
});

module.exports = upload;

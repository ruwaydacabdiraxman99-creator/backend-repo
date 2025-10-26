import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

const app = express();

// --- 1️⃣ CORS setup (frontend Netlify) ---
app.use(cors({
  origin: 'https://frontendprj.netlify.app' // frontend URL-kaaga
}));

// --- 2️⃣ Multer setup ---
const uploadFolder = path.join(process.cwd(), 'uploads');

// Hubi in folder-ka uploads jiro
if (!fs.existsSync(uploadFolder)) {
  fs.mkdirSync(uploadFolder);
}

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadFolder),
  filename: (req, file, cb) => {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${timestamp}${ext}`);
  }
});

const upload = multer({ storage });

// --- 3️⃣ Upload route ---
app.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'File lama helin' });
  console.log('File la helay:', req.file.filename);
  res.json({ message: 'Upload successful', filename: req.file.filename });
});

// --- 4️⃣ Server start ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const app = express();

// Middleware
app.use(express.json());
app.use(express.static(__dirname));
app.use('/uploads', express.static('uploads'));

// Video yükleme ayarları
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = 'uploads/videos';
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});

const upload = multer({ 
    storage: storage,
    limits: { fileSize: 2 * 1024 * 1024 * 1024 }, // 2GB
    fileFilter: (req, file, cb) => {
        const allowedTypes = /mp4|avi|mov|mkv|wmv|flv|webm/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);
        
        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb('Error: Sadece video dosyaları yükleyebilirsiniz!');
        }
    }
});

// ROUTES
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Video yükleme endpoint'i
app.post('/api/upload', upload.single('video'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'Dosya yüklenemedi' });
    }
    
    const videoUrl = `/uploads/videos/${req.file.filename}`;
    
    res.json({
        success: true,
        message: 'Video başarıyla yüklendi!',
        videoUrl: videoUrl,
        fileName: req.file.originalname,
        fileSize: req.file.size
    });
});

// Video listesi
app.get('/api/videos', (req, res) => {
    const videosDir = path.join(__dirname, 'uploads/videos');
    
    fs.readdir(videosDir, (err, files) => {
        if (err) {
            return res.json({ videos: [] });
        }
        
        const videos = files.map(file => ({
            id: file,
            title: file.replace(/\.[^/.]+$/, ""),
            url: `/uploads/videos/${file}`,
            thumbnail: `/uploads/thumbnails/${file.replace(/\.[^/.]+$/, ".jpg")}`,
            uploadDate: fs.statSync(path.join(videosDir, file)).mtime
        }));
        
        res.json({ videos: videos });
    });
});

// Sunucuyu başlat
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`BEMO13 server ${PORT} portunda çalışıyor!`);
    console.log(`http://localhost:${PORT}`);
});
const express = require('express');
const cors = require('cors');
const yts = require('yt-search');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// 全域變數
let playlist = [];
let isBusinessOpen = true;

// --- API 路由 ---

// 搜尋功能
app.post('/search', async (req, res) => {
    try {
        const { keyword } = req.body;
        const results = await yts(keyword);
        const videos = results.videos.slice(0, 20).map(v => ({
            id: v.videoId,
            title: v.title,
            thumbnail: v.thumbnail,
            author: v.author.name
        }));
        res.json(videos);
    } catch (e) {
        res.status(500).json({ error: "搜尋失敗" });
    }
});

app.get('/status', (req, res) => res.json({ isOpen: isBusinessOpen }));
app.post('/toggle-status', (req, res) => {
    isBusinessOpen = !isBusinessOpen;
    res.json({ isOpen: isBusinessOpen });
});

app.get('/queue', (req, res) => res.json(playlist));

app.post('/add', (req, res) => {
    playlist.push(req.body);
    res.json({ status: "success" });
});

app.post('/pop', (req, res) => {
    if (playlist.length > 0) playlist.shift();
    res.sendStatus(200);
});

// --- 靜態檔案 ---
app.use(express.static('public'));

app.listen(port, () => {
    console.log('====================================');
    console.log(`系統啟動: http://localhost:${port}`);
    console.log(`店家後台: http://localhost:${port}/player.html`);
    console.log(`客戶點歌: http://localhost:${port}/index.html`);
    console.log('====================================');
});
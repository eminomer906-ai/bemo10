// ===== BEMO13 - TAM ÇALIŞAN VİDEO PLATFORMU =====

// Global değişkenler
let currentUser = null;
let videos = [];
let playlists = [];
let player = null;

// DOM yüklendiğinde
document.addEventListener('DOMContentLoaded', function() {
    initApp();
    loadVideos();
    setupEventListeners();
    checkAuth();
    initVideoPlayer();
});

// ===== UYGULAMA BAŞLATMA =====
function initApp() {
    // Kullanıcı verilerini yükle
    loadUserData();
    
    // Tema kontrolü
    const savedTheme = localStorage.getItem('bemo13_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeText(savedTheme);
    
    // Mobil menü toggle
    setupMobileMenu();
}

// ===== VİDEO YÜKLEME =====
async function loadVideos() {
    // Demo videolar (gerçek uygulamada API'den gelecek)
    videos = [
        {
            id: '1',
            title: 'En İyi 2024 Müzikleri 🎵 | Top 10',
            description: '2024 yılının en çok dinlenen müzikleri',
            thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=640',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
            duration: '3:45',
            views: '1.2M',
            likes: '45K',
            dislikes: '1K',
            uploadDate: '2 gün önce',
            channel: {
                name: 'BEMO Music',
                avatar: 'https://i.pravatar.cc/40?img=1',
                subscribers: '1.5M'
            },
            category: 'music',
            tags: ['müzik', '2024', 'top 10']
        },
        {
            id: '2',
            title: 'Python Programlama Dersleri - Başlangıç',
            description: 'Python programlama diline giriş dersleri',
            thumbnail: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=640',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
            duration: '15:30',
            views: '850K',
            likes: '32K',
            dislikes: '500',
            uploadDate: '1 hafta önce',
            channel: {
                name: 'Tech Academy',
                avatar: 'https://i.pravatar.cc/40?img=2',
                subscribers: '850K'
            },
            category: 'education',
            tags: ['python', 'programlama', 'ders']
        },
        {
            id: '3',
            title: 'Yemek Tarifi: Enfes Brownie 🍫',
            description: 'Ev yapımı lezzetli brownie tarifi',
            thumbnail: 'https://images.unsplash.com/photo-1573866926487-a1865558a9cf?w=640',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
            duration: '8:20',
            views: '2.1M',
            likes: '98K',
            dislikes: '2K',
            uploadDate: '3 gün önce',
            channel: {
                name: 'Lezzet Durağı',
                avatar: 'https://i.pravatar.cc/40?img=3',
                subscribers: '3.2M'
            },
            category: 'food',
            tags: ['yemek', 'tarif', 'tatlı']
        },
        {
            id: '4',
            title: 'Günün En Komik Videoları 😂',
            description: 'Bugünün en komik anları',
            thumbnail: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=640',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
            duration: '5:45',
            views: '3.5M',
            likes: '150K',
            dislikes: '3K',
            uploadDate: 'Bugün',
            channel: {
                name: 'Komik Anlar',
                avatar: 'https://i.pravatar.cc/40?img=4',
                subscribers: '5.1M'
            },
            category: 'comedy',
            tags: ['komik', 'eğlence', 'gülme']
        },
        {
            id: '5',
            title: 'Spor Antrenmanı - Evde Fit Kal',
            description: 'Evde yapabileceğin etkili antrenman programı',
            thumbnail: 'https://images.unsplash.com/photo-1536922246289-88c42f957773?w=640',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
            duration: '12:15',
            views: '950K',
            likes: '42K',
            dislikes: '800',
            uploadDate: '4 gün önce',
            channel: {
                name: 'Fit Life',
                avatar: 'https://i.pravatar.cc/40?img=5',
                subscribers: '1.8M'
            },
            category: 'sports',
            tags: ['spor', 'antrenman', 'fitness']
        },
        {
            id: '6',
            title: 'En İyi Gaming Anları 🎮',
            description: 'Haftanın en iyi oyun anları',
            thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=640',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
            duration: '7:30',
            views: '2.8M',
            likes: '120K',
            dislikes: '2.5K',
            uploadDate: '1 gün önce',
            channel: {
                name: 'Game Masters',
                avatar: 'https://i.pravatar.cc/40?img=6',
                subscribers: '4.3M'
            },
            category: 'gaming',
            tags: ['oyun', 'gaming', 'esports']
        },
        {
            id: '7',
            title: 'Müzik Videosu - Yeni Çıkan Şarkı',
            description: 'Yeni çıkan pop şarkısı ve klibi',
            thumbnail: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=640',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
            duration: '4:20',
            views: '1.5M',
            likes: '65K',
            dislikes: '1.2K',
            uploadDate: '2 gün önce',
            channel: {
                name: 'Music Channel',
                avatar: 'https://i.pravatar.cc/40?img=7',
                subscribers: '2.1M'
            },
            category: 'music',
            tags: ['müzik', 'klip', 'pop']
        },
        {
            id: '8',
            title: 'Doğa Belgeseli - Vahşi Yaşam',
            description: 'Amazon ormanlarında vahşi yaşam',
            thumbnail: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=640',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
            duration: '22:45',
            views: '1.8M',
            likes: '78K',
            dislikes: '900',
            uploadDate: '1 hafta önce',
            channel: {
                name: 'Doğa TV',
                avatar: 'https://i.pravatar.cc/40?img=8',
                subscribers: '2.9M'
            },
            category: 'documentary',
            tags: ['doğa', 'belgesel', 'vahşi yaşam']
        }
    ];

    // Videoları ekrana yükle
    renderVideos('trendingVideos', videos.slice(0, 4));
    renderVideos('recommendedVideos', videos.slice(2, 6));
    renderVideos('musicVideos', videos.filter(v => v.category === 'music'));
    
    // Canlı yayınlar (simüle)
    renderLiveStreams();
}

function renderVideos(containerId, videoList) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = videoList.map(video => `
        <div class="video-card" onclick="openVideo('${video.id}')">
            <div class="video-thumbnail">
                <img src="${video.thumbnail}" alt="${video.title}" loading="lazy">
                <span class="video-duration">${video.duration}</span>
            </div>
            <div class="video-info">
                <h3 class="video-title">${video.title}</h3>
                <div class="channel-info">
                    <img src="${video.channel.avatar}" alt="${video.channel.name}" class="channel-avatar">
                    <span class="channel-name">${video.channel.name}</span>
                </div>
                <div class="video-stats">
                    <span><i class="fas fa-eye"></i> ${video.views}</span>
                    <span><i class="far fa-calendar"></i> ${video.uploadDate}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function renderLiveStreams() {
    const container = document.getElementById('liveStreams');
    if (!container) return;
    
    const liveStreams = [
        {
            id: 'live1',
            title: 'CANLI: Müzik Performansı 🎤',
            thumbnail: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=640',
            viewers: '12.5K',
            channel: 'Live Music',
            isLive: true
        },
        {
            id: 'live2',
            title: 'CANLI: Gaming Maratonu 🎮',
            thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=640',
            viewers: '8.2K',
            channel: 'Gamer Pro',
            isLive: true
        }
    ];
    
    container.innerHTML = liveStreams.map(stream => `
        <div class="video-card" onclick="openLiveStream('${stream.id}')">
            <div class="video-thumbnail">
                <img src="${stream.thumbnail}" alt="${stream.title}">
                <span class="video-duration" style="background: #FF0000;">
                    <i class="fas fa-circle" style="font-size: 8px; margin-right: 4px;"></i>
                    CANLI ${stream.viewers}
                </span>
            </div>
            <div class="video-info">
                <h3 class="video-title">${stream.title}</h3>
                <div class="channel-info">
                    <span class="channel-name">${stream.channel}</span>
                </div>
                <div class="video-stats">
                    <span><i class="fas fa-users"></i> ${stream.viewers} izleyici</span>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== VİDEO PLAYER =====
function initVideoPlayer() {
    // Plyr video player
    const videoElement = document.getElementById('playerVideo');
    if (videoElement && typeof Plyr !== 'undefined') {
        player = new Plyr(videoElement, {
            controls: ['play', 'progress', 'current-time', 'mute', 'volume', 'settings', 'fullscreen'],
            settings: ['quality', 'speed'],
            ratio: '16:9'
        });
    }
}

function openVideo(videoId) {
    const video = videos.find(v => v.id === videoId);
    if (!video) return;
    
    // Modal'ı aç
    const modal = document.getElementById('videoModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Video bilgilerini doldur
    document.getElementById('videoModalTitle').textContent = video.title;
    document.getElementById('viewCount').textContent = video.views;
    document.getElementById('uploadDate').textContent = video.uploadDate;
    document.getElementById('likeCount').textContent = video.likes;
    document.getElementById('dislikeCount').textContent = video.dislikes;
    
    // Video kaynağını ayarla
    const videoElement = document.getElementById('playerVideo');
    if (videoElement) {
        videoElement.src = video.videoUrl;
        
        // Plyr player'ı yeniden yükle
        if (player) {
            player.source = {
                type: 'video',
                sources: [{
                    src: video.videoUrl,
                    type: 'video/mp4'
                }]
            };
            player.play();
        } else {
            videoElement.load();
            videoElement.play();
        }
    }
    
    // İzlenme sayısını arttır
    video.views = formatViewCount(parseInt(video.views.replace('K', '000').replace('M', '000000')) + 1);
    document.getElementById('viewCount').textContent = video.views;
    
    // Geçmişe ekle
    addToHistory(video);
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Videoyu durdur
    if (player) {
        player.pause();
    }
}

function openLiveStream(streamId) {
    alert(`CANLI YAYIN: ${streamId}\nGerçek uygulamada canlı video akışı başlatılacak.`);
}

// ===== VİDEO BEĞENME SİSTEMİ =====
function likeVideo() {
    const likeBtn = document.querySelector('.like-btn');
    const likeCount = document.getElementById('likeCount');
    
    if (likeBtn.classList.contains('active')) {
        // Beğeniyi kaldır
        likeBtn.classList.remove('active');
        let count = parseInt(likeCount.textContent.replace('K', '000').replace('M', '000000'));
        count = Math.max(0, count - 1);
        likeCount.textContent = formatViewCount(count);
        
        showNotification('Beğeniniz kaldırıldı', 'info');
    } else {
        // Beğen
        likeBtn.classList.add('active');
        
        // Dislike aktifse kaldır
        const dislikeBtn = document.querySelector('.dislike-btn');
        if (dislikeBtn.classList.contains('active')) {
            dislikeBtn.classList.remove('active');
            const dislikeCount = document.getElementById('dislikeCount');
            let dCount = parseInt(dislikeCount.textContent.replace('K', '000').replace('M', '000000'));
            dCount = Math.max(0, dCount - 1);
            dislikeCount.textContent = formatViewCount(dCount);
        }
        
        let count = parseInt(likeCount.textContent.replace('K', '000').replace('M', '000000'));
        count += 1;
        likeCount.textContent = formatViewCount(count);
        
        showNotification('Videoyu beğendiniz!', 'success');
        
        // Kullanıcının beğendiği videolara ekle
        if (currentUser) {
            if (!currentUser.likedVideos) currentUser.likedVideos = [];
            if (!currentUser.likedVideos.includes(videoId)) {
                currentUser.likedVideos.push(videoId);
                saveUserData();
            }
        }
    }
}

function dislikeVideo() {
    const dislikeBtn = document.querySelector('.dislike-btn');
    const dislikeCount = document.getElementById('dislikeCount');
    
    if (dislikeBtn.classList.contains('active')) {
        // Dislike'ı kaldır
        dislikeBtn.classList.remove('active');
        let count = parseInt(dislikeCount.textContent.replace('K', '000').replace('M', '000000'));
        count = Math.max(0, count - 1);
        dislikeCount.textContent = formatViewCount(count);
        
        showNotification('Dislike kaldırıldı', 'info');
    } else {
        // Dislike
        dislikeBtn.classList.add('active');
        
        // Like aktifse kaldır
        const likeBtn = document.querySelector('.like-btn');
        if (likeBtn.classList.contains('active')) {
            likeBtn.classList.remove('active');
            const likeCount = document.getElementById('likeCount');
            let lCount = parseInt(likeCount.textContent.replace('K', '000').replace('M', '000000'));
            lCount = Math.max(0, lCount - 1);
            likeCount.textContent = formatViewCount(lCount);
        }
        
        let count = parseInt(dislikeCount.textContent.replace('K', '000').replace('M', '000000'));
        count += 1;
        dislikeCount.textContent = formatViewCount(count);
        
        showNotification('Videoyu beğenmediniz', 'warning');
    }
}

// ===== ÇALMA LİSTELERİ =====
function addToPlaylist() {
    if (!currentUser) {
        showNotification('Önce giriş yapmalısınız!', 'error');
        return;
    }
    
    const playlists = getUserPlaylists();
    
    // Playlist seçme modal'ı göster
    const playlistHtml = playlists.map(playlist => `
        <div class="playlist-item" onclick="selectPlaylist('${playlist.id}')">
            <i class="fas ${playlist.icon}"></i>
            <span>${playlist.name}</span>
            <span class="playlist-count">${playlist.videos.length} video</span>
        </div>
    `).join('');
    
    showModal('Playlist Seç', `
        <div class="playlist-select">
            <div class="create-playlist" onclick="createNewPlaylist()">
                <i class="fas fa-plus-circle"></i>
                <span>Yeni Çalma Listesi Oluştur</span>
            </div>
            ${playlistHtml}
        </div>
    `);
}

function createNewPlaylist() {
    const name = prompt('Çalma listesi adı:');
    if (!name) return;
    
    const newPlaylist = {
        id: 'playlist_' + Date.now(),
        name: name,
        icon: 'fa-list',
        videos: [],
        created: new Date().toISOString()
    };
    
    const playlists = getUserPlaylists();
    playlists.push(newPlaylist);
    localStorage.setItem('bemo13_playlists', JSON.stringify(playlists));
    
    showNotification(`"${name}" çalma listesi oluşturuldu!`, 'success');
    addToPlaylist(); // Tekrar playlist seçme ekranını aç
}

function selectPlaylist(playlistId) {
    const playlists = getUserPlaylists();
    const playlist = playlists.find(p => p.id === playlistId);
    const currentVideoId = getCurrentVideoId(); // Aktif video ID'sini al
    
    if (playlist && currentVideoId) {
        if (!playlist.videos.includes(currentVideoId)) {
            playlist.videos.push(currentVideoId);
            localStorage.setItem('bemo13_playlists', JSON.stringify(playlists));
            showNotification(`Videoyu "${playlist.name}" listesine eklediniz!`, 'success');
        } else {
            showNotification('Bu video zaten bu listede!', 'info');
        }
    }
    
    closeModal();
}

function getUserPlaylists() {
    return JSON.parse(localStorage.getItem('bemo13_playlists')) || [
        {
            id: 'favorites',
            name: 'Beğendiklerim',
            icon: 'fa-heart',
            videos: [],
            isDefault: true
        },
        {
            id: 'watch_later',
            name: 'İzlenecekler',
            icon: 'fa-clock',
            videos: [],
            isDefault: true
        }
    ];
}

// ===== PROFİL SİSTEMİ =====
function loadUserData() {
    const userData = localStorage.getItem('bemo13_user');
    if (userData) {
        currentUser = JSON.parse(userData);
        updateUserUI();
    }
}

function updateUserUI() {
    if (!currentUser) return;
    
    // Avatar güncelle
    const avatar = document.getElementById('userAvatar');
    if (avatar && currentUser.avatar) {
        avatar.src = currentUser.avatar;
    }
    
    // Profil sayfasında bilgileri güncelle
    if (window.location.pathname.includes('profile.html')) {
        updateProfilePage();
    }
}

function updateProfilePage() {
    if (!currentUser) return;
    
    document.getElementById('profileName').textContent = currentUser.name || 'Kullanıcı';
    document.getElementById('profileBio').textContent = currentUser.bio || 'BEMO13 kullanıcısı';
    document.getElementById('profileEmail').textContent = currentUser.email || 'email@example.com';
    
    const avatar = document.getElementById('profileAvatar');
    if (avatar && currentUser.avatar) {
        avatar.src = currentUser.avatar;
    }
    
    // İstatistikleri güncelle
    document.getElementById('videoCount').textContent = currentUser.videoCount || '0';
    document.getElementById('subscriberCount').textContent = currentUser.subscribers || '0';
    document.getElementById('viewCount').textContent = currentUser.totalViews || '0';
}

function saveUserData() {
    if (currentUser) {
        localStorage.setItem('bemo13_user', JSON.stringify(currentUser));
    }
}

// ===== AYARLAR ve TEMA =====
function changeTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('bemo13_theme', newTheme);
    updateThemeText(newTheme);
    
    showNotification(`Tema ${newTheme === 'dark' ? 'koyu' : 'açık'} moda değiştirildi`, 'success');
}

function updateThemeText(theme) {
    const themeText = document.getElementById('themeText');
    if (themeText) {
        themeText.textContent = theme === 'dark' ? 'Koyu' : 'Açık';
    }
}

// ===== ARAMA SİSTEMİ =====
function searchContent() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim();
    
    if (!query) {
        showNotification('Lütfen arama terimi girin!', 'warning');
        return;
    }
    
    // Videoları filtrele
    const filteredVideos = videos.filter(video => 
        video.title.toLowerCase().includes(query.toLowerCase()) ||
        video.description.toLowerCase().includes(query.toLowerCase()) ||
        video.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    );
    
    if (filteredVideos.length === 0) {
        showNotification(`"${query}" için sonuç bulunamadı`, 'info');
        return;
    }
    
    // Arama sonuçlarını göster
    showSearchResults(filteredVideos, query);
}

function showSearchResults(results, query) {
    const html = `
        <div class="search-results">
            <h2>"${query}" için ${results.length} sonuç bulundu</h2>
            <div class="results-grid">
                ${results.map(video => `
                    <div class="result-card" onclick="openVideo('${video.id}')">
                        <img src="${video.thumbnail}" alt="${video.title}">
                        <div class="result-info">
                            <h3>${video.title}</h3>
                            <p>${video.description}</p>
                            <div class="result-meta">
                                <span>${video.channel.name}</span>
                                <span>${video.views} görüntüleme</span>
                                <span>${video.uploadDate}</span>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    // Ana içeriği değiştir
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.innerHTML = html;
    }
}

// ===== BİLDİRİM SİSTEMİ =====
function toggleNotifications() {
    showNotificationPanel();
}

function showNotificationPanel() {
    const notifications = [
        { id: 1, text: 'Yeni video yüklediniz', time: '5 dk önce', read: false },
        { id: 2, text: 'Takip ettiğiniz kanal canlı yayında', time: '1 saat önce', read: false },
        { id: 3, text: 'Videonuz 1000 görüntülemeyi geçti!', time: '1 gün önce', read: true }
    ];
    
    const html = `
        <div class="notification-panel">
            <div class="notification-header">
                <h3>Bildirimler</h3>
                <button onclick="markAllAsRead()">Tümünü Okundu İşaretle</button>
            </div>
            <div class="notification-list">
                ${notifications.map(notif => `
                    <div class="notification-item ${notif.read ? 'read' : 'unread'}" onclick="openNotification(${notif.id})">
                        <div class="notification-icon">
                            <i class="fas fa-bell"></i>
                        </div>
                        <div class="notification-content">
                            <p>${notif.text}</p>
                            <span class="notification-time">${notif.time}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    showModal('Bildirimler', html);
}

// ===== YARDIMCI FONKSİYONLAR =====
function formatViewCount(count) {
    if (count >= 1000000) {
        return (count / 1000000).toFixed(1).replace('.0', '') + 'M';
    } else if (count >= 1000) {
        return (count / 1000).toFixed(1).replace('.0', '') + 'K';
    }
    return count.toString();
}

function showNotification(message, type = 'info') {
    // Toast bildirimi oluştur
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>
    `;
    
    document.body.appendChild(toast);
    
    // 5 saniye sonra kaldır
    setTimeout(() => {
        if (toast.parentElement) {
            toast.remove();
        }
    }, 5000);
    
    // Stil ekle
    const style = document.createElement('style');
    style.textContent = `
        .toast {
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(15, 15, 15, 0.95);
            border-left: 4px solid;
            padding: 16px 20px;
            border-radius: 8px;
            display: flex;
            align-items: center;
            gap: 12px;
            min-width: 300px;
            max-width: 400px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
            box-shadow: var(--shadow-lg);
            backdrop-filter: blur(10px);
        }
        
        .toast-success { border-color: #3BA55D; }
        .toast-error { border-color: #FF3040; }
        .toast-warning { border-color: #FFA500; }
        .toast-info { border-color: #3EA6FF; }
        
        .toast i:first-child {
            font-size: 20px;
        }
        
        .toast-success i:first-child { color: #3BA55D; }
        .toast-error i:first-child { color: #FF3040; }
        .toast-warning i:first-child { color: #FFA500; }
        .toast-info i:first-child { color: #3EA6FF; }
        
        .toast span {
            flex: 1;
        }
        
        .toast button {
            background: none;
            border: none;
            color: var(--gray);
            cursor: pointer;
            padding: 4px;
            border-radius: 4px;
            transition: var(--transition);
        }
        
        .toast button:hover {
            color: var(--white);
            background: rgba(255, 255, 255, 0.1);
        }
        
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    
    document.head.appendChild(style);
}

function showModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${title}</h3>
                <button class="close-btn" onclick="closeModal()">&times;</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.querySelector('.modal');
    if (modal) {
        modal.remove();
    }
    document.body.style.overflow = 'auto';
}

function setupEventListeners() {
    // Enter tuşu ile arama
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchContent();
            }
        });
    }
    
    // Esc tuşu ile modal kapatma
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeVideoModal();
            closeModal();
        }
    });
}

function checkAuth() {
    const protectedPages = ['upload.html', 'profile.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if (protectedPages.includes(currentPage) && !currentUser) {
        window.location.href = 'index.html';
        showNotification('Bu sayfayı görüntülemek için giriş yapmalısınız!', 'error');
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('bemo13_user');
    window.location.href = 'index.html';
    showNotification('Başarıyla çıkış yaptınız', 'success');
}

function setupMobileMenu() {
    // Mobil menü toggle butonu ekle (ekran küçükse)
    if (window.innerWidth <= 768) {
        const menuToggle = document.createElement('button');
        menuToggle.className = 'menu-toggle';
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        menuToggle.onclick = toggleMobileMenu;
        
        document.querySelector('.nav-left').prepend(menuToggle);
    }
}

function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('active');
}

// ===== VİDEO YÜKLEME =====
function setupVideoUpload() {
    const uploadArea = document.querySelector('.upload-area');
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'video/*';
    fileInput.style.display = 'none';
    
    uploadArea.addEventListener('click', () => fileInput.click());
    
    fileInput.addEventListener('change', handleFileSelect);
    
    // Drag and drop
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('video/')) {
            handleFileSelect({ target: { files: [file] } });
        }
    });
}

function handleFileSelect(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    // Dosya boyutu kontrolü (max 2GB)
    if (file.size > 2 * 1024 * 1024 * 1024) {
        showNotification('Dosya boyutu 2GB\'dan küçük olmalı!', 'error');
        return;
    }
    
    // Dosya bilgilerini göster
    const uploadArea = document.querySelector('.upload-area');
    uploadArea.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <h3>${file.name}</h3>
        <p>${(file.size / (1024 * 1024)).toFixed(2)} MB • ${file.type}</p>
        <p class="upload-status">Yüklenmeye hazır</p>
    `;
    
    // Otomatik form doldurma
    const fileName = file.name.replace(/\.[^/.]+$/, "");
    document.getElementById('videoTitle').value = fileName;
}

// ===== GLOBAL FONKSİYONLAR =====
window.openVideo = openVideo;
window.closeVideoModal = closeVideoModal;
window.likeVideo = likeVideo;
window.dislikeVideo = dislikeVideo;
window.addToPlaylist = addToPlaylist;
window.searchContent = searchContent;
window.changeTheme = changeTheme;
window.toggleNotifications = toggleNotifications;
window.logout = logout;
window.closeModal = closeModal;

// Sayfa yüklendiğinde çalışacak
window.onload = function() {
    // Tüm videoları yükle
    loadVideos();
    
    // Mobil uyumluluk
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js');
    }
    
    // Online/offline kontrolü
    window.addEventListener('online', () => {
        showNotification('İnternet bağlantınız geri geldi', 'success');
    });
    
    window.addEventListener('offline', () => {
        showNotification('İnternet bağlantınız kesildi', 'error');
    });
};
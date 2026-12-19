const videos = [
    {
        id: 1,
        title: "Создание веб-приложений на современном JavaScript и Node.js",
        channel: "Code Master",
        avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100",
        subscribers: "450 тыс.",
        views: "1.2 млн просмотров",
        date: "2 дня назад",
        duration: "14:25",
        tag: "Программирование",
        tags: ["#javascript", "#webdev", "#coding"],
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
        description: "Подробный урок по созданию надежных веб-приложений с нуля. Разбираем архитектуру, паттерны и лучшие практики.",
        likes: "34 тыс",
        isLiked: false,
        isDisliked: false,
        isSubscribed: false,
        watchLater: false,
        comments: [
            { author: "Иван Петров", time: "1 день назад", text: "Отличный туториал, всё очень понятно!", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100" },
            { author: "Алексей Смирнов", time: "18 часов назад", text: "Жду продолжения про базы данных.", avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100" }
        ]
    },
    {
        id: 2,
        title: "Путешествие по дикой природе Исландии в 4K",
        channel: "Travel Life",
        avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100",
        subscribers: "1.1 млн.",
        views: "3.4 млн просмотров",
        date: "неделю назад",
        duration: "22:10",
        tag: "Путешествия",
        tags: ["#iceland", "#travel", "#nature"],
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        thumbnail: "https://images.unsplash.com/photo-1504893524553-e8f5dde21b2a?w=600",
        description: "Невероятные пейзажи Исландии, водопады, ледники и северное сияние. Путешествие на внедорожнике.",
        likes: "128 тыс",
        isLiked: false,
        isDisliked: false,
        isSubscribed: false,
        watchLater: false,
        comments: [
            { author: "Мария", time: "5 дней назад", text: "Дух захватывает от такой красоты!", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" }
        ]
    },
    {
        id: 3,
        title: "Будущее искусственного интеллекта и нейросетей",
        channel: "Tech Insider",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100",
        subscribers: "890 тыс.",
        views: "850 тыс просмотров",
        date: "3 дня назад",
        duration: "11:05",
        tag: "Технологии",
        tags: ["#ai", "#tech", "#future"],
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600",
        description: "Обсуждаем последние прорывы в области генеративных моделей, робототехники и автоматизации труда.",
        likes: "45 тыс",
        isLiked: false,
        isDisliked: false,
        isSubscribed: false,
        watchLater: false,
        comments: []
    },
    {
        id: 4,
        title: "Расслабляющий лоу-фай бит для работы и учебы",
        channel: "Lofi Vibes",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100",
        subscribers: "3.2 млн.",
        views: "12 млн просмотров",
        date: "месяц назад",
        duration: "2:30:00",
        tag: "Музыка",
        tags: ["#lofi", "#music", "#relax"],
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        thumbnail: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600",
        description: "Уютные биты для концентрации, кодинга и чтения книг. Наслаждайтесь фоновой музыкой.",
        likes: "510 тыс",
        isLiked: false,
        isDisliked: false,
        isSubscribed: false,
        watchLater: false,
        comments: []
    },
    {
        id: 5,
        title: "Геймплей нового киберпанк блокбастера 2026",
        channel: "Game Zone",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
        subscribers: "670 тыс.",
        views: "940 тыс просмотров",
        date: "5 дней назад",
        duration: "18:40",
        tag: "Игры",
        tags: ["#gaming", "#cyberpunk", "#ps5"],
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
        thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600",
        description: "Полный обзор графики, физики и сюжетных миссий в ультра-высоких настройках.",
        likes: "62 тыс",
        isLiked: false,
        isDisliked: false,
        isSubscribed: false,
        watchLater: false,
        comments: []
    },
    {
        id: 6,
        title: "Квантовая физика простыми словами для каждого",
        channel: "Наука в деталях",
        avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100",
        subscribers: "240 тыс.",
        views: "410 тыс просмотров",
        date: "2 недели назад",
        duration: "15:50",
        tag: "Наука",
        tags: ["#science", "#quantum", "#physics"],
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
        thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600",
        description: "Что такое суперпозиция и квантовая запутанность? Объясняем на пальцах.",
        likes: "38 тыс",
        isLiked: false,
        isDisliked: false,
        isSubscribed: false,
        watchLater: false,
        comments: []
    }
];

const shortsData = [
    {
        id: 101,
        title: "Быстрый совет по CSS Grid за 30 секунд! 🚀",
        channel: "Code Master",
        avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100",
        likes: "14.2 тыс",
        commentsCount: "452",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
    },
    {
        id: 102,
        title: "Невероятный закат в горах Норвегии ⛰️",
        channel: "Travel Life",
        avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100",
        likes: "38.1 тыс",
        commentsCount: "1.2 тыс",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
    }
];

// Состояние приложения
let state = {
    history: [],
    likedVideos: [],
    watchLaterList: [],
    myVideos: [],
    subscriptions: ["Tech Insider", "Travel Life"],
    currentView: 'home'
};

// DOM элементы
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const logoHome = document.getElementById('logoHome');

const homeView = document.getElementById('homeView');
const shortsView = document.getElementById('shortsView');
const subscriptionsView = document.getElementById('subscriptionsView');
const libraryView = document.getElementById('libraryView');
const watchView = document.getElementById('watchView');

const videoGrid = document.getElementById('videoGrid');
const shortsFeed = document.getElementById('shortsFeed');
const subscriptionsGrid = document.getElementById('subscriptionsGrid');
const libraryGrid = document.getElementById('libraryGrid');
const libraryTitle = document.getElementById('libraryTitle');
const librarySubtitle = document.getElementById('librarySubtitle');

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const micBtn = document.getElementById('micBtn');
const createBtn = document.getElementById('createBtn');
const notificationsBtn = document.getElementById('notificationsBtn');
const userProfileBtn = document.getElementById('userProfileBtn');

const chipsBar = document.getElementById('chipsBar');
const chips = document.querySelectorAll('.chip');

// Элементы плеера
const mainVideo = document.getElementById('mainVideo');
const videoSource = document.getElementById('videoSource');
const watchTitle = document.getElementById('watchTitle');
const watchChannelAvatar = document.getElementById('watchChannelAvatar');
const watchChannelName = document.getElementById('watchChannelName');
const watchSubscribers = document.getElementById('watchSubscribers');
const watchViews = document.getElementById('watchViews');
const watchDate = document.getElementById('watchDate');
const watchTags = document.getElementById('watchTags');
const watchDescription = document.getElementById('watchDescription');
const descBox = document.getElementById('descBox');
const descToggle = document.getElementById('descToggle');
const likeCount = document.getElementById('likeCount');
const likeBtn = document.getElementById('likeBtn');
const likeIcon = document.getElementById('likeIcon');
const dislikeBtn = document.getElementById('dislikeBtn');
const dislikeIcon = document.getElementById('dislikeIcon');
const subscribeBtn = document.getElementById('subscribeBtn');
const shareBtn = document.getElementById('shareBtn');
const downloadBtn = document.getElementById('downloadBtn');
const saveLaterBtn = document.getElementById('saveLaterBtn');
const recommendationsList = document.getElementById('recommendationsList');

// Элементы комментариев
const commentInput = document.getElementById('commentInput');
const submitComment = document.getElementById('submitComment');
const cancelComment = document.getElementById('cancelComment');
const commentsList = document.getElementById('commentsList');
const commentsCount = document.getElementById('commentsCount');

// Модалки и тосты
const toastContainer = document.getElementById('toastContainer');
const modalOverlay = document.getElementById('modalOverlay');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalTitle = document.getElementById('modalTitle');
const modalMessage = document.getElementById('modalMessage');

let currentVideo = null;

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    renderVideos(videos, videoGrid);
    renderShorts();
    setupEventListeners();
});

function saveState() {
    try {
        localStorage.setItem('youtube_state', JSON.stringify(state));
    } catch(e) {
        console.error('LocalStorage error', e);
    }
}

function loadState() {
    try {
        const saved = localStorage.getItem('youtube_state');
        if (saved) {
            const parsed = JSON.parse(saved);
            state = { ...state, ...parsed };
        }
    } catch(e) {
        console.error('LocalStorage read error', e);
    }
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function showModal(title, text) {
    modalTitle.textContent = title;
    modalMessage.textContent = text;
    modalOverlay.classList.add('active');
}

function setupEventListeners() {
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
    });

    logoHome.addEventListener('click', () => {
        switchView('home');
        setActiveSidebarItem('home');
    });

    logoHome.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            switchView('home');
            setActiveSidebarItem('home');
        }
    });

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });

    micBtn.addEventListener('click', () => {
        showToast('Голосовой поиск запущен. Говорите...');
        setTimeout(() => {
            searchInput.value = 'Программирование';
            performSearch();
        }, 1500);
    });

    createBtn.addEventListener('click', () => {
        showModal('Создать контент', 'Загрузка видео и создание Shorts доступны в полной версии Creator Studio.');
    });

    notificationsBtn.addEventListener('click', () => {
        showToast('Уведомлений пока нет');
    });

    userProfileBtn.addEventListener('click', () => {
        showModal('Профиль пользователя', 'Вы вошли как Андрей (Demo User). Все действия сохраняются локально.');
    });

    userProfileBtn.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            showModal('Профиль пользователя', 'Вы вошли как Андрей (Demo User). Все действия сохраняются локально.');
        }
    });

    modalCloseBtn.addEventListener('click', () => {
        modalOverlay.classList.remove('active');
    });

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove('active');
        }
    });

    // Боковое меню
    document.querySelectorAll('.sidebar__item[data-view]').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const view = item.getAttribute('data-view');
            setActiveSidebarItem(view);
            switchView(view);
            if (view === 'subscriptions') {
                renderSubscriptionsFeed();
            }
        });
    });

    document.querySelectorAll('.sidebar__item[data-action]').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const action = item.getAttribute('data-action');
            handleLibraryAction(action);
        });
    });

    document.querySelectorAll('.sidebar__item[data-channel]').forEach(item => {
        const triggerChannel = (e) => {
            e.preventDefault();
            const channelName = item.getAttribute('data-channel');
            const filtered = videos.filter(v => v.channel === channelName);
            switchView('home');
            renderVideos(filtered, videoGrid);
            showToast(`Канал: ${channelName}`);
        };
        item.addEventListener('click', triggerChannel);
        item.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') triggerChannel(e);
        });
    });

    // Чипсы категорий
    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            chips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            const tag = chip.getAttribute('data-tag');
            if (tag === 'Все') {
                renderVideos(videos, videoGrid);
            } else {
                const filtered = videos.filter(v => v.tag === tag);
                renderVideos(filtered, videoGrid);
            }
        });
    });

    // Описание видео (развернуть/свернуть)
    descBox.addEventListener('click', () => {
        if (watchDescription.classList.contains('collapsed-desc')) {
            watchDescription.classList.remove('collapsed-desc');
            watchDescription.classList.add('expanded-desc');
            descToggle.textContent = 'свернуть';
        } else {
            watchDescription.classList.remove('expanded-desc');
            watchDescription.classList.add('collapsed-desc');
            descToggle.textContent = 'ещё';
        }
    });

    // Лайки / Дизлайки
    likeBtn.addEventListener('click', () => {
        if (!currentVideo) return;
        currentVideo.isLiked = !currentVideo.isLiked;
        if (currentVideo.isLiked) {
            currentVideo.isDisliked = false;
            likeIcon.className = 'fa-solid fa-thumbs-up';
            dislikeIcon.className = 'fa-regular fa-thumbs-down';
            showToast('Видео добавлено в понравившиеся');
            if (!state.likedVideos.some(v => v.id === currentVideo.id)) {
                state.likedVideos.unshift(currentVideo);
            }
        } else {
            likeIcon.className = 'fa-regular fa-thumbs-up';
            state.likedVideos = state.likedVideos.filter(v => v.id !== currentVideo.id);
        }
        saveState();
    });

    dislikeBtn.addEventListener('click', () => {
        if (!currentVideo) return;
        currentVideo.isDisliked = !currentVideo.isDisliked;
        if (currentVideo.isDisliked) {
            currentVideo.isLiked = false;
            dislikeIcon.className = 'fa-solid fa-thumbs-down';
            likeIcon.className = 'fa-regular fa-thumbs-up';
            state.likedVideos = state.likedVideos.filter(v => v.id !== currentVideo.id);
            showToast('Вам не понравилось видео');
        } else {
            dislikeIcon.className = 'fa-regular fa-thumbs-down';
        }
        saveState();
    });

    subscribeBtn.addEventListener('click', () => {
        if (!currentVideo) return;
        currentVideo.isSubscribed = !currentVideo.isSubscribed;
        updateSubscribeButton();
        if (currentVideo.isSubscribed) {
            showToast(`Вы подписались на канал ${currentVideo.channel}`);
            if (!state.subscriptions.includes(currentVideo.channel)) {
                state.subscriptions.push(currentVideo.channel);
            }
        } else {
            showToast(`Вы отписались от канала ${currentVideo.channel}`);
            state.subscriptions = state.subscriptions.filter(c => c !== currentVideo.channel);
        }
        saveState();
    });

    shareBtn.addEventListener('click', () => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(window.location.href);
            showToast('Ссылка скопирована в буфер обмена');
        } else {
            showToast('Поделиться видео успешно');
        }
    });

    downloadBtn.addEventListener('click', () => {
        showToast('Загрузка видео началась...');
    });

    saveLaterBtn.addEventListener('click', () => {
        if (!currentVideo) return;
        currentVideo.watchLater = !currentVideo.watchLater;
        if (currentVideo.watchLater) {
            showToast('Добавлено в список "Смотреть позже"');
            if (!state.watchLaterList.some(v => v.id === currentVideo.id)) {
                state.watchLaterList.unshift(currentVideo);
            }
        } else {
            showToast('Удалено из "Смотреть позже"');
            state.watchLaterList = state.watchLaterList.filter(v => v.id !== currentVideo.id);
        }
        saveState();
    });

    // Комментарии
    commentInput.addEventListener('input', () => {
        if (commentInput.value.trim().length > 0) {
            submitComment.classList.add('active');
            submitComment.removeAttribute('disabled');
        } else {
            submitComment.classList.remove('active');
            submitComment.setAttribute('disabled', 'true');
        }
    });

    cancelComment.addEventListener('click', () => {
        commentInput.value = '';
        submitComment.classList.remove('active');
        submitComment.setAttribute('disabled', 'true');
    });

    submitComment.addEventListener('click', () => {
        const text = commentInput.value.trim();
        if (!text || !currentVideo) return;
        
        const newComment = {
            author: "Андрей (Demo User)",
            time: "Только что",
            text: text,
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
        };
        
        currentVideo.comments.unshift(newComment);
        renderComments(currentVideo.comments);
        commentInput.value = '';
        submitComment.classList.remove('active');
        submitComment.setAttribute('disabled', 'true');
        showToast('Комментарий добавлен');
    });
}

function setActiveSidebarItem(viewName) {
    document.querySelectorAll('.sidebar__item').forEach(item => item.classList.remove('active'));
    const target = document.querySelector(`.sidebar__item[data-view="${viewName}"]`);
    if (target) target.classList.add('active');
}

function renderVideos(list, container) {
    container.innerHTML = '';
    if (list.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary); padding: 20px;">Видео не найдены</p>';
        return;
    }
    list.forEach(video => {
        const card = document.createElement('div');
        card.className = 'video-card';
        card.innerHTML = `
            <div class="thumbnail-box">
                <img src="${video.thumbnail}" alt="${video.title}" loading="lazy">
                <span class="video-duration">${video.duration}</span>
            </div>
            <div class="video-info-container">
                <img src="${video.avatar}" class="channel-avatar" alt="${video.channel}">
                <div class="video-details">
                    <h3 class="video-title">${video.title}</h3>
                    <span class="video-channel-name">${video.channel}</span>
                    <span class="video-metadata">${video.views} • ${video.date}</span>
                </div>
            </div>
        `;
        card.addEventListener('click', () => openVideo(video));
        container.appendChild(card);
    });
}

function renderShorts() {
    shortsFeed.innerHTML = '';
    shortsData.forEach(item => {
        const card = document.createElement('div');
        card.className = 'short-card';
        card.innerHTML = `
            <div class="short-video-wrapper">
                <video src="${item.videoUrl}" loop muted playsinline></video>
                <div class="short-overlay-info">
                    <div class="short-channel">
                        <img src="${item.avatar}" alt="${item.channel}">
                        <span>${item.channel}</span>
                    </div>
                    <div class="short-title">${item.title}</div>
                </div>
                <div class="short-actions">
                    <button class="short-action-btn" title="Нравится">
                        <i class="fa-solid fa-thumbs-up"></i>
                        <span>${item.likes}</span>
                    </button>
                    <button class="short-action-btn" title="Комментарии">
                        <i class="fa-solid fa-comment"></i>
                        <span>${item.commentsCount}</span>
                    </button>
                    <button class="short-action-btn" title="Поделиться">
                        <i class="fa-solid fa-share"></i>
                        <span>Поделиться</span>
                    </button>
                </div>
            </div>
        `;
        
        const videoEl = card.querySelector('video');
        const wrapper = card.querySelector('.short-video-wrapper');
        wrapper.addEventListener('click', () => {
            if (videoEl.paused) {
                videoEl.play();
            } else {
                videoEl.pause();
            }
        });

        shortsFeed.appendChild(card);
    });
}

function renderSubscriptionsFeed() {
    const subVideos = videos.filter(v => state.subscriptions.includes(v.channel));
    renderVideos(subVideos, subscriptionsGrid);
}

function handleLibraryAction(action) {
    switchView('library');
    setActiveSidebarItem('');
    if (action === 'history') {
        libraryTitle.textContent = 'История просмотров';
        librarySubtitle.textContent = 'Видео, которые вы недавно смотрели';
        renderVideos(state.history, libraryGrid);
    } else if (action === 'my-videos') {
        libraryTitle.textContent = 'Ваши видео';
        librarySubtitle.textContent = 'Загруженные вами ролики';
        renderVideos(state.myVideos, libraryGrid);
    } else if (action === 'watch-later') {
        libraryTitle.textContent = 'Смотреть позже';
        librarySubtitle.textContent = 'Сохраненные для просмотра ролики';
        renderVideos(state.watchLaterList, libraryGrid);
    } else if (action === 'liked') {
        libraryTitle.textContent = 'Понравившиеся видео';
        librarySubtitle.textContent = 'Ролики, которые вы отметили как понравившиеся';
        renderVideos(state.likedVideos, libraryGrid);
    }
}

function openVideo(video) {
    currentVideo = video;
    switchView('watch');
    
    videoSource.src = video.videoUrl;
    mainVideo.load();
    mainVideo.play().catch(e => console.log('Autoplay prevented:', e));

    watchTitle.textContent = video.title;
    watchChannelAvatar.src = video.avatar;
    watchChannelName.textContent = video.channel;
    watchSubscribers.textContent = `${video.subscribers} подписчиков`;
    watchViews.textContent = video.views;
    watchDate.textContent = video.date;
    watchDescription.textContent = video.description;
    watchDescription.className = 'collapsed-desc';
    descToggle.textContent = 'ещё';
    likeCount.textContent = video.likes;

    if (video.isLiked) {
        likeIcon.className = 'fa-solid fa-thumbs-up';
    } else {
        likeIcon.className = 'fa-regular fa-thumbs-up';
    }

    if (video.isDisliked) {
        dislikeIcon.className = 'fa-solid fa-thumbs-down';
    } else {
        dislikeIcon.className = 'fa-regular fa-thumbs-down';
    }

    updateSubscribeButton();

    watchTags.innerHTML = '';
    video.tags.forEach(t => {
        const span = document.createElement('span');
        span.textContent = t + ' ';
        watchTags.appendChild(span);
    });

    renderComments(video.comments);
    renderRecommendations(video.id);
    window.scrollTo(0, 0);

    // Добавление в историю
    if (!state.history.some(v => v.id === video.id)) {
        state.history.unshift(video);
        saveState();
    }
}

function updateSubscribeButton() {
    if (currentVideo.isSubscribed) {
        subscribeBtn.classList.add('subscribed');
        subscribeBtn.textContent = 'Вы подписаны';
    } else {
        subscribeBtn.classList.remove('subscribed');
        subscribeBtn.textContent = 'Подписаться';
    }
}

function renderComments(comments) {
    commentsCount.textContent = `Комментарии: ${comments.length}`;
    commentsList.innerHTML = '';
    comments.forEach(c => {
        const item = document.createElement('div');
        item.className = 'comment-item';
        item.innerHTML = `
            <img src="${c.avatar}" alt="Avatar">
            <div class="comment-content">
                <div class="comment-author">${c.author} <span>${c.time}</span></div>
                <div class="comment-text">${c.text}</div>
            </div>
        `;
        commentsList.appendChild(item);
    });
}

function renderRecommendations(currentId) {
    recommendationsList.innerHTML = '';
    const recs = videos.filter(v => v.id !== currentId);
    recs.forEach(video => {
        const card = document.createElement('div');
        card.className = 'recommendation-card';
        card.innerHTML = `
            <div class="rec-thumb">
                <img src="${video.thumbnail}" alt="${video.title}" loading="lazy">
                <span class="video-duration">${video.duration}</span>
            </div>
            <div class="rec-info">
                <h4 class="rec-title">${video.title}</h4>
                <span class="rec-channel">${video.channel}</span>
                <span class="rec-meta">${video.views}</span>
            </div>
        `;
        card.addEventListener('click', () => openVideo(video));
        recommendationsList.appendChild(card);
    });
}

function performSearch() {
    const query = searchInput.value.toLowerCase().trim();
    if (!query) {
        renderVideos(videos, videoGrid);
        return;
    }
    const results = videos.filter(v => 
        v.title.toLowerCase().includes(query) || 
        v.channel.toLowerCase().includes(query) ||
        v.tag.toLowerCase().includes(query)
    );
    switchView('home');
    setActiveSidebarItem('home');
    renderVideos(results, videoGrid);
}

function switchView(viewName) {
    state.currentView = viewName;
    
    homeView.classList.remove('active');
    shortsView.classList.remove('active');
    subscriptionsView.classList.remove('active');
    libraryView.classList.remove('active');
    watchView.classList.remove('active');

    if (viewName !== 'watch') {
        mainVideo.pause();
    }

    if (viewName === 'home') {
        homeView.classList.add('active');
    } else if (viewName === 'shorts') {
        shortsView.classList.add('active');
    } else if (viewName === 'subscriptions') {
        subscriptionsView.classList.add('active');
    } else if (viewName === 'library') {
        libraryView.classList.add('active');
    } else if (viewName === 'watch') {
        watchView.classList.add('active');
    }
}
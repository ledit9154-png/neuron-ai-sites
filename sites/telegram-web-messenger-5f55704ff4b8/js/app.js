/* Демо-данные чатов и контактов */
const initialChats = [
    {
        id: 1,
        name: 'Neural AI Dev Team',
        category: 'groups',
        avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80',
        status: '5 участников, 2 в сети',
        unread: 3,
        pinned: true,
        messages: [
            { id: 101, sender: 'incoming', text: 'Всем привет! Архитектура нового релиза утверждена.', time: '10:42' },
            { id: 102, sender: 'incoming', text: 'Проверьте фронтенд-анимации на мобильных.', time: '10:45' },
            { id: 103, sender: 'outgoing', text: 'Принято! Всё проверим и соберём отчёт.', time: '10:48' }
        ]
    },
    {
        id: 2,
        name: 'Анна Кравцова',
        category: 'personal',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
        status: 'в сети',
        unread: 0,
        pinned: false,
        messages: [
            { id: 201, sender: 'incoming', text: 'Привет! Когда будет готов дизайн для лендинга?', time: 'Вчера' },
            { id: 202, sender: 'outgoing', text: 'Привет! Уже дорабатываю последние детали, скину вечером.', time: 'Вчера' }
        ]
    },
    {
        id: 3,
        name: 'Tech & Code Channel',
        category: 'channels',
        avatar: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=150&q=80',
        status: '14,250 подписчиков',
        unread: 12,
        pinned: true,
        messages: [
            { id: 301, sender: 'incoming', text: '⚡️ Вышел новый стандарт веб-компонентов и CSS сеток. Читайте в нашей статье!', time: '09:15' }
        ]
    },
    {
        id: 4,
        name: 'BotFather Assistant',
        category: 'bots',
        avatar: 'https://images.unsplash.com/photo-1614680376593-902f749f7ffc?auto=format&fit=crop&w=150&q=80',
        status: 'бот • всегда активен',
        unread: 0,
        pinned: false,
        messages: [
            { id: 401, sender: 'incoming', text: 'Добро пожаловать! Используйте /help для просмотра доступных команд бота.', time: 'Пн' }
        ]
    },
    {
        id: 5,
        name: 'Максим Романов',
        category: 'personal',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
        status: 'был(а) 2 часа назад',
        unread: 0,
        pinned: false,
        messages: [
            { id: 501, sender: 'incoming', text: 'Договорились, созвонимся завтра в 15:00.', time: 'Пн' }
        ]
    }
];

let chats = JSON.parse(localStorage.getItem('telegram_chats')) || initialChats;
let activeChatId = null;
let currentCategory = 'all';

// DOM элементы
const appContainer = document.getElementById('appContainer');
const chatListEl = document.getElementById('chatList');
const chatPlaceholder = document.getElementById('chatPlaceholder');
const activeChatContainer = document.getElementById('activeChatContainer');
const headerAvatar = document.getElementById('headerAvatar');
const headerName = document.getElementById('headerName');
const headerStatus = document.getElementById('headerStatus');
const messagesList = document.getElementById('messagesList');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const globalSearch = document.getElementById('globalSearch');
const tabBtns = document.querySelectorAll('.tab-btn');
const menuToggleBtn = document.getElementById('menuToggleBtn');
const profileModal = document.getElementById('profileModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const saveSettingsBtn = document.getElementById('saveSettingsBtn');
const toggleInfoBtn = document.getElementById('toggleInfoBtn');
const closeInfoBtn = document.getElementById('closeInfoBtn');
const infoSidebar = document.getElementById('infoSidebar');
const infoContent = document.getElementById('infoContent');
const backToChatsBtn = document.getElementById('backToChatsBtn');
const openSettingsQuick = document.getElementById('openSettingsQuick');

// Рендеринг списка чатов
function renderChats(filter = 'all', searchQuery = '') {
    chatListEl.innerHTML = '';
    
    let filtered = chats.filter(chat => {
        const matchesCategory = filter === 'all' || chat.category === filter;
        const matchesSearch = chat.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              chat.messages.some(m => m.text.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        chatListEl.innerHTML = '<div style="padding: 20px; text-align: center; color: var(--text-muted); font-size: 13px;">Чаты не найдены</div>';
        return;
    }

    filtered.forEach(chat => {
        const lastMsg = chat.messages[chat.messages.length - 1] || { text: 'Нет сообщений', time: '' };
        const el = document.createElement('div');
        el.className = `chat-item ${chat.id === activeChatId ? 'active' : ''}`;
        el.setAttribute('role', 'button');
        el.setAttribute('tabindex', '0');
        el.setAttribute('aria-label', `Чат с ${chat.name}, последнее сообщение: ${lastMsg.text}`);
        el.innerHTML = `
            <img src="${chat.avatar}" alt="Аватар чата ${chat.name}" class="avatar">
            <div class="chat-info">
                <div class="chat-info-top">
                    <span class="chat-name">${chat.name}</span>
                    <span class="chat-time">${lastMsg.time}</span>
                </div>
                <div class="chat-info-bottom" style="display: flex; justify-content: space-between; align-items: center;">
                    <span class="chat-preview">${lastMsg.text}</span>
                    ${chat.unread > 0 ? `<span class="badge-unread" aria-label="${chat.unread} непрочитанных сообщений">${chat.unread}</span>` : ''}
                </div>
            </div>
        `;
        el.addEventListener('click', () => selectChat(chat.id));
        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                selectChat(chat.id);
            }
        });
        chatListEl.appendChild(el);
    });
}

// Выбор чата
function selectChat(id) {
    activeChatId = id;
    const chat = chats.find(c => c.id === id);
    if (!chat) return;

    // Сбрасываем счетчик непрочитанных
    chat.unread = 0;
    saveState();

    // Отображаем интерфейс активного чата
    chatPlaceholder.style.display = 'none';
    activeChatContainer.style.display = 'flex';

    headerAvatar.src = chat.avatar;
    headerName.textContent = chat.name;
    headerStatus.textContent = chat.status;

    renderMessages(chat);
    renderChats(currentCategory, globalSearch.value);

    // Для мобильных переключаем вид
    if (window.innerWidth <= 768) {
        appContainer.classList.add('chat-active');
    }
}

// Рендеринг сообщений
function renderMessages(chat) {
    messagesList.innerHTML = '';
    chat.messages.forEach(msg => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${msg.sender}`;
        msgDiv.innerHTML = `
            <div class="message-bubble">
                <div class="message-text">${msg.text}</div>
                <div class="message-meta">
                    <span>${msg.time}</span>
                    ${msg.sender === 'outgoing' ? '<i class="fa-solid fa-check-double" style="font-size: 10px; color: #4ade80;" aria-hidden="true"></i>' : ''}
                </div>
            </div>
        `;
        messagesList.appendChild(msgDiv);
    });

    const scrollContainer = document.getElementById('messagesScroll');
    scrollContainer.scrollTop = scrollContainer.scrollHeight;
}

// Отправка сообщения
function sendMessage() {
    const text = messageInput.value.trim();
    if (!text || !activeChatId) return;

    const chat = chats.find(c => c.id === activeChatId);
    if (!chat) return;

    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');

    chat.messages.push({
        id: Date.now(),
        sender: 'outgoing',
        text: text,
        time: timeStr
    });

    messageInput.value = '';
    messageInput.style.height = 'auto';
    saveState();
    renderMessages(chat);
    renderChats(currentCategory, globalSearch.value);

    // Симуляция ответа через 1.5 секунды
    setTimeout(() => {
        const typingEl = document.getElementById('typingIndicator');
        typingEl.style.display = 'flex';
        const scrollContainer = document.getElementById('messagesScroll');
        scrollContainer.scrollTop = scrollContainer.scrollHeight;

        setTimeout(() => {
            typingEl.style.display = 'none';
            chat.messages.push({
                id: Date.now() + 1,
                sender: 'incoming',
                text: getAutoReply(chat.name),
                time: new Date().getHours().toString().padStart(2, '0') + ':' + new Date().getMinutes().toString().padStart(2, '0')
            });
            saveState();
            renderMessages(chat);
            renderChats(currentCategory, globalSearch.value);
        }, 2000);
    }, 600);
}

// Авто-ответы для реалистичности
function getAutoReply(name) {
    const replies = [
        "Отличная идея! Давай обсудим детально.",
        "Принял в работу, скоро всё будет готово 👍",
        "Интересно. Жду дополнительных материалов.",
        "Согласен с предыдущим оратором!",
        "Проверяю текущий пул задач... Всё идет по плану."
    ];
    return replies[Math.floor(Math.random() * replies.length)];
}

// Сохранение в LocalStorage
function saveState() {
    localStorage.setItem('telegram_chats', JSON.stringify(chats));
}

// Обработчики событий
sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

// Авторасширение textarea
messageInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = (this.scrollHeight) + 'px';
});

// Поиск
globalSearch.addEventListener('input', (e) => {
    renderChats(currentCategory, e.target.value);
});

// Вкладки
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        currentCategory = btn.dataset.category;
        renderChats(currentCategory, globalSearch.value);
    });
});

// Меню настроек / профиля
menuToggleBtn.addEventListener('click', () => {
    profileModal.classList.add('open');
});
if (openSettingsQuick) {
    openSettingsQuick.addEventListener('click', (e) => {
        e.preventDefault();
        profileModal.classList.add('open');
    });
}
closeModalBtn.addEventListener('click', () => {
    profileModal.classList.remove('open');
});
saveSettingsBtn.addEventListener('click', () => {
    profileModal.classList.remove('open');
});

// Закрытие модального окна по клику вне или Esc
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        profileModal.classList.remove('open');
    }
});

// Правая панель информации
toggleInfoBtn.addEventListener('click', () => {
    appContainer.classList.toggle('info-open');
    if (activeChatId) {
        const chat = chats.find(c => c.id === activeChatId);
        if (chat) {
            infoContent.innerHTML = `
                <img src="${chat.avatar}" alt="Аватар чата ${chat.name}" class="info-avatar">
                <div class="info-details">
                    <h4>${chat.name}</h4>
                    <p>${chat.status}</p>
                </div>
                <div style="width: 100%; text-align: left; margin-top: 10px;">
                    <label style="font-size: 12px; color: var(--text-muted); margin-bottom: 8px; display: block;">Медиафайлы и ссылки</label>
                    <div class="media-grid">
                        <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80" alt="Медиа файл 1" class="media-thumb">
                        <img src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=150&q=80" alt="Медиа файл 2" class="media-thumb">
                        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80" alt="Медиа файл 3" class="media-thumb">
                    </div>
                </div>
            `;
        }
    }
});

closeInfoBtn.addEventListener('click', () => {
    appContainer.classList.remove('info-open');
});

// Мобильная кнопка «Назад»
backToChatsBtn.addEventListener('click', () => {
    appContainer.classList.remove('chat-active');
    appContainer.classList.remove('info-active');
});

// Инициализация при загрузке
renderChats();

// Данные животных
const animals = [
    {
        id: 1,
        name: "Барсик",
        breed: "Британская короткошерстная",
        age: "2 года",
        weight: "4.5 кг",
        gender: "Самец",
        description: "Спокойный и ласковый котик, приучен к лотку, любит спать на коленях. Идеально подходит для семьи с детьми.",
        image: "https://images.unsplash.com/photo-1514888286974-6d03bde4ba70?w=400&h=400&fit=crop",
        category: "cat",
        phone: "+99890 123-45-67",
        location: "Ташкент, Мирзо-Улугбекский район"
    },
    {
        id: 2,
        name: "Рекс",
        breed: "Немецкая овчарка",
        age: "3 года",
        weight: "35 кг",
        gender: "Самец",
        description: "Умная и преданная собака, знает основные команды, идеальный защитник. Прошел базовую дрессировку.",
        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop",
        category: "dog",
        phone: "+99890 987-65-43",
        location: "Ташкент, Чиланзарский район"
    },
    {
        id: 3,
        name: "Мурка",
        breed: "Сиамская",
        age: "1 год",
        weight: "3.2 кг",
        gender: "Самка",
        description: "Игривая и любопытная кошечка, любит внимание, приучена к когтеточке.",
        image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=400&h=400&fit=crop",
        category: "cat",
        phone: "+99891 234-56-78",
        location: "Ташкент, Юнусабадский район"
    },
    {
        id: 4,
        name: "Джеки",
        breed: "Лабрадор",
        age: "2.5 года",
        weight: "28 кг",
        gender: "Самец",
        description: "Дружелюбная и активная собака, обожает плавать, отлично ладит с детьми.",
        image: "https://images.unsplash.com/photo-1568572933382-74d440642117?w=400&h=400&fit=crop",
        category: "dog",
        phone: "+99893 456-78-90",
        location: "Ташкент, Шайхантахурский район"
    },
    {
        id: 5,
        name: "Пушинка",
        breed: "Персидская",
        age: "4 года",
        weight: "5.1 кг",
        gender: "Самка",
        description: "Спокойная и грациозная кошка, требует регулярного ухода за шерстью.",
        image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=400&h=400&fit=crop",
        category: "cat",
        phone: "+99894 567-89-01",
        location: "Ташкент, Алмазарский район"
    }
];

// Генерация еще 20 животных
for (let i = 6; i <= 25; i++) {
    const breeds = {
        dog: ["Хаски", "Йоркширский терьер", "Джек-рассел", "Бигль", "Дворняга", "Чихуахуа", "Такса", "Мопс"],
        cat: ["Сфинкс", "Мейн-кун", "Бенгальская", "Рэгдолл", "Дворовая", "Абиссинская", "Бурма", "Тойгер"],
        other: ["Хомяк", "Попугай", "Кролик", "Морская свинка", "Шиншилла", "Канарейка", "Рыбки", "Черепаха"]
    };
    
    const categories = ["dog", "cat", "other"];
    const category = categories[Math.floor(Math.random() * categories.length)];
    const breed = breeds[category][Math.floor(Math.random() * breeds[category].length)];
    
    animals.push({
        id: i,
        name: ["Шарик", "Мурзик", "Белка", "Герда", "Зевс", "Астра", "Тузик", "Симба", "Люси", "Джесси"][Math.floor(Math.random() * 10)],
        breed: breed,
        age: `${Math.floor(Math.random() * 10) + 1} ${['год', 'года', 'лет'][Math.min(2, Math.floor(Math.random() * 3))]}`,
        weight: `${(Math.random() * (category === 'dog' ? 30 : category === 'cat' ? 6 : 2) + 0.5).toFixed(1)} кг`,
        gender: ["Самец", "Самка"][Math.floor(Math.random() * 2)],
        description: "Очень дружелюбный питомец, ищет любящую семью. Приучен к порядку, любит играть. Нуждается в заботе и внимании.",
        image: `https://images.unsplash.com/photo-15${Math.floor(Math.random() * 90000) + 10000}?w=400&h=400&fit=crop`,
        category: category,
        phone: `+9989${Math.floor(Math.random() * 90) + 10} ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 90) + 10}-${Math.floor(Math.random() * 90) + 10}`,
        location: ["Ташкент, Мирзо-Улугбекский район", "Ташкент, Чиланзар", "Ташкент, Юнусабад", "Ташкент, Шайхантахур", "Ташкент, Алмазар"][Math.floor(Math.random() * 5)]
    });
}

// Локализация
const translations = {
    ru: {
        title: "Pet Tashkent",
        welcome: "Добро пожаловать в городскую экосистему животных",
        mission: "Платформа для поиска, покупки, временного ухода и помощи животным.",
        feature1: "Продажа/Покупка",
        feature2: "Временный уход",
        feature3: "Бесплатная передача",
        feature4: "Пожертвования",
        feature5: "Карта клиник",
        animalsTitle: "Наши питомцы ждут дом",
        animalsSubtitle: "25+ животных готовы к переезду в любящую семью",
        searchPlaceholder: "Найти питомца (например: овчарка, котенок, перс)"
    },
    en: {
        title: "Pet Tashkent",
        welcome: "Welcome to the Urban Animal Ecosystem",
        mission: "Platform for finding, buying, temporary care and helping animals.",
        feature1: "Sale/Purchase",
        feature2: "Temporary Care",
        feature3: "Free Adoption",
        feature4: "Donations",
        feature5: "Clinic Map",
        animalsTitle: "Our Pets Are Waiting for a Home",
        animalsSubtitle: "25+ animals ready to move to a loving family",
        searchPlaceholder: "Find a pet (e.g.: shepherd, kitten, persian)"
    },
    'uz-cyr': {
        title: "Pet Tashkent",
        welcome: "Ҳайвонлар шаҳар экосистемасига хуш келибсиз",
        mission: "Ҳайвонларни топиш, сотиб олиш, муваққат парваришлаш ва ёрдам берши платформаси.",
        feature1: "Сотиш/Сотиб олиш",
        feature2: "Муваққат парвариш",
        feature3: "Бепул топшириш",
        feature4: "Хайриё",
        feature5: "Клиникалар харитаси",
        animalsTitle: "Ҳайвонларимиз уй кутмоқда",
        animalsSubtitle: "25+ дан ортиқ ҳайвон ишқибоз оилага кўчишга тайёр",
        searchPlaceholder: "Ҳайвон топинг (масалан: ит, мушук, парси)"
    },
    'uz-lat': {
        title: "Pet Tashkent",
        welcome: "Hayvonlar shahar ekotizimiga xush kelibsiz",
        mission: "Hayvonlarni topish, sotib olish, muvaqqat parvarishlash va yordam berish platformasi.",
        feature1: "Sotish/Sotib olish",
        feature2: "Muvaqqat parvarish",
        feature3: "Bepul topshirish",
        feature4: "Xayriyo",
        feature5: "Klinikalar xaritasi",
        animalsTitle: "Hayvonlarimiz uy kutmoqda",
        animalsSubtitle: "25+ dan ortıq hayvon ishqiboz oilaga ko'chishga tayyor",
        searchPlaceholder: "Hayvon toping (masalan: it, mushuk, pers)"
    }
};

// Текущий язык
let currentLang = 'ru';

// Состояние приложения
const state = {
    currentAnimal: null,
    isLoggedIn: false,
    userData: null,
    carouselInterval: null,
    chatHistory: []
};

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    console.log('Pet Tashkent загружается...');
    initCarousel();
    initModals();
    initForms();
    initSearch();
    initChatbot();
    initMap();
    initLanguageSwitcher();
    initTabs();
    initNavigation();
    initEventListeners();
    startCarouselAnimation();
    console.log('Pet Tashkent успешно загружен!');
});

// Карусель животных
function initCarousel() {
    const carousel = document.getElementById('animalCarousel');
    if (!carousel) return;
    
    carousel.innerHTML = '';
    
    // Создаем карточки для всех животных
    animals.forEach(animal => {
        const card = createAnimalCard(animal);
        carousel.appendChild(card);
    });
    
    // Клонируем карточки для бесконечной анимации
    const cards = carousel.innerHTML;
    carousel.innerHTML += cards;
}

function createAnimalCard(animal) {
    const div = document.createElement('div');
    div.className = 'animal-card';
    div.innerHTML = `
        <img src="${animal.image}" alt="${animal.name}" class="animal-image" loading="lazy">
        <div class="animal-info">
            <h3 class="animal-name">${animal.name}</h3>
            <p class="animal-breed">${animal.breed}</p>
            <div class="animal-meta">
                <span>${animal.age}</span>
                <span>${animal.weight}</span>
                <span>${animal.gender}</span>
            </div>
            <p class="animal-description">${animal.description.substring(0, 80)}...</p>
            <button class="btn btn-outline btn-sm view-details" data-id="${animal.id}">
                <i class="fas fa-eye"></i> Подробнее
            </button>
        </div>
    `;
    
    // Добавляем обработчик для кнопки "Подробнее"
    div.querySelector('.view-details').addEventListener('click', (e) => {
        e.stopPropagation();
        openAnimalModal(animal);
    });
    
    // Также можно кликнуть на всю карточку
    div.addEventListener('click', () => openAnimalModal(animal));
    
    return div;
}

function openAnimalModal(animal) {
    state.currentAnimal = animal;
    
    document.getElementById('modalAnimalImage').src = animal.image;
    document.getElementById('modalAnimalImage').alt = animal.name;
    document.getElementById('modalAnimalName').textContent = animal.name;
    document.getElementById('modalAnimalBreed').textContent = animal.breed;
    document.getElementById('modalAnimalAge').textContent = animal.age;
    document.getElementById('modalAnimalWeight').textContent = animal.weight;
    document.getElementById('modalAnimalGender').textContent = animal.gender;
    document.getElementById('modalAnimalDescription').textContent = animal.description;
    
    document.getElementById('animalModal').style.display = 'block';
    document.body.style.overflow = 'hidden'; // Блокируем скролл страницы
}

function closeAnimalModal() {
    document.getElementById('animalModal').style.display = 'none';
    document.body.style.overflow = 'auto'; // Восстанавливаем скролл
    state.currentAnimal = null;
}

// Модальные окна
function initModals() {
    // Кнопки открытия
    document.getElementById('loginBtn').addEventListener('click', () => openModal('loginModal'));
    document.getElementById('registerBtn').addEventListener('click', () => openModal('registerModal'));
    document.getElementById('saleBtn').addEventListener('click', () => openModal('saleModal'));
    document.getElementById('fosterBtn').addEventListener('click', () => openModal('fosterModal'));
    
    // Кнопки закрытия
    document.getElementById('closeAnimalModal').addEventListener('click', closeAnimalModal);
    document.getElementById('closeLoginModal').addEventListener('click', () => closeModal('loginModal'));
    document.getElementById('closeRegisterModal').addEventListener('click', () => closeModal('registerModal'));
    document.getElementById('closeSaleModal').addEventListener('click', () => closeModal('saleModal'));
    document.getElementById('closeFosterModal').addEventListener('click', () => closeModal('fosterModal'));
    
    // Кнопки переключения между логином и регистрацией
    document.getElementById('switchToRegister').addEventListener('click', (e) => {
        e.preventDefault();
        closeModal('loginModal');
        openModal('registerModal');
    });
    
    document.getElementById('switchToLogin').addEventListener('click', (e) => {
        e.preventDefault();
        closeModal('registerModal');
        openModal('loginModal');
    });
    
    // Закрытие по клику вне модалки
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Закрытие по Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.style.display = 'none';
    });
    document.body.style.overflow = 'auto';
}

// Формы
function initForms() {
    // Логин
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        if (!email || !password) {
            showFormMessage('loginForm', 'Пожалуйста, заполните все поля', 'error');
            return;
        }
        
        // Симуляция входа
        showFormMessage('loginForm', 'Вход выполняется...', 'loading');
        
        setTimeout(() => {
            state.isLoggedIn = true;
            state.userData = { email, name: email.split('@')[0] };
            showFormMessage('loginForm', 'Вход выполнен успешно!', 'success');
            
            setTimeout(() => {
                closeModal('loginModal');
                updateAuthButtons();
                showNotification(`Добро пожаловать, ${state.userData.name}!`);
            }, 1500);
        }, 2000);
    });
    
    // Регистрация
    document.getElementById('registerForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const phone = document.getElementById('registerPhone').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;
        
        if (!name || !email || !phone || !password || !confirmPassword) {
            showFormMessage('registerForm', 'Пожалуйста, заполните все поля', 'error');
            return;
        }
        
        if (password !== confirmPassword) {
            showFormMessage('registerForm', 'Пароли не совпадают', 'error');
            return;
        }
        
        // Симуляция регистрации
        showFormMessage('registerForm', 'Регистрация выполняется...', 'loading');
        
        setTimeout(() => {
            state.isLoggedIn = true;
            state.userData = { name, email, phone };
            showFormMessage('registerForm', 'Регистрация прошла успешно!', 'success');
            
            setTimeout(() => {
                closeModal('registerModal');
                updateAuthButtons();
                showNotification(`Добро пожаловать, ${name}!`);
            }, 1500);
        }, 2000);
    });
    
    // Продажа животного
    document.getElementById('saleForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const petImage = document.getElementById('petImage').files[0];
        const petName = document.getElementById('petName').value;
        const petType = document.getElementById('petType').value;
        const petBreed = document.getElementById('petBreed').value;
        const petAge = document.getElementById('petAge').value;
        const petWeight = document.getElementById('petWeight').value;
        const petDescription = document.getElementById('petDescription').value;
        const petPrice = document.getElementById('petPrice').value;
        
        if (!petName || !petType || !petBreed || !petAge || !petWeight || !petDescription) {
            showFormMessage('saleForm', 'Пожалуйста, заполните все обязательные поля', 'error');
            return;
        }
        
        // Симуляция отправки в ИИ
        const submitBtn = document.getElementById('submitSaleForm');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="loading-spinner"></span> Отправка...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Создаем уведомление
            const notification = document.createElement('div');
            notification.className = 'form-status success';
            notification.innerHTML = `
                <h4>Заявка принята!</h4>
                <p>Наш ИИ обработает заявку и свяжется с вами в течение 24 часов.</p>
                <p>Номер заявки: #${Math.floor(Math.random() * 10000) + 1000}</p>
            `;
            
            const form = document.getElementById('saleForm');
            form.parentNode.insertBefore(notification, form.nextSibling);
            
            // Очищаем форму
            form.reset();
            document.getElementById('imagePreview').style.display = 'none';
            
            setTimeout(() => {
                closeModal('saleModal');
                notification.remove();
                showNotification('Заявка на продажу отправлена на модерацию!');
            }, 3000);
        }, 3000);
    });
    
    // Временный уход
    document.getElementById('fosterForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const experience = document.getElementById('fosterExperience').value;
        const housingType = document.getElementById('housingType').value;
        const fosterPeriod = document.getElementById('fosterPeriod').value;
        const preferredAnimals = document.getElementById('preferredAnimals').value;
        
        if (!experience || !housingType || !fosterPeriod || !preferredAnimals) {
            showFormMessage('fosterForm', 'Пожалуйста, заполните все поля', 'error');
            return;
        }
        
        const submitBtn = document.getElementById('submitFosterForm');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="loading-spinner"></span> Отправка...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            const notification = document.createElement('div');
            notification.className = 'form-status success';
            notification.innerHTML = `
                <h4>Заявка отправлена!</h4>
                <p>Спасибо за желание помочь! Мы свяжемся с вами в ближайшее время.</p>
                <p>Ваш ID волонтера: VOL-${Math.floor(Math.random() * 1000) + 100}</p>
            `;
            
            const form = document.getElementById('fosterForm');
            form.parentNode.insertBefore(notification, form.nextSibling);
            
            form.reset();
            
            setTimeout(() => {
                closeModal('fosterModal');
                notification.remove();
                showNotification('Заявка на временный уход отправлена!');
            }, 3000);
        }, 2000);
    });
    
    // Загрузка изображения
    document.getElementById('petImage').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        if (!file.type.match('image.*')) {
            alert('Пожалуйста, выберите файл изображения');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('imagePreview');
            preview.innerHTML = `<img src="${e.target.result}" alt="Предпросмотр">`;
            preview.style.display = 'block';
        };
        reader.readAsDataURL(file);
    });
    
    // Google логин
    document.getElementById('googleLoginBtn').addEventListener('click', () => {
        showFormMessage('loginForm', 'Перенаправление на Google...', 'loading');
        
        setTimeout(() => {
            showFormMessage('loginForm', 'Вход через Google временно недоступен. Пожалуйста, используйте обычную форму.', 'error');
        }, 1500);
    });
}

function showFormMessage(formId, message, type) {
    const form = document.getElementById(formId);
    let messageDiv = form.querySelector('.form-status');
    
    if (!messageDiv) {
        messageDiv = document.createElement('div');
        messageDiv.className = 'form-status';
        form.insertBefore(messageDiv, form.firstChild);
    }
    
    messageDiv.textContent = message;
    messageDiv.className = `form-status ${type}`;
    
    if (type !== 'loading') {
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 5000);
    }
}

// Поиск с автокоррекцией
function initSearch() {
    const searchInput = document.getElementById('animalSearch');
    const suggestions = document.getElementById('searchSuggestions');
    const results = document.getElementById('searchResults');
    
    if (!searchInput) return;
    
    // Создаем индекс для поиска
    const searchIndex = animals.map(animal => ({
        name: animal.name.toLowerCase(),
        breed: animal.breed.toLowerCase(),
        description: animal.description.toLowerCase(),
        animal: animal
    }));
    
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        
        if (query.length < 2) {
            suggestions.style.display = 'none';
            results.innerHTML = '';
            return;
        }
        
        // Поиск с учетом опечаток
        const searchResults = searchIndex.filter(item => {
            return fuzzySearch(item.name, query) || 
                   fuzzySearch(item.breed, query) ||
                   item.description.includes(query);
        }).slice(0, 10);
        
        if (searchResults.length > 0) {
            suggestions.innerHTML = searchResults
                .map(result => `
                    <div class="search-suggestion" data-id="${result.animal.id}">
                        <strong>${result.animal.name}</strong> - ${result.animal.breed}
                        <small>${result.animal.category === 'dog' ? '🐕' : result.animal.category === 'cat' ? '🐈' : '🐹'}</small>
                    </div>
                `)
                .join('');
            suggestions.style.display = 'block';
        } else {
            suggestions.style.display = 'none';
        }
        
        // Показать результаты поиска
        displaySearchResults(query, searchResults.map(r => r.animal));
    });
    
    // Клик по подсказке
    suggestions.addEventListener('click', (e) => {
        const suggestion = e.target.closest('.search-suggestion');
        if (suggestion) {
            const animalId = parseInt(suggestion.dataset.id);
            const animal = animals.find(a => a.id === animalId);
            if (animal) {
                openAnimalModal(animal);
                suggestions.style.display = 'none';
                searchInput.value = animal.name;
            }
        }
    });
    
    // Закрытие подсказок при клике вне
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-box')) {
            suggestions.style.display = 'none';
        }
    });
    
    // Поиск по Enter
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch(searchInput.value);
        }
    });
}

function fuzzySearch(text, pattern) {
    pattern = pattern.toLowerCase();
    text = text.toLowerCase();
    
    let patternIndex = 0;
    for (let i = 0; i < text.length; i++) {
        if (text[i] === pattern[patternIndex]) {
            patternIndex++;
        }
        if (patternIndex === pattern.length) {
            return true;
        }
    }
    return false;
}

function displaySearchResults(query, results) {
    const container = document.getElementById('searchResults');
    if (!container) return;
    
    if (results.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <h3>По запросу "${query}" ничего не найдено</h3>
                <p>Попробуйте изменить запрос или посмотрите всех животных в карусели выше</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = `
        <h3 class="search-results-title">Найдено ${results.length} животных:</h3>
        <div class="results-grid">
            ${results.map(animal => createAnimalCard(animal).outerHTML).join('')}
        </div>
    `;
}

function performSearch(query) {
    const searchInput = document.getElementById('animalSearch');
    if (query && searchInput) {
        searchInput.value = query;
        searchInput.dispatchEvent(new Event('input'));
    }
}

// Чат-бот
function initChatbot() {
    const toggleBtn = document.getElementById('chatbotToggle');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const closeBtn = document.getElementById('closeChatbot');
    const sendBtn = document.getElementById('sendMessage');
    const chatInput = document.getElementById('chatInput');
    
    if (!toggleBtn || !chatbotWindow) return;
    
    // База знаний чат-бота
    const knowledgeBase = {
        'привет': 'Привет! Как я могу помочь вам с питомцами?',
        'здравствуй': 'Здравствуйте! Чем могу помочь?',
        'собака': 'У нас есть несколько собак для усыновления. Посмотрите в карусели животных или воспользуйтесь поиском!',
        'кошка': 'Ищете кошку? У нас есть разные породы, включая британских, сиамских и персидских.',
        'приют': 'Мы сотрудничаем с двумя крупными приютами. Их телефоны указаны в футере сайта.',
        'пожертвование': 'Вы можете сделать пожертвование через форму в футере сайта. Любая сумма помогает!',
        'правила': 'Все правила использования платформы описаны в разделе "Документы".',
        'ветеринар': 'На карте внизу сайта отмечены ближайшие ветеринарные клиники.',
        'регистрация': 'Для регистрации нажмите кнопку "Регистрация" в правом верхнем углу.',
        'продажа': 'Чтобы разместить объявление о продаже, нажмите кнопку "Продажа" в разделе поиска.',
        'уход': 'Для оформления временного ухода нажмите кнопку "Временный уход" в разделе поиска.',
        'контакты': 'Наши контакты указаны в футере сайта. Также вы можете позвонить в приюты по указанным там телефонам.',
        'помощь': 'Я могу помочь вам с вопросами о животных, приютах, правилах сайта. Просто спросите!'
    };
    
    // Открытие/закрытие чата
    toggleBtn.addEventListener('click', () => {
        chatbotWindow.style.display = chatbotWindow.style.display === 'flex' ? 'none' : 'flex';
        if (chatbotWindow.style.display === 'flex') {
            chatInput.focus();
        }
    });
    
    closeBtn.addEventListener('click', () => {
        chatbotWindow.style.display = 'none';
    });
    
    // Отправка сообщения
    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        // Добавляем сообщение пользователя
        addChatMessage(message, 'user');
        chatInput.value = '';
        state.chatHistory.push({ role: 'user', content: message });
        
        // Имитация набора сообщения ботом
        setTimeout(() => {
            const response = generateBotResponse(message);
            addChatMessage(response, 'bot');
            state.chatHistory.push({ role: 'bot', content: response });
        }, 1000 + Math.random() * 1000);
    }
    
    sendBtn.addEventListener('click', sendMessage);
    
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Генерация ответа бота
    function generateBotResponse(query) {
        const lowerQuery = query.toLowerCase();
        
        // Поиск точного совпадения
        for (const [key, response] of Object.entries(knowledgeBase)) {
            if (lowerQuery.includes(key)) {
                // Если упоминается конкретное животное
                if (key === 'собака' || key === 'кошка') {
                    const matchedAnimals = animals.filter(a => 
                        a.category === key.slice(0, -1)
                    );
                    if (matchedAnimals.length > 0) {
                        const randomAnimal = matchedAnimals[Math.floor(Math.random() * matchedAnimals.length)];
                        return `${response} Например, посмотрите ${randomAnimal.name} - ${randomAnimal.breed} в карусели!`;
                    }
                }
                return response;
            }
        }
        
        // Поиск животного по имени или породе
        for (const animal of animals) {
            if (lowerQuery.includes(animal.name.toLowerCase()) || 
                lowerQuery.includes(animal.breed.toLowerCase())) {
                return `Про ${animal.name} (${animal.breed}): ${animal.description} Возраст: ${animal.age}. Вы можете посмотреть подробности в карусели животных.`;
            }
        }
        
        // Общий ответ
        const generalResponses = [
            'Извините, я могу отвечать только на вопросы о животных, приютах и работе сайта.',
            'Попробуйте спросить о собаках, кошках, приютах или правилах сайта.',
            'Я еще учусь! Спросите меня о чем-то связанном с животными или сайтом Pet Tashkent.'
        ];
        return generalResponses[Math.floor(Math.random() * generalResponses.length)];
    }
    
    function addChatMessage(text, sender) {
        const messagesContainer = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        messageDiv.textContent = text;
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
}

// Карта
function initMap() {
    const mapContainer = document.getElementById('mapContainer');
    if (!mapContainer) return;
    
    try {
        // Инициализация карты с центром в Ташкенте
        const map = L.map('mapContainer').setView([41.311081, 69.240562], 12);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 18
        }).addTo(map);
        
        // Добавляем маркеры
        const locations = [
            {
                coords: [41.311081, 69.240562],
                title: "Главный приют Ташкента",
                description: "Крупнейший приют города, принимает животных 24/7"
            },
            {
                coords: [41.328939, 69.229239],
                title: "Ветеринарная клиника 'Друг'",
                description: "Круглосуточная ветеринарная помощь"
            },
            {
                coords: [41.295532, 69.279889],
                title: "Зоомагазин 'Питомец'",
                description: "Корма, аксессуары, ветеринарные препараты"
            },
            {
                coords: [41.315151, 69.210912],
                title: "Приют для бездомных животных",
                description: "Волонтерский приют, нуждается в помощи"
            },
            {
                coords: [41.350149, 69.254980],
                title: "Ветеринарная служба 24/7",
                description: "Экстренная ветеринарная помощь, выезд на дом"
            },
            {
                coords: [41.285149, 69.204980],
                title: "Центр стерилизации",
                description: "Бесплатная стерилизация бездомных животных"
            }
        ];
        
        locations.forEach(loc => {
            const marker = L.marker(loc.coords).addTo(map);
            marker.bindPopup(`
                <b>${loc.title}</b><br>
                <small>${loc.description}</small><br>
                <button class="map-directions-btn" data-coords="${loc.coords}">
                    <i class="fas fa-route"></i> Построить маршрут
                </button>
            `);
        });
        
        // Обработчик для кнопок построения маршрута
        map.on('popupopen', function(e) {
            const popup = e.popup;
            const directionsBtn = popup._contentNode.querySelector('.map-directions-btn');
            if (directionsBtn) {
                directionsBtn.addEventListener('click', function() {
                    const coords = this.dataset.coords.split(',');
                    const url = `https://www.google.com/maps/dir/?api=1&destination=${coords[0]},${coords[1]}`;
                    window.open(url, '_blank');
                });
            }
        });
        
        console.log('Карта успешно инициализирована');
    } catch (error) {
        console.error('Ошибка при инициализации карты:', error);
        mapContainer.innerHTML = `
            <div class="map-error">
                <h3>Карта временно недоступна</h3>
                <p>Пожалуйста, проверьте подключение к интернету</p>
            </div>
        `;
    }
}

// Переключение языка
function initLanguageSwitcher() {
    const switcher = document.getElementById('languageSwitcher');
    if (!switcher) return;
    
    switcher.addEventListener('click', (e) => {
        if (e.target.classList.contains('lang-option')) {
            const lang = e.target.dataset.lang;
            setLanguage(lang);
            
            // Обновляем активную кнопку
            document.querySelectorAll('.lang-btn, .lang-option').forEach(el => {
                el.classList.remove('active');
            });
            e.target.classList.add('active');
            switcher.querySelector('.lang-btn').textContent = e.target.textContent;
        }
    });
}

function setLanguage(lang) {
    currentLang = lang;
    const texts = translations[lang];
    
    if (!texts) return;
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (texts[key]) {
            if (el.tagName === 'INPUT') {
                el.placeholder = texts[key];
            } else {
                el.textContent = texts[key];
            }
        }
    });
    
    // Сохраняем язык в localStorage
    localStorage.setItem('petTashkentLang', lang);
    showNotification(`Язык изменен на ${getLanguageName(lang)}`);
}

function getLanguageName(lang) {
    const names = {
        'ru': 'Русский',
        'en': 'English',
        'uz-cyr': 'Узбекский (кир)',
        'uz-lat': 'O\'zbekcha'
    };
    return names[lang] || lang;
}

// Табы документации
function initTabs() {
    const tabs = document.querySelectorAll('.docs-tab');
    const contents = document.querySelectorAll('.docs-tab-content');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabId = tab.dataset.tab;
            
            // Убираем активный класс у всех вкладок
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            
            // Добавляем активный класс текущей вкладке
            tab.classList.add('active');
            document.getElementById(`${tabId}Tab`).classList.add('active');
        });
    });
}

// Навигация
function initNavigation() {
    // Плавный скролл
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Обновляем активную ссылку в навигации
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
                
                // Плавный скролл
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Кнопка "Домой"
    document.getElementById('homeLink').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // Мобильное меню
    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
        const navMenu = document.querySelector('.nav-menu');
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    });
    
    // Обновление навигации при скролле
    window.addEventListener('scroll', updateNavigation);
}

function updateNavigation() {
    const sections = document.querySelectorAll('section[id], footer[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Карусель
function startCarouselAnimation() {
    const carousel = document.getElementById('animalCarousel');
    if (!carousel) return;
    
    let position = 0;
    const speed = 1; // пикселей в кадр
    
    function animate() {
        position -= speed;
        if (position <= -carousel.scrollWidth / 2) {
            position = 0;
        }
        carousel.style.transform = `translateX(${position}px)`;
        requestAnimationFrame(animate);
    }
    
    // Пауза при наведении
    carousel.addEventListener('mouseenter', () => {
        speed = 0;
    });
    
    carousel.addEventListener('mouseleave', () => {
        speed = 1;
    });
    
    // Кнопки управления
    document.getElementById('prevBtn')?.addEventListener('click', () => {
        position += 300;
        if (position > 0) position = -carousel.scrollWidth / 2 + 300;
    });
    
    document.getElementById('nextBtn')?.addEventListener('click', () => {
        position -= 300;
        if (position <= -carousel.scrollWidth / 2) position = 0;
    });
    
    animate();
}

// Пожертвования
function initEventListeners() {
    // Кнопка пожертвования
    document.getElementById('donateBtn').addEventListener('click', () => {
        const amountInput = document.getElementById('donationAmount');
        const amount = parseInt(amountInput.value);
        
        if (!amount || amount < 1000) {
            showDonationMessage('Пожалуйста, введите сумму не менее 1000 сум', 'error');
            return;
        }
        
        const donateBtn = document.getElementById('donateBtn');
        const originalText = donateBtn.innerHTML;
        donateBtn.innerHTML = '<span class="loading-spinner"></span> Обработка...';
        donateBtn.disabled = true;
        
        // Симуляция платежа
        setTimeout(() => {
            donateBtn.innerHTML = originalText;
            donateBtn.disabled = false;
            amountInput.value = '';
            
            showDonationMessage(`
                <h4>Спасибо за вашу доброту!</h4>
                <p>Ваше пожертвование в размере <strong>${amount.toLocaleString()} сум</strong> поможет улучшить жизнь животных.</p>
                <p>ID транзакции: DON-${Date.now().toString().slice(-8)}</p>
            `, 'success');
            
            // Показываем уведомление
            showNotification(`Спасибо за пожертвование в ${amount.toLocaleString()} сум!`);
        }, 2000);
    });
    
    // Кнопка "Заинтересован" в модалке животного
    document.getElementById('interestedBtn').addEventListener('click', () => {
        if (!state.currentAnimal) return;
        
        if (!state.isLoggedIn) {
            showNotification('Пожалуйста, войдите или зарегистрируйтесь, чтобы связаться с владельцем');
            openModal('loginModal');
            return;
        }
        
        showNotification(`Вы проявили интерес к ${state.currentAnimal.name}. Мы уведомили владельца!`);
        closeAnimalModal();
    });
    
    // Кнопка "Позвонить" в модалке животного
    document.getElementById('callBtn').addEventListener('click', () => {
        if (!state.currentAnimal) return;
        
        if (!state.isLoggedIn) {
            showNotification('Пожалуйста, войдите или зарегистрируйтесь, чтобы увидеть контакты');
            openModal('loginModal');
            return;
        }
        
        const phone = state.currentAnimal.phone;
        showNotification(`Телефон владельца: ${phone}. Позвоните в удобное время!`);
        
        // Можно добавить подтверждение перед звонком
        if (confirm(`Позвонить по номеру ${phone}?`)) {
            window.open(`tel:${phone.replace(/\D/g, '')}`);
        }
    });
    
    // Социальные сети
    document.getElementById('telegramLink').addEventListener('click', (e) => {
        e.preventDefault();
        window.open('https://t.me/pettashkent', '_blank');
    });
    
    document.getElementById('instagramLink').addEventListener('click', (e) => {
        e.preventDefault();
        window.open('https://instagram.com/pettashkent', '_blank');
    });
    
    document.getElementById('facebookLink').addEventListener('click', (e) => {
        e.preventDefault();
        window.open('https://facebook.com/pettashkent', '_blank');
    });
    
    // Телефоны приютов
    document.getElementById('shelterPhone1').addEventListener('click', (e) => {
        e.preventDefault();
        if (confirm('Позвонить в приют №1?')) {
            window.open('tel:+998901234567');
        }
    });
    
    document.getElementById('shelterPhone2').addEventListener('click', (e) => {
        e.preventDefault();
        if (confirm('Позвонить в приют №2?')) {
            window.open('tel:+998901234568');
        }
    });
    
    // Футерные ссылки
    document.getElementById('footerHome').addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    ['footerAnimals', 'footerDocs', 'footerDashboard'].forEach(id => {
        document.getElementById(id).addEventListener('click', (e) => {
            e.preventDefault();
            const section = id.replace('footer', '').toLowerCase();
            const element = document.getElementById(section);
            if (element) {
                window.scrollTo({
                    top: element.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function showDonationMessage(message, type) {
    const resultDiv = document.getElementById('donationResult');
    resultDiv.innerHTML = message;
    resultDiv.className = `donation-result ${type}`;
    
    setTimeout(() => {
        resultDiv.style.display = 'none';
    }, 5000);
}

function updateAuthButtons() {
    const authButtons = document.querySelector('.auth-buttons');
    if (state.isLoggedIn && state.userData) {
        authButtons.innerHTML = `
            <div class="user-profile">
                <span>Привет, ${state.userData.name}!</span>
                <button id="logoutBtn" class="btn btn-outline btn-sm">
                    <i class="fas fa-sign-out-alt"></i> Выйти
                </button>
            </div>
        `;
        
        document.getElementById('logoutBtn').addEventListener('click', () => {
            state.isLoggedIn = false;
            state.userData = null;
            updateAuthButtons();
            showNotification('Вы успешно вышли из системы');
        });
    } else {
        authButtons.innerHTML = `
            <button id="loginBtn" class="btn btn-outline">
                <i class="fas fa-sign-in-alt"></i> Войти
            </button>
            <button id="registerBtn" class="btn btn-primary">
                <i class="fas fa-user-plus"></i> Регистрация
            </button>
        `;
        
        // Реинициализируем обработчики
        document.getElementById('loginBtn').addEventListener('click', () => openModal('loginModal'));
        document.getElementById('registerBtn').addEventListener('click', () => openModal('registerModal'));
    }
}

function showNotification(message) {
    // Создаем элемент уведомления
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Стили для уведомления
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4a6fa5;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease;
        max-width: 350px;
    `;
    
    document.body.appendChild(notification);
    
    // Удаляем через 5 секунд
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Добавляем CSS для анимаций уведомлений
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .notification-content i {
        font-size: 1.2rem;
    }
    
    .user-profile {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
    
    .btn-sm {
        padding: 0.4rem 0.8rem;
        font-size: 0.9rem;
    }
`;
document.head.appendChild(style);

// Загрузка сохраненного языка
window.addEventListener('load', () => {
    const savedLang = localStorage.getItem('petTashkentLang');
    if (savedLang && translations[savedLang]) {
        setLanguage(savedLang);
    }
});
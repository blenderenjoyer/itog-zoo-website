document.addEventListener('DOMContentLoaded', function() {
    console.log("Сайт зоопарка загружен!");

// Эффект при прокрутке для навбара
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Инициализация при загрузке
if (window.scrollY > 50) {
    document.querySelector('.navbar').classList.add('scrolled');
}


    // 1. Активная навигация
    function setActiveNav() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            if (currentPage === linkHref) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
    
    setActiveNav();
    
    // 2. Поиск животных на animals.html
    const searchInput = document.getElementById('animalSearch');
    if (searchInput) {
        window.searchAnimals = function() {
            const searchTerm = searchInput.value.toLowerCase().trim();
            const animalCards = document.querySelectorAll('.animal-card');
            let foundCount = 0;
            
            animalCards.forEach(card => {
                const title = card.querySelector('.card-title').textContent.toLowerCase();
                const text = card.querySelector('.card-text').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || text.includes(searchTerm)) {
                    card.style.display = 'block';
                    foundCount++;
                } else {
                    card.style.display = 'none';
                }
            });
            
            // Показать сообщение о результатах
            if (searchTerm) {
                alert(`Найдено животных: ${foundCount}`);
            }
        };
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                window.searchAnimals();
            }
        });
    }
    
    // 3. Форма обратной связи на contact.html
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Простая валидация
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            if (!name || !email || !message) {
                alert('Пожалуйста, заполните все обязательные поля!');
                return;
            }
            
            if (!email.includes('@')) {
                alert('Введите корректный email!');
                return;
            }
            
            // Имитация отправки
            console.log('Форма отправлена:', { name, email, message });
            alert('Спасибо! Ваше сообщение отправлено. Мы ответим в течение 24 часов.');
            
            // Очистка формы
            contactForm.reset();
        });
    }
    
    // 4. Форма бронирования на services.html
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        // Установить сегодняшнюю дату
        const today = new Date().toISOString().split('T')[0];
        const dateInput = document.getElementById('tourDate');
        if (dateInput) {
            dateInput.min = today;
            dateInput.value = today;
        }
        
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const phone = document.getElementById('phone').value.trim();
            const peopleCount = document.getElementById('peopleCount').value;
            const agreeTerms = document.getElementById('agreeTerms').checked;
            
            // Валидация
            if (!phone.match(/^[0-9]{11}$/)) {
                alert('Введите корректный номер телефона (11 цифр)');
                return;
            }
            
            if (!agreeTerms) {
                alert('Необходимо согласиться с условиями бронирования');
                return;
            }
            
            // Имитация бронирования
            console.log('Бронирование:', { phone, peopleCount });
            alert('Бронирование успешно оформлено! Мы свяжемся с вами для подтверждения.');
            
            // Закрыть модальное окно
            const modal = bootstrap.Modal.getInstance(document.getElementById('bookingModal'));
            if (modal) {
                modal.hide();
            }
            
            // Очистка формы
            bookingForm.reset();
            if (dateInput) {
                dateInput.value = today;
            }
        });
    }
    
    // 5. Модальное окно бронирования
    const bookingModal = document.getElementById('bookingModal');
    if (bookingModal) {
        bookingModal.addEventListener('show.bs.modal', function(event) {
            const button = event.relatedTarget;
            if (button) {
                const card = button.closest('.card');
                if (card) {
                    const serviceName = card.querySelector('h5').textContent;
                    const input = bookingModal.querySelector('#serviceName');
                    if (input) {
                        input.value = serviceName;
                    }
                }
            }
        });
    }
    
    // 6. Замена битых изображений
    function fixBrokenImages() {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.onerror = function() {
                console.log('Битое изображение:', this.src);
                // Можно заменить на заглушку
                this.src = 'https://via.placeholder.com/500x300?text=Animal+Image';
                this.alt = 'Изображение животного';
            };
        });
    }
    
    fixBrokenImages();
    
    // 7. Плавное появление элементов
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Наблюдаем за карточками
    document.querySelectorAll('.card, .carousel-item').forEach(el => {
        observer.observe(el);
    });
});
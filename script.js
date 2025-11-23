// ============================================
// KONFIGURACJA - ZMIEŃ TUTAJ!
// ============================================

// Hasło do strony
const PASSWORD = '1402';

// Data początku związku (ZMIEŃ TUTAJ!)
// Format: new Date(rok, miesiąc-1, dzień)
// UWAGA: Miesiąc jest 0-indeksowany (styczeń = 0, luty = 1, itd.)
// Przykład: new Date(2024, 0, 15) = 15 stycznia 2024
// Przykład: new Date(2023, 5, 20) = 20 czerwca 2023
const START_DATE = new Date(2025, 1, 14); // 14 lutego 2025

// Data pierwszej rocznicy
const ANNIVERSARY_DATE = new Date(2026, 1, 14); // 14 lutego 2026

// Elementy DOM
const loginScreen = document.getElementById('loginScreen');
const mainContent = document.getElementById('mainContent');
const loginForm = document.getElementById('loginForm');
const passwordInput = document.getElementById('passwordInput');
const errorMessage = document.getElementById('errorMessage');
const daysTogetherEl = document.getElementById('daysTogether');
const mainHeart = document.getElementById('mainHeart');
const particlesContainer = document.getElementById('particlesContainer');
const quoteText = document.getElementById('quoteText');
const anniversaryDaysEl = document.getElementById('anniversaryDays');
const anniversaryHoursEl = document.getElementById('anniversaryHours');
const anniversaryMinutesEl = document.getElementById('anniversaryMinutes');
const anniversarySecondsEl = document.getElementById('anniversarySeconds');

// Obsługa formularza logowania
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const enteredPassword = passwordInput.value.trim();
    
    if (enteredPassword === PASSWORD) {
        // Poprawne hasło
        errorMessage.textContent = '';
        loginScreen.classList.add('hidden');
        mainContent.classList.remove('hidden');
        createFloatingHearts();
        createStars();
        updateDaysCounter();
        updateAnniversaryCountdown();
        setupInteractiveElements();
        setupScrollAnimations();
        startQuoteRotation();
        setupVideoAutoplay();
    } else {
        // Błędne hasło
        errorMessage.textContent = '❌ Nieprawidłowe hasło. Spróbuj ponownie.';
        passwordInput.value = '';
        passwordInput.focus();
        
        // Animacja błędu
        passwordInput.style.animation = 'shake 0.5s';
        setTimeout(() => {
            passwordInput.style.animation = '';
        }, 500);
    }
});

// Animacja trzęsienia dla błędu
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// Tworzenie unoszących się serc
function createFloatingHearts() {
    const heartsContainer = document.querySelector('.hearts-container');
    const hearts = ['💕', '❤️', '💖', '💗', '💓', '💝', '💘'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
        heart.style.fontSize = (Math.random() * 1 + 1.5) + 'rem';
        
        heartsContainer.appendChild(heart);
        
        // Usuń serce po animacji
        setTimeout(() => {
            heart.remove();
        }, 10000);
    }, 2000);
}

// Tworzenie gwiazd
function createStars() {
    const starsContainer = document.querySelector('.stars');
    const starCount = 50;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.style.position = 'absolute';
        star.style.width = '2px';
        star.style.height = '2px';
        star.style.background = 'white';
        star.style.borderRadius = '50%';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animation = `twinkle ${Math.random() * 3 + 2}s infinite`;
        star.style.animationDelay = Math.random() * 2 + 's';
        
        starsContainer.appendChild(star);
    }
}

// Fokus na polu hasła przy załadowaniu
window.addEventListener('load', () => {
    passwordInput.focus();
});

// Obsługa Enter w polu hasła
passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        loginForm.dispatchEvent(new Event('submit'));
    }
});

// Licznik dni razem
function updateDaysCounter() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(START_DATE);
    start.setHours(0, 0, 0, 0);
    
    const diffTime = today - start;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    // Animacja licznika
    let current = 0;
    const increment = diffDays / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= diffDays) {
            current = diffDays;
            clearInterval(timer);
        }
        daysTogetherEl.textContent = Math.floor(current);
    }, 20);
}

// Licznik do rocznicy (aktualizuje się co sekundę)
function updateAnniversaryCountdown() {
    function update() {
        const now = new Date();
        const anniversary = new Date(ANNIVERSARY_DATE);
        
        const diffTime = anniversary - now;
        
        if (diffTime > 0) {
            const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diffTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diffTime % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diffTime % (1000 * 60)) / 1000);
            
            anniversaryDaysEl.textContent = days.toString().padStart(2, '0');
            anniversaryHoursEl.textContent = hours.toString().padStart(2, '0');
            anniversaryMinutesEl.textContent = minutes.toString().padStart(2, '0');
            anniversarySecondsEl.textContent = seconds.toString().padStart(2, '0');
        } else {
            anniversaryDaysEl.textContent = '00';
            anniversaryHoursEl.textContent = '00';
            anniversaryMinutesEl.textContent = '00';
            anniversarySecondsEl.textContent = '00';
        }
    }
    
    // Aktualizuj od razu
    update();
    
    // Aktualizuj co sekundę
    setInterval(update, 1000);
}

// Interaktywne elementy
function setupInteractiveElements() {
    // Klikalne serce główne
    mainHeart.addEventListener('click', (e) => {
        createHeartExplosion(e.clientX, e.clientY);
    });
    
    // Karty "Dlaczego Cię kocham"
    const reasonCards = document.querySelectorAll('.reason-card');
    reasonCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            createParticleEffect(card, '💖');
            // Dodatkowa animacja
            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
                card.style.transform = '';
            }, 200);
        });
    });
    
    // Klikalne zdjęcia (gdy będą dodane)
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('photo-item') || e.target.closest('.photo-item')) {
            createParticleEffect(e.target, '📸');
        }
    });
}

// Eksplozja serc przy kliknięciu głównego serca
function createHeartExplosion(x, y) {
    const hearts = ['💕', '❤️', '💖', '💗', '💓', '💝', '💘', '💞', '💟'];
    const count = 20;
    
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'particle';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = x + 'px';
            heart.style.top = y + 'px';
            heart.style.fontSize = (Math.random() * 1 + 1) + 'rem';
            
            const angle = (Math.PI * 2 * i) / count;
            const velocity = 100 + Math.random() * 50;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            // Użyj keyframes z animacją
            heart.style.animation = `particleExplode 2s ease-out forwards`;
            heart.style.setProperty('--vx', vx + 'px');
            heart.style.setProperty('--vy', vy + 'px');
            
            particlesContainer.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 2000);
        }, i * 20);
    }
}

// Efekt cząsteczkowy
function createParticleEffect(element, emoji) {
    const rect = element.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const count = 8;
    
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = emoji;
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.fontSize = '1.2rem';
        
        const angle = (Math.PI * 2 * i) / count;
        const velocity = 50 + Math.random() * 30;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        particle.style.animation = `particleExplode 2s ease-out forwards`;
        particle.style.setProperty('--vx', vx + 'px');
        particle.style.setProperty('--vy', vy + 'px');
        
        particlesContainer.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 2000);
    }
}

// Animacje przy scrollowaniu
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Dodaj klasę do elementów, które mają się animować
    const animatedElements = document.querySelectorAll('.reason-card, .memory-item, .photo-item, .photo-placeholder, .video-item');
    animatedElements.forEach(el => {
        el.classList.add('fade-in-on-scroll');
        observer.observe(el);
    });
}

// Konfiguracja autoodtwarzania filmu MOV
function setupVideoAutoplay() {
    const movVideo = document.querySelector('video[src*="6.mov"]') || 
                     Array.from(document.querySelectorAll('.video-item')).find(v => 
                         v.querySelector('source[src*="6.mov"]')
                     );
    
    if (movVideo) {
        // Próba odtworzenia po załadowaniu
        movVideo.addEventListener('loadeddata', () => {
            movVideo.play().catch(err => {
                console.log('Autoplay zablokowany, wymagana interakcja użytkownika');
            });
        });
        
        // Obsługa błędów
        movVideo.addEventListener('error', (e) => {
            console.error('Błąd ładowania filmu:', e);
            // Spróbuj załadować ponownie
            movVideo.load();
        });
        
        // Wymuś odtwarzanie po pierwszej interakcji użytkownika
        document.addEventListener('click', () => {
            if (movVideo.paused) {
                movVideo.play().catch(() => {});
            }
        }, { once: true });
    }
}

// Rotacja cytatów
const quotes = [
    { text: '"Miłość to nie patrzenie na siebie nawzajem, ale patrzenie razem w tym samym kierunku."', author: "" },
    { text: '"Kocham Cię nie za to, kim jesteś, ale za to, kim jestem, gdy jestem z Tobą."', author: "" },
    { text: '"W najlepszych związkach każdy kocha drugiego najbardziej."', author: "" },
    { text: '"Miłość składa się z jednej duszy zamieszkującej dwa ciała."', author: "" },
    { text: '"Kocham Cię, bo całe niebo w jednej chwili znalazło się w Twoich oczach."', author: "" },
    { text: '"Jesteś moim dzisiaj i wszystkimi moimi jutrami."', author: "" },
    { text: '"Miłość to jedyna siła zdolna przekształcić wroga w przyjaciela."', author: "." },
    { text: '"Kocham Cię nie tylko za to, kim jesteś, ale za to, kim jestem, gdy jestem z Tobą."', author: "" }
];

let currentQuoteIndex = 0;

function startQuoteRotation() {
    setInterval(() => {
        currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
        const quote = quotes[currentQuoteIndex];
        
        quoteText.style.opacity = '0';
        quoteText.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            quoteText.textContent = quote.text;
            quoteText.nextElementSibling.textContent = quote.author;
            quoteText.style.opacity = '1';
            quoteText.style.transform = 'translateY(0)';
        }, 300);
    }, 8000); // Zmiana co 8 sekund
}

// Dodatkowe style dla cząsteczek
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes particleExplode {
        0% {
            opacity: 1;
            transform: translate(0, 0) scale(1) rotate(0deg);
        }
        100% {
            opacity: 0;
            transform: translate(var(--vx, 0), var(--vy, -100px)) scale(0.3) rotate(720deg);
        }
    }
`;
document.head.appendChild(particleStyle);


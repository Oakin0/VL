// Loading Screen
window.addEventListener('load', function() {
    const loadingScreen = document.getElementById('loadingScreen');
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 1500);
});

// Smooth Scroll para links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
            // Atualiza link ativo
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
            
            // Scroll suave
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            // Fecha menu mobile se aberto
            if (window.innerWidth <= 768) {
                nav.classList.remove('active');
                navToggle.classList.remove('active');
            }
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    const backToTop = document.getElementById('backToTop');
    
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Back to top button
    if (window.scrollY > 300) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

// Mobile menu toggle
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');

navToggle.addEventListener('click', function() {
    nav.classList.toggle('active');
    this.classList.toggle('active');
});

// Fechar menu ao clicar fora
document.addEventListener('click', function(e) {
    if (!nav.contains(e.target) && !navToggle.contains(e.target)) {
        nav.classList.remove('active');
        navToggle.classList.remove('active');
    }
});

// FAQ toggle function
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Fecha todos os itens
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Abre o item clicado se não estava ativo
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// Price Calculator
const binsInput = document.getElementById('bins');
const freqSelect = document.getElementById('frequency');
const sizeSelect = document.getElementById('size');
const priceDisplay = document.getElementById('price');
const binsValue = document.getElementById('binsValue');

// Preços base por tamanho
const basePrices = {
    small: 20,
    medium: 25,
    large: 35
};

// Multiplicadores de frequência
const frequencyMultipliers = {
    weekly: 4,
    biweekly: 2,
    monthly: 1,
    single: 1.2 // Preço 20% maior para serviço avulso
};

function calculatePrice() {
    const bins = parseInt(binsInput.value) || 1;
    const frequency = freqSelect.value;
    const size = sizeSelect.value;
    
    // Atualiza valor exibido do slider
    binsValue.textContent = bins;
    
    // Calcula preço
    const basePrice = basePrices[size];
    const multiplier = frequencyMultipliers[frequency];
    const total = Math.round(bins * basePrice * multiplier);
    
    // Atualiza display
    priceDisplay.textContent = total.toLocaleString('pt-BR');
    
    // Atualiza background do slider
    updateSliderBackground(bins);
}

function updateSliderBackground(value) {
    const min = binsInput.min;
    const max = binsInput.max;
    const percent = ((value - min) / (max - min)) * 100;
    binsInput.style.background = `linear-gradient(to right, #0073e6 0%, #0073e6 ${percent}%, #e2e8f0 ${percent}%, #e2e8f0 100%)`;
}

// Event listeners para o calculador de preços
binsInput.addEventListener('input', calculatePrice);
freqSelect.addEventListener('change', calculatePrice);
sizeSelect.addEventListener('change', calculatePrice);

// Inicializa calculadora
calculatePrice();

// Form submission
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Simula envio
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Mensagem Enviada!';
        submitBtn.style.background = '#00c897';
        
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            submitBtn.style.background = '';
            contactForm.reset();
            
            // Mostra mensagem de sucesso
            showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
        }, 2000);
    }, 2000);
});

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check' : 'info'}-circle"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">&times;</button>
    `;
    
    // Adiciona estilos da notificação
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#00c897' : '#0073e6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove automaticamente após 5 segundos
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Adiciona estilos de animação para notificações
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .notification button {
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        margin-left: auto;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
`;
document.head.appendChild(notificationStyles);

// Back to top functionality
document.getElementById('backToTop').addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Intersection Observer para animações de entrada
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observa elementos para animação
document.querySelectorAll('.service-card, .benefit-card, .estimator-card, .faq-item, .contact-method').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Atualiza link ativo na navegação baseado na scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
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

window.addEventListener('scroll', updateActiveNavLink);

// Efeito de digitação no hero (opcional)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Inicializa efeito de digitação se desejado
// const heroTitle = document.querySelector('.hero-title');
// if (heroTitle) {
//     const originalText = heroTitle.innerHTML;
//     heroTitle.innerHTML = '';
//     setTimeout(() => typeWriter(heroTitle, originalText, 80), 1000);
// }

// Contador de estatísticas (exemplo)
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const increment = target / 100;
        
        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(initCounters, 20);
        } else {
            counter.innerText = target;
        }
    });
}

// Inicializa quando a seção de estatísticas estiver visível
// observer.observe(document.querySelector('.stats-section'));

console.log('VL All Done Solutions - Site carregado com sucesso! 🚀');

// Previne o envio do formulário por enquanto (para demonstração)
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    showNotification('Funcionalidade de contato ativada! Em produção, isso enviaria um e-mail real.', 'success');
});
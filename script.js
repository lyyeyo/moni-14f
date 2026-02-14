// Inicializar AOS
AOS.init({
    duration: 1200,
    once: true,
    easing: 'ease-out-cubic'
});

// 1. Loader y Escritura
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
            typeWriter(); // Iniciar escritura al terminar carga
        }, 1000);
    }, 2000);
});

// 2. Máquina de Escribir
const text = "Para el amor de mi vida...";
const titleElement = document.querySelector('.typewriter');
let i = 0;
titleElement.innerHTML = ''; // Limpiar

function typeWriter() {
    if (i < text.length) {
        titleElement.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100); 
    }
}

// 3. CORAZONES MEJORADOS (Aquí está el cambio)
function createHearts() {
    const container = document.querySelector('.bg-hearts');
    // Lista de emojis para variar
    const emojis = ['❤️', '💖', '💕', '💗', '✨', '🥰']; 
    const heartCount = 28; // Cantidad de elementos flotando

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        
        // Elegir emoji al azar
        heart.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        
        // Posición horizontal aleatoria (0 a 100%)
        heart.style.left = Math.random() * 100 + 'vw';
        
        // Velocidad aleatoria (entre 10s y 20s)
        const duration = Math.random() * 10 + 10;
        heart.style.animationDuration = duration + 's';
        
        // Retraso aleatorio para que no suban todos a la vez
        heart.style.animationDelay = Math.random() * 6 + 's';
        
        // Tamaño aleatorio (entre 14px y 36px)
        const size = Math.random() * 22 + 14;
        heart.style.fontSize = size + 'px';

        // Opacidad y deriva horizontal sutil
        heart.style.opacity = (Math.random() * 0.35 + 0.15).toFixed(2);
        heart.style.transform = 'translateX(' + (Math.random() * 40 - 20).toFixed(0) + 'px)';
        
        container.appendChild(heart);
    }
}

createHearts();

// 4. Revelados suaves al hacer scroll (mobile friendly)
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTargets = document.querySelectorAll('.content, .collage-section, .final-msg');

if (!prefersReducedMotion && revealTargets.length) {
    revealTargets.forEach((el) => el.classList.add('reveal'));

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.2, rootMargin: '0px 0px -10% 0px' }
    );

    revealTargets.forEach((el) => observer.observe(el));
}

// 5. Música
function toggleMusic() {
    const audio = document.getElementById('music');
    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
}
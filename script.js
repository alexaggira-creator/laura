document.addEventListener('DOMContentLoaded', () => {
    const introOverlay = document.getElementById('intro-overlay');
    const introVideo = document.getElementById('intro-video');
    const mainContent = document.getElementById('main-content');
    const startBtn = document.getElementById('start-btn');
    const musicBtn = document.getElementById('music-toggle');
    const bgMusic = document.getElementById('bg-music');
    
    // Configuración de Scroll Reveal (Intersección Avanzada)
    const initScrollReveal = () => {
        const reveals = document.querySelectorAll('.reveal');
        
        const observerOptions = {
            threshold: 0.15,
            rootMargin: "0px 0px -40px 0px"
        };

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Delay opcional por data-attribute
                    const delay = entry.target.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        entry.target.classList.add('active');
                    }, delay * 200);
                    revealObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        reveals.forEach(reveal => revealObserver.observe(reveal));
    };

    // Manejo del Inicio de la Invitación
    startBtn.addEventListener('click', () => {
        // Efecto de salida suave
        introOverlay.style.opacity = '0';
        introOverlay.style.pointerEvents = 'none';
        
        setTimeout(() => {
            introOverlay.classList.add('hidden');
            mainContent.classList.remove('hidden');
            
            // Reproducir video del Hero
            if (introVideo) {
                introVideo.currentTime = 0;
                introVideo.play().catch(error => {
                    console.log("Autoplay bloqueado o error de video:", error);
                });
            }
            
            // Iniciar música
            if (bgMusic) {
                bgMusic.play().catch(e => console.log("Error al reproducir música:", e));
                musicBtn.classList.add('playing');
            }
            
            // Inicializar animaciones de scroll
            initScrollReveal();
            
            // Reset de scroll
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }, 1000);
    });

    // Control de Música
    if (musicBtn && bgMusic) {
        musicBtn.addEventListener('click', () => {
            if (bgMusic.paused) {
                bgMusic.play();
                musicBtn.classList.add('playing');
            } else {
                bgMusic.pause();
                musicBtn.classList.remove('playing');
            }
        });
    }

    // Lógica de Cuenta Regresiva (Target: 30 de Mayo de 2026)
    const targetDate = new Date('May 30, 2026 15:30:00').getTime();

    const updateTimer = () => {
        const now = new Date().getTime();
        const difference = targetDate - now;

        const d = document.getElementById('days');
        const h = document.getElementById('hours');
        const m = document.getElementById('minutes');
        const s = document.getElementById('seconds');

        if (difference > 0) {
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            if (d) d.innerText = days.toString().padStart(2, '0');
            if (h) h.innerText = hours.toString().padStart(2, '0');
            if (m) m.innerText = minutes.toString().padStart(2, '0');
            if (s) s.innerText = seconds.toString().padStart(2, '0');
        } else {
            const timerSection = document.querySelector('.countdown-section');
            if (timerSection) {
                timerSection.innerHTML = "<h3>¡La magia ha comenzado! ✨</h3>";
            }
        }
    };

    // Actualizar cada segundo
    setInterval(updateTimer, 1000);
    updateTimer();

    // Efecto Parallax Suave para el Hero (Opcional para Desktop)
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        if (introVideo && scrolled < window.innerHeight) {
            introVideo.style.transform = `translateY(${scrolled * 0.4}px)`;
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {



    // 2. Lógica del Dark Mode
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const body = document.body;

    // Revisar preferencia guardada
    if (localStorage.getItem('dark-mode') === 'enabled') {
        body.classList.add('dark-mode');
        darkModeToggle.innerText = '☀️';
    }

    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('dark-mode', 'enabled');
            darkModeToggle.innerText = '☀️'; // Icono sol
        } else {
            localStorage.setItem('dark-mode', 'disabled');
            darkModeToggle.innerText = '🌙'; // Icono luna
        }
    });

    // 3. Partículas al hacer clic (Granos de café saltarines)
    document.addEventListener('click', (e) => {
        // No emitir partículas si damos clic en el botón de modo oscuro
        if(e.target.id === 'dark-mode-toggle') return;

        // Crear 2 a 4 partículas
        const numParticles = Math.floor(Math.random() * 3) + 2; 
        for (let i = 0; i < numParticles; i++) {
            createParticle(e.clientX, e.clientY);
        }
    });

    function createParticle(x, y) {
        const particle = document.createElement('div');
        particle.classList.add('coffee-bean-particle');
        
        // Desfase inicial leve
        const offsetX = (Math.random() - 0.5) * 20;
        const offsetY = (Math.random() - 0.5) * 20;
        
        particle.style.left = `${x + offsetX}px`;
        particle.style.top = `${y + offsetY}px`;

        document.body.appendChild(particle);

        // Remover del DOM al finalizar (800ms según la animación fallAndFade)
        setTimeout(() => {
            particle.remove();
        }, 800);
    }

    // 4. Lógica de Texto Expandible (Opción 2)
    const readMoreBtn = document.getElementById('read-more-btn');
    const introContainer = document.getElementById('intro-container');
    
    if (readMoreBtn && introContainer) {
        readMoreBtn.addEventListener('click', () => {
            introContainer.classList.toggle('expanded');
            if (introContainer.classList.contains('expanded')) {
                readMoreBtn.innerText = 'Mostrar menos';
            } else {
                readMoreBtn.innerText = 'Leer historia completa...';
            }
        });
    }

    // 5. Animaciones de Scroll (Opción 1)
    const fadeElements = document.querySelectorAll('.fade-in-up');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // El elemento debe ser visible al 15% para animarse
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => {
        scrollObserver.observe(el);
    });

});

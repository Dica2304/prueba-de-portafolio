// Data
const projects = [
    {
        id: '1',
        title: 'Capítulo I: Metamorfosis Digital',
        category: 'Animación',
        description: 'Episodio piloto de una serie animada experimental que explora la transformación de personajes en mundos cyberpunk.',
        tools: ['After Effects', 'Animate', 'Diseño Digital', 'Storytelling Futurista'],
    },
    {
        id: '2',
        title: 'Episodio I: Retratos Holográficos',
        category: 'Fotografía',
        description: 'Primera temporada de una serie fotográfica conceptual que captura la esencia humana a través de iluminación neon.',
        tools: ['Lightroom', 'Photoshop', 'Fotografía Cyberpunk', 'Iluminación Neon'],
    },
    {
        id: '2b',
        title: 'Episodio II: Sombras Digitales',
        category: 'Fotografía',
        description: 'Exploración de la dualidad entre lo físico y lo digital mediante retratos con efectos de glitch y distorsión temporal.',
        tools: ['Photoshop', 'Lightroom', 'Efectos Digitales', 'Compositing'],
    },
    {
        id: '2c',
        title: 'Episodio III: Espectros Neon',
        category: 'Fotografía',
        description: 'Serie de fotografías conceptuales que capturan la esencia de la luz neon reflejada en superficies futuristas.',
        tools: ['Canon EOS', 'Lightroom', 'Photoshop', 'Color Grading Avanzado'],
    },
    {
        id: '2d',
        title: 'Episodio IV: Geometría Temporal',
        category: 'Fotografía',
        description: 'Composiciones fotográficas que juegan con perspectivas geométricas y la percepción del tiempo en espacios urbanos.',
        tools: ['Fotografía Arquitectónica', 'Lightroom', 'Photoshop', 'Retoque Digital'],
    },
    {
        id: '2e',
        title: 'Episodio V: Reflejos del Futuro',
        category: 'Fotografía',
        description: 'Estudio visual de reflejos y transparencias que crean narrativas de mundos paralelos y realidades alternas.',
        tools: ['Iluminación Studio', 'Photoshop', 'Lightroom', 'Fotografía Experimental'],
    },
    {
        id: '3',
        title: 'Temporada Web: Interfaces Futuristas',
        category: 'Programación',
        description: 'Colección de proyectos web que narran historias a través de interfaces holográficas interactivas.',
        tools: ['React', 'TypeScript', 'CSS Animations', 'UI/UX Futurista'],
    },
    {
        id: '4',
        title: 'Largometraje: Ondas Temporales',
        category: 'Audiovisuales',
        description: 'Producción audiovisual experimental que combina narrativa no lineal con técnicas cinematográficas cyberpunk.',
        tools: ['Premiere Pro', 'Audition', 'Color Grading', 'Cinematografía Digital'],
    },
    {
        id: '5',
        title: 'Serie de Pósters: Capítulos Holográficos',
        category: 'Posters',
        description: 'Colección de pósters cinematográficos cyberpunk que funcionan como portadas de episodios.',
        tools: ['Illustrator', 'Photoshop', 'Tipografía Futurista', 'Diseño Cyberpunk'],
    },
    {
        id: '5b',
        title: 'Póster II: Códigos Visuales',
        category: 'Posters',
        description: 'Serie de diseños que combinan código binario con elementos visuales abstractos en estética Y2K.',
        tools: ['Illustrator', 'Photoshop', 'Tipografía Experimental', 'Efectos Digitales'],
    },
    {
        id: '5c',
        title: 'Póster III: Dimensiones Paralelas',
        category: 'Posters',
        description: 'Composiciones de múltiples capas que representan realidades alternas y dimensiones temporales.',
        tools: ['Photoshop', 'Illustrator', 'Diseño Gráfico', 'Compositing 3D'],
    },
    {
        id: '5d',
        title: 'Póster IV: Ecos del Tiempo',
        category: 'Posters',
        description: 'Diseños que juegan con la tipografía distorsionada y efectos de eco para crear sensación de movimiento temporal.',
        tools: ['Illustrator', 'After Effects', 'Tipografía Cinética', 'Diseño Experimental'],
    },
    {
        id: '5e',
        title: 'Póster V: Sinfonía Digital',
        category: 'Posters',
        description: 'Pósters que visualizan conceptos musicales a través de formas geométricas y paletas de colores neon.',
        tools: ['Illustrator', 'Photoshop', 'Diseño Vectorial', 'Color Theory'],
    },
    {
        id: '6',
        title: 'Temporada de Edición: Metamorfosis Holográficas',
        category: 'Edición',
        description: 'Serie de transformaciones fotográficas que narran historias de metamorfosis digital cyberpunk.',
        tools: ['Photoshop', 'Lightroom', 'Compositing Digital', 'Retoque Futurista'],
    },
    {
        id: '6b',
        title: 'Edición II: Fragmentos de Realidad',
        category: 'Edición',
        description: 'Composiciones editadas que descomponen y recomponen imágenes para crear nuevas narrativas visuales.',
        tools: ['Photoshop', 'Lightroom', 'Compositing Avanzado', 'Retoque Artístico'],
    },
    {
        id: '6c',
        title: 'Edición III: Capas Temporales',
        category: 'Edición',
        description: 'Trabajos de edición que superponen múltiples temporalidades en una sola imagen para crear profundidad narrativa.',
        tools: ['Photoshop', 'Affinity Photo', 'Blending Modes', 'Retoque Digital'],
    },
    {
        id: '6d',
        title: 'Edición IV: Síntesis Visual',
        category: 'Edición',
        description: 'Ediciones que fusionan fotografía con elementos gráficos para crear mundos visuales híbridos.',
        tools: ['Photoshop', 'Illustrator', 'Compositing', 'Diseño Gráfico'],
    },
    {
        id: '6e',
        title: 'Edición V: Mutaciones Digitales',
        category: 'Edición',
        description: 'Series de ediciones que transforman imágenes cotidianas en narrativas futuristas mediante técnicas avanzadas.',
        tools: ['Photoshop', 'Lightroom', 'Color Grading', 'Retoque Profesional'],
    },
];

const skills = [
    { name: 'Adobe Premiere Pro', level: 95, icon: '🎬' },
    { name: 'Adobe Photoshop', level: 98, icon: '📷' },
    { name: 'Adobe Illustrator', level: 90, icon: '⚡' },
    { name: 'Adobe Lightroom', level: 92, icon: '📷' },
    { name: 'Adobe InDesign', level: 85, icon: '🏆' },
    { name: 'Adobe Audition', level: 88, icon: '⚡' },
    { name: 'Adobe Animate', level: 87, icon: '▶' },
    { name: 'Visual Studio Code', level: 93, icon: '💻' },
];

// State
let currentIndex = 0;
let selectedCategory = 'Todos';
let filteredProjects = projects;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initCarousel();
    initSkills();
    initEventListeners();
});

// Carousel Functions
function initCarousel() {
    updateFilteredProjects();
    renderCarousel();
    renderDots();
}

function updateFilteredProjects() {
    if (selectedCategory === 'Todos') {
        filteredProjects = projects;
    } else {
        filteredProjects = projects.filter(p => p.category === selectedCategory);
    }
    currentIndex = 0;
}

function renderCarousel() {
    const content = document.getElementById('carouselContent');
    const project = filteredProjects[currentIndex];
    
    if (!project) return;

    content.innerHTML = `
        <div class="carousel-slide active">
            <div class="slide-header">
                <span class="slide-counter">EPISODIO ${currentIndex + 1} / ${filteredProjects.length}</span>
                <span class="slide-category">${project.category}</span>
            </div>
            
            <h3 class="slide-title">${project.title}</h3>
            
            <p class="slide-description">${project.description}</p>
            
            <div class="slide-tools">
                ${project.tools.map(tool => `<span class="tool-tag">${tool}</span>`).join('')}
            </div>
            
            <div class="slide-transmitting">
                <div class="transmitting-bar"></div>
                <div class="transmitting-text">▬ TRANSMITIENDO</div>
            </div>
        </div>
    `;
}

function renderDots() {
    const dotsContainer = document.getElementById('carouselDots');
    dotsContainer.innerHTML = '';
    
    for (let i = 0; i < filteredProjects.length; i++) {
        const dot = document.createElement('div');
        dot.className = `dot ${i === currentIndex ? 'active' : ''}`;
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % filteredProjects.length;
    renderCarousel();
    renderDots();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + filteredProjects.length) % filteredProjects.length;
    renderCarousel();
    renderDots();
}

function goToSlide(index) {
    currentIndex = index;
    renderCarousel();
    renderDots();
}

// Skills Functions
function initSkills() {
    const grid = document.getElementById('skillsGrid');
    grid.innerHTML = skills.map(skill => `
        <div class="skill-item">
            <div class="skill-icon">${skill.icon}</div>
            <div class="skill-content">
                <div class="skill-name">
                    <span>${skill.name}</span>
                    <span class="skill-level">${skill.level}%</span>
                </div>
                <div class="skill-bar">
                    <div class="skill-progress" style="width: ${skill.level}%"></div>
                </div>
            </div>
        </div>
    `).join('');
}

// Event Listeners
function initEventListeners() {
    // Carousel buttons
    document.getElementById('nextBtn').addEventListener('click', nextSlide);
    document.getElementById('prevBtn').addEventListener('click', prevSlide);
    
    // Category filter
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            selectedCategory = e.target.dataset.category;
            updateFilteredProjects();
            renderCarousel();
            renderDots();
        });
    });
    
    // Menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // Close menu on link click
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
    
    // Contact form
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('¡Mensaje enviado! Te contactaremos pronto.');
        e.target.reset();
    });
}

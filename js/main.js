// Data akan diambil dari file JSON
let contentData = {};

// Load content from JSON
async function loadContent() {
    try {
        const response = await fetch('data/content.json');
        contentData = await response.json();
        renderContent();
    } catch (error) {
        console.error('Error loading content:', error);
    }
}

// Render all content
function renderContent() {
    renderHero();
    renderAbout();
    renderSkills();
    renderExperience();
    renderProjects();
    renderContact();
    renderSocial();
}

// Render hero section
function renderHero() {
    document.getElementById('hero-title').innerHTML = `Halo, Saya <span class="highlight">${contentData.profile.name}</span>`;
    document.getElementById('hero-subtitle').textContent = contentData.profile.title;
    
    const heroSchool = document.getElementById('hero-school');
    if (heroSchool) {
        heroSchool.textContent = `${contentData.profile.school} | ${contentData.profile.class}`;
    }
}

// Render about section
function renderAbout() {
    document.getElementById('about-text').innerHTML = `
        <p>${contentData.profile.about}</p>
    `;
    
    const aboutInfo = document.getElementById('about-info');
    aboutInfo.innerHTML = `
        <div class="info-card">
            <div class="info-item">
                <i class="fas fa-user"></i>
                <div>
                    <strong>Nama Lengkap</strong>
                    <span>${contentData.profile.name}</span>
                </div>
            </div>
            <div class="info-item">
                <i class="fas fa-calendar"></i>
                <div>
                    <strong>Tempat, Tanggal Lahir</strong>
                    <span>${contentData.profile.birthPlace}, ${contentData.profile.birthDate}</span>
                </div>
            </div>
            <div class="info-item">
                <i class="fas fa-map-marker-alt"></i>
                <div>
                    <strong>Alamat</strong>
                    <span>${contentData.profile.address}</span>
                </div>
            </div>
            <div class="info-item">
                <i class="fas fa-graduation-cap"></i>
                <div>
                    <strong>Sekolah</strong>
                    <span>${contentData.profile.school} - ${contentData.profile.class}</span>
                </div>
            </div>
        </div>
    `;

    // Render hobbies
    const hobbiesGrid = document.getElementById('hobbies-grid');
    hobbiesGrid.innerHTML = contentData.profile.hobbies.map(hobby => `
        <div class="hobby-card">
            ${hobby === 'Menyanyi' ? '<i class="fas fa-microphone-alt"></i>' : 
              hobby === 'Berenang' ? '<i class="fas fa-swimmer"></i>' : 
              '<i class="fas fa-hands-helping"></i>'}
            <span>${hobby}</span>
        </div>
    `).join('');
}

// Render skills section
function renderSkills() {
    const skillsGrid = document.getElementById('skills-grid');
    skillsGrid.innerHTML = contentData.skills.map(skill => `
        <div class="skill-card">
            <i class="${skill.icon}"></i>
            <h3>${skill.name}</h3>
            <p class="skill-desc">${skill.description}</p>
            <div class="skill-level">
                <div class="progress-bar">
                    <div class="progress" style="width: ${skill.level}%"></div>
                </div>
                <span class="skill-percent">${skill.level}%</span>
            </div>
        </div>
    `).join('');
}

// Render experience section
function renderExperience() {
    const timeline = document.getElementById('timeline');
    if (!timeline) return;
    
    timeline.innerHTML = contentData.experiences.map(exp => `
        <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <div class="timeline-header">
                    <h3>${exp.title}</h3>
                    <span class="timeline-year">${exp.year}</span>
                </div>
                <p class="timeline-role">${exp.role}</p>
                <p class="timeline-desc">${exp.description}</p>
            </div>
        </div>
    `).join('');
}

// Render projects section
function renderProjects() {
    const projectsGrid = document.getElementById('projects-grid');
    projectsGrid.innerHTML = contentData.projects.map(project => `
        <div class="project-card">
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}" onerror="this.src='https://via.placeholder.com/400x200?text=Project+Image'">
            </div>
            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-features">
                    ${project.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
                </div>
                <div class="project-tech">
                    ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.liveLink}" target="_blank" class="project-link"><i class="fas fa-external-link-alt"></i> Live Demo</a>
                    <a href="${project.githubLink}" target="_blank" class="project-link"><i class="fab fa-github"></i> GitHub</a>
                </div>
            </div>
        </div>
    `).join('');
}

// Render contact section
function renderContact() {
    const contactInfo = document.getElementById('contact-info');
    contactInfo.innerHTML = `
        <div class="contact-item">
            <i class="fas fa-envelope"></i>
            <div>
                <strong>Email</strong>
                <span>${contentData.contact.email}</span>
            </div>
        </div>
        <div class="contact-item">
            <i class="fas fa-phone"></i>
            <div>
                <strong>Telepon</strong>
                <span>${contentData.contact.phone}</span>
            </div>
        </div>
        <div class="contact-item">
            <i class="fas fa-map-marker-alt"></i>
            <div>
                <strong>Alamat</strong>
                <span>${contentData.contact.address}</span>
            </div>
        </div>
        <div class="contact-item">
            <i class="fab fa-instagram"></i>
            <div>
                <strong>Instagram</strong>
                <span>${contentData.contact.instagram}</span>
            </div>
        </div>
        <div class="contact-item">
            <i class="fab fa-github"></i>
            <div>
                <strong>GitHub</strong>
                <span>${contentData.contact.github}</span>
            </div>
        </div>
    `;
}

// Render social links
function renderSocial() {
    const socialLinks = document.getElementById('social-links');
    socialLinks.innerHTML = contentData.social.map(social => `
        <a href="${social.url}" target="_blank" title="${social.name}">
            <i class="${social.icon}"></i>
        </a>
    `).join('');
}

// Mobile menu toggle
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Smooth scroll
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Navbar background change on scroll
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'white';
            navbar.style.backdropFilter = 'none';
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }
    });
}

// Contact form submission
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Terima kasih Vivian! Pesan Anda telah terkirim.');
            form.reset();
        });
    }
}

// Initialize all functions
document.addEventListener('DOMContentLoaded', () => {
    loadContent();
    initMobileMenu();
    initSmoothScroll();
    initNavbarScroll();
    initContactForm();
});
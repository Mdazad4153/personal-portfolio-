import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";
import { firebaseConfig } from './lib/firebase-config.js';

// --- ELEMENT SELECTORS ---
const loader = document.getElementById('loader');
const portfolioContent = document.getElementById('portfolio-content');
const homeSection = document.getElementById('home');
const aboutSection = document.getElementById('about');
const skillsSection = document.getElementById('skills');
const projectsSection = document.getElementById('projects');
const timelineSection = document.getElementById('timeline');
const contactSection = document.getElementById('contact');

// --- FIREBASE INITIALIZATION ---
try {
    const app = initializeApp(firebaseConfig);
    const db = getDatabase(app);
    const portfolioRef = ref(db, 'portfolio');

    onValue(portfolioRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
            renderPortfolio(data);
            loader.classList.add('hidden');
            portfolioContent.classList.remove('hidden');
        } else {
            loader.innerHTML = '<p>Could not load portfolio data. Please try again later.</p>';
        }
    }, (error) => {
        console.error("Firebase read failed: ", error);
        loader.innerHTML = `<p>Error: ${error.message}</p>`;
    });
} catch (error) {
    console.error("Firebase initialization failed: ", error);
    loader.innerHTML = `<p>Could not connect to the database. Please check your connection.</p>`;
}

// --- RENDER FUNCTIONS ---
function renderPortfolio(data) {
    document.title = `${data.home.name} | Portfolio`;
    renderHome(data.home);
    renderAbout(data.about);
    renderSkills(data.skills);
    renderProjects(data.projects);
    renderTimeline(data.timeline);
    renderContact(data.contact, data.home.name);
}

function renderHome(home) {
    homeSection.innerHTML = `
        <h1>${home.name}</h1>
        <p class="title">${home.title}</p>
        <p class="subtitle">${home.subtitle}</p>
        <a href="${home.resumeUrl}" class="resume-btn" target="_blank" rel="noopener noreferrer">View Resume</a>
    `;
}

function renderAbout(about) {
    const infoCards = about.info.map(item => `
        <div class="about-info-item">
            <h4 class="info-title">${item.title}</h4>
            <p class="info-text">${item.text}</p>
        </div>
    `).join('');

    aboutSection.innerHTML = `
        <h2 class="section-title">About Me</h2>
        <div class="about-content">
            <img src="${about.imageUrl}" alt="Profile Picture" class="about-image">
            <div class="about-text">
                <p class="description">${about.description}</p>
                <div class="about-info-grid">${infoCards}</div>
            </div>
        </div>
    `;
}

function renderSkills(skills) {
    const skillCategories = skills.map(category => `
        <div class="skill-category">
            <h3>${category.name}</h3>
            <ul class="skills-list">
                ${category.skills.map(skill => `<li class="skill-item ${skill.isLearning ? 'learning' : ''}">${skill.name}</li>`).join('')}
            </ul>
        </div>
    `).join('');

    skillsSection.innerHTML = `
        <h2 class="section-title">Skills</h2>
        <div class="skills-grid">${skillCategories}</div>
    `;
}

function renderProjects(projects) {
    const projectCards = (projects || []).map(project => `
        <div class="project-card">
            <img src="${project.imageUrl}" alt="${project.title}" class="project-image">
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tags">
                    ${(project.tags || []).map(tag => `<span class="project-tag">${tag}</span>`).join('')}
                </div>
                <div class="project-links">
                    ${project.demoUrl && project.demoUrl !== '#' ? `<a href="${project.demoUrl}" class="project-link" target="_blank" rel="noopener noreferrer">Live Demo</a>` : ''}
                    ${project.repoUrl && project.repoUrl !== '#' ? `<a href="${project.repoUrl}" class="project-link" target="_blank" rel="noopener noreferrer">GitHub Repo</a>` : ''}
                </div>
            </div>
        </div>
    `).join('');

    projectsSection.innerHTML = `
        <h2 class="section-title">Projects</h2>
        <div class="projects-grid">${projectCards}</div>
    `;
}

function renderTimeline(timeline) {
    const sortedTimeline = [...(timeline || [])].sort((a, b) => parseInt(b.year) - parseInt(a.year));
    const timelineItems = sortedTimeline.map((event, index) => `
        <div class="timeline-item ${index % 2 === 0 ? 'left' : 'right'}">
            <div class="timeline-content">
                <p class="timeline-year">${event.year}</p>
                <h3 class="timeline-title">${event.title}</h3>
                <p class="timeline-description">${event.description}</p>
            </div>
        </div>
    `).join('');

    timelineSection.innerHTML = `
        <h2 class="section-title">My Journey</h2>
        <div class="timeline-container">${timelineItems}</div>
    `;
}

function renderContact(contact, name) {
    const socialLinks = (contact.socials || []).map(social => `
        <li>
            <a href="${social.url}" target="_blank" rel="noopener noreferrer" title="${social.name}">${social.name}</a>
        </li>
    `).join('');

    contactSection.innerHTML = `
        <div class="container">
            <h2>Get In Touch</h2>
            <a href="mailto:${contact.email}" class="email-link">${contact.email}</a>
            <ul class="social-links">
                ${socialLinks}
            </ul>
            <p class="copyright">&copy; ${new Date().getFullYear()} ${name}. All rights reserved.</p>
        </div>
    `;
}
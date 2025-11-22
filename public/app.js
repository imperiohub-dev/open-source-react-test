// ===== Configuration =====
const GITHUB_REPO = 'rcygm/open-source-react-test';
const GITHUB_API = `https://api.github.com/repos/${GITHUB_REPO}/contents/candidates`;

// ===== State =====
let allProjects = [];
let filteredProjects = [];
let currentFilter = 'all';
let currentSearch = '';

// ===== DOM Elements =====
const elements = {
    projectsGrid: document.getElementById('projectsGrid'),
    emptyState: document.getElementById('emptyState'),
    noResults: document.getElementById('noResults'),
    searchInput: document.getElementById('searchInput'),
    filterChips: document.getElementById('filterChips'),
    totalProjects: document.getElementById('totalProjects'),
    totalCandidates: document.getElementById('totalCandidates')
};

// ===== Main Initialization =====
async function init() {
    showLoading();
    try {
        await loadProjects();
        updateStats();
        renderProjects();
        setupEventListeners();
    } catch (error) {
        console.error('Error initializing app:', error);
        showError();
    }
}

// ===== Load Projects from GitHub API =====
async function loadProjects() {
    try {
        const response = await fetch(GITHUB_API);

        if (!response.ok) {
            throw new Error('Failed to fetch projects');
        }

        const folders = await response.json();

        // Filter only directories (candidates)
        const candidateFolders = folders.filter(item => item.type === 'dir');

        if (candidateFolders.length === 0) {
            allProjects = [];
            filteredProjects = [];
            return;
        }

        // Fetch README for each candidate
        allProjects = await Promise.all(
            candidateFolders.map(folder => fetchProjectData(folder))
        );

        // Remove projects that failed to load
        allProjects = allProjects.filter(project => project !== null);
        filteredProjects = [...allProjects];

        // Extract unique technologies
        extractTechnologies();

    } catch (error) {
        console.error('Error loading projects:', error);
        allProjects = [];
        filteredProjects = [];
    }
}

// ===== Fetch Individual Project Data =====
async function fetchProjectData(folder) {
    try {
        const readmeUrl = `https://api.github.com/repos/${GITHUB_REPO}/contents/candidates/${folder.name}/README.md`;
        const packageUrl = `https://api.github.com/repos/${GITHUB_REPO}/contents/candidates/${folder.name}/package.json`;

        // Fetch README
        let description = 'Sin descripción disponible';
        let projectName = folder.name;
        let demoUrl = null;

        try {
            const readmeResponse = await fetch(readmeUrl);
            if (readmeResponse.ok) {
                const readmeData = await readmeResponse.json();
                const readmeContent = atob(readmeData.content);

                // Extract project name from first heading
                const titleMatch = readmeContent.match(/^#\s+(.+)$/m);
                if (titleMatch) {
                    projectName = titleMatch[1].replace(/[#🎯🌟💡🚀📱🎨⚡]/g, '').trim();
                }

                // Extract description
                const descMatch = readmeContent.match(/##?\s*(?:📝\s*)?(?:Descripción|Description)\s*\n(.+)/i);
                if (descMatch) {
                    description = descMatch[1].trim();
                } else {
                    // Get first paragraph
                    const paragraphs = readmeContent.split('\n\n');
                    const firstParagraph = paragraphs.find(p => p.length > 20 && !p.startsWith('#'));
                    if (firstParagraph) {
                        description = firstParagraph.trim().substring(0, 150) + '...';
                    }
                }

                // Extract demo URL
                const demoMatch = readmeContent.match(/(?:Demo|Deploy|Live|URL).*?https?:\/\/[^\s)]+/i);
                if (demoMatch) {
                    demoUrl = demoMatch[0].match(/https?:\/\/[^\s)]+/)[0];
                }
            }
        } catch (error) {
            console.warn(`Could not fetch README for ${folder.name}:`, error);
        }

        // Fetch technologies from package.json
        let technologies = ['React', 'Vite'];
        try {
            const packageResponse = await fetch(packageUrl);
            if (packageResponse.ok) {
                const packageData = await packageResponse.json();
                const packageContent = JSON.parse(atob(packageData.content));
                technologies = extractTechFromPackageJson(packageContent);
            }
        } catch (error) {
            console.warn(`Could not fetch package.json for ${folder.name}:`, error);
        }

        return {
            name: projectName,
            author: folder.name,
            description,
            technologies,
            demoUrl,
            codeUrl: `https://github.com/${GITHUB_REPO}/tree/main/candidates/${folder.name}`,
            folderName: folder.name
        };

    } catch (error) {
        console.error(`Error fetching data for ${folder.name}:`, error);
        return null;
    }
}

// ===== Extract Technologies from package.json =====
function extractTechFromPackageJson(packageJson) {
    const technologies = new Set();
    const allDeps = {
        ...packageJson.dependencies,
        ...packageJson.devDependencies
    };

    // Map common packages to technology names
    const techMap = {
        'react': 'React',
        'react-dom': 'React',
        'vite': 'Vite',
        'typescript': 'TypeScript',
        'sass': 'SASS',
        'tailwindcss': 'Tailwind',
        'react-router-dom': 'React Router',
        'zustand': 'Zustand',
        'redux': 'Redux',
        'axios': 'Axios',
        'react-query': 'React Query',
        '@tanstack/react-query': 'React Query',
        'framer-motion': 'Framer Motion',
        'styled-components': 'Styled Components',
        'emotion': 'Emotion',
        'vitest': 'Vitest',
        'jest': 'Jest',
        '@testing-library/react': 'Testing Library'
    };

    Object.keys(allDeps).forEach(dep => {
        if (techMap[dep]) {
            technologies.add(techMap[dep]);
        }
    });

    return Array.from(technologies);
}

// ===== Extract Unique Technologies for Filters =====
function extractTechnologies() {
    const techSet = new Set();
    allProjects.forEach(project => {
        project.technologies.forEach(tech => techSet.add(tech));
    });

    renderFilterChips(Array.from(techSet).sort());
}

// ===== Render Filter Chips =====
function renderFilterChips(technologies) {
    const allButton = `<button class="chip active" data-filter="all">Todos</button>`;
    const techButtons = technologies.map(tech =>
        `<button class="chip" data-filter="${tech}">${tech}</button>`
    ).join('');

    elements.filterChips.innerHTML = allButton + techButtons;

    // Add event listeners
    elements.filterChips.querySelectorAll('.chip').forEach(chip => {
        chip.addEventListener('click', () => {
            handleFilterChange(chip.dataset.filter);
        });
    });
}

// ===== Handle Filter Change =====
function handleFilterChange(filter) {
    currentFilter = filter;

    // Update active chip
    elements.filterChips.querySelectorAll('.chip').forEach(chip => {
        chip.classList.toggle('active', chip.dataset.filter === filter);
    });

    applyFilters();
}

// ===== Handle Search =====
function handleSearch(query) {
    currentSearch = query.toLowerCase();
    applyFilters();
}

// ===== Apply Filters and Search =====
function applyFilters() {
    filteredProjects = allProjects.filter(project => {
        // Filter by technology
        const matchesFilter = currentFilter === 'all' ||
            project.technologies.includes(currentFilter);

        // Filter by search query
        const matchesSearch = currentSearch === '' ||
            project.name.toLowerCase().includes(currentSearch) ||
            project.author.toLowerCase().includes(currentSearch) ||
            project.description.toLowerCase().includes(currentSearch) ||
            project.technologies.some(tech => tech.toLowerCase().includes(currentSearch));

        return matchesFilter && matchesSearch;
    });

    renderProjects();
}

// ===== Render Projects =====
function renderProjects() {
    hideLoading();

    if (allProjects.length === 0) {
        showEmptyState();
        return;
    }

    if (filteredProjects.length === 0) {
        showNoResults();
        return;
    }

    hideEmptyState();
    hideNoResults();

    const projectsHTML = filteredProjects.map(project => createProjectCard(project)).join('');
    elements.projectsGrid.innerHTML = projectsHTML;
}

// ===== Create Project Card HTML =====
function createProjectCard(project) {
    const techTags = project.technologies
        .map(tech => `<span class="tech-tag">${tech}</span>`)
        .join('');

    const demoButton = project.demoUrl
        ? `<a href="${project.demoUrl}" class="project-link link-demo" target="_blank" rel="noopener">🚀 Ver Demo</a>`
        : '';

    return `
        <article class="project-card">
            <div class="project-header">
                <h3 class="project-title">${escapeHtml(project.name)}</h3>
                <p class="project-author">
                    <span>👤</span>
                    <span>${escapeHtml(project.author)}</span>
                </p>
            </div>
            <div class="project-body">
                <p class="project-description">${escapeHtml(project.description)}</p>
                <div class="project-tech">
                    ${techTags}
                </div>
            </div>
            <div class="project-footer">
                ${demoButton}
                <a href="${project.codeUrl}" class="project-link link-code" target="_blank" rel="noopener">
                    💻 Ver Código
                </a>
            </div>
        </article>
    `;
}

// ===== Update Stats =====
function updateStats() {
    elements.totalProjects.textContent = allProjects.length;
    elements.totalCandidates.textContent = allProjects.length;
}

// ===== UI State Management =====
function showLoading() {
    elements.projectsGrid.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Cargando proyectos...</p>
        </div>
    `;
}

function hideLoading() {
    const loading = elements.projectsGrid.querySelector('.loading');
    if (loading) loading.remove();
}

function showEmptyState() {
    elements.emptyState.style.display = 'block';
    elements.noResults.style.display = 'none';
    elements.projectsGrid.style.display = 'none';
}

function hideEmptyState() {
    elements.emptyState.style.display = 'none';
    elements.projectsGrid.style.display = 'grid';
}

function showNoResults() {
    elements.noResults.style.display = 'block';
    elements.projectsGrid.style.display = 'none';
}

function hideNoResults() {
    elements.noResults.style.display = 'none';
    elements.projectsGrid.style.display = 'grid';
}

function showError() {
    elements.projectsGrid.innerHTML = `
        <div class="empty-state">
            <div class="empty-icon">⚠️</div>
            <h3>Error al cargar proyectos</h3>
            <p>Por favor, intenta recargar la página.</p>
        </div>
    `;
}

// ===== Setup Event Listeners =====
function setupEventListeners() {
    // Search input with debounce
    let searchTimeout;
    elements.searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            handleSearch(e.target.value);
        }, 300);
    });
}

// ===== Utility Functions =====
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', init);

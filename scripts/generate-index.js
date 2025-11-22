#!/usr/bin/env node

/**
 * Script to scan candidates folder and generate a projects index
 * This can be used locally or in CI/CD to auto-generate the index
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Paths
const CANDIDATES_DIR = path.join(__dirname, '../candidates');
const OUTPUT_FILE = path.join(__dirname, '../public/projects-data.json');

// Colors for console output
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    red: '\x1b[31m',
};

function log(message, color = 'reset') {
    console.log(`${colors[color]}${message}${colors.reset}`);
}

// Main function
async function generateIndex() {
    log('\n🔍 Scanning candidates folder...', 'blue');

    // Check if candidates folder exists
    if (!fs.existsSync(CANDIDATES_DIR)) {
        log('⚠️  Candidates folder does not exist. Creating it...', 'yellow');
        fs.mkdirSync(CANDIDATES_DIR, { recursive: true });
        log('✅ Candidates folder created', 'green');

        // Create .gitkeep to preserve the folder in git
        fs.writeFileSync(path.join(CANDIDATES_DIR, '.gitkeep'), '');

        writeOutput([]);
        return;
    }

    // Get all folders in candidates directory
    const folders = fs.readdirSync(CANDIDATES_DIR, { withFileTypes: true })
        .filter(dirent => dirent.isDirectory())
        .map(dirent => dirent.name);

    if (folders.length === 0) {
        log('📭 No candidate projects found', 'yellow');
        writeOutput([]);
        return;
    }

    log(`\n📂 Found ${folders.length} candidate folder(s)`, 'blue');

    // Process each candidate folder
    const projects = [];

    for (const folderName of folders) {
        const folderPath = path.join(CANDIDATES_DIR, folderName);
        const project = await processCandidate(folderName, folderPath);

        if (project) {
            projects.push(project);
            log(`  ✅ ${folderName}`, 'green');
        } else {
            log(`  ⚠️  ${folderName} - Missing required files`, 'yellow');
        }
    }

    // Write output
    writeOutput(projects);

    log(`\n✨ Index generated successfully!`, 'green');
    log(`📊 Total projects: ${projects.length}`, 'blue');
}

// Process individual candidate folder
async function processCandidate(folderName, folderPath) {
    const readmePath = path.join(folderPath, 'README.md');
    const packagePath = path.join(folderPath, 'package.json');

    // Check for required files
    const hasReadme = fs.existsSync(readmePath);
    const hasPackage = fs.existsSync(packagePath);

    if (!hasReadme || !hasPackage) {
        return null;
    }

    // Read README
    const readmeContent = fs.readFileSync(readmePath, 'utf-8');

    // Extract project name from first heading
    let projectName = folderName;
    const titleMatch = readmeContent.match(/^#\s+(.+)$/m);
    if (titleMatch) {
        projectName = titleMatch[1].replace(/[#🎯🌟💡🚀📱🎨⚡]/g, '').trim();
    }

    // Extract description
    let description = 'Sin descripción disponible';
    const descMatch = readmeContent.match(/##?\s*(?:📝\s*)?(?:Descripción|Description)\s*\n(.+)/i);
    if (descMatch) {
        description = descMatch[1].trim();
    } else {
        // Get first paragraph
        const paragraphs = readmeContent.split('\n\n');
        const firstParagraph = paragraphs.find(p => p.length > 20 && !p.startsWith('#'));
        if (firstParagraph) {
            description = firstParagraph.trim().substring(0, 200);
        }
    }

    // Extract demo URL
    let demoUrl = null;
    const demoMatch = readmeContent.match(/(?:Demo|Deploy|Live|URL).*?https?:\/\/[^\s)]+/i);
    if (demoMatch) {
        demoUrl = demoMatch[0].match(/https?:\/\/[^\s)]+/)[0];
    }

    // Read package.json
    const packageContent = JSON.parse(fs.readFileSync(packagePath, 'utf-8'));
    const technologies = extractTechnologies(packageContent);

    return {
        name: projectName,
        author: folderName,
        description,
        technologies,
        demoUrl,
        codeUrl: `https://github.com/rcygm/open-source-react-test/tree/main/candidates/${folderName}`,
        folderName
    };
}

// Extract technologies from package.json
function extractTechnologies(packageJson) {
    const technologies = new Set();
    const allDeps = {
        ...packageJson.dependencies || {},
        ...packageJson.devDependencies || {}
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
        '@reduxjs/toolkit': 'Redux Toolkit',
        'axios': 'Axios',
        'react-query': 'React Query',
        '@tanstack/react-query': 'React Query',
        'framer-motion': 'Framer Motion',
        'styled-components': 'Styled Components',
        '@emotion/react': 'Emotion',
        'vitest': 'Vitest',
        'jest': 'Jest',
        '@testing-library/react': 'Testing Library',
        'eslint': 'ESLint',
        'prettier': 'Prettier'
    };

    Object.keys(allDeps).forEach(dep => {
        if (techMap[dep]) {
            technologies.add(techMap[dep]);
        }
    });

    // Always include React and Vite as defaults
    technologies.add('React');
    technologies.add('Vite');

    return Array.from(technologies).sort();
}

// Write output JSON file
function writeOutput(projects) {
    const output = {
        generated: new Date().toISOString(),
        count: projects.length,
        projects: projects.sort((a, b) => a.author.localeCompare(b.author))
    };

    fs.writeFileSync(OUTPUT_FILE, JSON.stringify(output, null, 2));
    log(`\n📝 Generated: ${OUTPUT_FILE}`, 'blue');
}

// Run the script
generateIndex().catch(error => {
    log(`\n❌ Error: ${error.message}`, 'red');
    console.error(error);
    process.exit(1);
});

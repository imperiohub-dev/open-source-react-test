#!/usr/bin/env node

/**
 * Script to validate candidate project structure
 * Ensures all projects meet minimum requirements
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CANDIDATES_DIR = path.join(__dirname, '../candidates');

// Colors
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    red: '\x1b[31m',
    blue: '\x1b[34m',
};

function log(message, color = 'reset') {
    console.log(`${colors[color]}${message}${colors.reset}`);
}

// Validation rules
const REQUIRED_FILES = [
    'README.md',
    'package.json',
    'index.html',
    'vite.config.js',
];

const REQUIRED_FOLDERS = [
    'src',
];

const REQUIRED_DEPENDENCIES = [
    'react',
    'react-dom',
    'vite',
];

function validateCandidate(folderName, folderPath) {
    const errors = [];
    const warnings = [];

    log(`\n📁 Validating: ${folderName}`, 'blue');

    // Check required files
    REQUIRED_FILES.forEach(file => {
        const filePath = path.join(folderPath, file);
        if (!fs.existsSync(filePath)) {
            errors.push(`Missing required file: ${file}`);
        } else {
            log(`  ✅ ${file}`, 'green');
        }
    });

    // Check required folders
    REQUIRED_FOLDERS.forEach(folder => {
        const folderFullPath = path.join(folderPath, folder);
        if (!fs.existsSync(folderFullPath)) {
            errors.push(`Missing required folder: ${folder}/`);
        } else {
            log(`  ✅ ${folder}/`, 'green');
        }
    });

    // Check package.json dependencies
    const packagePath = path.join(folderPath, 'package.json');
    if (fs.existsSync(packagePath)) {
        const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf-8'));
        const allDeps = {
            ...packageJson.dependencies || {},
            ...packageJson.devDependencies || {},
        };

        REQUIRED_DEPENDENCIES.forEach(dep => {
            if (!allDeps[dep]) {
                errors.push(`Missing required dependency: ${dep}`);
            }
        });

        // Check for scripts
        if (!packageJson.scripts) {
            warnings.push('No scripts defined in package.json');
        } else {
            if (!packageJson.scripts.dev) {
                warnings.push('No "dev" script found');
            }
            if (!packageJson.scripts.build) {
                warnings.push('No "build" script found');
            }
        }
    }

    // Check README content
    const readmePath = path.join(folderPath, 'README.md');
    if (fs.existsSync(readmePath)) {
        const readmeContent = fs.readFileSync(readmePath, 'utf-8');

        if (readmeContent.length < 100) {
            warnings.push('README.md is too short (less than 100 characters)');
        }

        if (!readmeContent.match(/demo|deploy|live/i)) {
            warnings.push('No demo/deploy URL found in README');
        }

        if (!readmeContent.match(/##?\s*(?:Descripción|Description)/i)) {
            warnings.push('No description section in README');
        }
    }

    // Check for .env.example if .env variables are mentioned
    const hasEnvExample = fs.existsSync(path.join(folderPath, '.env.example'));
    const hasEnv = fs.existsSync(path.join(folderPath, '.env'));

    if (hasEnv) {
        errors.push('.env file should NOT be committed to the repository');
    }

    // Display results
    if (errors.length > 0) {
        log(`\n  ❌ ERRORS:`, 'red');
        errors.forEach(error => log(`     - ${error}`, 'red'));
    }

    if (warnings.length > 0) {
        log(`\n  ⚠️  WARNINGS:`, 'yellow');
        warnings.forEach(warning => log(`     - ${warning}`, 'yellow'));
    }

    if (errors.length === 0 && warnings.length === 0) {
        log(`\n  ✨ All checks passed!`, 'green');
    }

    return {
        valid: errors.length === 0,
        errors,
        warnings,
    };
}

// Main validation
function validateAll() {
    log('🔍 Starting validation...\n', 'blue');

    if (!fs.existsSync(CANDIDATES_DIR)) {
        log('❌ Candidates folder does not exist', 'red');
        process.exit(1);
    }

    const folders = fs.readdirSync(CANDIDATES_DIR, { withFileTypes: true })
        .filter(dirent => dirent.isDirectory() && dirent.name !== '.gitkeep')
        .map(dirent => dirent.name);

    if (folders.length === 0) {
        log('📭 No candidate projects to validate', 'yellow');
        return;
    }

    const results = folders.map(folderName => {
        const folderPath = path.join(CANDIDATES_DIR, folderName);
        return {
            name: folderName,
            ...validateCandidate(folderName, folderPath),
        };
    });

    // Summary
    log('\n' + '='.repeat(60), 'blue');
    log('📊 VALIDATION SUMMARY', 'blue');
    log('='.repeat(60) + '\n', 'blue');

    const valid = results.filter(r => r.valid).length;
    const invalid = results.filter(r => !r.valid).length;

    log(`Total projects: ${folders.length}`, 'blue');
    log(`Valid: ${valid}`, 'green');
    log(`Invalid: ${invalid}`, invalid > 0 ? 'red' : 'green');

    if (invalid > 0) {
        log('\n❌ Some projects have validation errors', 'red');
        process.exit(1);
    } else {
        log('\n✅ All projects are valid!', 'green');
    }
}

// Run validation
validateAll();

'use strict';

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const dataDir = path.join(rootDir, 'data');
const outFile = path.join(dataDir, 'featured-projects.json');

const USERNAME = process.env.GITHUB_USERNAME || 'ctrlabhi';
const TOKEN = process.env.GITHUB_TOKEN || '';

const PRIORITY_NAMES = [
  'IntelliCore',
  'E-commerce',
  'Quiz-App',
  'Portfolio',
  'Akshat-Art-Website',
  'Deribit-Using-CPP'
];

const CURATED_DESCRIPTIONS = {
  IntelliCore: 'Core software engineering and digital solutions repository for IntelliCore.',
  'E-commerce': 'Cross-platform mobile e-commerce application built with Flutter and Dart.',
  'Quiz-App': 'Interactive mobile quiz application built with Flutter and Dart.',
  Portfolio: 'Personal developer portfolio website showcasing projects and engineering skills.',
  'Akshat-Art-Website': 'Custom responsive web showcase built for art and sketch collections.',
  'Deribit-Using-CPP': 'High-performance C++ command-line tool for order management and trading on Deribit.'
};

async function main() {
  fs.mkdirSync(dataDir, { recursive: true });
  let previous = null;
  if (fs.existsSync(outFile)) {
    try { previous = JSON.parse(fs.readFileSync(outFile, 'utf8')); } catch {}
  }

  try {
    const res = await fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100&type=owner&sort=updated`, {
      headers: {
        'User-Agent': 'ctrlabhi-profile-generator',
        'Accept': 'application/vnd.github+json',
        ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {})
      }
    });
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    const repos = await res.json();
    const ownRepos = repos.filter(r => !r.fork && r.name !== USERNAME);

    const selected = [];
    const seen = new Set();

    for (const name of PRIORITY_NAMES) {
      const found = ownRepos.find(r => r.name.toLowerCase() === name.toLowerCase());
      if (found && !seen.has(found.name)) {
        seen.add(found.name);
        selected.push(found);
      }
    }

    const remaining = ownRepos
      .filter(r => !seen.has(r.name))
      .sort((a, b) => (b.stargazers_count - a.stargazers_count) || (b.forks_count - a.forks_count) || b.pushed_at.localeCompare(a.pushed_at));

    for (const r of remaining) {
      if (selected.length >= 6) break;
      selected.push(r);
    }

    const projects = selected.slice(0, 6).map((repo, index) => ({
      name: repo.name,
      url: repo.html_url,
      homepage: repo.homepage || null,
      description: repo.description || CURATED_DESCRIPTIONS[repo.name] || `${repo.language || 'Software'} project by ${USERNAME}.`,
      language: repo.language || 'Software',
      topics: Array.isArray(repo.topics) ? repo.topics.slice(0, 3) : [],
      stars: repo.stargazers_count || 0,
      forks: repo.forks_count || 0,
      accent: ['purple', 'cyan', 'blue'][index % 3]
    }));

    fs.writeFileSync(outFile, JSON.stringify({
      username: USERNAME,
      updatedAt: new Date().toISOString(),
      sourceStatus: 'live',
      projects
    }, null, 2) + '\n', 'utf8');
    console.log('Saved featured projects to', outFile);
  } catch (err) {
    console.error('Failed to refresh featured projects:', err.message);
    if (!previous) process.exitCode = 1;
  }
}

main();

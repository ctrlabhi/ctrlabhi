'use strict';

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const dataDir = path.join(rootDir, 'data');
const outFile = path.join(dataDir, 'github-stats.json');

const USERNAME = process.env.GITHUB_USERNAME || 'ctrlabhi';
const TOKEN = process.env.GITHUB_TOKEN || '';

const apiHeaders = {
  'User-Agent': 'ctrlabhi-profile-generator',
  'Accept': 'application/vnd.github+json',
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {})
};

async function safeJson(url, extraHeaders = {}) {
  const res = await fetch(url, { headers: { ...apiHeaders, ...extraHeaders } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res.json();
}

async function safeText(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'ctrlabhi-profile-generator' } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res.text();
}

function computeStreaks(days) {
  if (!days.length) return { current: 0, longest: 0, activeDays: 0 };
  let longest = 0;
  let run = 0;
  let activeDays = 0;
  for (const d of days) {
    if (d.level > 0) {
      activeDays++;
      run++;
      if (run > longest) longest = run;
    } else {
      run = 0;
    }
  }
  // Current streak: count backwards from today (or yesterday if today has 0 so far)
  let idx = days.length - 1;
  if (idx >= 0 && days[idx].level === 0) idx--;
  let current = 0;
  while (idx >= 0 && days[idx].level > 0) {
    current++;
    idx--;
  }
  return { current, longest, activeDays };
}

const LANG_COLORS = {
  JavaScript: '#F7DF1E',
  Java: '#F89820',
  TypeScript: '#3178C6',
  Python: '#3776AB',
  Dart: '#00B4AB',
  HTML: '#E34F26',
  CSS: '#1572B6',
  'C++': '#00599C',
  C: '#A8B9CC',
  Kotlin: '#7F52FF',
  'Jupyter Notebook': '#DA5B0B',
  PHP: '#777BB4'
};

async function main() {
  fs.mkdirSync(dataDir, { recursive: true });
  let previous = null;
  if (fs.existsSync(outFile)) {
    try { previous = JSON.parse(fs.readFileSync(outFile, 'utf8')); } catch {}
  }

  try {
    const user = await safeJson(`https://api.github.com/users/${USERNAME}`);
    const repos = await safeJson(`https://api.github.com/users/${USERNAME}/repos?per_page=100&type=owner&sort=updated`);

    let totalStars = 0;
    let totalForks = 0;
    let ownRepos = 0;
    const langBytes = {};

    for (const repo of repos) {
      totalStars += repo.stargazers_count || 0;
      totalForks += repo.forks_count || 0;
      if (!repo.fork) {
        ownRepos++;
        try {
          const langs = await safeJson(repo.languages_url);
          for (const [lang, bytes] of Object.entries(langs)) {
            langBytes[lang] = (langBytes[lang] || 0) + bytes;
          }
        } catch {}
      }
    }

    const totalBytes = Object.values(langBytes).reduce((a, b) => a + b, 0);
    const sortedLangs = Object.entries(langBytes)
      .sort((a, b) => b[1] - a[1]);

    const topFour = sortedLangs.slice(0, 4);
    const otherBytes = sortedLangs.slice(4).reduce((sum, [, b]) => sum + b, 0);
    const languages = topFour.map(([name, bytes]) => ({
      name,
      bytes,
      percent: totalBytes > 0 ? Number(((bytes / totalBytes) * 100).toFixed(1)) : 0,
      color: LANG_COLORS[name] || '#A855F7'
    }));
    if (otherBytes > 0) {
      languages.push({
        name: 'Other',
        bytes: otherBytes,
        percent: totalBytes > 0 ? Number(((otherBytes / totalBytes) * 100).toFixed(1)) : 0,
        color: '#94A3B8'
      });
    }

    let prCount = previous?.stats?.pullRequests ?? null;
    let issueCount = previous?.stats?.issues ?? null;
    let commitCount = previous?.stats?.commits ?? null;

    try {
      const prs = await safeJson(`https://api.github.com/search/issues?q=author:${USERNAME}+type:pr`);
      prCount = prs.total_count;
    } catch {}
    try {
      const issues = await safeJson(`https://api.github.com/search/issues?q=author:${USERNAME}+type:issue`);
      issueCount = issues.total_count;
    } catch {}
    try {
      const commits = await safeJson(`https://api.github.com/search/commits?q=author:${USERNAME}`, {
        Accept: 'application/vnd.github.cloak-preview+json'
      });
      commitCount = commits.total_count;
    } catch {}

    let totalContributions = previous?.streak?.totalContributions ?? 0;
    let currentStreak = previous?.streak?.currentStreak ?? 0;
    let longestStreak = previous?.streak?.longestStreak ?? 0;
    let calendarDays = previous?.calendarDays ?? [];

    try {
      const contribHtml = await safeText(`https://github.com/users/${USERNAME}/contributions`);
      const totalMatch = contribHtml.match(/([\d,]+)\s+contributions?\s+in the last year/i);
      if (totalMatch) {
        totalContributions = Number(totalMatch[1].replaceAll(',', ''));
      }
      const parsedDays = [...contribHtml.matchAll(/data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="(\d)"/g)]
        .map(m => ({ date: m[1], level: Number(m[2]) }))
        .sort((a, b) => a.date.localeCompare(b.date));
      if (parsedDays.length) {
        calendarDays = parsedDays;
        const streaks = computeStreaks(parsedDays);
        currentStreak = streaks.current;
        longestStreak = streaks.longest;
      }
    } catch {}

    const result = {
      username: USERNAME,
      updatedAt: new Date().toISOString(),
      sourceStatus: 'live',
      stats: {
        totalRepositories: user.public_repos ?? repos.length,
        ownRepositories: ownRepos,
        stars: totalStars,
        forks: totalForks,
        followers: user.followers ?? 0,
        following: user.following ?? 0,
        commits: commitCount,
        pullRequests: prCount,
        issues: issueCount
      },
      streak: {
        currentStreak,
        longestStreak,
        totalContributions
      },
      languages,
      calendarDays: calendarDays.slice(-364)
    };

    fs.writeFileSync(outFile, JSON.stringify(result, null, 2) + '\n', 'utf8');
    console.log('Saved live GitHub stats to', outFile);
  } catch (err) {
    console.error('Failed to refresh GitHub stats:', err.message);
    if (previous) {
      previous.sourceStatus = 'cached-fallback';
      fs.writeFileSync(outFile, JSON.stringify(previous, null, 2) + '\n', 'utf8');
      console.log('Retained previous cached GitHub stats.');
    } else {
      process.exitCode = 1;
    }
  }
}

main();

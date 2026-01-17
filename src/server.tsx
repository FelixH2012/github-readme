import express from 'express';
import satori from 'satori';
import { readFile } from 'fs/promises';
import { join } from 'path';
import React from 'react';
import Widget from './Widget';

const app = express();
const port = 3000;

async function fetchGitHubData(username: string) {
    try {
        const headers = {
            'User-Agent': 'github-readme-widget',
        };

        const profileRes = await fetch(`https://api.github.com/users/${username}`, { headers });
        if (!profileRes.ok) throw new Error('Profile fetch failed');
        const profile = await profileRes.json();

        const events = [];
        for (let page = 1; page <= 3; page++) {
            const eventsRes = await fetch(`https://api.github.com/users/${username}/events/public?per_page=100&page=${page}`, { headers });
            if (!eventsRes.ok) break;
            const eventsData = await eventsRes.json();
            if (eventsData.length === 0) break;
            events.push(...eventsData);
        }

        const reposRes = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=3`, { headers });
        const repos = reposRes.ok ? await reposRes.json() : [];

        return { profile, events, repos };
    } catch (error) {
        console.error('Error fetching data:', error);
        return null;
    }
}

let fontInter: ArrayBuffer;
let fontInterBold: ArrayBuffer;
let fontSpaceGrotesk: ArrayBuffer;

async function loadFonts() {
    if (fontInter && fontInterBold && fontSpaceGrotesk) return;

    console.log('Loading fonts...');
    const [inter, interBold, space] = await Promise.all([
        fetch('https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.15/files/inter-latin-400-normal.woff').then(r => r.arrayBuffer()),
        fetch('https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.15/files/inter-latin-700-normal.woff').then(r => r.arrayBuffer()),
        fetch('https://cdn.jsdelivr.net/npm/@fontsource/space-grotesk@5.0.13/files/space-grotesk-latin-700-normal.woff').then(r => r.arrayBuffer())
    ]);

    fontInter = inter;
    fontInterBold = interBold;
    fontSpaceGrotesk = space;
    console.log('Fonts loaded!');
}

app.get('/', async (req, res) => {
    try {
        const username = 'FelixH2012';

        if (!fontInter) await loadFonts();

        const data = await fetchGitHubData(username);

        if (!data) {
            return res.status(500).send('Error fetching GitHub data');
        }

        const svg = await satori(
            <Widget profile={data.profile} events={data.events} repos={data.repos} />,
            {
                width: 1200,
                height: 900,
                fonts: [
                    {
                        name: 'Inter',
                        data: fontInter,
                        weight: 400,
                        style: 'normal',
                    },
                    {
                        name: 'Inter',
                        data: fontInterBold,
                        weight: 700,
                        style: 'normal',
                    },
                    {
                        name: 'Space Grotesk',
                        data: fontSpaceGrotesk,
                        weight: 700,
                        style: 'normal',
                    },
                ],
            }
        );

        res.setHeader('Content-Type', 'image/svg+xml');
        res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600');
        res.send(svg);

    } catch (error) {
        console.error(error);
        res.status(500).send('Internal Server Error');
    }
});

loadFonts().then(() => {
    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
    });
});

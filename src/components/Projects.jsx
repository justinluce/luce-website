import React from 'react';
import { Link } from 'react-router-dom';
import { Typography } from '@mui/material';
import '../shared/styled/Projects.css';
import { SmartImage } from '../shared/components/SmartImage';
import { usePageMeta } from '../shared/hooks/usePageMeta';

const workProjects = [
    {
        id: 'bidengine',
        title: 'AutoValueAI',
        context: 'Hotlines Inc · 2025–present',
        summary: 'Prices salvage vehicles before auction. I was its primary developer in its first year, and yards have bought 30,000+ vehicles (≈ $70M) after pricing them in it.',
        to: '/projects/autovalueai'
    },
    {
        id: 'monitoring',
        title: 'Fleet Monitor',
        context: 'Hotlines Inc · 2026',
        summary: 'A monitoring and security platform for ~30 servers and 35 websites that I designed and built on my own. It folded 11,640 chat alerts into 2,022 events.',
        to: '/projects/fleet-monitor'
    },
    {
        id: 'partshotlines',
        title: 'PartsHotlines Rebuild',
        context: 'Hotlines Inc · 2026',
        summary: 'Secured and sped up a decade-old parts marketplace, moved it from PHP 7.2 to 8.5, and shipped a redesign through an A/B test.',
        to: '/projects/partshotlines'
    }
];

// `to` is a route on this site; `href` opens in a new tab.
const sideProjects = [
    {
        title: 'Notes App',
        summary: 'A document editor where several people can edit the same doc at once, inspired by Google Docs. Live edits go through a SignalR server, with version history.',
        tags: ['React', 'TypeScript', 'C#/.NET', 'SignalR', 'Firebase'],
        href: 'https://github.com/justinluce/notes-app',
        action: 'GitHub'
    },
    {
        title: 'Chess',
        summary: 'Two-player chess in the browser, with move rules, check and pawn promotion written without a chess library.',
        tags: ['React', 'JavaScript'],
        to: '/chess',
        action: 'Play'
    },
    {
        title: 'Tic-Tac-Toe',
        summary: 'An opponent that never loses, using the minimax algorithm.',
        tags: ['React', 'Minimax'],
        to: '/tic-tac-toe',
        action: 'Play'
    },
    {
        title: 'Minesweeper',
        summary: 'Minesweeper in the browser, with boards generated in a Web Worker.',
        tags: ['React', 'Web Workers'],
        to: '/minesweeper',
        action: 'Play'
    },
    {
        title: 'Eisenhower Matrix',
        summary: 'A to-do list that sorts tasks by how urgent and how important they are.',
        tags: ['JavaScript', 'HTML', 'CSS'],
        href: 'https://github.com/justinluce/eisenhower-matrix',
        action: 'GitHub'
    },
    {
        title: 'Fever Dream 1999',
        summary: 'A collection of parody games about the creative process. Version 0.2.0 is in progress.',
        href: 'https://justinluce.bandcamp.com/album/fever-dream-1999-ost',
        action: 'Soundtrack'
    },
    {
        title: 'Portfolio Website',
        summary: 'This site.',
        tags: ['React', 'Vite', 'MUI'],
        href: 'https://github.com/justinluce/luce-website',
        action: 'GitHub'
    },
    {
        title: 'Anti-Resume',
        summary: 'A bunch of (very funny) jokes crammed into one place.',
        to: '/antiresume',
        action: 'Read'
    }
];

const SideCardBody = ({ project }) => (
    <>
        <h3 className='sideCardTitle'>{project.title}</h3>
        <p className='sideCardSummary'>{project.summary}</p>
        {project.tags && (
            <ul className='sideCardTags' aria-label='Built with'>
                {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
        )}
        <span className='sideCardLink'>{project.action} →</span>
    </>
);

export const Projects = () => {
    usePageMeta({
        title: 'Projects',
        description: 'Projects by Justin Luce: case studies from production work on pricing, monitoring and a parts marketplace, plus side projects.'
    });

    return (
        <div className='mainProjectContainer projectPage'>
            <Typography variant='h1' textAlign={'center'} className='pageTitle'>
                Projects
            </Typography>

            <section aria-labelledby='work-heading'>
                <h2 id='work-heading' className='projectSectionHeading'>Work</h2>
                <div className='workGrid'>
                    {workProjects.map((project) => (
                        <Link key={project.id} to={project.to} className='workCard'>
                            <SmartImage className='workCardImage' src={`/images/${project.id}.webp`} alt='' />
                            <div className='workCardBody'>
                                <p className='workCardContext'>{project.context}</p>
                                <h3 className='workCardTitle'>{project.title}</h3>
                                <p className='workCardSummary'>{project.summary}</p>
                                <span className='workCardLink'>Read the case study →</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <section className='sideSection' aria-labelledby='side-heading'>
                <h2 id='side-heading' className='projectSectionHeading'>Side projects</h2>
                <div className='sideGrid'>
                    {sideProjects.map((project) => (
                        project.to ? (
                            <Link key={project.title} to={project.to} className='sideCard'>
                                <SideCardBody project={project} />
                            </Link>
                        ) : (
                            <a key={project.title} href={project.href} className='sideCard' target='_blank' rel='noopener noreferrer'>
                                <SideCardBody project={project} />
                            </a>
                        )
                    ))}
                </div>
            </section>
        </div>
    );
};

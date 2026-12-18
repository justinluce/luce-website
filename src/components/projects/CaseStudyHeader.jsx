import React from 'react';
import { Link } from 'react-router-dom';
import '../../shared/styled/Projects.css';
import '../../shared/styled/CaseStudy.css';

export const CaseStudyHeader = ({ eyebrow, title, lede, meta, note }) => (
    <>
        <Link to='/projects' className='caseStudyBack'>← All projects</Link>

        <header className='caseStudyHeader'>
            <p className='caseStudyEyebrow'>{eyebrow}</p>
            <h1 className='caseStudyTitle'>{title}</h1>
            <p className='caseStudyLede'>{lede}</p>
            <dl className='caseStudyMeta'>
                {meta.map(([label, value]) => (
                    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
            </dl>
        </header>

        {note && <p className='caseStudyNote'>{note}</p>}
    </>
);

export const StatGrid = ({ stats }) => (
    <div className={`caseStudyStats${stats.length === 4 ? ' caseStudyStats4' : ''}`}>
        {stats.map((s) => (
            <div key={s.label} className='caseStudyStat'>
                <span className='caseStudyStatValue'>{s.value}</span>
                <span className='caseStudyStatLabel'>{s.label}</span>
            </div>
        ))}
    </div>
);

import React from 'react';
import { usePageMeta } from '../../shared/hooks/usePageMeta';
import { CaseStudyHeader, StatGrid } from './CaseStudyHeader';

const stats = [
    { value: 'Up to 3 s', label: 'of built-in waiting removed from most searches, whose queries take under 0.2 s' },
    { value: 'PHP 7.2 → 8.5', label: 'on a new server, with a tested rollback' },
    { value: '~23,700', label: 'lines of dead code removed, each confirmed unused first' }
];

export const PartsHotlinesCaseStudy = () => {
    usePageMeta({
        title: 'Case Study: Rebuilding PartsHotlines.com',
        description: 'Case study: how Justin Luce secured, sped up and modernized PartsHotlines.com, a decade-old used auto parts marketplace.'
    });

    return (
        <div className='mainProjectContainer caseStudy'>
            <CaseStudyHeader
                eyebrow='Case study · Hotlines Inc · 2026'
                title='Rebuilding a Decade-Old Parts Marketplace'
                lede={<>
                    <a className='blueLink' href='https://www.partshotlines.com' target='_blank' rel='noopener noreferrer'>PartsHotlines.com</a>{' '}
                    lets anyone search the live inventory of salvage yards for a used auto part. I took over its
                    codebase, which dates back to 2013, then secured it, sped it up, moved it to a
                    current PHP version and shipped a redesign.
                </>}
                meta={[
                    ['Role', 'Primary developer'],
                    ['Timeline', 'July 2026 – present'],
                    ['Stack', 'PHP, Joomla 3, MySQL, JavaScript, Apache, Redis, Google Cloud']
                ]}
                note='Security work is described in general terms only.'
            />

            <section className='projectDetails caseStudySection'>
                <h2>The starting point</h2>
                <p>
                    The site was a Joomla 3 application on PHP 7.2, both past end of life, with code going back more
                    than a decade. Search was slow, the sitemap had quietly returned 404s since at least 2023, and
                    nobody had a full picture of the codebase.
                </p>
            </section>

            <section className='projectDetails caseStudySection'>
                <h2>How I approached it</h2>
                <div className='caseStudyDecisions'>
                    <article>
                        <h3>Build a copy of production first</h3>
                        <p>
                            I set up a local Docker replica, then a production-matched staging server, so every change
                            could be tested against real data before it shipped.
                        </p>
                    </article>
                    <article>
                        <h3>Read everything before changing anything</h3>
                        <p>
                            A full read-only code review, ranked by impact against effort rather than by severity alone,
                            set the order of work.
                        </p>
                    </article>
                    <article>
                        <h3>Ship behind a switch</h3>
                        <p>
                            The redesign ran as an A/B test against the old site, with a "switch to classic" link, before
                            it became the only version on 2026-10-15.
                        </p>
                    </article>
                </div>
            </section>

            <section className='projectDetails caseStudySection'>
                <h2>Security</h2>
                <ul className='caseStudyColumns'>
                    <li>Added authentication and access checks where older endpoints had none</li>
                    <li>Removed forgotten scripts and legacy features that outsiders could misuse</li>
                    <li>Replaced unsafe query building with parameterized queries</li>
                    <li>Moved price and payment checks in checkout onto the server</li>
                    <li>Kept secrets out of application logs</li>
                    <li>Blocked public access to sensitive files, verified on the live site</li>
                    <li>Made brute-force protection work correctly behind the load balancer</li>
                    <li>Added CSRF protection to state-changing requests</li>
                </ul>
            </section>

            <section className='projectDetails caseStudySection'>
                <h2>Performance</h2>
                <ul className='caseStudyColumns'>
                    <li>Removed a retry loop that slept up to three seconds on most searches, pinning server workers</li>
                    <li>Fixed both causes of duplicate result rows; the worst real search went from 951 joined rows to 304</li>
                    <li>Replaced an N+1 lookup that pulled a whole remote table on every results page</li>
                    <li>160 px thumbnails and lazy loading in place of full-size photos</li>
                    <li>Four synchronous requests per dropdown change replaced by one cached JSON fetch</li>
                </ul>
            </section>

            <section className='projectDetails caseStudySection'>
                <h2>Upgrade and redesign</h2>
                <p>
                    Moving from PHP 7.2 to 8.5 meant first upgrading Joomla from 3.9 to 3.10, then finding every place
                    PHP 8 turns a quiet warning into a fatal error. I scanned the old server's logs for exactly those
                    warnings and fixed them before cutover, and ran a syntax check over all 1,160 custom PHP files. The switch to the new server
                    took four attempts over four days. The first three were rolled back when real traffic hit problems staging had missed, such as a database connection timeout and a template call PHP 8 rejected. Each was fixed before the next try, and the fourth cutover, on 2026-09-21, held.
                </p>
                <p>
                    The redesign fixed defects that had been live for years: navigation links rendered white on white,
                    a menu hidden at some screen widths since 2016, and a location prompt on every page load. It added
                    vehicle lookup by VIN, better typeahead, guarantee badges on results and sticky column headers.
                </p>
            </section>

            <section className='projectDetails caseStudySection'>
                <h2>Search visibility</h2>
                <ul className='caseStudyColumns'>
                    <li>Rebuilt the sitemap pipeline, which had three separate breaks</li>
                    <li>Fixed canonical URLs that pointed at http:// across the whole site</li>
                    <li>Dynamic titles and descriptions on search results</li>
                    <li>Structured data, Open Graph tags and real 404/410 status codes instead of redirects</li>
                    <li>Automatic IndexNow pings for changed pages</li>
                </ul>
            </section>

            <section className='projectDetails caseStudySection'>
                <h2>Results</h2>
                <StatGrid stats={stats} />
            </section>

            <section className='projectDetails caseStudySection'>
                <h2>What I learned</h2>
                <p>
                    Legacy code hides its problems in plain sight. Several "features" turned out to be liabilities,
                    and the riskiest parts were code nobody remembered existed. Measuring before deleting, and
                    having a rollback ready before every cutover, let me move fast on a site that couldn't afford to
                    go down.
                </p>
            </section>
        </div>
    );
};

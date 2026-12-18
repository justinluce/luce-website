import React from 'react';
import { usePageMeta } from '../../shared/hooks/usePageMeta';
import { CaseStudyHeader, StatGrid } from './CaseStudyHeader';

const stats = [
    { value: '30,000+', label: 'vehicles yards bought after pricing them in the platform' },
    { value: '≈ $70M', label: 'purchase cost of those vehicles' },
    { value: '100+', label: 'salvage yard locations using it' },
    { value: '~650k', label: 'auction lots a month across the integrated feeds' },
    { value: 'Minutes → 3.5 s', label: 'parts-list saves that used to time out and report a false failure' },
    { value: '~100 s → 1 s', label: 'nightly re-pricing per small yard, after a planner fix' }
];

const challenges = [
    {
        title: 'A nightly refresh that slowed down overnight',
        body: 'The per-yard pricing refresh suddenly took about 100 seconds per yard, even for small ones. The query planner was misestimating how many vehicles each yard had and hash-joining across a 20-million-row table. Feeding it explicit key arrays brought a small yard from 102 s to under 1 s, and splitting large yards into parallel chunks handled the rest. Before rollout I compiled the new version side by side with the live one and confirmed matching output.'
    },
    {
        title: 'Saves that failed after they succeeded',
        body: 'Saving a vehicle\'s parts list waited minutes behind that yard\'s re-pricing lock, timed out at 60 seconds and told the user it had failed, even though it hadn\'t. Now the save commits immediately, queues the re-pricing and answers in about 3.5 seconds. I tested it against a throwaway database with the lock held.'
    },
    {
        title: 'One slow dependency taking down every page',
        body: 'A per-request lookup against a shared database had no read timeout. When that database froze, all of the web workers filled within about 20 seconds and the whole site hung. A dedicated connection with a 3-second timeout and a fallback means the site now recovers when the database does.'
    },
    {
        title: 'Measuring before tuning',
        body: 'I added a slow-query log that records each query in a form that can be replayed, with sampled EXPLAIN ANALYZE plans run inside a rolled-back transaction, plus backtraces for any request over 5 seconds. It showed that the data grid\'s worst query was a DISTINCT ON subquery the planner re-ran for every outer row. Rewriting it as a LATERAL lookup took it from 6.6 s to 1.1 s with byte-identical results.'
    },
    {
        title: '450 GB of database logs a day',
        body: 'Cloud logging volume climbed to about 450 GB a day, almost all from the platform\'s database. I traced it to a default setting that logged every temporary-file spill with its full SQL, on top of about 3 TB a day of spills as data outgrew a fixed per-sort memory budget, and used EXPLAIN plans to find the queries behind them. The same audit found two byte-identical 4 GB indexes on a table of about 75 million rows; I dropped one during live writes in under three minutes with no lock waits. I also wrote the method we now use to measure spills from database counters instead of logs.'
    },
    {
        title: 'Abandoned queries piling up',
        body: 'Users who changed filters left their previous grid query running on the read replica for up to a minute. Each new request now cancels that user\'s previous query, and the reader is capped at 60 seconds, with a parity test across every query shape.'
    }
];

export const BidEngineCaseStudy = () => {
    usePageMeta({
        title: 'Case Study: AutoValueAI',
        description: 'Case study: AutoValueAI, a platform that prices salvage vehicles before auction. Justin Luce was its primary developer in its first year.'
    });

    return (
        <div className='mainProjectContainer caseStudy'>
            <CaseStudyHeader
                eyebrow='Case study · Hotlines Inc · 2025–2026'
                title='AutoValueAI: Pricing Salvage Vehicles Before Auction'
                lede='Salvage yards buy wrecked vehicles at online auctions and make their money selling the used parts. AutoValueAI tells each yard what a vehicle is worth to that yard specifically, before it bids.'
                meta={[
                    ['Role', 'Primary developer in its first year, still a core contributor'],
                    ['Timeline', 'June 2025 – present'],
                    ['Stack', 'PHP, Twig, Python, PostgreSQL, MySQL, Redis, Google Cloud']
                ]}
                note='Usage figures are aggregates from the production database, covering October 2025 to December 2026. No customer data is shown.'
            />

            <section className='projectDetails caseStudySection'>
                <h2>The problem</h2>
                <p>
                    The same wrecked vehicle is worth very different amounts to different yards. One yard may sell a
                    certain engine every week while another already has five on the shelf. Working that out by hand
                    doesn't scale across several auction houses and thousands of new lots a day.
                </p>
            </section>

            <section className='projectDetails caseStudySection'>
                <h2>How it prices a vehicle</h2>
                <ol className='caseStudyPipeline'>
                    <li>
                        <span className='caseStudyStep'>1</span>
                        <h3>Pull every lot</h3>
                        <p>Upcoming lots arrive from multiple auction-house feeds, around 650,000 a month.</p>
                    </li>
                    <li>
                        <span className='caseStudyStep'>2</span>
                        <h3>Value the parts</h3>
                        <p>Each part the vehicle carries is priced from the buying yard's own sales speed and stock on hand, and AI photo grading decides which parts are usable.</p>
                    </li>
                    <li>
                        <span className='caseStudyStep'>3</span>
                        <h3>Work back to a bid</h3>
                        <p>A bid method the yard configures turns parts value into a maximum bid, after auction fees, transport and the yard's own adjustments.</p>
                    </li>
                    <li>
                        <span className='caseStudyStep'>4</span>
                        <h3>Buy and stock</h3>
                        <p>Yards plan and track bids, then push vehicles they win straight into one of three inventory systems.</p>
                    </li>
                </ol>
            </section>

            <section className='projectDetails caseStudySection'>
                <h2>What I built</h2>
                <ul className='caseStudyColumns'>
                    <li>Most of the web application in its first year: over half of all commits from June 2025 to May 2026</li>
                    <li>The bid methods: cost-of-goods, fixed overhead with interpolation, percent of projected sales, mileage discounts and break-even days</li>
                    <li>Redis-queue background workers for auction refreshes and vehicle imports, with live progress shown in the UI</li>
                    <li>Autosaving planned bids, and additions to the live-auction lane and watchlist views</li>
                    <li>Reliable pushes of won vehicles into yards' inventory systems, with retries and a background queue</li>
                    <li>Slow-query logging and request backtraces that made the performance work below possible</li>
                </ul>
            </section>

            <section className='projectDetails caseStudySection'>
                <h2>Engineering challenges</h2>
                <div className='caseStudyDecisions caseStudyGrid2'>
                    {challenges.map((c) => (
                        <article key={c.title}>
                            <h3>{c.title}</h3>
                            <p>{c.body}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className='projectDetails caseStudySection'>
                <h2>Results</h2>
                <StatGrid stats={stats} />
            </section>

            <section className='projectDetails caseStudySection'>
                <h2>What I learned</h2>
                <p>
                    In a product that sets real bids, being slightly wrong costs more than being slow. I checked
                    pricing changes against the live output before shipping them, and
                    the reliability work, such as timeouts, queued re-pricing and retries, mattered as much to
                    users as new features did.
                </p>
            </section>
        </div>
    );
};

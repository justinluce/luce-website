import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../../shared/hooks/usePageMeta';
import '../../shared/styled/Projects.css';
import '../../shared/styled/CaseStudy.css';

const stats = [
    { value: '11,640 → 2,022', label: 'raw chat alerts collapsed into distinct events' },
    { value: '28', label: 'servers running the host agent' },
    { value: '35', label: 'public sites checked every minute' },
    { value: '3,879', label: 'findings raised across 68 check types' },
    { value: '~95%', label: 'fewer chat pings under the new alert policy (replayed on a week of history)' },
    { value: '455', label: 'automated tests (PHPUnit + pytest)' }
];

const pipeline = [
    {
        title: 'Host agent',
        body: 'A small Python agent on every server, run from cron. It reports packages, listening ports, services, firewall rules, logins and memory kills over HTTPS with a per-host token.'
    },
    {
        title: 'Collectors',
        body: 'About 20 Python jobs on one scheduler: chat alert ingest, vulnerability feeds, cloud config audit, site and certificate checks, database replica sampling, job heartbeats.'
    },
    {
        title: 'Findings engine',
        body: 'Everything becomes a "finding" in PostgreSQL with a stable dedupe key, a severity and a lifecycle: open, acked, accepted for 30 days, resolved, reopened.'
    },
    {
        title: 'Dashboard + alerts',
        body: 'A PHP and Twig dashboard behind single sign-on, sorted into Needs action, Needs review and To patch. Only outages and active attacks go to the team chat.'
    }
];

export const FleetMonitorCaseStudy = () => {
    usePageMeta({
        title: 'Case Study: Fleet Monitoring Platform',
        description: 'Case study: a self-hosted monitoring and security platform Justin Luce designed and built for a fleet of cloud servers and public sites at Hotlines Inc.'
    });

    return (
        <div className='mainProjectContainer caseStudy'>
            <Link to='/projects' className='caseStudyBack'>← All projects</Link>

            <header className='caseStudyHeader'>
                <p className='caseStudyEyebrow'>Case study · Hotlines Inc · 2026</p>
                <h1 className='caseStudyTitle'>Fleet Monitoring &amp; Security Platform</h1>
                <p className='caseStudyLede'>
                    One place to see whether anything across ~30 servers and 35 websites is down, under attack or
                    needs patching, built to replace a chat room full of repeated alerts.
                </p>
                <dl className='caseStudyMeta'>
                    <div><dt>Role</dt><dd>Sole designer and developer</dd></div>
                    <div><dt>Timeline</dt><dd>In production in 2 weeks, extended over the next 5</dd></div>
                    <div><dt>Stack</dt><dd>Python, PHP, Twig, PostgreSQL, Bash, systemd, Google Cloud</dd></div>
                </dl>
            </header>

            <p className='caseStudyNote'>
                This is an internal company tool, so there are no screenshots, code, host names or customer data here.
                The numbers are totals from the production database.
            </p>

            <section className='projectDetails caseStudySection'>
                <h2>The problem</h2>
                <p>
                    Hotlines builds web apps and data services for the auto recycling industry, running on dozens of
                    cloud servers and databases. Its monitoring had grown one script at a time, and every script posted
                    to a shared chat room, so a single flapping service could post dozens of messages. Patching,
                    certificates, backups and cloud configuration were each checked by hand, one server at a time.
                    The goal was one place that showed what needed attention and stayed quiet otherwise.
                </p>
            </section>

            <section className='projectDetails caseStudySection'>
                <h2>What I built</h2>
                <ol className='caseStudyPipeline'>
                    {pipeline.map((step, i) => (
                        <li key={step.title}>
                            <span className='caseStudyStep'>{i + 1}</span>
                            <h3>{step.title}</h3>
                            <p>{step.body}</p>
                        </li>
                    ))}
                </ol>
                <p>Around that core, the platform covers:</p>
                <ul className='caseStudyColumns'>
                    <li><strong>Availability:</strong> site and TLS checks, certificate expiry, host heartbeats, disk, memory kills, scheduled-job pings</li>
                    <li><strong>Vulnerabilities:</strong> each server's installed packages matched against Ubuntu security notices, OSV, NVD and CISA's known-exploited list</li>
                    <li><strong>Dependencies:</strong> weekly scans of ~60 lockfiles across the company's repositories, flagging only advisories that are exploited or reachable without login</li>
                    <li><strong>Drift:</strong> baselines of ports, services, firewall rules and sensitive system files, with the change attributed to the person whose sudo command made it</li>
                    <li><strong>Cloud config:</strong> firewall rules open to the internet, stale service-account keys, backup coverage, unencrypted database connections</li>
                    <li><strong>Access:</strong> SSH logins from new networks, brute-force bursts, admin-account and lockout audits</li>
                    <li><strong>Databases:</strong> replica lag, connections, long-running queries and per-statement load</li>
                    <li><strong>User flows:</strong> exercising a site's actual search, not just its home page</li>
                </ul>
            </section>

            <section className='projectDetails caseStudySection'>
                <h2>Key decisions</h2>
                <div className='caseStudyDecisions'>
                    <article>
                        <h3>Page people only for "down" or "under attack"</h3>
                        <p>
                            I replayed a week of alerts against a stricter policy: of 61 chat notifications sent, only 3
                            were about something down or an attack in progress. Everything else (patching, CVEs, config
                            drift) now waits on the dashboard, so a chat ping means act now.
                        </p>
                    </article>
                    <article>
                        <h3>Collapse before you classify</h3>
                        <p>
                            Every chat alert is fingerprinted and folded into one event per issue within a time window,
                            then matched against a catalog of 70 known alert types. 11,640 posts became 2,022 events.
                        </p>
                    </article>
                    <article>
                        <h3>Baseline first, then alert on change</h3>
                        <p>
                            The first report from a host is recorded silently. Only later differences raise findings, so
                            adding a server never produces a flood of findings about what was already there.
                        </p>
                    </article>
                    <article>
                        <h3>Noise rules must state a reason</h3>
                        <p>
                            Known-benign findings are acknowledged by rules, and each rule has to carry a written reason. An
                            acked finding reopens if its severity rises, so silencing a problem can't hide it getting
                            worse.
                        </p>
                    </article>
                    <article>
                        <h3>A monitor that watches itself</h3>
                        <p>
                            The scheduler records its own timetable and flags any job that stops running. A watchdog on a
                            separate server alerts the chat directly if the monitor itself goes quiet.
                        </p>
                    </article>
                    <article>
                        <h3>Secure by default</h3>
                        <p>
                            The dashboard is behind company single sign-on. Every state-changing action needs a custom
                            header against cross-site requests. Database monitoring connects to replicas through
                            read-only accounts with strict timeouts.
                        </p>
                    </article>
                </div>
            </section>

            <section className='projectDetails caseStudySection'>
                <h2>Results</h2>
                <div className='caseStudyStats'>
                    {stats.map((s) => (
                        <div key={s.label} className='caseStudyStat'>
                            <span className='caseStudyStatValue'>{s.value}</span>
                            <span className='caseStudyStatLabel'>{s.label}</span>
                        </div>
                    ))}
                </div>
                <ul className='projectDetailsList'>
                    <li>3,098 findings tracked from first sighting to cleared, from outages to drift and patching</li>
                    <li>Gave the team one triage view in place of a scroll-back through chat history</li>
                </ul>
            </section>

            <section className='projectDetails caseStudySection'>
                <h2>What it caught</h2>
                <div className='caseStudyDecisions'>
                    <article>
                        <h3>Reliability</h3>
                        <ul className='caseStudyCatchList'>
                            <li>A six-site outage, flagged within a minute</li>
                            <li>A public site whose search had been broken for six days while its home page still answered normally</li>
                            <li>A server with no backup of any kind, covered within three days</li>
                            <li>A gap in its own coverage: a newer style of cloud firewall rule wasn't being watched, so a rule opening a server to the whole internet went unflagged until coverage was added</li>
                            <li>A database-lag alert that fired most afternoons, retuned on two weeks of samples so it would have fired zero times in them</li>
                        </ul>
                    </article>
                    <article>
                        <h3>Security</h3>
                        <ul className='caseStudyCatchList'>
                            <li>A public web server serving a config backup that held database credentials, removed and blocked the same day</li>
                            <li>A scripts directory served publicly on another server, blocked about 10 minutes after the alert</li>
                            <li>10 unused cloud service-account keys with broad permissions, all disabled</li>
                            <li>Repeated password guessing on a site's admin page, which led to that page being limited to office addresses</li>
                            <li>Patches it flagged: a critical fix to the company's code host, and a browser with known-exploited vulnerabilities, upgraded on 3 of the 5 hosts that had it</li>
                        </ul>
                    </article>
                </div>
            </section>

            <section className='projectDetails caseStudySection'>
                <h2>What I learned</h2>
                <p>
                    A monitor can fail silently too. Four weeks after launch, a routine database upgrade killed the thread that
                    ran the site checks and alerts. The dashboard still loaded, so nothing looked wrong, and the
                    monitor sent nothing for three and a half days until I spotted the gap. I made each worker
                    reconnect instead of dying, had the scheduler flag any job that stops running, and added a
                    watchdog on a separate server that alerts the team directly when the monitor goes quiet.
                </p>
                <p>
                    Most of the remaining work was deciding what not to alert on. Each false alarm I tracked down
                    became a narrower rule backed by evidence, with a test so it couldn't drift back into noise.
                </p>
            </section>
        </div>
    );
};

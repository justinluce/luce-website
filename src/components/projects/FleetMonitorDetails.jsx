import React from 'react';
import { Link } from 'react-router-dom';

export const FleetMonitorDetails = () => {
  return (
    <section className='projectDetails'>
      <h2 className='projectDetailsTitle'>Fleet Monitor</h2>
      <p className='projectDetailsSubtitle'>Internal monitoring &amp; security platform at Hotlines Inc</p>
      <p>
        A self-hosted platform I designed and built on my own. It watches ~30 cloud servers and 35 websites for
        outages, attacks, vulnerabilities and config drift, and turns a chat room of repeated alerts into one
        triage dashboard.
      </p>
      <ul className='projectDetailsList'>
        <li>Python host agent and ~20 collectors feeding one findings engine</li>
        <li>11,640 chat alerts collapsed into 2,022 distinct events</li>
        <li>Chat pings reserved for outages and active attacks (~95% fewer)</li>
        <li>455 automated tests</li>
      </ul>
      <p><strong>Built with:</strong> Python, PHP, Twig, PostgreSQL, Bash, systemd, Google Cloud</p>
      <div className='downloadLinks'>
        <Link className='blueLink' to='/projects/fleet-monitor'>Read the case study</Link>
      </div>
      <p className='projectDetailsSubtitle'>Internal tool: no screenshots or code can be shared.</p>
    </section>
  );
};

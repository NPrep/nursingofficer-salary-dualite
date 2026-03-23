import React from 'react';
import Head from 'next/head';
import { Link } from 'react-router-dom';
import NprepCTA from '../components/NprepCTA';

const NhmNursingSalary = () => {
  return (
    <>
      <Head>
        <title>NHM Nursing Salary</title>
        <meta name="description" content="NHM nursing salary information, pay structures, and career progression overview." />
      </Head>
      <section className="bg-white py-12">
        <div className="container-custom max-w-4xl">
          <h1>NHM Nursing Salary</h1>
          <p>NHM nursing salary varies across states and depends on program norms and contract structure.</p>

          <h2>Salary Structure</h2>
          <p>Compensation is usually a fixed monthly package with state-specific revisions.</p>

          <h2>Related Guides</h2>
          <ul>
            <li><Link to="/nursing-officer-salary">Nursing Officer Salary Overview</Link></li>
            <li><Link to="/staff-nurse-salary">Staff Nurse Salary</Link></li>
            <li><Link to="/nursing-officer-career-growth">Career Growth</Link></li>
          </ul>

          <NprepCTA />
        </div>
      </section>
    </>
  );
};

export default NhmNursingSalary;

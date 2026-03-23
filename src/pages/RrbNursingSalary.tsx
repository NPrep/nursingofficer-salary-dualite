import React from 'react';
import Head from 'next/head';
import { Link } from 'react-router-dom';
import NprepCTA from '../components/NprepCTA';

const RrbNursingSalary = () => {
  return (
    <>
      <Head>
        <title>RRB Nursing Salary</title>
        <meta name="description" content="RRB nursing salary with pay scale, allowances and role-wise growth details." />
      </Head>
      <section className="bg-white py-12">
        <div className="container-custom max-w-4xl">
          <h1>RRB Nursing Salary</h1>
          <p>RRB nursing posts generally follow Level 7 pay structure in central government service.</p>

          <h2>Basic Pay</h2>
          <p>₹44,900 (entry level in Level 7)</p>

          <h2>Allowances</h2>
          <ul>
            <li>Dearness Allowance</li>
            <li>House Rent Allowance</li>
            <li>Transport Allowance</li>
          </ul>

          <h2>Related Guides</h2>
          <ul>
            <li><Link to="/aiims-nursing-officer-salary">AIIMS Salary</Link></li>
            <li><Link to="/nursing-officer-job-profile">Job Profile</Link></li>
            <li><Link to="/nursing-officer-career-growth">Career Growth</Link></li>
          </ul>

          <NprepCTA />
        </div>
      </section>
    </>
  );
};

export default RrbNursingSalary;

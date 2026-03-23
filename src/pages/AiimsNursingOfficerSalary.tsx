import React from 'react';
import Head from 'next/head';
import { Link } from 'react-router-dom';
import NprepCTA from '../components/NprepCTA';

const AiimsNursingOfficerSalary = () => {
  return (
    <>
      <Head>
        <title>AIIMS Nursing Officer Salary</title>
        <meta name="description" content="AIIMS Nursing Officer salary, basic pay, allowances and career growth details." />
      </Head>
      <section className="bg-white py-12">
        <div className="container-custom max-w-4xl">
          <h1>AIIMS Nursing Officer Salary</h1>
          <p>AIIMS nursing officers are paid under Level 7 pay scale.</p>

          <h2>Basic Pay</h2>
          <p>₹44,900</p>

          <h2>Allowances</h2>
          <ul>
            <li>Dearness Allowance</li>
            <li>House Rent Allowance</li>
            <li>Transport Allowance</li>
          </ul>

          <h2>Related Guides</h2>
          <ul>
            <li><Link to="/rrb-nursing-salary">RRB Salary</Link></li>
            <li><Link to="/nursing-officer-job-profile">Job Profile</Link></li>
            <li><Link to="/nursing-officer-career-growth">Career Growth</Link></li>
          </ul>

          <NprepCTA />
        </div>
      </section>
    </>
  );
};

export default AiimsNursingOfficerSalary;

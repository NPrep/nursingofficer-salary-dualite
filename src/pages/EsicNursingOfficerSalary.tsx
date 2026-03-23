import React from 'react';
import Head from 'next/head';
import { Link } from 'react-router-dom';
import NprepCTA from '../components/NprepCTA';

const EsicNursingOfficerSalary = () => {
  return (
    <>
      <Head>
        <title>ESIC Nursing Officer Salary</title>
        <meta name="description" content="ESIC Nursing Officer salary details with pay scale and allowances." />
      </Head>
      <section className="bg-white py-12">
        <div className="container-custom max-w-4xl">
          <h1>ESIC Nursing Officer Salary</h1>
          <p>ESIC nursing officers receive salary under government pay levels with standard allowances.</p>

          <h2>Pay Scale Snapshot</h2>
          <p>Entry roles are aligned to Level 7 in many ESIC nursing officer recruitments.</p>

          <h2>Allowances</h2>
          <ul>
            <li>Dearness Allowance</li>
            <li>House Rent Allowance</li>
            <li>Transport Allowance</li>
          </ul>

          <h2>Related Guides</h2>
          <ul>
            <li><Link to="/aiims-nursing-officer-salary">AIIMS Salary</Link></li>
            <li><Link to="/rrb-nursing-salary">RRB Salary</Link></li>
            <li><Link to="/nursing-officer-salary">Nursing Officer Salary Overview</Link></li>
          </ul>

          <NprepCTA />
        </div>
      </section>
    </>
  );
};

export default EsicNursingOfficerSalary;

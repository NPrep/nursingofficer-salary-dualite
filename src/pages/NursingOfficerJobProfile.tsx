import React from 'react';
import Head from 'next/head';
import { Link } from 'react-router-dom';
import NprepCTA from '../components/NprepCTA';

const NursingOfficerJobProfile = () => {
  return (
    <>
      <Head>
        <title>Nursing Officer Job Profile</title>
        <meta name="description" content="Nursing Officer job profile, key duties and workplace responsibilities." />
      </Head>
      <section className="bg-white py-12">
        <div className="container-custom max-w-4xl">
          <h1>Nursing Officer Job Profile</h1>
          <p>
            Nursing officers are responsible for patient care, treatment assistance and maintaining clinical records.
          </p>

          <h2>Core Responsibilities</h2>
          <ul>
            <li>Patient assessment and bedside care</li>
            <li>Medication administration and procedure support</li>
            <li>Record keeping and reporting</li>
            <li>Coordination with doctors and hospital departments</li>
          </ul>

          <h2>Related Pages</h2>
          <ul>
            <li><Link to="/nursing-officer-career-growth">Career Growth</Link></li>
            <li><Link to="/nursing-officer-salary">Salary Overview</Link></li>
          </ul>

          <NprepCTA />
        </div>
      </section>
    </>
  );
};

export default NursingOfficerJobProfile;

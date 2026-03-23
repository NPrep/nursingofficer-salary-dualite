import React from 'react';
import Head from 'next/head';
import { Link } from 'react-router-dom';
import NprepCTA from '../components/NprepCTA';

const NursingOfficerCareerGrowth = () => {
  return (
    <>
      <Head>
        <title>Nursing Officer Career Growth</title>
        <meta name="description" content="Nursing Officer promotion structure and long-term career growth opportunities." />
      </Head>
      <section className="bg-white py-12">
        <div className="container-custom max-w-4xl">
          <h1>Nursing Officer Career Growth</h1>
          <p>
            Nursing officers can be promoted to senior nursing officer, nursing superintendent and administrative roles.
          </p>

          <h2>Promotion Structure</h2>
          <ul>
            <li>Nursing Officer</li>
            <li>Senior Nursing Officer</li>
            <li>Nursing Superintendent</li>
            <li>Administrative Nursing Roles</li>
          </ul>

          <h2>Related Pages</h2>
          <ul>
            <li><Link to="/nursing-officer-job-profile">Job Profile</Link></li>
            <li><Link to="/nursing-officer-salary">Salary Overview</Link></li>
          </ul>

          <NprepCTA />
        </div>
      </section>
    </>
  );
};

export default NursingOfficerCareerGrowth;

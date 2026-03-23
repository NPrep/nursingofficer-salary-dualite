import React from 'react';
import Head from 'next/head';
import { Link } from 'react-router-dom';
import NprepCTA from '../components/NprepCTA';

const NursingSalaryDelhi = () => {
  return (
    <>
      <Head>
        <title>Nursing Salary in Delhi</title>
        <meta name="description" content="State-wise guide to nursing salary in Delhi." />
      </Head>
      <section className="bg-white py-12">
        <div className="container-custom max-w-4xl">
          <h1>Nursing Salary in Delhi</h1>
          <p>Salary depends on government rules, hospital type and pay level in Delhi.</p>

          <h2>Related State Guides</h2>
          <ul>
            <li><Link to="/nursing-salary-rajasthan">Nursing Salary in Rajasthan</Link></li>
            <li><Link to="/nursing-salary-up">Nursing Salary in Uttar Pradesh</Link></li>
          </ul>

          <NprepCTA />
        </div>
      </section>
    </>
  );
};

export default NursingSalaryDelhi;

import React from 'react';
import Head from 'next/head';
import { Link } from 'react-router-dom';
import NprepCTA from '../components/NprepCTA';

const NursingSalaryRajasthan = () => {
  return (
    <>
      <Head>
        <title>Nursing Salary in Rajasthan</title>
        <meta name="description" content="State-wise guide to nursing salary in Rajasthan." />
      </Head>
      <section className="bg-white py-12">
        <div className="container-custom max-w-4xl">
          <h1>Nursing Salary in Rajasthan</h1>
          <p>Salary depends on state government rules and pay level.</p>

          <h2>Related State Guides</h2>
          <ul>
            <li><Link to="/nursing-salary-delhi">Nursing Salary in Delhi</Link></li>
            <li><Link to="/nursing-salary-up">Nursing Salary in Uttar Pradesh</Link></li>
          </ul>

          <NprepCTA />
        </div>
      </section>
    </>
  );
};

export default NursingSalaryRajasthan;

import React from 'react';
import Head from 'next/head';
import { Link } from 'react-router-dom';
import NprepCTA from '../components/NprepCTA';

const NursingSalaryUp = () => {
  return (
    <>
      <Head>
        <title>Nursing Salary in Uttar Pradesh</title>
        <meta name="description" content="State-wise guide to nursing salary in Uttar Pradesh." />
      </Head>
      <section className="bg-white py-12">
        <div className="container-custom max-w-4xl">
          <h1>Nursing Salary in Uttar Pradesh</h1>
          <p>Salary depends on state government rules and pay level.</p>

          <h2>Related State Guides</h2>
          <ul>
            <li><Link to="/nursing-salary-delhi">Nursing Salary in Delhi</Link></li>
            <li><Link to="/nursing-salary-rajasthan">Nursing Salary in Rajasthan</Link></li>
          </ul>

          <NprepCTA />
        </div>
      </section>
    </>
  );
};

export default NursingSalaryUp;

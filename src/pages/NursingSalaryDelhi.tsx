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

      <section className="py-16 text-center bg-gray-50 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Nursing Salary in Delhi</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Salary depends on government rules, hospital type and pay level in Delhi.</p>
        </div>
      </section>

      <section className="py-12 px-6 bg-white">
        <div className="max-w-6xl mx-auto p-6 rounded-2xl shadow-md bg-white border border-gray-100">
          <h2 className="text-2xl font-semibold mt-0 mb-3">Related State Guides</h2>
          <ul className="space-y-2 text-gray-600">
            <li>• <Link to="/nursing-salary-rajasthan" className="text-primary hover:underline">Nursing Salary in Rajasthan</Link></li>
            <li>• <Link to="/nursing-salary-up" className="text-primary hover:underline">Nursing Salary in Uttar Pradesh</Link></li>
          </ul>
        </div>
      </section>

      <NprepCTA />
    </>
  );
};

export default NursingSalaryDelhi;

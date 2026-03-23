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

      <section className="py-16 text-center bg-gray-50 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">NHM Nursing Salary</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            NHM nursing salary varies across states and depends on program norms and contract structure.
          </p>
        </div>
      </section>

      <section className="py-12 px-6 bg-white">
        <div className="max-w-6xl mx-auto p-6 rounded-2xl shadow-md bg-white border border-gray-100">
          <h2 className="text-2xl font-semibold mt-0 mb-3">Salary Structure</h2>
          <p className="text-gray-600 leading-relaxed mb-0">Compensation is usually a fixed monthly package with state-specific revisions.</p>
        </div>
      </section>

      <section className="py-12 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto p-6 rounded-2xl shadow-md bg-white">
          <h2 className="text-2xl font-semibold mt-0 mb-3">Related Guides</h2>
          <ul className="space-y-2 text-gray-600">
            <li>• <Link to="/nursing-officer-salary" className="text-primary hover:underline">Salary Overview</Link></li>
            <li>• <Link to="/staff-nurse-salary" className="text-primary hover:underline">Staff Nurse Salary</Link></li>
            <li>• <Link to="/nursing-officer-career-growth" className="text-primary hover:underline">Career Growth</Link></li>
          </ul>
        </div>
      </section>

      <NprepCTA />
    </>
  );
};

export default NhmNursingSalary;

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

      <section className="py-16 text-center bg-gray-50 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">RRB Nursing Salary</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            RRB nursing posts generally follow Level 7 pay structure in central government service.
          </p>
        </div>
      </section>

      <section className="py-12 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl shadow-md bg-white border border-gray-100">
            <h2 className="text-2xl font-semibold mt-0 mb-3">Basic Pay</h2>
            <p className="text-gray-600 leading-relaxed mb-0">₹44,900 (entry level in Level 7)</p>
          </div>
          <div className="p-6 rounded-2xl shadow-md bg-white border border-gray-100">
            <h2 className="text-2xl font-semibold mt-0 mb-3">Allowances</h2>
            <ul className="space-y-2 text-gray-600">
              <li>• Dearness Allowance</li>
              <li>• House Rent Allowance</li>
              <li>• Transport Allowance</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-12 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto p-6 rounded-2xl shadow-md bg-white">
          <h2 className="text-2xl font-semibold mt-0 mb-3">Related Guides</h2>
          <ul className="space-y-2 text-gray-600">
            <li>• <Link to="/aiims-nursing-officer-salary" className="text-primary hover:underline">AIIMS Salary</Link></li>
            <li>• <Link to="/nursing-officer-job-profile" className="text-primary hover:underline">Job Profile</Link></li>
            <li>• <Link to="/nursing-officer-career-growth" className="text-primary hover:underline">Career Growth</Link></li>
          </ul>
        </div>
      </section>

      <NprepCTA />
    </>
  );
};

export default RrbNursingSalary;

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

      <section className="py-16 text-center bg-gray-50 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">ESIC Nursing Officer Salary</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            ESIC nursing officers receive salary under government pay levels with standard allowances.
          </p>
        </div>
      </section>

      <section className="py-12 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl shadow-md bg-white border border-gray-100">
            <h2 className="text-2xl font-semibold mt-0 mb-3">Pay Scale Snapshot</h2>
            <p className="text-gray-600 leading-relaxed mb-0">Entry roles are aligned to Level 7 in many ESIC recruitments.</p>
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
            <li>• <Link to="/rrb-nursing-salary" className="text-primary hover:underline">RRB Salary</Link></li>
            <li>• <Link to="/nursing-officer-salary" className="text-primary hover:underline">Salary Overview</Link></li>
          </ul>
        </div>
      </section>

      <NprepCTA />
    </>
  );
};

export default EsicNursingOfficerSalary;

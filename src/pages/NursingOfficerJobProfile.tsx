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

      <section className="py-16 text-center bg-gray-50 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Nursing Officer Job Profile</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Nursing officers are responsible for patient care, treatment assistance and maintaining clinical records.
          </p>
        </div>
      </section>

      <section className="py-12 px-6 bg-white">
        <div className="max-w-6xl mx-auto p-6 rounded-2xl shadow-md bg-white border border-gray-100">
          <h2 className="text-2xl font-semibold mt-0 mb-3">Core Responsibilities</h2>
          <ul className="space-y-2 text-gray-600">
            <li>• Patient assessment and bedside care</li>
            <li>• Medication administration and procedure support</li>
            <li>• Record keeping and reporting</li>
            <li>• Coordination with doctors and hospital departments</li>
          </ul>
        </div>
      </section>

      <section className="py-12 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto p-6 rounded-2xl shadow-md bg-white">
          <h2 className="text-2xl font-semibold mt-0 mb-3">Related Pages</h2>
          <ul className="space-y-2 text-gray-600">
            <li>• <Link to="/nursing-officer-career-growth" className="text-primary hover:underline">Career Growth</Link></li>
            <li>• <Link to="/nursing-officer-salary" className="text-primary hover:underline">Salary Overview</Link></li>
          </ul>
        </div>
      </section>

      <NprepCTA />
    </>
  );
};

export default NursingOfficerJobProfile;

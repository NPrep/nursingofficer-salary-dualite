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

      <section className="py-16 text-center bg-gray-50 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Nursing Officer Career Growth</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Nursing officers can be promoted to senior nursing officer, nursing superintendent and administrative roles.
          </p>
        </div>
      </section>

      <section className="py-12 px-6 bg-white">
        <div className="max-w-6xl mx-auto p-6 rounded-2xl shadow-md bg-white border border-gray-100">
          <h2 className="text-2xl font-semibold mt-0 mb-3">Promotion Structure</h2>
          <ul className="space-y-2 text-gray-600">
            <li>• Nursing Officer</li>
            <li>• Senior Nursing Officer</li>
            <li>• Nursing Superintendent</li>
            <li>• Administrative Nursing Roles</li>
          </ul>
        </div>
      </section>

      <section className="py-12 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto p-6 rounded-2xl shadow-md bg-white">
          <h2 className="text-2xl font-semibold mt-0 mb-3">Related Pages</h2>
          <ul className="space-y-2 text-gray-600">
            <li>• <Link to="/nursing-officer-job-profile" className="text-primary hover:underline">Job Profile</Link></li>
            <li>• <Link to="/nursing-officer-salary" className="text-primary hover:underline">Salary Overview</Link></li>
          </ul>
        </div>
      </section>

      <NprepCTA />
    </>
  );
};

export default NursingOfficerCareerGrowth;

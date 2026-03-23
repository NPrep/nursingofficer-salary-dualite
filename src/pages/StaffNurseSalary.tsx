import React from 'react';
import Head from 'next/head';
import { Link } from 'react-router-dom';
import NprepCTA from '../components/NprepCTA';

const StaffNurseSalary = () => {
  return (
    <>
      <Head>
        <title>Staff Nurse Salary in India</title>
        <meta name="description" content="Staff Nurse salary in India for government and private sector roles." />
      </Head>

      <section className="py-16 text-center bg-gray-50 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Staff Nurse Salary in India</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Staff nurse salary varies based on government and private sector jobs.</p>
        </div>
      </section>

      <section className="py-12 px-6 bg-white">
        <div className="max-w-6xl mx-auto p-6 rounded-2xl shadow-md bg-white border border-gray-100">
          <h2 className="text-2xl font-semibold mt-0 mb-3">Salary Factors</h2>
          <ul className="space-y-2 text-gray-600">
            <li>• Employer type (government or private)</li>
            <li>• State pay rules</li>
            <li>• Experience and role level</li>
          </ul>
        </div>
      </section>

      <section className="py-12 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto p-6 rounded-2xl shadow-md bg-white">
          <h2 className="text-2xl font-semibold mt-0 mb-3">Related Pages</h2>
          <ul className="space-y-2 text-gray-600">
            <li>• <Link to="/nursing-officer-salary" className="text-primary hover:underline">Nursing Officer Salary Overview</Link></li>
            <li>• <Link to="/nursing-salary-delhi" className="text-primary hover:underline">Nursing Salary in Delhi</Link></li>
            <li>• <Link to="/nursing-salary-rajasthan" className="text-primary hover:underline">Nursing Salary in Rajasthan</Link></li>
            <li>• <Link to="/nursing-salary-up" className="text-primary hover:underline">Nursing Salary in Uttar Pradesh</Link></li>
          </ul>
        </div>
      </section>

      <NprepCTA />
    </>
  );
};

export default StaffNurseSalary;

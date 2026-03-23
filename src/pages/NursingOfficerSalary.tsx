import React from 'react';
import Head from 'next/head';
import { Link } from 'react-router-dom';
import NprepCTA from '../components/NprepCTA';

const NursingOfficerSalary = () => {
  return (
    <>
      <Head>
        <title>Nursing Officer Salary Overview</title>
        <meta name="description" content="Master overview of Nursing Officer salary in India by pay level and experience." />
      </Head>

      <section className="py-16 text-center bg-gray-50 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Nursing Officer Salary Overview</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Government nursing officers receive salary based on pay level and experience.</p>
        </div>
      </section>

      <section className="py-12 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl shadow-md bg-white border border-gray-100">
            <h2 className="text-2xl font-semibold mt-0 mb-3">Included in Salary</h2>
            <ul className="space-y-2 text-gray-600">
              <li>• Basic Pay</li>
              <li>• Dearness Allowance</li>
              <li>• House Rent Allowance</li>
              <li>• Transport Allowance</li>
            </ul>
          </div>
          <div className="p-6 rounded-2xl shadow-md bg-white border border-gray-100">
            <h2 className="text-2xl font-semibold mt-0 mb-3">Popular Salary Pages</h2>
            <ul className="space-y-2 text-gray-600">
              <li>• <Link to="/aiims-nursing-officer-salary" className="text-primary hover:underline">AIIMS Salary</Link></li>
              <li>• <Link to="/rrb-nursing-salary" className="text-primary hover:underline">RRB Salary</Link></li>
              <li>• <Link to="/esic-nursing-officer-salary" className="text-primary hover:underline">ESIC Salary</Link></li>
              <li>• <Link to="/staff-nurse-salary" className="text-primary hover:underline">Staff Nurse Salary</Link></li>
            </ul>
          </div>
        </div>
      </section>

      <NprepCTA />
    </>
  );
};

export default NursingOfficerSalary;

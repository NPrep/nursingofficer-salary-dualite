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
      <section className="bg-white py-12">
        <div className="container-custom max-w-4xl">
          <h1>Staff Nurse Salary in India</h1>
          <p>Staff nurse salary varies based on government and private sector jobs.</p>

          <h2>Salary Factors</h2>
          <ul>
            <li>Employer type (government or private)</li>
            <li>State pay rules</li>
            <li>Experience and role level</li>
          </ul>

          <h2>Related Pages</h2>
          <ul>
            <li><Link to="/nursing-officer-salary">Nursing Officer Salary Overview</Link></li>
            <li><Link to="/nursing-salary-delhi">Nursing Salary in Delhi</Link></li>
            <li><Link to="/nursing-salary-rajasthan">Nursing Salary in Rajasthan</Link></li>
            <li><Link to="/nursing-salary-up">Nursing Salary in Uttar Pradesh</Link></li>
          </ul>

          <NprepCTA />
        </div>
      </section>
    </>
  );
};

export default StaffNurseSalary;

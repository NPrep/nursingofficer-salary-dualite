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
      <section className="bg-white py-12">
        <div className="container-custom max-w-4xl">
          <h1>Nursing Officer Salary Overview</h1>
          <p>Government nursing officers receive salary based on pay level and experience.</p>

          <h2>Included in Salary</h2>
          <ul>
            <li>Basic Pay</li>
            <li>Dearness Allowance</li>
            <li>House Rent Allowance</li>
            <li>Transport Allowance</li>
          </ul>

          <h2>Popular Salary Pages</h2>
          <ul>
            <li><Link to="/aiims-nursing-officer-salary">AIIMS Salary</Link></li>
            <li><Link to="/rrb-nursing-salary">RRB Salary</Link></li>
            <li><Link to="/esic-nursing-officer-salary">ESIC Salary</Link></li>
            <li><Link to="/staff-nurse-salary">Staff Nurse Salary</Link></li>
          </ul>

          <NprepCTA />
        </div>
      </section>
    </>
  );
};

export default NursingOfficerSalary;

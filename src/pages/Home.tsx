import React from 'react';
import Head from 'next/head';
import { Link } from 'react-router-dom';
import NprepCTA from '../components/NprepCTA';

const Home = () => {
  return (
    <>
      <Head>
        <title>Nursing Officer Salary in India | Nursing Career + Salary Guide</title>
        <meta
          name="description"
          content="Career guidance portal for nursing officers with salary details, pay scale breakdown, allowances, job profile, and career growth in India."
        />
      </Head>

      <section className="bg-white py-12">
        <div className="container-custom max-w-4xl">
          <h1>Nursing Officer Salary in India</h1>

          <p>
            Nursing officers working in government hospitals receive salary based on pay level, allowances and
            experience.
          </p>

          <h2>Popular Salary Topics</h2>
          <ul>
            <li>
              <Link to="/aiims-nursing-officer-salary">AIIMS Nursing Officer Salary</Link>
            </li>
            <li>
              <Link to="/rrb-nursing-salary">RRB Nursing Salary</Link>
            </li>
            <li>
              <Link to="/esic-nursing-officer-salary">ESIC Nursing Officer Salary</Link>
            </li>
            <li>
              <Link to="/staff-nurse-salary">Staff Nurse Salary</Link>
            </li>
          </ul>

          <h2>What You Will Learn</h2>
          <ul>
            <li>Pay scale</li>
            <li>Allowances</li>
            <li>
              <Link to="/nursing-officer-job-profile">Job profile</Link>
            </li>
            <li>
              <Link to="/nursing-officer-career-growth">Career growth</Link>
            </li>
          </ul>

          <h2>Explore More Salary Guides</h2>
          <ul>
            <li>
              <Link to="/nursing-officer-salary">Nursing Officer Salary Overview</Link>
            </li>
            <li>
              <Link to="/nhm-nursing-salary">NHM Nursing Salary</Link>
            </li>
            <li>
              <Link to="/nursing-salary-delhi">Nursing Salary in Delhi</Link>
            </li>
            <li>
              <Link to="/nursing-salary-rajasthan">Nursing Salary in Rajasthan</Link>
            </li>
            <li>
              <Link to="/nursing-salary-up">Nursing Salary in Uttar Pradesh</Link>
            </li>
          </ul>

          <NprepCTA />
        </div>
      </section>
    </>
  );
};

export default Home;

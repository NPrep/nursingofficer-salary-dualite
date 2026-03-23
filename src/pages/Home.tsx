import React from 'react';
import Head from 'next/head';
import { Link } from 'react-router-dom';
import NprepCTA from '../components/NprepCTA';

const Home = () => {
  const popularTopics = [
    { title: 'AIIMS Nursing Officer Salary', to: '/aiims-nursing-officer-salary', desc: 'Level 7 pay scale, allowances and growth path.' },
    { title: 'RRB Nursing Salary', to: '/rrb-nursing-salary', desc: 'Railway nursing pay structure and in-hand range.' },
    { title: 'ESIC Nursing Officer Salary', to: '/esic-nursing-officer-salary', desc: 'ESIC salary components and pay level insights.' },
    { title: 'Staff Nurse Salary', to: '/staff-nurse-salary', desc: 'Government and private sector staff nurse pay.' },
  ];

  return (
    <>
      <Head>
        <title>Nursing Officer Salary in India | Nursing Career + Salary Guide</title>
        <meta
          name="description"
          content="Career guidance portal for nursing officers with salary details, pay scale breakdown, allowances, job profile, and career growth in India."
        />
      </Head>

      <section className="py-16 text-center bg-gray-50 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Nursing Officer Salary in India</h1>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Nursing officers working in government hospitals receive salary based on pay level, allowances and
            experience.
          </p>
        </div>
      </section>

      <section className="py-12 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-semibold mt-0 mb-3">Popular Salary Topics</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {popularTopics.map((topic) => (
              <Link key={topic.title} to={topic.to} className="p-6 rounded-2xl shadow-md bg-white border border-gray-100 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{topic.title}</h3>
                <p className="text-gray-600 leading-relaxed">{topic.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl shadow-md bg-white">
            <h2 className="text-2xl font-semibold mt-0 mb-3">What You Will Learn</h2>
            <ul className="space-y-2 text-gray-600">
              <li>• Pay scale</li>
              <li>• Allowances</li>
              <li>• Job profile</li>
              <li>• Career growth</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl shadow-md bg-white">
            <h2 className="text-2xl font-semibold mt-0 mb-3">Explore More Guides</h2>
            <ul className="space-y-2 text-gray-600">
              <li>• <Link to="/nursing-officer-salary" className="text-primary hover:underline">Nursing Officer Salary Overview</Link></li>
              <li>• <Link to="/nhm-nursing-salary" className="text-primary hover:underline">NHM Nursing Salary</Link></li>
              <li>• <Link to="/nursing-officer-job-profile" className="text-primary hover:underline">Nursing Officer Job Profile</Link></li>
              <li>• <Link to="/nursing-officer-career-growth" className="text-primary hover:underline">Nursing Officer Career Growth</Link></li>
              <li>• <Link to="/nursing-salary-delhi" className="text-primary hover:underline">Nursing Salary in Delhi</Link></li>
            </ul>
          </div>
        </div>
      </section>

      <NprepCTA />
    </>
  );
};

export default Home;

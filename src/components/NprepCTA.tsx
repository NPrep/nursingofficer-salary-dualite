import React from 'react';

const NprepCTA = () => {
  return (
    <section className="mt-12 rounded-xl border border-blue-100 bg-blue-50 p-6">
      <h2 className="mt-0 text-2xl font-bold text-gray-900">Start Your Nursing Career Preparation</h2>
      <p className="text-gray-700">
        Prepare for nursing officer exams with mock tests and practice questions on NPrep.
      </p>
      <a
        href="https://nprep.in"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block rounded-md bg-primary px-5 py-2 font-semibold text-white transition-colors hover:bg-primary-dark"
      >
        Start Preparation
      </a>
    </section>
  );
};

export default NprepCTA;

import React from 'react';

const NprepCTA = () => {
  return (
    <section className="py-12 px-6 bg-white">
      <div className="max-w-6xl mx-auto rounded-2xl border border-blue-100 bg-blue-50 p-8 shadow-sm">
        <h2 className="text-2xl font-semibold mt-0 mb-3 text-gray-900">Start Your Nursing Career Preparation</h2>
        <p className="text-gray-600 leading-relaxed mb-0">
          Prepare for nursing officer exams with mock tests and practice questions on NPrep.
        </p>
        <a
          href="https://nprep.in"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700"
        >
          Start Now
        </a>
      </div>
    </section>
  );
};

export default NprepCTA;

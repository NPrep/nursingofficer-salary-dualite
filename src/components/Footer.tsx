import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-800 pt-12 pb-8 mt-auto border-t border-gray-200">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-primary mt-0">NursingOfficerSalary.com</h3>
            <p className="text-gray-600 text-sm max-w-md">
              Career guidance portal focused on salary details, job profiles, allowances and career growth for nursing
              officers in India.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-900">Salary Pages</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/nursing-officer-salary" className="hover:text-primary transition-colors">Nursing Officer Salary</Link></li>
              <li><Link to="/aiims-nursing-officer-salary" className="hover:text-primary transition-colors">AIIMS Salary</Link></li>
              <li><Link to="/rrb-nursing-salary" className="hover:text-primary transition-colors">RRB Salary</Link></li>
              <li><Link to="/esic-nursing-officer-salary" className="hover:text-primary transition-colors">ESIC Salary</Link></li>
              <li><Link to="/staff-nurse-salary" className="hover:text-primary transition-colors">Staff Nurse Salary</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-900">Career Pages</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/nursing-officer-job-profile" className="hover:text-primary transition-colors">Job Profile</Link></li>
              <li><Link to="/nursing-officer-career-growth" className="hover:text-primary transition-colors">Career Growth</Link></li>
              <li><Link to="/nursing-salary-delhi" className="hover:text-primary transition-colors">Delhi Salary</Link></li>
              <li><Link to="/nursing-salary-rajasthan" className="hover:text-primary transition-colors">Rajasthan Salary</Link></li>
              <li><Link to="/nursing-salary-up" className="hover:text-primary transition-colors">UP Salary</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-300 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} NursingOfficerSalary.com. All rights reserved.</p>
          <p className="mt-2 text-xs max-w-3xl mx-auto">
            Disclaimer: This is not an official government portal. Salary details are informational and can vary based
            on posting location and latest government orders.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

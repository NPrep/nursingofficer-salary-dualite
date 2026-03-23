import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Stethoscope } from 'lucide-react';
import clsx from 'clsx';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Nursing Officer Salary', path: '/nursing-officer-salary' },
    { name: 'AIIMS Salary', path: '/aiims-nursing-officer-salary' },
    { name: 'RRB Salary', path: '/rrb-nursing-salary' },
    { name: 'ESIC Salary', path: '/esic-nursing-officer-salary' },
    { name: 'Staff Nurse Salary', path: '/staff-nurse-salary' },
    { name: 'Job Profile', path: '/nursing-officer-job-profile' },
    { name: 'Career Growth', path: '/nursing-officer-career-growth' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-primary p-1.5 rounded text-white">
                <Stethoscope size={24} />
              </div>
              <span className="font-bold text-xl tracking-tight text-primary-dark">
                NursingOfficer<span className="text-primary">Salary</span>
              </span>
            </Link>
          </div>

          <div className="hidden md:flex md:items-center md:space-x-1 overflow-x-auto">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={clsx(
                  'px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors',
                  isActive(link.path)
                    ? 'text-primary bg-blue-50'
                    : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden nprep-mobile-drawer">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={clsx(
                  'block px-3 py-2 rounded-md text-base font-medium',
                  isActive(link.path)
                    ? 'text-primary bg-blue-50'
                    : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import { RouterWrapper } from './next/RouterWrapper';
import AiimsNursingOfficerSalary from './pages/AiimsNursingOfficerSalary';
import RrbNursingSalary from './pages/RrbNursingSalary';
import EsicNursingOfficerSalary from './pages/EsicNursingOfficerSalary';
import NhmNursingSalary from './pages/NhmNursingSalary';
import NursingOfficerSalary from './pages/NursingOfficerSalary';
import NursingOfficerJobProfile from './pages/NursingOfficerJobProfile';
import NursingOfficerCareerGrowth from './pages/NursingOfficerCareerGrowth';
import StaffNurseSalary from './pages/StaffNurseSalary';
import NursingSalaryDelhi from './pages/NursingSalaryDelhi';
import NursingSalaryRajasthan from './pages/NursingSalaryRajasthan';
import NursingSalaryUp from './pages/NursingSalaryUp';

const ScrollToTopHelper = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

type AppProps = {
  initialPath?: string;
};

function App({ initialPath = '/' }: AppProps) {
  return (
    <RouterWrapper initialPath={initialPath}>
      <ScrollToTopHelper />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nursing-officer-salary" element={<NursingOfficerSalary />} />
          <Route path="/aiims-nursing-officer-salary" element={<AiimsNursingOfficerSalary />} />
          <Route path="/rrb-nursing-salary" element={<RrbNursingSalary />} />
          <Route path="/esic-nursing-officer-salary" element={<EsicNursingOfficerSalary />} />
          <Route path="/nhm-nursing-salary" element={<NhmNursingSalary />} />
          <Route path="/nursing-officer-job-profile" element={<NursingOfficerJobProfile />} />
          <Route path="/nursing-officer-career-growth" element={<NursingOfficerCareerGrowth />} />
          <Route path="/staff-nurse-salary" element={<StaffNurseSalary />} />
          <Route path="/nursing-salary-delhi" element={<NursingSalaryDelhi />} />
          <Route path="/nursing-salary-rajasthan" element={<NursingSalaryRajasthan />} />
          <Route path="/nursing-salary-up" element={<NursingSalaryUp />} />
        </Routes>
      </Layout>
    </RouterWrapper>
  );
}

export default App;

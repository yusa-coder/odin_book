// components/layout/PageLayout.jsx
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import './PageLayout.css';

const PageLayout = ({ children, hideSidebar = false }) => {
  return (
    <div className="page-layout">
      <Navbar />
      <div className="page-container">
        <main className="page-main">{children}</main>
        {!hideSidebar && <Sidebar />}
      </div>
    </div>
  );
};

export default PageLayout;
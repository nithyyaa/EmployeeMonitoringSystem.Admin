import "./AdminLayout.css";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

type AdminLayoutProps = {
  children: React.ReactNode;
};

function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="admin-layout">
      <Sidebar />

      <div className="admin-wrapper">
        <Navbar />

        <main className="admin-main">{children}</main>
      </div>
    </div>
  );
}

export default AdminLayout;

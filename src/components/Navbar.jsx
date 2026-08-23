import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ArrowLeftRight,
  CircleCheckBig,
  History,
  ShieldCheck,
  CircleHelp,
  Bell,
} from "lucide-react";

const Icon = ({ children }) => (
  <span className="nav-icon">{children}</span>
);

function Navbar() {
  const navItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={19} strokeWidth={2} />,
    },
    {
      name: "Transactions",
      path: "/transactions",
      icon: <ArrowLeftRight size={19} strokeWidth={2} />,
    },
    {
      name: "Reconcile",
      path: "/reconciliation",
      icon: <CircleCheckBig size={19} strokeWidth={2} />,
    },
    {
      name: "History",
      path: "/history",
      icon: <History size={19} strokeWidth={2} />,
    },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <ShieldCheck size={24} />
        </div>

        <div>
          <h2>PayRecon</h2>
          <span>PAYMENT OPERATIONS</span>
        </div>
      </div>

      <div className="sidebar-divider" />

      <p className="nav-label">MONITORING</p>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `nav-item ${isActive ? "active" : ""}`
            }
          >
            <Icon>{item.icon}</Icon>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="system-status">
          <i />
          System operational
        </div>

        <div className="support-card">
          <div className="support-icon">
            <CircleHelp size={17} />
          </div>

          <div>
            <strong>Need help?</strong>
            <span>Payment support center</span>
          </div>
        </div>

        <div className="user-profile">
          <div className="user-avatar">PR</div>

          <div>
            <strong>PayRecon Admin</strong>
            <span>ADMIN</span>
          </div>

          <Bell size={17} className="profile-bell" />
        </div>
      </div>
    </aside>
  );
}

export default Navbar;
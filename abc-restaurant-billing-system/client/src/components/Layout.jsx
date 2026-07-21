import { NavLink, Outlet } from "react-router-dom";

const navItems = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/tables", label: "Tables" },
  { to: "/menu", label: "Menu" },
  { to: "/orders", label: "Orders" },
  { to: "/bills", label: "Bills" },
];

export default function Layout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <h2>ABC Restaurant Admin</h2>
          <p className="small-text">
            Manage tables, menu, orders, and billing.
          </p>
        </div>

        <nav className="nav-list">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-link${isActive ? " active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <footer>Built for restaurant operations.</footer>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

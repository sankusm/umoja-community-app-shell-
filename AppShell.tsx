import { NavLink, Outlet } from "react-router-dom";
import { filterEnabledModules, platformModules } from "../modules";

const enabledModules = filterEnabledModules(platformModules);

export default function AppShell() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink className="brand" to="/" aria-label="Umoja home">
          <span className="brand-mark">U</span>
          <span>Umoja</span>
        </NavLink>
        <span className="topbar-caption">Community platform</span>
      </header>

      <div className="app-layout">
        <aside className="sidebar" aria-label="Main navigation">
          <p className="nav-heading">WORKSPACE</p>
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            <span aria-hidden="true">▦</span> Communities
          </NavLink>
          {enabledModules.length > 0 && (
            <>
              <p className="nav-heading modules-heading">MODULES</p>
              {enabledModules.map((module) => (
                <NavLink key={module.id} to={module.path} className="nav-link">
                  <span aria-hidden="true">◇</span> {module.name}
                </NavLink>
              ))}
            </>
          )}
          <div className="sidebar-footer">Umoja · Connect and grow</div>
        </aside>

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

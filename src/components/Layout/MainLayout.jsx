import { Link, NavLink, Outlet } from "react-router-dom";

const linkClassName = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition ${
    isActive
      ? "bg-amber-300 text-slate-900 shadow-sm"
      : "text-slate-100 hover:bg-white/15"
  }`;

const MainLayout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-indigo-50 via-sky-50 to-cyan-50">
      {/* header */}
      <header className="border-b border-indigo-700/40 bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 shadow-md">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-lg font-bold tracking-wide text-white">
            My Project
          </Link>
          <div className="flex items-center gap-2">
            <NavLink to="/" end className={linkClassName}>
              Home
            </NavLink>
            <NavLink to="/contact" className={linkClassName}>
              Contact
            </NavLink>
            <NavLink to="/use-state" className={linkClassName}>
              useState
            </NavLink>
            <NavLink to="/use-effect" className={linkClassName}>
              useEffect
            </NavLink>
          </div>
        </nav>
      </header>

      {/* body-content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <Outlet />
      </main>

      {/* footer */}
      <footer className="border-t border-indigo-700/40 bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 shadow-md">
        <div className="mx-auto w-full max-w-6xl px-4 py-3 text-sm font-medium text-white">
          © {new Date().getFullYear()} My Project
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;

import { NavLink, Link } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-badge">LF</span>
          <span>
            <strong>Campus Lost &amp; Found</strong>
            <small>Student Item Recovery Portal</small>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Dashboard
          </NavLink>
          <NavLink to="/browse" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Browse Items
          </NavLink>
          <NavLink to="/report" className={({ isActive }) => (isActive ? 'nav-link btn-nav active' : 'nav-link btn-nav')}>
            + Report Item
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;

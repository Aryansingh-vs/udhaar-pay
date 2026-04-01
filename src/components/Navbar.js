import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link className="brand" to="/">
          <span>Udhaar Pay</span>
        </Link>

        <nav className="top-menu" aria-label="Main">
          <a className="nav-link" href="/#home">Home</a>
          <a className="nav-link" href="/#features">Features</a>
          <a className="nav-link" href="/#how-it-works">How it Works</a>
          <Link className="nav-link" to="/contact">Contact</Link>
        </nav>

        <nav className="nav-actions" aria-label="Authentication">
          <Link className="nav-btn nav-btn-outline" to="/login">
            Login
          </Link>
          <Link className="nav-btn nav-btn-solid" to="/signup">
            Get Started
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;

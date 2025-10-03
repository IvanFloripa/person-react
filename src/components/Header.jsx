import { Link } from 'react-router-dom';

function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/">My App</Link>
      <div className="navbar-nav">
        <Link className="nav-link" to="/">Home</Link>
        <Link className="nav-link" to="/person">Person</Link>
        <Link className="nav-link" to="/person-list">Person List</Link>
      </div>
    </nav>
  );
}

export default Header;

import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function Navbar() {
  const { items } = useReadingList();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-link">
          <span className="brand-mark" aria-hidden="true">
            A
          </span>
          <span className="brand-text">
            <span className="brand-title">Athenaeum</span>
            <span className="brand-subtitle">Public Lending Catalog</span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'nav-link nav-link-active' : 'nav-link'
            }
          >
            Catalog
          </NavLink>
          <NavLink
            to="/spaces/book"
            className={({ isActive }) =>
              isActive ? 'nav-link nav-link-active' : 'nav-link'
            }
          >
            Space Booking
          </NavLink>
          <Link to="/reading-list" className="reading-list-badge" aria-label="Reading list count">
            Reading List ({items.length})
          </Link>
          {token ? (
            <button
              type="button"
              onClick={handleLogout}
              className="nav-button"
            >
              Sign out
            </button>
          ) : (
            <div className="nav-auth-group">
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  isActive ? 'nav-link nav-link-active' : 'nav-link'
                }
              >
                Sign in
              </NavLink>
              <NavLink
                to="/register"
                className="nav-link nav-link-primary"
              >
                Register
              </NavLink>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}


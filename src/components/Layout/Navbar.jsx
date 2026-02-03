import { Link } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="container nav-content">
                <Link to="/" className="logo">
                    <img src="/logo.png" alt="Maxx Fitness" className="logo-img" />
                    <span>MAXX FITNESS</span>
                </Link>

                {/* Desktop Menu */}
                <div className="nav-links desktop-only">
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/about" className="nav-link">About</Link>
                    <Link to="/contact" className="nav-link">Contact</Link>
                </div>

                <div className="nav-actions desktop-only">
                    <Link to="/login" className="btn btn-outline small">Login</Link>
                    <Link to="/signup" className="btn btn-primary small">Join Now</Link>
                </div>

                {/* Mobile Toggle */}
                <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X color="var(--primary)" /> : <Menu color="var(--primary)" />}
                </button>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="mobile-menu">
                        <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
                        <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
                        <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
                        <div className="mobile-actions">
                            <Link to="/login" className="btn btn-outline" onClick={() => setIsOpen(false)}>Login</Link>
                            <Link to="/signup" className="btn btn-primary" onClick={() => setIsOpen(false)}>Join Now</Link>
                        </div>
                    </div>
                )}
            </div>

            <style>{`
        .navbar {
          background-color: rgba(18, 18, 18, 0.95);
          backdrop-filter: blur(10px);
          position: sticky;
          top: 0;
          z-index: 1000;
          border-bottom: 1px solid rgba(244, 208, 63, 0.1);
          padding: 1rem 0;
        }

        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 800;
          font-size: 1.5rem;
          color: var(--primary);
          text-transform: uppercase;
        }

        .logo-img {
          height: 40px;
          width: auto;
        }

        .nav-links {
          display: flex;
          gap: 2rem;
        }

        .nav-link {
          font-weight: 500;
          font-size: 1.1rem;
        }

        .nav-link:hover {
          color: var(--primary);
        }

        .nav-actions {
          display: flex;
          gap: 1rem;
        }

        .small {
          padding: 8px 16px;
          font-size: 0.9rem;
        }

        .mobile-toggle {
          display: none;
          background: none;
        }

        .mobile-menu {
          display: none;
        }

        @media (max-width: 768px) {
          .desktop-only {
            display: none;
          }

          .mobile-toggle {
            display: block;
          }

          .mobile-menu {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: var(--card-bg);
            padding: 2rem;
            gap: 1.5rem;
            border-bottom: 1px solid var(--primary);
          }
          
          .mobile-menu a {
             font-size: 1.2rem;
             text-align: center;
          }

          .mobile-actions {
             display: flex;
             flex-direction: column;
             gap: 1rem;
             margin-top: 1rem;
          }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;

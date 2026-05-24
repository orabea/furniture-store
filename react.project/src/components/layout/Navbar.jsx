import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Navbar.css'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-en">RICH</span>
          <span className="brand-divider">|</span>
          <span className="brand-ar">اثاث راقي</span>
        </Link>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>
            المنتجات
          </Link>

          {user ? (
            <>
              {user.role === 'admin' && (
                <Link to="/admin" className={`nav-link ${isActive('/admin') ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>
                  لوحة التحكم
                </Link>
              )}
              <span className="nav-user">
                <span className="user-dot" />
                {user.name}
              </span>
              <button className="nav-btn-ghost" onClick={handleLogout}>خروج</button>
            </>
          ) : (
            <>
              <Link to="/login" className={`nav-link ${isActive('/login') ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>
                دخول
              </Link>
              <Link to="/register" className="nav-btn-gold" onClick={() => setMenuOpen(false)}>
                تسجيل
              </Link>
            </>
          )}
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(v => !v)}>
          <span /><span /><span />
        </button>
      </div>

      <div className="navbar-line" />
    </nav>
  )
}

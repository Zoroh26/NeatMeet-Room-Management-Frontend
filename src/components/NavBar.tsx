import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const classes = {
  main: 'bg-white border-b-4 border-black shadow-[0_4px_0px_0px_#000] sticky top-0 z-50',
  container: 'w-full max-w-[2000px] mx-auto lg:px-36 px-4',
  navWrapper: 'flex justify-between items-center h-16',
  
  // Fixed logo
  logoContainer: 'flex-shrink-0',
  logo: 'sm:text-3xl text-xl font-black text-red-500 uppercase  transform ',
  
  // Fixed navigation with proper active styling
  desktopNav: 'hidden md:block -ml-16',
  navList: 'flex items-center gap-4',
  
  // Mobile menu styling
  mobileMenuButton: 'md:hidden',
  menuButton: 'text-black font-black p-2 border-2 border-black bg-white hover:bg-red-500 hover:text-white transition-all duration-200 shadow-[2px_2px_0px_0px_#000]',
  mobileNav: 'md:hidden border-t-4 border-black bg-white',
  mobileNavList: 'p-4 space-y-2',
}

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, logout } = useAuth()

  const navItems = [
    { name: 'Employees', href: '/employees' },
    { name: 'View Rooms', href: '/rooms' },
    { name: 'View Bookings', href: '/bookings' },
  
  ]

  // Function to get proper styling based on active state
  const getNavLinkClass = ({ isActive }: { isActive: boolean }) => {
    return isActive 
      ? 'text-white font-black px-4 py-2 text-sm uppercase tracking-wide border-2 border-black bg-red-500 shadow-[2px_2px_0px_0px_#000] transition-all duration-200'
      : 'text-black font-black px-4 py-2 text-sm uppercase tracking-wide border-2 border-black bg-white hover:bg-red-500 hover:text-white transition-all duration-200 shadow-[2px_2px_0px_0px_#000] hover:shadow-[3px_3px_0px_0px_#000] transform hover:-translate-x-0.5 hover:-translate-y-0.5'
  }

  const getMobileNavLinkClass = ({ isActive }: { isActive: boolean }) => {
    return isActive 
      ? 'block text-white font-black px-4 py-2 text-sm uppercase tracking-wide border-2 border-black bg-red-500 shadow-[2px_2px_0px_0px_#000]'
      : 'block text-black font-black px-4 py-2 text-sm uppercase tracking-wide border-2 border-black bg-white hover:bg-red-500 hover:text-white transition-all duration-200 shadow-[2px_2px_0px_0px_#000]'
  }

  return (
    <nav className={classes.main}>
      <div className={classes.container}>
        <div className={classes.navWrapper}>
          {/* Neo Brutal Logo */}
          <div className={classes.logoContainer}>
            <NavLink to="/">
              <h1 className={classes.logo}>NeatMeet</h1>
            </NavLink>
          </div>

          {/* Desktop Navigation - Using NavLink with isActive */}
          <div className={classes.desktopNav}>
            <div className={classes.navList}>
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={getNavLinkClass}
                >
                  {item.name}
                </NavLink>
              ))}
            </div>
          </div>

          {/* User Info */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold">
                  {user.name} ({user.role})
                </span>
                <button
                  onClick={logout}
                  className="bg-red-500 text-white px-3 py-1 border-2 border-black font-bold hover:bg-red-600 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <NavLink 
                to="/login" 
                className="bg-red-500 text-white px-3 py-1 border-2 border-black font-bold hover:bg-red-600 transition-colors"
              >
                Login
              </NavLink>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className={classes.mobileMenuButton}>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={classes.menuButton}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation - Using NavLink with isActive */}
        {isMenuOpen && (
          <div className={classes.mobileNav}>
            <div className={classes.mobileNavList}>
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={getMobileNavLinkClass}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default NavBar

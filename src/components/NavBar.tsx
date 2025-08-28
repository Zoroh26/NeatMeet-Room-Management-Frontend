
import { useState } from 'react'

const classes = {
  main: 'bg-white shadow-lg sticky top-0 z-50 -mb-12 flex justify-center items-center',
  container: 'w-[1200px] mx-auto px-6 sm:px-8 lg:px-12 flex justify-center items-center',
  navWrapper: 'w-full flex justify-between items-center h-20',
  logoContainer: 'flex-shrink-0',
  logo: 'text-3xl font-bold text-red-600',
  desktopNav: 'hidden md:block',
  navList: 'flex items-center space-x-8 gap-6',
  navLink: 'text-gray-800 hover:text-red-600 px-4 py-3 text-base font-medium transition-colors duration-200 hover:bg-red-50 rounded-md',
  mobileMenuButton: 'md:hidden p-2',
  menuButton: 'text-gray-800 hover:text-red-600 focus:outline-none focus:text-red-600',
  mobileNav: 'md:hidden',
  mobileNavList: 'px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-red-100',
  mobileNavLink: 'text-gray-800 hover:text-red-600 hover:bg-red-50 block px-4 py-3 text-base font-medium transition-colors duration-200 rounded-md'
}

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { name: 'Contact', href: '#contact' },
    { name: 'Create Room', href: '#create-room' },
    { name: 'View Bookings', href: '#bookings' }
  ]

  return (
    <nav className={classes.main}>
      <div className={classes.container}>
        <div className={classes.navWrapper}>
          {/* Logo */}
          <div className={classes.logoContainer}>
            <h1 className={classes.logo}>NeatMeet</h1>
          </div>

          {/* Desktop Navigation */}
          <div className={classes.desktopNav}>
            <div className={classes.navList}>
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={classes.navLink}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className={classes.mobileMenuButton}>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={classes.menuButton}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className={classes.mobileNav}>
            <div className={classes.mobileNavList}>
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={classes.mobileNavLink}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default NavBar

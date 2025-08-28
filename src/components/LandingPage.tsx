import { useState } from 'react'

const classes = {
  main: 'h-screen bg-gradient-to-br from-red-50 to-white -mt-12',
  heroSection: 'flex items-center justify-center h-screen gap-12',
  contentContainer: 'flex flex-col gap-8 max-w-5xl mx-auto text-center mb-12',
  title: 'text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-8',
  titleHighlight: 'text-red-600 bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent',
  buttonContainer: 'flex flex-col sm:flex-row gap-6 justify-center items-center mt-16',
  primaryButton: 'bg-red-600 hover:bg-red-700 text-white font-semibold py-5 px-10 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 w-full sm:w-auto min-w-[220px] text-lg',
  secondaryButton: 'bg-white hover:bg-red-50 text-red-600 font-semibold py-5 px-10 rounded-xl shadow-lg hover:shadow-xl border-2 border-red-600 hover:border-red-700 transform hover:scale-105 transition-all duration-300 w-full sm:w-auto min-w-[220px] text-lg',
  statsContainer: 'mt-12',
  statCard: 'bg-white p-6 rounded-xl shadow-md inline-block',
  statNumber: 'text-3xl font-bold text-red-600',
  statLabel: 'text-gray-600 mt-2'
}

const LandingPage = () => {
  const [roomsBooked, setRoomsBooked] = useState(0)

  const handleBookRoom = () => {
    setRoomsBooked(prev => prev + 1)
  }

  const handleContact = () => {
    console.log('Contact clicked')
  }

  return (
    <div className={classes.main}>
      {/* Hero Section */}
      <div className={classes.heroSection}>
        <div className={classes.contentContainer}>
          {/* Welcome Message */}
          <h1 className={classes.title}>
            Welcome to{' '}
            <span className={classes.titleHighlight}>
              NeatMeet
            </span>
          </h1>

          {/* Action Buttons */}
          <div className={classes.buttonContainer}>
            <button
              onClick={handleBookRoom}
              className={classes.primaryButton}
            >
              📅 Book a Room
            </button>
            
            <button
              onClick={handleContact}
              className={classes.secondaryButton}
            >
              💬 Contact Us
            </button>
          </div>
          
          {/* Rooms Booked Counter */}
          <div className={classes.statsContainer}>
            <div className={classes.statCard}>
              <div className={classes.statNumber}>
                🏢 {roomsBooked.toLocaleString()}
              </div>
              <div className={classes.statLabel}>Rooms Booked</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LandingPage

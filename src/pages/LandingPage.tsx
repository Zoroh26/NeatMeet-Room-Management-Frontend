import { Link } from 'react-router-dom'

const classes = {
  // Clean main container
  main: 'h-full bg-white relative overflow-hidden flex items-center justify-center sm:py-32 py-28 sm:px-0 px-4 pb-44 sm:pb-0',
  
  // Minimal background elements
  backgroundElements: 'absolute inset-0 pointer-events-none',
  bgShape1: 'absolute sm:top-20 top-8 sm:left-20 left-10 w-16 h-16 bg-red-500 border-4 border-black transform rotate-45 opacity-30',
  bgShape2: 'absolute sm:bottom-32 -bottom-3 sm:right-32 right-4 w-12 h-20 bg-red-500 border-4 border-black transform -rotate-12 opacity-25',
  
  // Content container
  contentContainer: '  text-center px-8',
  
  // MASSIVE title with shadow
  titleContainer: 'mb-12 relative',
  title: 'sm:text-4xl md:text-9xl text-6xl font-black text-black uppercase tracking-wider relative ml-2 ',
  titleShadow: 'absolute top-3 left-3 text-8xl md:text-9xl font-black text-red-500 -z-10',
  titleUnderline: 'absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-3/4 h-6 bg-red-500 border-4 border-black transform -skew-x-12',
  
  // Clean subtitle
  subtitle: 'text-xl md:text-3xl font-black text-white bg-red-500 border-4 border-black sm:px-16 px-4 py-4 inline-block transform rotate-1 shadow-[6px_6px_0px_0px_#000] uppercase tracking-wide sm:mb-8 mb-8 sm:mt-4',
  
  // Simple button layout
  buttonContainer: 'flex flex-col sm:flex-row gap-6 justify-center items-center',
  primaryButton: 'bg-red-500 hover:bg-red-600 border-4 border-black text-white font-black py-5 px-10 text-xl uppercase tracking-wide shadow-[8px_8px_0px_0px_#000] hover:shadow-[12px_12px_0px_0px_#000] transform hover:-translate-x-2 hover:-translate-y-2 active:translate-x-0 active:translate-y-0 active:shadow-[4px_4px_0px_0px_#000] transition-all duration-200 min-w-[250px]',
  secondaryButton: 'bg-white hover:bg-red-500 hover:text-white border-4 border-black text-black font-black py-5 px-10 text-xl uppercase tracking-wide shadow-[8px_8px_0px_0px_#000] hover:shadow-[12px_12px_0px_0px_#000] transform hover:-translate-x-2 hover:-translate-y-2 active:translate-x-0 active:translate-y-0 active:shadow-[4px_4px_0px_0px_#000] transition-all duration-200 min-w-[250px]'
}

const LandingPage = () => {
  return (
    <div className={classes.main}>
      {/* Minimal background elements */}
      <div className={classes.backgroundElements}>
        <div className={classes.bgShape1}></div>
        <div className={classes.bgShape2}></div>
      </div>

      {/* Main content */}
      <div className={classes.contentContainer}>
        {/* MASSIVE title with shadow effect */}
        <div className={classes.titleContainer}>
          <h1 className={classes.title}>
            <span className={classes.titleShadow}>NEATMEET</span>
            NEATMEET
            <div className={classes.titleUnderline}></div>
          </h1>
        </div>

        {/* Clean subtitle */}
        <p className={classes.subtitle}>
          Book Rooms. Meet Teams.<br/> Get Work Done.
        </p>

        {/* Simple action buttons */}
        <div className={classes.buttonContainer}>
          <Link to="/rooms" className={classes.primaryButton}>
            Book A Room
          </Link>
          <Link to="/employees" className={classes.secondaryButton}>
            Meet Our Team
          </Link>
        </div>
      </div>
    </div>
  )
}

export default LandingPage

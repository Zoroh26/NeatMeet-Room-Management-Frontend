import NavBar from './components/NavBar'
import LandingPage from './components/LandingPage'


const classes = {
  main: 'min-h-screen bg-white',
}

const App = () => {
  return (
    <div className={classes.main}>
      <NavBar />
      <LandingPage />

    </div>
  )
}

export default App

import Navigation from './components/Navigation/Navigation'
import Hero from './components/Hero/Hero'
import Work from './components/Work/Work'
import About from './components/About/About'
import Experience from './components/Experience/Experience'
import Stack from './components/Stack/Stack'
import Engineering from './components/Engineering/Engineering'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import './App.css'
import Walyt from './pages/Walyt'

function App() {
  return (
    <div className="site">
      <Navigation />
      <main>
        {window.location.pathname.replace(/\/$/, '') === '/projects/walyt' ? <Walyt /> : <>
        <Hero />
        <Work />
        <About />
        <Experience />
        <Stack />
        <Engineering />
        <Contact />
        </>}
      </main>
      <Footer />
    </div>
  )
}

export default App

import Navigation from './components/Navigation/Navigation'
import Hero from './components/Hero/Hero'
import Work from './components/Work/Work'
import About from './components/About/About'
import Stack from './components/Stack/Stack'
import Engineering from './components/Engineering/Engineering'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import './App.css'

function App() {
  return (
    <div className="site">
      <Navigation />
      <main>
        <Hero />
        <Work />
        <About />
        <Stack />
        <Engineering />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App

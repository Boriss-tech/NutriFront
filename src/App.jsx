import Header from './components/Header/Header.jsx'
import Hero from './components/Hero/Hero.jsx'
import About from './components/About/About.jsx'
import Proceso from './components/Proceso/Proceso.jsx'
import Footer from './components/Footer/Footer.jsx'
import BackToTop from './components/BackToTop/BackToTop.jsx'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Proceso />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

export default App

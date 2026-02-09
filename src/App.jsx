import './App.css'
import About from './Components/About.jsx'
import Header from './Components/Header.jsx'
import Hero from './Components/Hero.jsx'
import Projects from './Components/Projects.jsx'
import Resume from './Components/Resume.jsx'
import Contact from './Components/Contact.jsx'
import Footer from './Components/Footer.jsx'

function App() {

  return (
    <>
      <div>
        <Header/>
        <Hero/>
        <About/>
        <Projects/>
        <Resume/>
        <Contact/>
        <Footer/>
      </div>
      
    </>
  )
}

export default App

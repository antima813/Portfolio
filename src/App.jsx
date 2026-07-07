import './App.css'
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Contacts from "./components/Contacts"
import Footer from "./components/Footer"
function App(){
  return(
    <>
  <Navbar></Navbar>
  <Hero></Hero>
  <About></About>
  <Skills></Skills>
  <Projects></Projects>
  <Contacts></Contacts>
  <Footer></Footer>
 
    </>
  )
}

export default App
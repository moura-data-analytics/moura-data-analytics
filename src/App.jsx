import './App.css'
import Hero from './components/Hero'
import Services from './components/Services'
import Problems from './components/Problems'
import Portfolio from './components/Portfolio'
import About from './components/About'
import Contact from './components/Contact'

function App() {
  return (
    <div className="App">
      <Hero />
      <Services />
      <Problems />
      <Portfolio />
      <About />
      <Contact />
    </div>
  )
}

export default App

// src/App.jsx
import Navbar from './components/sections/Navbar.jsx';
import Hero from './components/sections/Hero.jsx';
import Contact from './components/sections/Contact.jsx';
import Projects from './components/sections/Projects.jsx';
import Skills from './components/sections/Skills.jsx';
import About from './components/sections/About.jsx';
import Footer from './components/sections/Footer.jsx';
import './styles/global.css';
import './App.css';

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <About />
      <Contact />
      <Footer />


    </div>
  );
}

export default App;
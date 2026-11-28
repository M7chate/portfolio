import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Stack from './sections/Stack.jsx'
import Projects from './sections/Projects.jsx'
import Certifications from './sections/Certifications.jsx'
import Services from './sections/Services.jsx'
import Contact from './sections/Contact.jsx'
export default function App() {
  return (<>
    <a className="skip" href="#main">Skip to content</a>
    <Header />
    <main id="main"><Hero /><About /><Stack /><Projects /><Certifications /><Services /><Contact /></main>
    <Footer />
  </>)
}

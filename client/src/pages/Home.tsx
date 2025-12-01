import Hero from '../components/hero.tsx';
import About from '../components/about.tsx';
import Skills from '../components/skills.tsx';
import Projects from '../components/projects.tsx';
import Testimonials from '../components/testimonials.tsx';
import Footer from '../components/footer.tsx';
 

import Nav from '../components/nav.tsx'; 
import Contact from '../components/contact.tsx'; 


function Home() {
  return (
    <>
      <Nav /> 
      
      <Hero />
      <About />
      <Skills />
      
      <Projects />
      
      
      
      
      
      
      <Testimonials />
      <Contact />
      
      <Footer />
    </>
  );
}

export default Home;
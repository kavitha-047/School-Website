import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Academics from './components/Academics';
import Facilities from './components/Facilities';
import Announcements from './components/Announcements';
import Contribute from './components/Contribute';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-school-white text-school-text min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Academics />
      <Facilities />
      <Announcements />
      <Contribute />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Courses from './components/Courses';
import Admissions from './components/Admissions';
import Stats from './components/Stats';
import Campus from './components/Campus';
import News from './components/News';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Courses />
        <Admissions />
        <Stats />
        <Campus />
        <News />
      </main>
      <Footer />
    </div>
  );
}

export default App;

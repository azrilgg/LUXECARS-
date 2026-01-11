import { useState } from 'react';
import './App.css';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WebInfo from './components/WebInfo';
import Services from './components/Services';
import Guarantee from './components/Guarantee';
import WhyChoose from './components/WhyChoose';
import PopularCars from './components/PopularCars';
import Products from './components/Products';
import Testimonials from './components/Testimonials';
import News from './components/News';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && <Loader onComplete={() => setIsLoading(false)} />}

      <div className={`app ${isLoading ? 'app--loading' : 'app--loaded'}`}>
        <Navbar />
        <main>
          <Hero />
          <About />
          <WebInfo />
          <Services />
          <Guarantee />
          <WhyChoose />
          <PopularCars />
          <Products />
          <Testimonials />
          <News />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;

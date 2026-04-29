import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import Featured from './components/Featured';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-black">
      <div className="relative">
        <Nav />
        <Hero />
      </div>
      <Work />
      <Featured />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

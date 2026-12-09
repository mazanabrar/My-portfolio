import SmoothScroll from './components/SmoothScroll';
import Header from './components/Header';
import Hero from './components/Hero';
import Work from './components/Work';
import Services from './components/Services';
import About from './components/About';
import Stack from './components/Stack';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SmoothScroll />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Work />
        <Services />
        <About />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

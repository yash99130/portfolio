import { useEffect, useMemo, useState } from 'react';
import { ModalProvider } from './context/ModalContext';
import BackToTop from './components/layout/BackToTop';
import Footer from './components/layout/Footer';
import Loader from './components/layout/Loader';
import Navbar from './components/layout/Navbar';
import Terminal from './components/layout/Terminal';
import BookNowModal from './components/modals/BookNowModal';
import LetsTalkModal from './components/modals/LetsTalkModal';
import About from './components/sections/About';
import Achievements from './components/sections/Achievements';
import Contact from './components/sections/Contact';
import CtaSection from './components/sections/CtaSection';
import Education from './components/sections/Education';
import Experience from './components/sections/Experience';
import Hero from './components/sections/Hero';
import Products from './components/sections/Products';
import Skills from './components/sections/Skills';
import Testimonials from './components/sections/Testimonials';
import Thinking from './components/sections/Thinking';
import { navLinks } from './data/navLinks';
import { useScrollSpy } from './hooks/useScrollSpy';

function App() {
  const [loaderHidden, setLoaderHidden] = useState(false);
  const [animationsEnabled, setAnimationsEnabled] = useState(false);

  const sectionIds = useMemo(() => navLinks.map((link) => link.href.slice(1)), []);
  const activeSection = useScrollSpy(sectionIds);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      setLoaderHidden(true);
      setAnimationsEnabled(true);
      document.body.style.overflow = 'visible';
    }, 1300);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <ModalProvider>
      <Loader hidden={loaderHidden} />
      <Navbar activeSection={activeSection} />
      <Hero />
      <About animationsEnabled={animationsEnabled} />
      <Skills />
      <Experience />
      <Products />
      <Testimonials />
      <Education />
      <Achievements />
      <Thinking />
      <CtaSection />
      <Contact />
      <Footer />
      <BackToTop />
      <Terminal />
      <BookNowModal />
      <LetsTalkModal />
    </ModalProvider>
  );
}

export default App;

import Header from './components/Header';
import Hero from './components/Hero';
import ImpactStats from './components/ImpactStats';
import Ambassador from './components/Ambassador';
import Services from './components/Services';
import DigitalId from './components/DigitalId';
import Journey from './components/Journey';
import Stories from './components/Stories';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Header />
      <main>
        <Hero
          onExplore={() => scrollTo('services')}
          onMeet={() => scrollTo('vision')}
        />
        <ImpactStats />
        <Ambassador />
        <Services />
        <DigitalId />
        <Journey />
        <Stories />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;

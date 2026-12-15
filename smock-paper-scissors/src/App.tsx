import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ArtSessions } from './components/ArtSessions';
import { BirthdayParties } from './components/BirthdayParties';
import { About } from './components/About';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ArtSessions />
        <BirthdayParties />
        <About />
      </main>
      <Footer />
    </>
  );
}
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Catalog } from './components/Catalog';
import { About } from './components/About';
import { Gallery } from './components/Gallery';
import { ContactFooter } from './components/ContactFooter';
import { ChatBot } from './components/ChatBot';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-[#090908] text-[#F8F5EE] font-sans">
      <Header />
      <main>
        <Hero />
        <Catalog />
        <About />
        <Gallery />
        <ContactFooter />
      </main>
      <ChatBot />
      <FloatingWhatsApp />
    </div>
  );
}

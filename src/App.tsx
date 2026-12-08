import { useState } from 'react';
import { getWhatsAppUrl } from './config/site';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { About } from './components/About';
import { Differentials } from './components/Differentials';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import {
  ContactNoticeModal,
  type NoticeChannel,
} from './components/ContactNoticeModal';

export function App() {
  const [noticeChannel, setNoticeChannel] = useState<NoticeChannel>(null);

  const handleRequestQuote = () => {
    const whatsappUrl = getWhatsAppUrl();
    if (whatsappUrl) {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setNoticeChannel('whatsapp');
  };

  const handleOpenInstagramNotice = () => {
    setNoticeChannel('instagram');
  };

  return (
    <>
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <Header onRequestQuote={handleRequestQuote} />

      <main id="conteudo-principal">
        <Hero onRequestQuote={handleRequestQuote} />
        <Services />
        <Portfolio />
        <About />
        <Differentials />
        <FinalCta onRequestQuote={handleRequestQuote} />
      </main>

      <Footer
        onRequestQuote={handleRequestQuote}
        onOpenInstagramNotice={handleOpenInstagramNotice}
      />

      <FloatingWhatsApp onClick={handleRequestQuote} />

      <ContactNoticeModal
        channel={noticeChannel}
        onClose={() => setNoticeChannel(null)}
      />
    </>
  );
}

export default App;

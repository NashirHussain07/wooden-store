import { useMemo, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CatalogSection from './components/CatalogSection';
import CraftsmanshipBand from './components/CraftsmanshipBand';
import TimberYardSection from './components/TimberYardSection';
import VisitQuoteSection from './components/VisitQuoteSection';
import Footer from './components/Footer';
import LightboxModal, { type LightboxSlide } from './components/LightboxModal';
import QuoteDrawer from './components/QuoteDrawer';
import { YARD_GALLERY } from './data/catalog';

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteCategory, setQuoteCategory] = useState('');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [customLightboxSlide, setCustomLightboxSlide] = useState<LightboxSlide | null>(null);

  const yardSlides = useMemo<LightboxSlide[]>(
    () =>
      YARD_GALLERY.map((photo) => ({
        src: photo.src,
        alt: photo.alt,
        title: photo.title,
        caption: photo.caption,
        whatsappPrompt: photo.whatsappPrompt,
      })),
    []
  );

  const handleOpenQuote = (defaultCategory?: string) => {
    setQuoteCategory(defaultCategory ?? '');
    setQuoteOpen(true);
  };

  const handleOpenYardLightbox = (index: number) => {
    setCustomLightboxSlide(null);
    setLightboxIndex(index);
  };

  const handleSelectCatalogPhoto = (
    imageSrc: string,
    title: string,
    caption: string,
    whatsappPrompt: string
  ) => {
    const yardMatch = yardSlides.findIndex((slide) => slide.src === imageSrc);
    if (yardMatch >= 0) {
      setCustomLightboxSlide(null);
      setLightboxIndex(yardMatch);
      return;
    }
    setCustomLightboxSlide({
      src: imageSrc,
      alt: title,
      title,
      caption,
      whatsappPrompt,
    });
    setLightboxIndex(0);
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
    setCustomLightboxSlide(null);
  };

  const handleJumpToVideo = () => {
    const section = document.getElementById('craftsmanship');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <Header onOpenQuote={handleOpenQuote} />

      <main>
        <Hero onOpenQuote={handleOpenQuote} />
        <CatalogSection
          onSelectPhoto={handleSelectCatalogPhoto}
          onOpenQuote={handleOpenQuote}
          onJumpToVideo={handleJumpToVideo}
        />
        <CraftsmanshipBand onOpenQuote={handleOpenQuote} />
        <TimberYardSection onOpenLightbox={handleOpenYardLightbox} />
        <VisitQuoteSection />
      </main>

      <Footer />

      <LightboxModal
        slides={customLightboxSlide ? [customLightboxSlide] : yardSlides}
        activeIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onChangeIndex={(index) => setLightboxIndex(index)}
      />

      <QuoteDrawer
        isOpen={quoteOpen}
        defaultCategory={quoteCategory}
        onClose={() => setQuoteOpen(false)}
      />
    </div>
  );
}

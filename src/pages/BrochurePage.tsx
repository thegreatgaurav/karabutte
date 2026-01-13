import { useState, useEffect, useCallback } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ChatWidget } from '../components/ChatWidget';
import { Button } from '../components/ui/button';
import { Sparkles, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

// Placeholder brochure pages (in production, these would be rendered from actual PDF)
const brochurePages = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=800&q=90',
    title: 'Cover - Kerabeaute Premium Haircare',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=90',
    title: 'Our Story',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=800&q=90',
    title: 'Product Line',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?w=800&q=90',
    title: 'Ingredients',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&q=90',
    title: 'Testimonials',
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=800&q=90',
    title: 'Contact Us',
  },
];

export function BrochurePage() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState<'left' | 'right' | null>(null);
  const [zoom, setZoom] = useState(1);

  const totalPages = brochurePages.length;

  const goToNextPage = useCallback(() => {
    if (currentPage < totalPages - 1 && !isFlipping) {
      setFlipDirection('left');
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(prev => prev + 1);
        setIsFlipping(false);
        setFlipDirection(null);
      }, 500);
    }
  }, [currentPage, totalPages, isFlipping]);

  const goToPrevPage = useCallback(() => {
    if (currentPage > 0 && !isFlipping) {
      setFlipDirection('right');
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(prev => prev - 1);
        setIsFlipping(false);
        setFlipDirection(null);
      }, 500);
    }
  }, [currentPage, isFlipping]);

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 0.2, 2));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 0.2, 0.6));
  };

  const handleResetZoom = () => {
    setZoom(1);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goToNextPage();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPrevPage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNextPage, goToPrevPage]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section with Background Image */}
      <section className="relative min-h-[50vh] w-full overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1920&q=85)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>
        
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 min-h-[50vh] flex items-center justify-center">
          <div className="text-center py-32 pt-40">
            <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4 flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4" />
              Digital Catalog
              <Sparkles className="w-4 h-4" />
            </p>
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-white leading-[1.1]">
              Our Brochure
            </h1>
            <p className="mt-6 text-white/80 text-lg max-w-xl mx-auto">
              Browse through our digital brochure to discover our premium haircare collection
            </p>
          </div>
        </div>
      </section>

      {/* Flipbook Section */}
      <main className="py-16 bg-secondary/20">
        <div className="max-w-[1200px] mx-auto px-6">
          {/* Controls */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <p className="text-muted-foreground text-sm">
                Page {currentPage + 1} of {totalPages}
              </p>
            </div>
            
            {/* Zoom Controls */}
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={handleZoomOut}
                disabled={zoom <= 0.6}
                className="h-9 w-9 border-border"
              >
                <ZoomOut className="h-4 w-4" />
              </Button>
              <span className="text-sm text-muted-foreground w-14 text-center">
                {Math.round(zoom * 100)}%
              </span>
              <Button
                variant="outline"
                size="icon"
                onClick={handleZoomIn}
                disabled={zoom >= 2}
                className="h-9 w-9 border-border"
              >
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={handleResetZoom}
                className="h-9 w-9 border-border"
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Flipbook Container */}
          <div className="relative flex items-center justify-center">
            {/* Previous Button */}
            <Button
              variant="outline"
              size="icon"
              onClick={goToPrevPage}
              disabled={currentPage === 0 || isFlipping}
              className="absolute left-0 z-20 h-12 w-12 rounded-full border-border bg-background/80 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all disabled:opacity-50"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>

            {/* Book Container */}
            <div 
              className="relative bg-background rounded-xl shadow-2xl overflow-hidden mx-16"
              style={{
                perspective: '2000px',
                transform: `scale(${zoom})`,
                transformOrigin: 'center center',
                transition: 'transform 0.3s ease-out',
              }}
            >
              {/* Book Shadow */}
              <div className="absolute inset-0 shadow-inner pointer-events-none z-10" />
              
              {/* Current Page */}
              <div
                className={`relative w-[600px] h-[750px] transition-transform duration-500 ease-in-out ${
                  isFlipping && flipDirection === 'left' 
                    ? 'animate-flip-left' 
                    : isFlipping && flipDirection === 'right'
                    ? 'animate-flip-right'
                    : ''
                }`}
                style={{
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Page Content */}
                <div className="absolute inset-0 bg-white rounded-lg overflow-hidden">
                  <img
                    src={brochurePages[currentPage].image}
                    alt={brochurePages[currentPage].title}
                    className="w-full h-full object-cover"
                  />
                  {/* Page overlay with title */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent">
                    <div className="absolute bottom-6 left-6 right-6">
                      <p className="text-white/80 text-sm uppercase tracking-wider mb-2">
                        Page {currentPage + 1}
                      </p>
                      <h3 className="text-white text-2xl font-serif font-bold">
                        {brochurePages[currentPage].title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Page edge effect */}
                <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-black/10 to-transparent pointer-events-none" />
                <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-r from-black/20 to-transparent pointer-events-none" />
              </div>

              {/* Spine Effect */}
              <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-foreground/20 via-foreground/5 to-transparent pointer-events-none" />
            </div>

            {/* Next Button */}
            <Button
              variant="outline"
              size="icon"
              onClick={goToNextPage}
              disabled={currentPage === totalPages - 1 || isFlipping}
              className="absolute right-0 z-20 h-12 w-12 rounded-full border-border bg-background/80 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all disabled:opacity-50"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>

          {/* Page Dots Navigation */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {brochurePages.map((_, index) => (
              <button
                key={index}
                onClick={() => !isFlipping && setCurrentPage(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  currentPage === index 
                    ? 'bg-primary w-8' 
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                aria-label={`Go to page ${index + 1}`}
              />
            ))}
          </div>

          {/* Instructions */}
          <div className="text-center mt-8">
            <p className="text-muted-foreground text-sm">
              Use arrow keys or click the buttons to navigate • Scroll to zoom
            </p>
          </div>
        </div>
      </main>
      
      <Footer />
      <ChatWidget />
    </div>
  );
}

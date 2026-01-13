import { useState } from 'react';
import { ChevronLeft, ChevronRight, Leaf, Zap, FlaskConical } from 'lucide-react';
import { Button } from './ui/button';

const carouselImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=800&q=80',
    alt: 'Premium Hair Oil Product',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=800&q=80',
    alt: 'Hair Care Collection',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80',
    alt: 'Healthy Hair Results',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1526045478516-99145907023c?w=800&q=80',
    alt: 'Natural Ingredients',
  },
];

export function ProductCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + carouselImages.length) % carouselImages.length
    );
  };

  return (
    <section className="py-24 bg-primary/5">
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4">
            Product Features!
          </p>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
            The World's Fastest Solution for Hair Regrowth!
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Unlock the secret to rapid hair regrowth with our groundbreaking
            Hair Gain Oil! Scientifically formulated for visible results.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Main Carousel Container */}
          <div className="relative overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {carouselImages.map((image) => (
                <div key={image.id} className="w-full flex-shrink-0">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-[500px] object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors shadow-lg"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors shadow-lg"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {carouselImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-primary w-8'
                    : 'bg-primary/30 hover:bg-primary/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="text-center p-8 bg-background rounded-2xl shadow-sm border border-border/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
              <Leaf className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              100% Natural
            </h3>
            <p className="text-muted-foreground">
              Made with pure, organic ingredients sourced responsibly
            </p>
          </div>
          <div className="text-center p-8 bg-background rounded-2xl shadow-sm border border-border/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
              <Zap className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Fast Results
            </h3>
            <p className="text-muted-foreground">
              Visible improvement in hair health within 2-4 weeks
            </p>
          </div>
          <div className="text-center p-8 bg-background rounded-2xl shadow-sm border border-border/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
              <FlaskConical className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Clinically Tested
            </h3>
            <p className="text-muted-foreground">
              Dermatologist approved and safe for daily use
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

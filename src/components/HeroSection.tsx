import { ArrowRight, Sparkles, Star } from 'lucide-react';
import { Button } from './ui/button';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden"
    >
      {/* Fullscreen Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1920&q=85)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 min-h-screen flex items-center">
        <div className="max-w-2xl py-32 pt-40">
          {/* Tagline */}
          <div className="space-y-3 mb-8 animate-fade-in-up">
            <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Magic We Engineered
            </p>
            <p className="text-white/80 text-lg font-light">
              Nurture Your Hair, Elevate Your Confidence
            </p>
          </div>

          {/* Main Headline */}
          <h1 className="text-6xl lg:text-7xl xl:text-8xl font-serif font-bold text-white leading-[1.1] mb-8 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            Hi{' '}
            <span className="text-primary relative inline-block">
              Hair!
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 12"
                fill="none"
              >
                <path
                  d="M2 8C50 2 150 2 198 8"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="text-primary/50"
                />
              </svg>
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="text-lg text-white/80 leading-relaxed mb-10 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            Discover the art of flawless haircare with products designed to
            nourish, protect, and enhance your natural beauty. Every strand
            deserves the perfect touch.
          </p>

          {/* CTA Buttons */}
          <div className="flex items-center gap-6 mb-12 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            <Button
              size="lg"
              className="bg-primary hover:bg-teal-dark text-primary-foreground px-10 py-6 text-base font-semibold uppercase tracking-wider shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 rounded-full"
            >
              Grab Yours!
            </Button>
            <a
              href="#about"
              className="flex items-center gap-2 text-white/70 hover:text-primary transition-colors font-medium group"
            >
              Learn More
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="flex items-center gap-8 pt-8 border-t border-white/20 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <div className="text-center">
              <p className="text-3xl font-serif font-bold text-primary">50K+</p>
              <p className="text-sm text-white/60">Happy Customers</p>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <p className="text-3xl font-serif font-bold text-primary">4.9</p>
                <Star className="w-5 h-5 fill-gold text-gold" />
              </div>
              <p className="text-sm text-white/60">Rating</p>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div className="text-center">
              <p className="text-3xl font-serif font-bold text-primary">100%</p>
              <p className="text-sm text-white/60">Natural</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-white/50 rounded-full mt-2 animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}

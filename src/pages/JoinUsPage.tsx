import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ChatWidget } from '../components/ChatWidget';
import { Sparkles } from 'lucide-react';

const joinUsImages = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1556157382-97eded2f9b72?w=1920&q=85',
    title: 'Be Part of Something Beautiful',
    subtitle: 'Join our team of passionate haircare enthusiasts',
    alignment: 'left',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&q=85',
    title: 'Grow With Us',
    subtitle: 'Career opportunities that nurture your potential',
    alignment: 'right',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1920&q=85',
    title: 'Become an Ambassador',
    subtitle: 'Share the beauty, spread the confidence',
    alignment: 'left',
  },
];

export function JoinUsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section with Background Image */}
      <section className="relative min-h-[60vh] w-full overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=85)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>
        
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 min-h-[60vh] flex items-center justify-center">
          <div className="text-center py-32 pt-40">
            <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4 flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4" />
              Careers & Opportunities
              <Sparkles className="w-4 h-4" />
            </p>
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-white leading-[1.1]">
              Join Us
            </h1>
            <p className="mt-6 text-white/80 text-lg max-w-2xl mx-auto">
              Be part of a team that's transforming the haircare industry. 
              We're always looking for talented individuals who share our passion.
            </p>
          </div>
        </div>
      </section>

      {/* Alternating Image Sections */}
      <main className="bg-background">
        {joinUsImages.map((section) => (
          <section 
            key={section.id}
            className="relative min-h-[80vh] w-full overflow-hidden"
          >
            {/* Full-width Background Image */}
            <div 
              className="absolute inset-0 z-0"
              style={{
                backgroundImage: `url(${section.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              {/* Gradient overlay based on text alignment */}
              <div 
                className={`absolute inset-0 ${
                  section.alignment === 'left'
                    ? 'bg-gradient-to-r from-black/70 via-black/40 to-transparent'
                    : 'bg-gradient-to-l from-black/70 via-black/40 to-transparent'
                }`} 
              />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-[1400px] mx-auto px-6 min-h-[80vh] flex items-center">
              <div 
                className={`max-w-xl py-20 ${
                  section.alignment === 'left' ? 'mr-auto' : 'ml-auto text-right'
                }`}
              >
                <p className={`text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4 flex items-center gap-2 ${
                  section.alignment === 'right' ? 'justify-end' : ''
                }`}>
                  <Sparkles className="w-4 h-4" />
                  {section.id === 1 && 'Our Team'}
                  {section.id === 2 && 'Careers'}
                  {section.id === 3 && 'Ambassador Program'}
                </p>
                <h2 className="text-4xl lg:text-5xl xl:text-6xl font-serif font-bold text-white leading-[1.1] mb-6">
                  {section.title}
                </h2>
                <p className="text-xl text-white/80 leading-relaxed">
                  {section.subtitle}
                </p>

                {/* Additional content based on section */}
                {section.id === 1 && (
                  <div className="mt-8 space-y-4">
                    <p className="text-white/70">
                      At Kerabeaute, we believe our team is our greatest asset. We foster a 
                      collaborative environment where creativity thrives and everyone's 
                      voice matters.
                    </p>
                    <div className="flex gap-8 pt-4">
                      <div>
                        <p className="text-3xl font-serif font-bold text-primary">50+</p>
                        <p className="text-sm text-white/60">Team Members</p>
                      </div>
                      <div>
                        <p className="text-3xl font-serif font-bold text-primary">5</p>
                        <p className="text-sm text-white/60">Countries</p>
                      </div>
                    </div>
                  </div>
                )}

                {section.id === 2 && (
                  <div className={`mt-8 space-y-4 ${section.alignment === 'right' ? 'text-right' : ''}`}>
                    <p className="text-white/70">
                      We offer competitive compensation, flexible work arrangements, and 
                      endless opportunities for growth. Join us and build a career you love.
                    </p>
                    <div className={`flex gap-8 pt-4 ${section.alignment === 'right' ? 'justify-end' : ''}`}>
                      <div>
                        <p className="text-3xl font-serif font-bold text-primary">12</p>
                        <p className="text-sm text-white/60">Open Positions</p>
                      </div>
                      <div>
                        <p className="text-3xl font-serif font-bold text-primary">95%</p>
                        <p className="text-sm text-white/60">Retention Rate</p>
                      </div>
                    </div>
                  </div>
                )}

                {section.id === 3 && (
                  <div className="mt-8 space-y-4">
                    <p className="text-white/70">
                      Love our products? Become a brand ambassador and earn while sharing 
                      your passion for beautiful hair. Exclusive perks and commissions await.
                    </p>
                    <div className="flex gap-8 pt-4">
                      <div>
                        <p className="text-3xl font-serif font-bold text-primary">500+</p>
                        <p className="text-sm text-white/60">Ambassadors</p>
                      </div>
                      <div>
                        <p className="text-3xl font-serif font-bold text-primary">20%</p>
                        <p className="text-sm text-white/60">Commission</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        ))}
      </main>
      
      <Footer />
      <ChatWidget />
    </div>
  );
}

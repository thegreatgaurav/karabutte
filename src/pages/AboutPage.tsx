import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ChatWidget } from '../components/ChatWidget';
import { Sparkles } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section with Background Image */}
      <section className="relative min-h-[60vh] w-full overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1560869713-7d0a29430803?w=1920&q=85)',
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
              Our Story
              <Sparkles className="w-4 h-4" />
            </p>
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-white leading-[1.1]">
              About Us
            </h1>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="bg-background">
        {/* Helping You Love Your Hair Section */}
        <section className="py-24">
          <div className="max-w-[1400px] mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Content */}
              <div className="space-y-8">
                <div className="space-y-6">
                  <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Welcome to Kerabeaute
                  </p>
                  <h2 className="text-4xl lg:text-5xl font-serif font-bold text-foreground">
                    Helping You Love Your Hair!
                  </h2>
                </div>
                
                <div className="space-y-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
                  <p>
                    At Kerabeaute, we believe every strand tells a story. Our mission is to help you write 
                    yours with confidence, radiance, and strength. We craft premium haircare solutions 
                    that honor your natural beauty while delivering transformative results.
                  </p>
                  <p>
                    Born from a passion for excellence and a deep understanding of hair science, 
                    Kerabeaute combines nature's finest ingredients with cutting-edge innovation to 
                    bring you products that truly make a difference.
                  </p>
                </div>
              </div>

              {/* Right Image */}
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80"
                  alt="Beautiful healthy hair"
                  className="w-full h-[500px] object-cover rounded-3xl shadow-xl"
                />
                <div className="absolute -bottom-4 -left-4 w-full h-full border-2 border-primary/30 rounded-3xl -z-10" />
              </div>
            </div>
          </div>
        </section>

        {/* Jennerus Group Background Section */}
        <section className="py-24 bg-secondary/30">
          <div className="max-w-[1400px] mx-auto px-6">
            <div className="text-center mb-16">
              <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4">
                Our Heritage
              </p>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-foreground">
                The Jennerus Group Legacy
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Timeline Image */}
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&q=80"
                  alt="Biotech research laboratory"
                  className="w-full h-[450px] object-cover rounded-3xl shadow-xl"
                />
              </div>

              {/* Timeline Content */}
              <div className="space-y-8">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Kerabeaute is a proud product of the Jennerus Group, a biotechnology venture 
                  with deep roots in scientific innovation. Our journey began in the prestigious 
                  corridors of the Indian Institute of Science (IISc), Bangalore.
                </p>

                {/* Timeline */}
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-serif font-bold">
                        '12
                      </div>
                      <div className="w-0.5 h-full bg-primary/30 mt-2" />
                    </div>
                    <div className="pb-8">
                      <h3 className="text-xl font-semibold text-foreground mb-2">2012 - The Beginning</h3>
                      <p className="text-muted-foreground">
                        Founded as a biotech research venture at IISc, Bangalore, focusing on 
                        innovative solutions for health and wellness.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-serif font-bold">
                        '20
                      </div>
                      <div className="w-0.5 h-full bg-primary/30 mt-2" />
                    </div>
                    <div className="pb-8">
                      <h3 className="text-xl font-semibold text-foreground mb-2">2020 - Expansion</h3>
                      <p className="text-muted-foreground">
                        Expanded research into personal care with a focus on hair health science 
                        and natural ingredient formulations.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-serif font-bold">
                        '24
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">2024 - Kerabeaute Launch</h3>
                      <p className="text-muted-foreground">
                        Launched Kerabeaute, bringing scientifically-backed, premium haircare 
                        products to beauty-conscious consumers worldwide.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Let's Talk About Haircare Section */}
        <section className="py-24">
          <div className="max-w-[1400px] mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Content */}
              <div className="space-y-8 order-2 lg:order-1">
                <div className="space-y-6">
                  <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Our Philosophy
                  </p>
                  <h2 className="text-4xl lg:text-5xl font-serif font-bold text-foreground">
                    Let's Talk About Haircare
                  </h2>
                </div>
                
                <div className="space-y-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
                  <p>
                    We believe that true beauty begins with healthy hair. That's why every 
                    Kerabeaute product is formulated with the perfect balance of nature and 
                    science — harnessing the power of botanical extracts while leveraging 
                    advanced biotechnology.
                  </p>
                  <p>
                    Our commitment goes beyond products. We're dedicated to educating our 
                    community about proper hair care practices, sustainable beauty routines, 
                    and the importance of using quality ingredients.
                  </p>
                  <p>
                    Whether you're battling hair loss, seeking shine, or simply maintaining 
                    your gorgeous locks, Kerabeaute is here to support your journey to 
                    beautiful, healthy hair.
                  </p>
                </div>

                {/* Key Values */}
                <div className="grid grid-cols-3 gap-6 pt-6">
                  <div className="text-center">
                    <p className="text-3xl font-serif font-bold text-primary mb-2">100%</p>
                    <p className="text-sm text-muted-foreground">Natural</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-serif font-bold text-primary mb-2">0%</p>
                    <p className="text-sm text-muted-foreground">Harsh Chemicals</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-serif font-bold text-primary mb-2">∞</p>
                    <p className="text-sm text-muted-foreground">Love for Hair</p>
                  </div>
                </div>
              </div>

              {/* Right Image */}
              <div className="relative order-1 lg:order-2">
                <img
                  src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=800&q=80"
                  alt="Kerabeaute philosophy"
                  className="w-full h-[550px] object-cover rounded-3xl shadow-xl"
                />
                <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-primary/30 rounded-3xl -z-10" />
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
      <ChatWidget />
    </div>
  );
}

import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ChatWidget } from '../components/ChatWidget';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: "After just 3 weeks of using Kerabeaute Prolog, I noticed my hair was significantly thicker and healthier. The shine is incredible!",
    name: "Priya Sharma",
    role: "Salon Professional",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    rating: 5,
  },
  {
    id: 2,
    quote: "I've tried countless hair products, but nothing compares to Kerabeaute. My clients love the results and keep coming back for more!",
    name: "Anjali Mehta",
    role: "Beauty Consultant",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    rating: 5,
  },
  {
    id: 3,
    quote: "The Radiant Elixir serum transformed my dry, damaged hair. It's now soft, manageable, and full of life. Absolutely recommend!",
    name: "Meera Patel",
    role: "Fashion Designer",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    rating: 5,
  },
  {
    id: 4,
    quote: "As someone who colors their hair frequently, I was worried about damage. Kerabeaute products have kept my hair strong and vibrant.",
    name: "Riya Kapoor",
    role: "Content Creator",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop&crop=face",
    rating: 5,
  },
  {
    id: 5,
    quote: "My hair was thinning due to stress, and I was losing hope. Kerabeaute's Hair Oil brought my confidence back. Thank you!",
    name: "Sunita Reddy",
    role: "Software Engineer",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    rating: 5,
  },
  {
    id: 6,
    quote: "The entire Kerabeaute routine has become an essential part of my self-care. My hair has never looked better!",
    name: "Kavya Singh",
    role: "Yoga Instructor",
    avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&crop=face",
    rating: 5,
  },
];

export function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Banner */}
        <section className="relative py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/30">
          <div className="max-w-[1400px] mx-auto px-6 text-center">
            <span className="inline-block text-primary text-sm font-medium tracking-wider uppercase mb-4">
              Real Stories
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-6">
              Our Delighted Ambassadors
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hear from our community of happy customers who have experienced the 
              transformative power of Kerabeaute products.
            </p>
          </div>
        </section>

        {/* Testimonials Grid */}
        <section className="py-20">
          <div className="max-w-[1400px] mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="bg-background border border-border rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300"
                >
                  <Quote className="w-10 h-10 text-primary/20 mb-4" />
                  
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>
                  
                  <p className="text-foreground/80 leading-relaxed mb-6">
                    "{testimonial.quote}"
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Video Testimonials Section */}
        <section className="py-20 bg-secondary/30">
          <div className="max-w-[1400px] mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-primary text-sm font-medium tracking-wider uppercase">
                Video Stories
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-3 mb-4">
                Watch Our Community Share Their Journey
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Real people, real results. See how Kerabeaute has transformed lives.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="aspect-video bg-foreground/5 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                    <svg className="w-10 h-10 text-primary ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <p className="text-muted-foreground">Video Coming Soon</p>
                </div>
              </div>
              <div className="aspect-video bg-foreground/5 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                    <svg className="w-10 h-10 text-primary ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <p className="text-muted-foreground">Video Coming Soon</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-[1400px] mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Ready to Start Your Hair Transformation?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Join thousands of happy customers and discover the magic of Kerabeaute.
            </p>
            <a
              href="/products"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold uppercase tracking-wider rounded-lg hover:bg-primary/90 transition-colors"
            >
              Shop Now
            </a>
          </div>
        </section>
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
}

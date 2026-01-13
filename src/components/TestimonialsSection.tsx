import { Star, Quote } from 'lucide-react';
import { Button } from './ui/button';

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  profession: string;
  avatar: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "I've tried countless hair products over the years, but Kerabeaute has truly transformed my hair. The shine and volume are incredible! My clients at the salon always ask what I use.",
    name: 'Priya Sharma',
    profession: 'Salon Professional',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    rating: 5,
  },
  {
    id: 2,
    quote:
      "As a designer, I'm always looking for products that deliver on their promises. Kerabeaute exceeded my expectations - my hair has never looked healthier or more vibrant.",
    name: 'Ananya Patel',
    profession: 'Fashion Designer',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    rating: 5,
  },
  {
    id: 3,
    quote:
      "The natural ingredients and amazing results make Kerabeaute my go-to recommendation for all my clients. It's rare to find such quality in haircare products.",
    name: 'Meera Reddy',
    profession: 'Beauty Influencer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80',
    rating: 5,
  },
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="bg-card rounded-2xl p-8 shadow-sm border border-border/50 hover:shadow-lg transition-shadow">
      {/* Quote Icon */}
      <div className="mb-6">
        <Quote className="w-10 h-10 text-primary/20" />
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-gold text-gold" />
        ))}
      </div>

      {/* Quote Text */}
      <p className="text-foreground/80 leading-relaxed mb-6 italic">
        "{testimonial.quote}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-4">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-14 h-14 rounded-full object-cover border-2 border-primary/20"
        />
        <div>
          <p className="font-semibold text-foreground">{testimonial.name}</p>
          <p className="text-sm text-muted-foreground">{testimonial.profession}</p>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Content */}
          <div>
            {/* Section Header */}
            <div className="mb-12">
              <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4">
                Testimonials!
              </p>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
                Our Delighted Ambassadors!
              </h2>
              <p className="text-lg text-muted-foreground">
                Hear from our community of satisfied customers who have
                experienced the Kerabeaute difference.
              </p>
            </div>

            {/* Testimonial Cards */}
            <div className="space-y-6">
              {testimonials.slice(0, 2).map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>

            {/* View More Button */}
            <div className="mt-8">
              <Button
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 font-semibold uppercase tracking-wider"
              >
                View More
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative sticky top-32">
            <img
              src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=800&q=80"
              alt="Beautiful model portrait"
              className="w-full h-[700px] object-cover rounded-2xl shadow-xl"
            />
            
            {/* Floating Testimonial */}
            <div className="absolute -bottom-6 -left-6 bg-background rounded-xl shadow-xl p-6 max-w-xs border border-border/50">
              <TestimonialCard testimonial={testimonials[2]} />
            </div>

            {/* Decorative Element */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/10 rounded-full -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}

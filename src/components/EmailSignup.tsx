import { useState } from 'react';
import { Mail, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function EmailSignup() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle subscription
    console.log('Subscribing:', email);
    setEmail('');
  };

  return (
    <section className="py-24 bg-background">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="relative bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 rounded-3xl p-12 lg:p-20 overflow-hidden">
          {/* Background Decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold/10 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-2xl mx-auto text-center">
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-8">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>

            {/* Header */}
            <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4">
              Sign up today!
            </p>
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
              Join the Haircare Enthusiasts Club!
            </h2>
            <p className="text-lg text-muted-foreground mb-10">
              Discover exclusive tips, new launches, and personalized haircare
              advice. Be the first to know about special offers and promotions.
            </p>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12 h-14 bg-background border-border/50 focus:border-primary text-base"
                  required
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-8 font-semibold uppercase tracking-wider group"
              >
                Subscribe
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>

            {/* Trust Text */}
            <p className="text-sm text-muted-foreground mt-6">
              Join 10,000+ subscribers. No spam, unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

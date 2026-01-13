import { Button } from './ui/button';
import { Check, Award, Shield, Sparkles } from 'lucide-react';

export function ConfidenceSection() {
  const benefits = [
    'Visibly thicker hair in just weeks',
    '100% natural ingredients',
    'Clinically tested formula',
    'Suitable for all hair types',
  ];

  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="max-w-[1400px] mx-auto px-6 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4" />
            Unleash Confidence, Embrace the Bold!
            <Sparkles className="w-4 h-4" />
          </p>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-foreground">
            A New Shine Awaits!
          </h2>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=800&q=80"
              alt="Model with long healthy hair"
              className="w-full h-[550px] object-cover rounded-3xl shadow-xl"
            />
            {/* Accent Decoration */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-primary/30 rounded-3xl -z-10" />
            
            {/* Stats Badge */}
            <div className="absolute -bottom-8 -right-8 bg-primary text-primary-foreground rounded-2xl p-6 shadow-xl">
              <div className="flex items-center gap-2 mb-1">
                <Award className="w-6 h-6" />
                <p className="text-4xl font-serif font-bold">98%</p>
              </div>
              <p className="text-sm opacity-90">Satisfaction Rate</p>
            </div>

            {/* Additional floating badge */}
            <div className="absolute top-8 -left-4 bg-background rounded-2xl shadow-xl px-5 py-3 border border-border/30">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                <p className="text-sm font-semibold text-foreground">Dermatologist Approved</p>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-3xl font-serif font-semibold text-foreground">
                Transform Your Hair Journey
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Restores hair thickness in record time — visibly thickening hair
                within just a few weeks of consistent use. Our revolutionary
                formula combines ancient wisdom with modern science.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Each product is carefully crafted with premium natural
                ingredients, ensuring your hair receives the nourishment it
                deserves without harmful chemicals.
              </p>
            </div>

            {/* Benefits List */}
            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-center gap-3 group">
                  <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">{benefit}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <Button
              size="lg"
              className="bg-primary hover:bg-teal-dark text-primary-foreground px-10 py-6 text-base font-semibold uppercase tracking-wider shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 rounded-full"
            >
              Grab Yours!
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

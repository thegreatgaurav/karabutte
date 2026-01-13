import { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ChatWidget } from '../components/ChatWidget';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Sparkles, Facebook, Twitter, MapPin, Phone } from 'lucide-react';

export function ContactPage() {
  const [message, setMessage] = useState('');
  const maxLength = 500;

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: () => (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/>
      </svg>
    ), label: 'Google Plus', href: '#' },
    { icon: () => (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M21.327 9.05A12.034 12.034 0 0 0 21.5 7.5c0-.484-.033-.961-.098-1.43A7.482 7.482 0 0 0 13.5 0C9.364 0 6 3.364 6 7.5c0 .484.033.961.098 1.43A7.482 7.482 0 0 0 0 13.5C0 17.636 3.364 21 7.5 21c.484 0 .961-.033 1.43-.098A7.476 7.476 0 0 0 13.5 24c4.136 0 7.5-3.364 7.5-7.5 0-.484-.033-.961-.098-1.43A7.476 7.476 0 0 0 24 10.5c0-1.657-.614-3.172-1.627-4.327A7.532 7.532 0 0 0 21.327 9.05zM9.5 12a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0z"/>
      </svg>
    ), label: 'WordPress', href: '#' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section with Background Image */}
      <section className="relative min-h-[60vh] w-full overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1920&q=85)',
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
              We'd Love to Hear From You
              <Sparkles className="w-4 h-4" />
            </p>
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-white leading-[1.1]">
              Get In Touch
            </h1>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="py-24 bg-background">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left - Contact Form */}
            <div className="space-y-8">
              <div>
                <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Contact Form
                </p>
                <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4">
                  Send Us a Message
                </h2>
                <p className="text-muted-foreground">
                  Have questions, feedback, or need assistance? Fill out the form below 
                  and our team will get back to you shortly.
                </p>
              </div>

              <form className="space-y-6">
                {/* Reason Dropdown */}
                <div className="space-y-2">
                  <Label htmlFor="reason" className="text-foreground font-medium">
                    The Reason For Reaching Out <span className="text-destructive">*</span>
                  </Label>
                  <Select>
                    <SelectTrigger className="w-full h-12 bg-background border-border">
                      <SelectValue placeholder="Select a reason" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="feedback">Feedback</SelectItem>
                      <SelectItem value="query">Query</SelectItem>
                      <SelectItem value="complaint">Complaint</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Name Fields */}
                <div className="space-y-2">
                  <Label className="text-foreground font-medium">
                    Name <span className="text-destructive">*</span>
                  </Label>
                  <div className="grid grid-cols-2 gap-4">
                    <Input 
                      placeholder="First Name" 
                      className="h-12 bg-background border-border"
                    />
                    <Input 
                      placeholder="Last Name" 
                      className="h-12 bg-background border-border"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground font-medium">
                    Email <span className="text-destructive">*</span>
                  </Label>
                  <Input 
                    id="email"
                    type="email" 
                    placeholder="your.email@example.com" 
                    className="h-12 bg-background border-border"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label htmlFor="message" className="text-foreground font-medium">
                      Message <span className="text-destructive">*</span>
                    </Label>
                    <span className={`text-sm ${message.length >= maxLength ? 'text-destructive' : 'text-muted-foreground'}`}>
                      {message.length}/{maxLength}
                    </span>
                  </div>
                  <Textarea 
                    id="message"
                    placeholder="Tell us what's on your mind..." 
                    className="min-h-[150px] bg-background border-border resize-none"
                    maxLength={maxLength}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  className="bg-primary hover:bg-teal-dark text-primary-foreground px-10 py-6 text-base font-semibold uppercase tracking-wider shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 rounded-full"
                >
                  Get In Touch!
                </Button>
              </form>

              {/* Brand Description */}
              <div className="pt-8 border-t border-border space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  At Kerabeaute, we're more than just a haircare brand — we're your partners 
                  in achieving beautiful, healthy hair. Our team is committed to providing 
                  you with the best products and support to help you on your hair journey.
                </p>

                {/* Social Media */}
                <div>
                  <p className="text-foreground font-semibold mb-4">We On Social Media:</p>
                  <div className="flex gap-3">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        aria-label={social.label}
                        className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors text-foreground"
                      >
                        {typeof social.icon === 'function' ? (
                          <social.icon />
                        ) : (
                          <social.icon className="w-5 h-5" />
                        )}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Address */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground">
                      SAT-1-618, Blossom Zest, Sector-143, Noida – 201306, India
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground">
                      +91-9220765389
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Map */}
            <div className="space-y-6">
              <div>
                <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Our Location
                </p>
                <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4">
                  Find Us Here
                </h2>
              </div>
              
              {/* Google Map Embed */}
              <div className="relative w-full h-[600px] rounded-3xl overflow-hidden shadow-xl">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.8559647424883!2d77.3911!3d28.4959!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce9c9e9b9b9b9%3A0x9b9b9b9b9b9b9b9b!2sSector%20143%2C%20Noida%2C%20Uttar%20Pradesh%20201306!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Kerabeaute Location"
                  className="grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>

              {/* Supporting Image */}
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80"
                  alt="Kerabeaute office"
                  className="w-full h-[250px] object-cover rounded-3xl shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
      <ChatWidget />
    </div>
  );
}

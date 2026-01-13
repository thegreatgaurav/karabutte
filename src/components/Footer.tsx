import { Link } from 'react-router-dom';
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  MapPin,
  Phone,
  Clock,
} from 'lucide-react';

const quickLinks = [
  { label: 'My Account', href: '#', isRoute: false },
  { label: 'Cart', href: '#', isRoute: false },
  { label: 'About Us', href: '/about', isRoute: true },
  { label: 'Get in Touch', href: '/contact', isRoute: true },
  { label: 'Downloads', href: '/brochure', isRoute: true },
  { label: 'Privacy Policy', href: '#', isRoute: false },
];

const supportLinks = [
  { label: 'FAQs', href: '#' },
  { label: 'Shipping & Returns', href: '#' },
  { label: 'Terms & Conditions', href: '#' },
  { label: 'Refund Policy', href: '#' },
];

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="max-w-[1400px] mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1 - Brand */}
          <div className="space-y-6">
            <Link
              to="/"
              className="text-2xl font-serif font-bold text-background tracking-wide"
            >
              Kerabeaute
            </Link>
            <p className="text-background/70 leading-relaxed">
              Premium haircare solutions crafted with nature's finest
              ingredients. Transform your hair journey with us.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-background mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-background mb-6">
              Contact Info
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-background/70">+91 9876 543 210</p>
                  <p className="text-background/70">+91 1234 567 890</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5" />
                <p className="text-background/70">
                  123, Sector 62,
                  <br />
                  Noida, Uttar Pradesh,
                  <br />
                  India - 201301
                </p>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-background/70">Mon - Sat: 9:00 AM - 7:00 PM</p>
                  <p className="text-background/70">Sunday: Closed</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4 - Support */}
          <div>
            <h3 className="text-lg font-semibold text-background mb-6">
              Support
            </h3>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Payment Methods */}
            <div className="mt-8">
              <p className="text-sm text-background/50 mb-3">We Accept</p>
              <div className="flex gap-2">
                <div className="w-12 h-8 bg-background/10 rounded flex items-center justify-center text-xs font-medium">
                  Visa
                </div>
                <div className="w-12 h-8 bg-background/10 rounded flex items-center justify-center text-xs font-medium">
                  MC
                </div>
                <div className="w-12 h-8 bg-background/10 rounded flex items-center justify-center text-xs font-medium">
                  UPI
                </div>
                <div className="w-12 h-8 bg-background/10 rounded flex items-center justify-center text-xs font-medium">
                  COD
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-background/10">
        <div className="max-w-[1400px] mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/50 text-sm">
              © {new Date().getFullYear()} Kerabeaute. All rights reserved.
            </p>
            <p className="text-background/50 text-sm">
              Crafted with care for beautiful hair
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

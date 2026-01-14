import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ConfidenceSection } from './components/ConfidenceSection';
import { ProductShowcase } from './components/ProductShowcase';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ProductCarousel } from './components/ProductCarousel';
import { EmailSignup } from './components/EmailSignup';
import { Footer } from './components/Footer';
import { ChatWidget } from './components/ChatWidget';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { BrochurePage } from './pages/BrochurePage';
import { JoinUsPage } from './pages/JoinUsPage';
import { ProductsPage } from './pages/ProductsPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { BlogsPage } from './pages/BlogsPage';

function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Header */}
      <Header />
      
      {/* Main Content */}
      <main>
        {/* Hero Section - Above the fold */}
        <HeroSection />
        
        {/* Confidence / Promise Section */}
        <ConfidenceSection />
        
        {/* Product Showcase with 4 cards */}
        <ProductShowcase />
        
        {/* Testimonials Section */}
        <TestimonialsSection />
        
        {/* Product Features Carousel */}
        <ProductCarousel />
        
        {/* Email Signup */}
        <EmailSignup />
      </main>
      
      {/* Footer */}
      <Footer />
      
      {/* Floating Chat Widget */}
      <ChatWidget />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/brochure" element={<BrochurePage />} />
        <Route path="/join-us" element={<JoinUsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
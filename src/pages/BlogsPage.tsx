import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ChatWidget } from '../components/ChatWidget';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';

const blogPosts = [
  {
    id: 1,
    title: "10 Essential Hair Care Tips for Monsoon Season",
    excerpt: "Discover how to protect your hair from humidity and keep it healthy during the rainy season with our expert-approved tips.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=400&fit=crop",
    category: "Hair Care Tips",
    date: "January 10, 2026",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "The Science Behind Hair Growth: What Really Works",
    excerpt: "Understanding the biology of hair growth and the ingredients that actually promote thicker, healthier hair.",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=400&fit=crop",
    category: "Science & Research",
    date: "January 5, 2026",
    readTime: "8 min read",
  },
  {
    id: 3,
    title: "How to Build the Perfect Hair Care Routine",
    excerpt: "A step-by-step guide to creating a personalized hair care regimen that addresses your unique hair concerns.",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&h=400&fit=crop",
    category: "Guides",
    date: "December 28, 2025",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "Natural Ingredients That Transform Your Hair",
    excerpt: "Explore the power of natural ingredients like argan oil, keratin, and biotin in professional haircare products.",
    image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=600&h=400&fit=crop",
    category: "Ingredients",
    date: "December 20, 2025",
    readTime: "7 min read",
  },
  {
    id: 5,
    title: "Celebrity Hair Secrets: What the Pros Use",
    excerpt: "Get insider knowledge on the products and techniques celebrity stylists use for red carpet-ready hair.",
    image: "https://images.unsplash.com/photo-1605980776566-0e40fb6d4ad4?w=600&h=400&fit=crop",
    category: "Lifestyle",
    date: "December 15, 2025",
    readTime: "4 min read",
  },
  {
    id: 6,
    title: "Common Hair Mistakes You're Probably Making",
    excerpt: "Learn about the everyday habits that might be damaging your hair and how to fix them.",
    image: "https://images.unsplash.com/photo-1522337094846-8a818192de1f?w=600&h=400&fit=crop",
    category: "Hair Care Tips",
    date: "December 10, 2025",
    readTime: "5 min read",
  },
];

const categories = [
  "All Posts",
  "Hair Care Tips",
  "Science & Research",
  "Guides",
  "Ingredients",
  "Lifestyle",
];

export function BlogsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Banner */}
        <section className="relative py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/30">
          <div className="max-w-[1400px] mx-auto px-6 text-center">
            <span className="inline-block text-primary text-sm font-medium tracking-wider uppercase mb-4">
              Our Blog
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-6">
              Hair Care Insights & Tips
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Expert advice, industry insights, and the latest trends in haircare 
              to help you achieve your best hair ever.
            </p>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 border-b border-border">
          <div className="max-w-[1400px] mx-auto px-6">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category, index) => (
                <Button
                  key={category}
                  variant={index === 0 ? "default" : "outline"}
                  className="rounded-full"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-20">
          <div className="max-w-[1400px] mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <article
                  key={post.id}
                  className="group bg-background border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
                >
                  <div className="aspect-[3/2] overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  
                  <div className="p-6">
                    <span className="inline-block text-primary text-xs font-medium tracking-wider uppercase mb-3">
                      {post.category}
                    </span>
                    
                    <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {post.readTime}
                      </span>
                    </div>
                    
                    <button className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all">
                      Read More
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <Button variant="outline" size="lg" className="px-8">
                Load More Articles
              </Button>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-20 bg-primary/5">
          <div className="max-w-[1400px] mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Never Miss a Post
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Subscribe to our newsletter for the latest hair care tips, product launches, and exclusive offers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
              <Button className="px-8">
                Subscribe
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
}

import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ChatWidget } from '../components/ChatWidget';
import { ProductsGrid } from '../components/ProductsGrid';
import { ProductCarousel } from '../components/ProductCarousel';

export function ProductsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Banner */}
        <section className="relative py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/30">
          <div className="max-w-[1400px] mx-auto px-6 text-center">
            <span className="inline-block text-primary text-sm font-medium tracking-wider uppercase mb-4">
              Our Collection
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-6">
              Premium Haircare Products
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our range of luxurious haircare products designed to nourish, 
              protect, and transform your hair into its healthiest, most radiant state.
            </p>
          </div>
        </section>

        {/* Products Grid with Filters and Sorting */}
        <ProductsGrid />

        {/* Featured Products Carousel */}
        <ProductCarousel />

        {/* Why Choose Us */}
        <section className="py-20 bg-secondary/30">
          <div className="max-w-[1400px] mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-primary text-sm font-medium tracking-wider uppercase">
                Why Kerabeaute?
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-3">
                The Kerabeaute Difference
              </h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-8 bg-background rounded-2xl shadow-sm">
                <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Science-Backed Formulas</h3>
                <p className="text-muted-foreground">
                  Each product is developed using cutting-edge research and premium ingredients.
                </p>
              </div>
              
              <div className="text-center p-8 bg-background rounded-2xl shadow-sm">
                <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Natural Ingredients</h3>
                <p className="text-muted-foreground">
                  We use only the finest natural ingredients, free from harmful chemicals.
                </p>
              </div>
              
              <div className="text-center p-8 bg-background rounded-2xl shadow-sm">
                <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Proven Results</h3>
                <p className="text-muted-foreground">
                  Thousands of satisfied customers with visibly healthier, stronger hair.
                </p>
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

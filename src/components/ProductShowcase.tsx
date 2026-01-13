import { Heart, GitCompare, ShoppingCart } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface Product {
  id: number;
  name: string;
  descriptor: string;
  image: string;
  originalPrice: number;
  salePrice: number;
  onSale: boolean;
  comingSoon?: boolean;
  sizes?: string[];
}

const products: Product[] = [
  {
    id: 1,
    name: 'Kerabeaute Prolog',
    descriptor: 'Premium Hair Oil',
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&q=80',
    originalPrice: 1499,
    salePrice: 999,
    onSale: true,
    sizes: ['50ml', '100ml', '200ml'],
  },
  {
    id: 2,
    name: 'Kerabeaute Routine',
    descriptor: 'Regular Hair Oil',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&q=80',
    originalPrice: 899,
    salePrice: 699,
    onSale: true,
    sizes: ['50ml', '100ml'],
  },
  {
    id: 3,
    name: 'Kerabeaute Radiant Elixir',
    descriptor: 'Nourishing Serum',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80',
    originalPrice: 1299,
    salePrice: 1099,
    onSale: true,
    sizes: ['30ml', '50ml'],
  },
  {
    id: 4,
    name: 'Kerabeaute Roll-On',
    descriptor: 'Scalp Treatment',
    image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400&q=80',
    originalPrice: 799,
    salePrice: 799,
    onSale: false,
    comingSoon: true,
  },
];

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border/50">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-secondary/30">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.onSale && (
            <Badge className="bg-rose text-primary-foreground font-semibold px-3 py-1">
              Sale
            </Badge>
          )}
          {product.comingSoon && (
            <Badge className="bg-gold text-foreground font-semibold px-3 py-1">
              Coming Soon
            </Badge>
          )}
        </div>

        {/* Action Icons */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="w-10 h-10 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors shadow-md">
            <Heart className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors shadow-md">
            <GitCompare className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground">{product.descriptor}</p>
        </div>

        {/* Size Selector */}
        {product.sizes && !product.comingSoon && (
          <div className="flex gap-2">
            {product.sizes.map((size, index) => (
              <button
                key={size}
                className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                  index === 0
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'border-border hover:border-primary hover:text-primary'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        )}

        {/* Pricing */}
        <div className="flex items-center gap-3">
          {product.onSale && (
            <span className="text-muted-foreground line-through text-sm">
              ₹{product.originalPrice}
            </span>
          )}
          <span className="text-xl font-bold text-foreground">
            ₹{product.salePrice}
          </span>
        </div>

        {/* CTA Button */}
        <Button
          className={`w-full font-semibold uppercase tracking-wider ${
            product.comingSoon
              ? 'bg-muted text-muted-foreground cursor-not-allowed'
              : 'bg-primary hover:bg-primary/90 text-primary-foreground'
          }`}
          disabled={product.comingSoon}
        >
          {product.comingSoon ? (
            'Notify Me'
          ) : (
            <>
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add to Cart
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

export function ProductShowcase() {
  return (
    <section id="products" className="py-24 bg-secondary/30">
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4">
            Blossom into a New You!
          </p>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
            Exciting New Haircare Innovations!
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our collection of premium haircare products, each
            formulated to rejuvenate and nourish your hair from root to tip.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 font-semibold uppercase tracking-wider"
          >
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
}

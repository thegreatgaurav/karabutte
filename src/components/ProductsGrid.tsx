import { useState, useMemo } from 'react';
import { Heart, GitCompare, ShoppingCart, SlidersHorizontal, X } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ProductFilters, FilterState } from './ProductFilters';
import { ProductSort, SortOption, ViewMode } from './ProductSort';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './ui/sheet';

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
  category: string;
  dateAdded: Date;
}

const allProducts: Product[] = [
  {
    id: 1,
    name: 'Kerabeaute Prolog',
    descriptor: 'Premium Hair Oil',
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&q=80',
    originalPrice: 1499,
    salePrice: 999,
    onSale: true,
    sizes: ['50ml', '100ml', '200ml'],
    category: 'oil',
    dateAdded: new Date('2024-01-15'),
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
    category: 'oil',
    dateAdded: new Date('2024-02-10'),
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
    category: 'serum',
    dateAdded: new Date('2024-03-20'),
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
    category: 'treatment',
    dateAdded: new Date('2024-04-01'),
  },
  {
    id: 5,
    name: 'Kerabeaute Deep Repair Mask',
    descriptor: 'Intensive Hair Mask',
    image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=400&q=80',
    originalPrice: 1199,
    salePrice: 1199,
    onSale: false,
    sizes: ['100g', '250g'],
    category: 'treatment',
    dateAdded: new Date('2024-05-15'),
  },
  {
    id: 6,
    name: 'Kerabeaute Shine Serum',
    descriptor: 'Glossing Serum',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400&q=80',
    originalPrice: 899,
    salePrice: 749,
    onSale: true,
    sizes: ['30ml'],
    category: 'serum',
    dateAdded: new Date('2024-06-01'),
  },
];

const MAX_PRICE = 1500;

function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const [selectedSize, setSelectedSize] = useState(0);

  if (compact) {
    return (
      <div className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-border/50 flex">
        {/* Image Container */}
        <div className="relative w-32 h-32 flex-shrink-0 overflow-hidden bg-secondary/30">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {product.onSale && (
            <Badge className="absolute top-2 left-2 bg-rose text-primary-foreground font-semibold px-2 py-0.5 text-xs">
              Sale
            </Badge>
          )}
          {product.comingSoon && (
            <Badge className="absolute top-2 left-2 bg-gold text-foreground font-semibold px-2 py-0.5 text-xs">
              Soon
            </Badge>
          )}
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col justify-between flex-1">
          <div>
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors text-sm">
              {product.name}
            </h3>
            <p className="text-xs text-muted-foreground">{product.descriptor}</p>
          </div>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-2">
              {product.onSale && (
                <span className="text-muted-foreground line-through text-xs">
                  ₹{product.originalPrice}
                </span>
              )}
              <span className="font-bold text-foreground">₹{product.salePrice}</span>
            </div>
            <Button
              size="sm"
              disabled={product.comingSoon}
              className={`h-8 px-3 text-xs ${
                product.comingSoon
                  ? 'bg-muted text-muted-foreground'
                  : 'bg-primary hover:bg-primary/90 text-primary-foreground'
              }`}
            >
              {product.comingSoon ? 'Notify' : 'Add'}
            </Button>
          </div>
        </div>
      </div>
    );
  }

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
                onClick={() => setSelectedSize(index)}
                className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                  selectedSize === index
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

export function ProductsGrid() {
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    priceRange: [0, MAX_PRICE],
    onSaleOnly: false,
    inStockOnly: false,
  });
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...allProducts];

    // Apply category filter
    if (filters.categories.length > 0) {
      result = result.filter((p) => filters.categories.includes(p.category));
    }

    // Apply price filter
    result = result.filter(
      (p) => p.salePrice >= filters.priceRange[0] && p.salePrice <= filters.priceRange[1]
    );

    // Apply on sale filter
    if (filters.onSaleOnly) {
      result = result.filter((p) => p.onSale);
    }

    // Apply in stock filter
    if (filters.inStockOnly) {
      result = result.filter((p) => !p.comingSoon);
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.salePrice - b.salePrice);
        break;
      case 'price-high':
        result.sort((a, b) => b.salePrice - a.salePrice);
        break;
      case 'name-az':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-za':
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'newest':
        result.sort((a, b) => b.dateAdded.getTime() - a.dateAdded.getTime());
        break;
      case 'featured':
      default:
        // Featured products first (on sale items)
        result.sort((a, b) => {
          if (a.onSale && !b.onSale) return -1;
          if (!a.onSale && b.onSale) return 1;
          return 0;
        });
        break;
    }

    return result;
  }, [filters, sortBy]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.categories.length > 0) count++;
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < MAX_PRICE) count++;
    if (filters.onSaleOnly) count++;
    if (filters.inStockOnly) count++;
    return count;
  }, [filters]);

  return (
    <section className="py-16 bg-background">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex gap-8">
          {/* Desktop Filters Sidebar */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-28">
              <ProductFilters
                filters={filters}
                onFilterChange={setFilters}
                maxPrice={MAX_PRICE}
              />
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Sort and Mobile Filter Toggle */}
            <div className="mb-6 flex flex-col sm:flex-row gap-4">
              {/* Mobile Filter Button */}
              <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    className="lg:hidden border-border/50 relative"
                  >
                    <SlidersHorizontal className="w-4 h-4 mr-2" />
                    Filters
                    {activeFilterCount > 0 && (
                      <span className="absolute -top-2 -right-2 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                        {activeFilterCount}
                      </span>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 p-0">
                  <SheetHeader className="p-6 border-b border-border/50">
                    <SheetTitle className="flex items-center justify-between">
                      Filters
                      {activeFilterCount > 0 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setFilters({
                              categories: [],
                              priceRange: [0, MAX_PRICE],
                              onSaleOnly: false,
                              inStockOnly: false,
                            });
                          }}
                          className="text-xs text-muted-foreground"
                        >
                          Clear All
                        </Button>
                      )}
                    </SheetTitle>
                  </SheetHeader>
                  <div className="p-6">
                    <ProductFilters
                      filters={filters}
                      onFilterChange={setFilters}
                      maxPrice={MAX_PRICE}
                    />
                  </div>
                </SheetContent>
              </Sheet>

              {/* Sort Controls */}
              <div className="flex-1">
                <ProductSort
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  viewMode={viewMode}
                  onViewModeChange={setViewMode}
                  totalProducts={filteredAndSortedProducts.length}
                />
              </div>
            </div>

            {/* Active Filters Tags */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {filters.categories.map((cat) => (
                  <Badge
                    key={cat}
                    variant="secondary"
                    className="px-3 py-1 cursor-pointer hover:bg-destructive/10"
                    onClick={() =>
                      setFilters({
                        ...filters,
                        categories: filters.categories.filter((c) => c !== cat),
                      })
                    }
                  >
                    {cat === 'oil' ? 'Hair Oils' : cat === 'serum' ? 'Serums' : 'Treatments'}
                    <X className="w-3 h-3 ml-1" />
                  </Badge>
                ))}
                {(filters.priceRange[0] > 0 || filters.priceRange[1] < MAX_PRICE) && (
                  <Badge
                    variant="secondary"
                    className="px-3 py-1 cursor-pointer hover:bg-destructive/10"
                    onClick={() =>
                      setFilters({ ...filters, priceRange: [0, MAX_PRICE] })
                    }
                  >
                    ₹{filters.priceRange[0]} - ₹{filters.priceRange[1]}
                    <X className="w-3 h-3 ml-1" />
                  </Badge>
                )}
                {filters.onSaleOnly && (
                  <Badge
                    variant="secondary"
                    className="px-3 py-1 cursor-pointer hover:bg-destructive/10"
                    onClick={() => setFilters({ ...filters, onSaleOnly: false })}
                  >
                    On Sale
                    <X className="w-3 h-3 ml-1" />
                  </Badge>
                )}
                {filters.inStockOnly && (
                  <Badge
                    variant="secondary"
                    className="px-3 py-1 cursor-pointer hover:bg-destructive/10"
                    onClick={() => setFilters({ ...filters, inStockOnly: false })}
                  >
                    In Stock
                    <X className="w-3 h-3 ml-1" />
                  </Badge>
                )}
              </div>
            )}

            {/* Products Grid */}
            {filteredAndSortedProducts.length > 0 ? (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid sm:grid-cols-2 xl:grid-cols-3 gap-6'
                    : 'grid gap-4'
                }
              >
                {filteredAndSortedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    compact={viewMode === 'compact'}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-20 h-20 mx-auto mb-6 bg-secondary/50 rounded-full flex items-center justify-center">
                  <ShoppingCart className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  No products found
                </h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters to find what you're looking for.
                </p>
                <Button
                  variant="outline"
                  onClick={() =>
                    setFilters({
                      categories: [],
                      priceRange: [0, MAX_PRICE],
                      onSaleOnly: false,
                      inStockOnly: false,
                    })
                  }
                >
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

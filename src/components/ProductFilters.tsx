import { useState } from 'react';
import { ChevronDown, Filter, X } from 'lucide-react';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { Slider } from './ui/slider';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from './ui/collapsible';

export interface FilterState {
  categories: string[];
  priceRange: [number, number];
  onSaleOnly: boolean;
  inStockOnly: boolean;
}

interface ProductFiltersProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  maxPrice: number;
}

const categories = [
  { id: 'oil', label: 'Hair Oils', count: 2 },
  { id: 'serum', label: 'Serums', count: 1 },
  { id: 'treatment', label: 'Treatments', count: 1 },
];

export function ProductFilters({ filters, onFilterChange, maxPrice }: ProductFiltersProps) {
  const [categoryOpen, setCategoryOpen] = useState(true);
  const [priceOpen, setPriceOpen] = useState(true);
  const [availabilityOpen, setAvailabilityOpen] = useState(true);

  const handleCategoryToggle = (categoryId: string) => {
    const newCategories = filters.categories.includes(categoryId)
      ? filters.categories.filter((c) => c !== categoryId)
      : [...filters.categories, categoryId];
    onFilterChange({ ...filters, categories: newCategories });
  };

  const handlePriceChange = (value: number[]) => {
    onFilterChange({ ...filters, priceRange: [value[0], value[1]] });
  };

  const handleOnSaleToggle = () => {
    onFilterChange({ ...filters, onSaleOnly: !filters.onSaleOnly });
  };

  const handleInStockToggle = () => {
    onFilterChange({ ...filters, inStockOnly: !filters.inStockOnly });
  };

  const clearAllFilters = () => {
    onFilterChange({
      categories: [],
      priceRange: [0, maxPrice],
      onSaleOnly: false,
      inStockOnly: false,
    });
  };

  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < maxPrice ||
    filters.onSaleOnly ||
    filters.inStockOnly;

  return (
    <div className="bg-card rounded-2xl border border-border/50 p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">Filters</h3>
        </div>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="text-muted-foreground hover:text-foreground text-xs"
          >
            <X className="w-3 h-3 mr-1" />
            Clear All
          </Button>
        )}
      </div>

      <div className="space-y-6">
        {/* Categories Filter */}
        <Collapsible open={categoryOpen} onOpenChange={setCategoryOpen}>
          <CollapsibleTrigger className="flex items-center justify-between w-full py-2 border-b border-border/50">
            <span className="font-medium text-foreground">Categories</span>
            <ChevronDown
              className={`w-4 h-4 text-muted-foreground transition-transform ${
                categoryOpen ? 'rotate-180' : ''
              }`}
            />
          </CollapsibleTrigger>
          <CollapsibleContent className="pt-4 space-y-3">
            {categories.map((category) => (
              <label
                key={category.id}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <Checkbox
                  checked={filters.categories.includes(category.id)}
                  onCheckedChange={() => handleCategoryToggle(category.id)}
                  className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors flex-1">
                  {category.label}
                </span>
                <span className="text-xs text-muted-foreground bg-secondary/50 px-2 py-0.5 rounded-full">
                  {category.count}
                </span>
              </label>
            ))}
          </CollapsibleContent>
        </Collapsible>

        {/* Price Range Filter */}
        <Collapsible open={priceOpen} onOpenChange={setPriceOpen}>
          <CollapsibleTrigger className="flex items-center justify-between w-full py-2 border-b border-border/50">
            <span className="font-medium text-foreground">Price Range</span>
            <ChevronDown
              className={`w-4 h-4 text-muted-foreground transition-transform ${
                priceOpen ? 'rotate-180' : ''
              }`}
            />
          </CollapsibleTrigger>
          <CollapsibleContent className="pt-6 pb-2">
            <Slider
              value={[filters.priceRange[0], filters.priceRange[1]]}
              onValueChange={handlePriceChange}
              max={maxPrice}
              min={0}
              step={100}
              className="mb-4"
            />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                ₹{filters.priceRange[0]}
              </span>
              <span className="text-muted-foreground">
                ₹{filters.priceRange[1]}
              </span>
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Availability Filter */}
        <Collapsible open={availabilityOpen} onOpenChange={setAvailabilityOpen}>
          <CollapsibleTrigger className="flex items-center justify-between w-full py-2 border-b border-border/50">
            <span className="font-medium text-foreground">Availability</span>
            <ChevronDown
              className={`w-4 h-4 text-muted-foreground transition-transform ${
                availabilityOpen ? 'rotate-180' : ''
              }`}
            />
          </CollapsibleTrigger>
          <CollapsibleContent className="pt-4 space-y-3">
            <label className="flex items-center gap-3 cursor-pointer group">
              <Checkbox
                checked={filters.onSaleOnly}
                onCheckedChange={handleOnSaleToggle}
                className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                On Sale Only
              </span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
              <Checkbox
                checked={filters.inStockOnly}
                onCheckedChange={handleInStockToggle}
                className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                In Stock Only
              </span>
            </label>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  );
}

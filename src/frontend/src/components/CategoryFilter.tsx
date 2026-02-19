import { getImagePath } from '../utils/imageHelpers';

interface CategoryFilterProps {
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}

const categories = [
  { name: 'Electronics', image: 'category-electronics.dim_800x300.png' },
  { name: 'Clothing', image: 'category-clothing.dim_800x300.png' },
  { name: 'Home', image: 'category-home.dim_800x300.png' },
];

export default function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-charcoal">Shop by Category</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <button
          onClick={() => onCategoryChange(null)}
          className={`group relative overflow-hidden rounded-xl border-2 transition-all ${
            selectedCategory === null
              ? 'border-terracotta shadow-md'
              : 'border-terracotta/20 hover:border-terracotta/40'
          }`}
        >
          <div className="aspect-[8/3] bg-gradient-to-br from-terracotta/20 to-sage/20">
            <div className="flex h-full items-center justify-center">
              <span className="text-xl font-bold text-charcoal">All Products</span>
            </div>
          </div>
        </button>
        
        {categories.map((category) => (
          <button
            key={category.name}
            onClick={() => onCategoryChange(category.name)}
            className={`group relative overflow-hidden rounded-xl border-2 transition-all ${
              selectedCategory === category.name
                ? 'border-terracotta shadow-md'
                : 'border-terracotta/20 hover:border-terracotta/40'
            }`}
          >
            <div className="aspect-[8/3] overflow-hidden">
              <img
                src={getImagePath(category.image)}
                alt={category.name}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center bg-charcoal/40">
              <span className="text-xl font-bold text-white">{category.name}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

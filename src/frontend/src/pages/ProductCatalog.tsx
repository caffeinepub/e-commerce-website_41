import { useState } from 'react';
import { useGetProducts, useSearchProducts, useFilterProductsByCategory } from '../hooks/useQueries';
import ProductCard from '../components/ProductCard';
import CategoryFilter from '../components/CategoryFilter';
import SearchBar from '../components/SearchBar';
import { getImagePath } from '../utils/imageHelpers';
import { Loader2 } from 'lucide-react';

export default function ProductCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const { data: allProducts, isLoading: isLoadingAll } = useGetProducts();
  const { data: searchResults, isLoading: isSearching } = useSearchProducts(searchQuery);
  const { data: filteredProducts, isLoading: isFiltering } = useFilterProductsByCategory(selectedCategory);

  const isLoading = isLoadingAll || isSearching || isFiltering;

  const products = searchQuery
    ? searchResults || []
    : selectedCategory
    ? filteredProducts || []
    : allProducts || [];

  return (
    <div className="min-h-screen">
      <div className="relative mb-12 overflow-hidden">
        <img
          src={getImagePath('hero-banner.dim_1400x500.png')}
          alt="Hero Banner"
          className="h-[300px] w-full object-cover md:h-[400px]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/60 to-transparent">
          <div className="container mx-auto flex h-full items-center px-4">
            <div className="max-w-xl text-white">
              <h1 className="mb-4 text-4xl font-bold md:text-5xl">
                Discover Quality Products
              </h1>
              <p className="text-lg md:text-xl">
                Curated selection of electronics, fashion, and home essentials
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-16">
        <div className="mb-8">
          <SearchBar onSearch={setSearchQuery} />
        </div>

        <div className="mb-12">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </div>

        {isLoading ? (
          <div className="flex min-h-[400px] items-center justify-center">
            <Loader2 className="h-12 w-12 animate-spin text-terracotta" />
          </div>
        ) : products.length === 0 ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
            <p className="mb-2 text-xl font-semibold text-charcoal">No products found</p>
            <p className="text-charcoal/70">
              {searchQuery
                ? 'Try adjusting your search terms'
                : 'Check back later for new arrivals'}
            </p>
          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-charcoal">
                {searchQuery
                  ? `Search Results (${products.length})`
                  : selectedCategory
                  ? `${selectedCategory} (${products.length})`
                  : `All Products (${products.length})`}
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id.toString()} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

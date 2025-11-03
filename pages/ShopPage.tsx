
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Product } from '../types';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import Button from '../components/Button';
import StyleAdvisor from '../components/StyleAdvisor';
import { SparklesIcon } from '../components/icons/SparklesIcon';

interface ShopPageProps {
  viewProduct: (product: Product) => void;
}

const ShopPage: React.FC<ShopPageProps> = ({ viewProduct }) => {
  const [filters, setFilters] = useState({
    category: 'All',
    price: 250,
    size: 'All',
    color: 'All'
  });
  const [isStyleAdvisorOpen, setStyleAdvisorOpen] = useState(false);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      if (filters.category !== 'All' && product.category !== filters.category) return false;
      if (product.price > filters.price) return false;
      // Size and color filters are simplified for this example
      return true;
    });
  }, [filters]);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="container mx-auto px-6 py-24 pt-32">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl font-display text-white">Our Collection</h1>
        <p className="text-lg text-gray-400 mt-2">Find your next favorite pair.</p>
        <Button onClick={() => setStyleAdvisorOpen(true)} className="mt-4 group">
            <SparklesIcon className="w-5 h-5 mr-2 inline-block group-hover:animate-pulse"/>
            AI Style Advisor
        </Button>
      </motion.div>

      {/* Filters */}
      <div className="bg-black/50 p-4 rounded-lg mb-8 flex flex-wrap items-center justify-center gap-4 md:gap-8 sticky top-20 z-30 backdrop-blur-sm">
        {/* Category Filter */}
        <div className="flex items-center gap-2">
            <label htmlFor="category" className="text-gray-300">Category:</label>
            <select name="category" id="category" value={filters.category} onChange={handleFilterChange} className="bg-gray-800 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-brand-gold">
                <option>All</option>
                <option>Men</option>
                <option>Women</option>
                <option>Kids</option>
            </select>
        </div>
        {/* Price Filter */}
        <div className="flex items-center gap-2">
            <label htmlFor="price" className="text-gray-300">Max Price:</label>
            <input type="range" name="price" id="price" min="50" max="250" step="10" value={filters.price} onChange={handleFilterChange} className="w-32 accent-brand-gold"/>
            <span className="text-brand-gold font-semibold">${filters.price}</span>
        </div>
      </div>

      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} onClick={() => viewProduct(product)} />
        ))}
      </motion.div>

      <StyleAdvisor isOpen={isStyleAdvisorOpen} onClose={() => setStyleAdvisorOpen(false)} />
    </div>
  );
};

export default ShopPage;

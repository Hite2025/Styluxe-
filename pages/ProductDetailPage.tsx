
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../types';
import { useCart } from '../hooks/useCart';
import Button from '../components/Button';
import { ChevronLeftIcon } from '../components/icons/ChevronLeftIcon';

interface ProductDetailPageProps {
  product: Product;
  backToShop: () => void;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product, backToShop }) => {
  const [selectedSize, setSelectedSize] = useState<number | null>(product.sizes[0] || null);
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0] || '');
  const [mainImage, setMainImage] = useState(product.image);
  const [activeTab, setActiveTab] = useState('description');
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    if (selectedSize) {
      addToCart(product, selectedSize);
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 2000);
    } else {
      alert('Please select a size.');
    }
  };

  const tabContent = {
    description: <p>{product.description}</p>,
    reviews: <p>No reviews yet for this product.</p>,
    shipping: <p>Free standard shipping on orders over $50. Express shipping available at checkout.</p>,
  };

  return (
    <div className="container mx-auto px-6 py-24 pt-32">
      <button onClick={backToShop} className="flex items-center gap-2 text-gray-300 hover:text-brand-gold mb-8">
        <ChevronLeftIcon className="w-5 h-5" /> Back to Collection
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div className="flex flex-col-reverse md:flex-row gap-4">
          <div className="flex md:flex-col gap-2 justify-center">
            {[product.image, ...product.images].map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`${product.name} view ${idx + 1}`}
                className={`w-16 h-16 object-cover cursor-pointer rounded-md border-2 ${mainImage === img ? 'border-brand-gold' : 'border-transparent'}`}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>
          <div className="flex-grow">
            <AnimatePresence mode="wait">
              <motion.img
                key={mainImage}
                src={mainImage}
                alt={product.name}
                className="w-full h-auto object-cover rounded-lg shadow-2xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
            </AnimatePresence>
          </div>
        </div>

        {/* Product Details */}
        <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="font-display text-4xl text-white">{product.name}</h1>
          <p className="text-gray-400 text-lg mb-4">{product.tagline}</p>
          <p className="text-3xl font-bold text-brand-gold mb-6">${product.price}</p>
          
          {/* Colors */}
          <div className="mb-6">
            <h3 className="font-bold text-white mb-2">Color: <span className="font-normal text-gray-300">{selectedColor}</span></h3>
            <div className="flex gap-2">
              {product.colors.map(color => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-8 h-8 rounded-full border-2 ${selectedColor === color ? 'border-brand-gold' : 'border-gray-600'}`}
                  style={{ backgroundColor: color.toLowerCase() === 'black' ? '#111' : color.toLowerCase() === 'white' ? '#EEE' : color.toLowerCase() }}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="mb-6">
            <h3 className="font-bold text-white mb-2">Select Size</h3>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 flex items-center justify-center rounded-md border-2 transition-colors ${selectedSize === size ? 'bg-brand-gold text-brand-dark border-brand-gold' : 'border-gray-600 text-gray-300 hover:border-brand-gold'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          
          <Button onClick={handleAddToCart} className="w-full">
            {isAdded ? 'Added to Cart!' : 'Add to Cart'}
          </Button>

          {/* Tabs */}
          <div className="mt-8">
            <div className="flex border-b border-gray-700">
              {['description', 'reviews', 'shipping'].map(tab => (
                <button 
                  key={tab} 
                  onClick={() => setActiveTab(tab)}
                  className={`capitalize px-6 py-3 font-semibold transition-colors ${activeTab === tab ? 'text-brand-gold border-b-2 border-brand-gold' : 'text-gray-400'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="py-6 text-gray-300"
              >
                {tabContent[activeTab as keyof typeof tabContent]}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetailPage;

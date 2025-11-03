import React from 'react';
// FIX: Import Variants from framer-motion to explicitly type animation variants.
import { motion, Variants } from 'framer-motion';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  // FIX: Add the Variants type to the cardVariants object to ensure type safety.
  const cardVariants: Variants = {
    offscreen: {
      y: 50,
      opacity: 0,
    },
    onscreen: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        bounce: 0.4,
        duration: 0.8,
      },
    },
  };

  return (
    <motion.div
      className="group relative overflow-hidden rounded-lg cursor-pointer bg-black"
      onClick={onClick}
      variants={cardVariants}
      initial="offscreen"
      whileInView="onscreen"
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.3 }}
    >
      <motion.img
        src={product.image}
        alt={product.name}
        className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/70 to-transparent p-4">
        <h3 className="font-display text-xl text-white">{product.name}</h3>
        <p className="text-lg font-semibold text-brand-gold">${product.price}</p>
      </div>
       <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <span className="text-white font-bold border-2 border-white px-4 py-2 rounded">View Details</span>
      </div>
    </motion.div>
  );
};

export default ProductCard;

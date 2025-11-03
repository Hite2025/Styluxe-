
import React from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../hooks/useCart';
import { Page } from '../App';
import { ShoppingCartIcon } from './icons/ShoppingCartIcon';

interface HeaderProps {
  navigateTo: (page: Page) => void;
  onCartClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ navigateTo, onCartClick }) => {
  const { cartCount } = useCart();

  const navItemVariants = {
    initial: { y: -20, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 bg-brand-dark/80 backdrop-blur-md"
    >
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <motion.div 
          className="text-2xl font-display text-white cursor-pointer" 
          onClick={() => navigateTo('home')}
          whileHover={{ color: '#D4AF37', scale: 1.05 }}
        >
          StrideX
        </motion.div>
        <nav className="hidden md:flex items-center space-x-8">
          {['home', 'shop', 'about', 'contact'].map((page, i) => (
            <motion.a
              key={page}
              variants={navItemVariants}
              initial="initial"
              animate="animate"
              transition={{ delay: 0.2 + i * 0.1 }}
              onClick={() => navigateTo(page as Page)}
              className="capitalize text-lg text-gray-300 hover:text-brand-gold transition-colors cursor-pointer"
            >
              {page}
            </motion.a>
          ))}
        </nav>
        <motion.div 
          className="relative cursor-pointer" 
          onClick={onCartClick}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <ShoppingCartIcon className="w-7 h-7 text-white hover:text-brand-gold transition-colors"/>
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-brand-gold text-brand-dark text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;

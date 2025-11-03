
import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../hooks/useCart';
import Button from './Button';
import { XMarkIcon } from './icons/XMarkIcon';
import { PlusIcon } from './icons/PlusIcon';
import { MinusIcon } from './icons/MinusIcon';

interface CartViewProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartView: React.FC<CartViewProps> = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart, updateQuantity, totalPrice } = useCart();

  const backdropVariants = {
    visible: { opacity: 1 },
    hidden: { opacity: 0 },
  };

  const cartVariants = {
    visible: { x: 0 },
    hidden: { x: '100%' },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/60 z-50"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={onClose}
          />
          <motion.div
            className="fixed top-0 right-0 h-full w-full max-w-md bg-brand-dark shadow-2xl z-50 flex flex-col"
            variants={cartVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <div className="flex justify-between items-center p-6 border-b border-gray-700">
              <h2 className="font-display text-2xl text-white">Your Cart</h2>
              <button onClick={onClose} className="text-gray-400 hover:text-white">
                <XMarkIcon className="w-6 h-6"/>
              </button>
            </div>

            {cartItems.length === 0 ? (
              <div className="flex-grow flex flex-col items-center justify-center text-center p-6">
                <p className="text-gray-400 text-lg">Your cart is empty.</p>
                <Button onClick={onClose} className="mt-4">Continue Shopping</Button>
              </div>
            ) : (
              <>
                <div className="flex-grow overflow-y-auto p-6 space-y-4">
                  {cartItems.map(item => (
                    <div key={`${item.id}-${item.selectedSize}`} className="flex items-start space-x-4">
                      <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-md"/>
                      <div className="flex-grow">
                        <h3 className="font-bold text-white">{item.name}</h3>
                        <p className="text-gray-400">Size: {item.selectedSize}</p>
                        <p className="text-brand-gold font-semibold">${item.price}</p>
                        <div className="flex items-center mt-2">
                           <button onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)} className="p-1 border border-gray-600 rounded text-gray-400 hover:bg-gray-700"><MinusIcon className="w-4 h-4"/></button>
                           <span className="px-4 text-white">{item.quantity}</span>
                           <button onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)} className="p-1 border border-gray-600 rounded text-gray-400 hover:bg-gray-700"><PlusIcon className="w-4 h-4"/></button>
                        </div>
                      </div>
                      <button onClick={() => removeFromCart(item.id, item.selectedSize)} className="text-gray-500 hover:text-red-500">
                         <XMarkIcon className="w-5 h-5"/>
                      </button>
                    </div>
                  ))}
                </div>
                <div className="p-6 border-t border-gray-700 bg-black">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg text-gray-300">Subtotal</span>
                    <span className="text-2xl font-bold text-white">${totalPrice.toFixed(2)}</span>
                  </div>
                  <Button className="w-full">Proceed to Checkout</Button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartView;

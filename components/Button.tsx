import React from 'react';
// FIX: Import HTMLMotionProps to correctly type props for motion components.
import { motion, HTMLMotionProps } from 'framer-motion';

// FIX: Extend HTMLMotionProps<'button'> to avoid type conflicts with standard React HTML attributes.
interface ButtonProps extends HTMLMotionProps<'button'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ children, className, variant = 'primary', ...props }) => {
  const primaryClasses = 'bg-brand-gold text-brand-dark hover:bg-yellow-300';
  const secondaryClasses = 'bg-transparent border-2 border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-dark';

  return (
    <motion.button
      className={`px-8 py-3 font-bold font-display uppercase tracking-wider rounded-md transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-brand-gold/50 ${variant === 'primary' ? primaryClasses : secondaryClasses} ${className}`}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;

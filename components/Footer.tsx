
import React from 'react';
import { motion } from 'framer-motion';
import { Page } from '../App';
import Button from './Button';

interface FooterProps {
  navigateTo: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ navigateTo }) => {
  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.2 } }
  };
  
  return (
    <motion.footer 
      className="bg-black text-white py-12 px-6"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={variants}
    >
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <motion.div variants={variants} className="md:col-span-1">
          <h3 className="text-2xl font-display text-brand-gold mb-2">StrideX</h3>
          <p className="text-gray-400">Step Different. Move Bold.</p>
        </motion.div>

        <motion.div variants={variants}>
          <h4 className="font-bold text-lg mb-4">Quick Links</h4>
          <ul>
            {['home', 'shop', 'about', 'contact'].map(page => (
              <li key={page} className="mb-2">
                <a onClick={() => navigateTo(page as Page)} className="text-gray-400 hover:text-brand-gold cursor-pointer capitalize">{page}</a>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div variants={variants}>
          <h4 className="font-bold text-lg mb-4">Connect</h4>
          <div className="flex space-x-4">
            {/* Replace with actual icons */}
            <a href="#" className="text-gray-400 hover:text-brand-gold">FB</a>
            <a href="#" className="text-gray-400 hover:text-brand-gold">IG</a>
            <a href="#" className="text-gray-400 hover:text-brand-gold">TW</a>
          </div>
        </motion.div>

        <motion.div variants={variants}>
          <h4 className="font-bold text-lg mb-4">Newsletter</h4>
          <p className="text-gray-400 mb-4">Get exclusive updates and offers.</p>
          <div className="flex">
            <input type="email" placeholder="Your Email" className="bg-gray-800 text-white px-4 py-2 rounded-l-md focus:outline-none focus:ring-2 focus:ring-brand-gold w-full" />
            <Button className="rounded-l-none !py-2">Sign Up</Button>
          </div>
        </motion.div>
      </div>
      <motion.div variants={variants} className="text-center text-gray-500 mt-12 border-t border-gray-800 pt-8">
        Copyright © {new Date().getFullYear()} StrideX. All rights reserved.
      </motion.div>
    </motion.footer>
  );
};

export default Footer;

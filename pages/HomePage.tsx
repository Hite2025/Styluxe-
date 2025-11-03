import React, { useState } from 'react';
// FIX: Import Variants from framer-motion to explicitly type animation variants.
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Page } from '../App';
import { Product } from '../types';
import { PRODUCTS } from '../constants';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import { ChevronLeftIcon } from '../components/icons/ChevronLeftIcon';
import { ChevronRightIcon } from '../components/icons/ChevronRightIcon';

interface HomePageProps {
  navigateTo: (page: Page) => void;
  viewProduct: (product: Product) => void;
}

const HomePage: React.FC<HomePageProps> = ({ navigateTo, viewProduct }) => {
  const [carouselIndex, setCarouselIndex] = useState(0);
  const featuredProducts = PRODUCTS.slice(0, 5);

  const nextSlide = () => {
    setCarouselIndex((prev) => (prev === featuredProducts.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCarouselIndex((prev) => (prev === 0 ? featuredProducts.length - 1 : prev - 1));
  };

  // FIX: Add the Variants type to the sectionVariants object to ensure type safety.
  const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="space-y-24 md:space-y-48 pb-24">
      {/* Hero Section */}
      <section className="h-screen w-full flex items-center justify-center relative text-white text-center overflow-hidden -mt-20">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          src="https://assets.mixkit.co/videos/preview/mixkit-man-runs-on-a-rural-road-in-slow-motion-40344-large.mp4"
        />
        <div className="absolute inset-0 bg-black/60 z-10" />
        <motion.div 
          className="z-20 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <h1 className="text-5xl md:text-8xl font-display uppercase tracking-tighter">
            <motion.span className="inline-block" initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} transition={{ delay: 0.8, duration: 0.5}}>Step Into </motion.span>
            <motion.span className="inline-block text-brand-gold" initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay: 1.0, duration: 0.5}}>Comfort.</motion.span>
          </h1>
          <h1 className="text-5xl md:text-8xl font-display uppercase tracking-tighter">
            <motion.span className="inline-block" initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} transition={{ delay: 1.2, duration: 0.5}}>Walk with </motion.span>
            <motion.span className="inline-block text-brand-gold" initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay: 1.4, duration: 0.5}}>Power.</motion.span>
          </h1>
          <motion.p 
            className="text-lg md:text-xl mt-4 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 1 }}
          >
            {/* Tagline */}
            Step Different. Move Bold.
          </motion.p>
          <motion.div 
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2, duration: 0.8 }}
          >
            <Button onClick={() => navigateTo('shop')}>Shop Men</Button>
            <Button onClick={() => navigateTo('shop')} variant="secondary">Shop Women</Button>
          </motion.div>
        </motion.div>
      </section>
      
      {/* Featured Products Carousel */}
      <motion.section 
        className="container mx-auto px-6"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <h2 className="text-4xl font-display text-center mb-12">Featured Collection</h2>
        <div className="relative h-[450px] md:h-[550px]">
           <AnimatePresence>
            {featuredProducts.map((product, index) => (
              index === carouselIndex && (
                <motion.div
                  key={product.id}
                  className="absolute inset-0 flex flex-col md:flex-row items-center justify-center gap-8"
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-80 md:w-1/2 md:h-full object-contain cursor-pointer" 
                    onClick={() => viewProduct(product)}
                    whileHover={{ scale: 1.05 }}
                  />
                  <div className="md:w-1/2 text-center md:text-left">
                    <h3 className="font-display text-3xl md:text-5xl text-brand-gold">{product.name}</h3>
                    <p className="text-lg my-4">{product.tagline}</p>
                    <Button onClick={() => viewProduct(product)}>Explore Now</Button>
                  </div>
                </motion.div>
              )
            ))}
          </AnimatePresence>
          <button onClick={prevSlide} className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/10 p-2 rounded-full text-white hover:bg-white/20"><ChevronLeftIcon className="w-6 h-6"/></button>
          <button onClick={nextSlide} className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/10 p-2 rounded-full text-white hover:bg-white/20"><ChevronRightIcon className="w-6 h-6"/></button>
        </div>
      </motion.section>

      {/* New Arrivals */}
      <motion.section 
        className="container mx-auto px-6"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <h2 className="text-4xl font-display text-center mb-12">New Arrivals</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.slice(4, 8).map(product => (
                <ProductCard key={product.id} product={product} onClick={() => viewProduct(product)} />
            ))}
        </div>
      </motion.section>

      {/* Brand Story */}
      <motion.section 
        className="container mx-auto px-6"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
         <div className="flex flex-col md:flex-row items-center gap-12 bg-black p-8 rounded-lg">
            <motion.div 
              className="md:w-1/2"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-display mb-4">Our Ethos</h2>
              <p className="text-gray-300 mb-6">Founded on the principle that every step matters, StrideX is more than just a shoe company. We are innovators, designers, and athletes dedicated to crafting footwear that empowers movement and inspires confidence.</p>
              <Button onClick={() => navigateTo('about')} variant="secondary">Learn Our Story</Button>
            </motion.div>
            <motion.div 
              className="md:w-1/2"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8 }}
            >
              <img src="https://picsum.photos/seed/factory/800/600" alt="StrideX workshop" className="rounded-lg shadow-2xl"/>
            </motion.div>
         </div>
      </motion.section>
    </div>
  );
};

export default HomePage;

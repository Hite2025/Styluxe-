
import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import { Product } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import CartView from './components/CartView';

export type Page = 'home' | 'shop' | 'about' | 'contact';

const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<Page>('home');
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [isCartOpen, setCartOpen] = useState(false);
    
    const navigateTo = (page: Page) => {
        window.scrollTo(0, 0);
        setSelectedProduct(null);
        setCurrentPage(page);
    };

    const viewProduct = (product: Product) => {
        window.scrollTo(0, 0);
        setSelectedProduct(product);
    };

    const renderPage = () => {
        if (selectedProduct) {
            return <ProductDetailPage product={selectedProduct} backToShop={() => setSelectedProduct(null)} />;
        }
        switch (currentPage) {
            case 'home':
                return <HomePage navigateTo={navigateTo} viewProduct={viewProduct} />;
            case 'shop':
                return <ShopPage viewProduct={viewProduct} />;
            case 'about':
                return <AboutPage />;
            case 'contact':
                return <ContactPage />;
            default:
                return <HomePage navigateTo={navigateTo} viewProduct={viewProduct} />;
        }
    };

    return (
        <CartProvider>
            <div className="bg-brand-dark text-brand-light font-sans">
                <Header navigateTo={navigateTo} onCartClick={() => setCartOpen(true)} />
                <main>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={selectedProduct ? selectedProduct.id : currentPage}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            {renderPage()}
                        </motion.div>
                    </AnimatePresence>
                </main>
                <Footer navigateTo={navigateTo} />
                <CartView isOpen={isCartOpen} onClose={() => setCartOpen(false)} />
            </div>
        </CartProvider>
    );
};

export default App;

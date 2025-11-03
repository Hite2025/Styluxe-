import React, { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { getStyleAdvice } from '../services/geminiService';
import { PRODUCTS } from '../constants';
import { XMarkIcon } from './icons/XMarkIcon';
import Button from './Button';
import { SparklesIcon } from './icons/SparklesIcon';

interface StyleAdvisorProps {
  isOpen: boolean;
  onClose: () => void;
}

const StyleAdvisor: React.FC<StyleAdvisorProps> = ({ isOpen, onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [recommendation, setRecommendation] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGetAdvice = useCallback(async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    setRecommendation('');
    const advice = await getStyleAdvice(prompt, PRODUCTS);
    setRecommendation(advice);
    setIsLoading(false);
  }, [prompt]);

  const backdropVariants = {
    visible: { opacity: 1 },
    hidden: { opacity: 0 },
  };

  const modalVariants = {
    visible: { scale: 1, y: 0 },
    hidden: { scale: 0.7, y: 100 },
  };

  const formatMarkdown = (text: string) => {
    if (!text) return '';
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
        .replace(/\n/g, '<br />');                  // Line breaks
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="absolute inset-0"
            onClick={onClose}
          />
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="bg-brand-dark rounded-lg shadow-2xl p-6 w-full max-w-2xl relative border border-brand-gold/20"
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
              <XMarkIcon className="w-6 h-6" />
            </button>
            <div className="flex items-center mb-4">
              <SparklesIcon className="w-8 h-8 text-brand-gold mr-3"/>
              <h2 className="font-display text-2xl text-white">Gemini Style Advisor</h2>
            </div>
            <p className="text-gray-400 mb-4">Describe an occasion, a style, or a vibe, and I'll recommend the perfect pair of StrideX shoes for you.</p>
            <div className="flex space-x-2">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., 'A casual weekend brunch with friends'"
                className="w-full bg-gray-800 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-gold"
                disabled={isLoading}
                onKeyDown={(e) => e.key === 'Enter' && handleGetAdvice()}
              />
              <Button onClick={handleGetAdvice} disabled={isLoading}>
                {isLoading ? 'Thinking...' : 'Advise Me'}
              </Button>
            </div>

            {recommendation && (
              <div className="mt-6 p-4 bg-black/50 rounded-md prose prose-invert max-w-none text-gray-300">
                 <div dangerouslySetInnerHTML={{ __html: formatMarkdown(recommendation) }} />
              </div>
            )}
             {isLoading && (
                 <div className="mt-6 text-center">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand-gold"></div>
                    <p className="text-brand-gold mt-2">Finding your perfect pair...</p>
                 </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default StyleAdvisor;
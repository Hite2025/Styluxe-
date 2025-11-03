
import React from 'react';
import { motion } from 'framer-motion';

const timelineEvents = [
  { year: '2015', title: 'The Spark', description: 'Our founder, an avid runner and designer, dreams of a shoe that doesn\'t compromise on style or performance.', image: 'https://picsum.photos/seed/idea/600/400' },
  { year: '2017', title: 'First Prototype', description: 'After countless sketches and material tests, the first StrideX prototype, "The Origin," is born in a small garage workshop.', image: 'https://picsum.photos/seed/prototype/600/400' },
  { year: '2020', title: 'StrideX Launches', description: 'StrideX officially launches online, with a mission to empower movement and a collection of three signature shoe models.', image: 'https://picsum.photos/seed/launch/600/400' },
  { year: '2023', title: 'Going Global', description: 'With a growing community of bold movers, StrideX expands to international markets, opening our first physical store in Tokyo.', image: 'https://picsum.photos/seed/global/600/400' },
  { year: 'Today', title: 'Innovating the Future', description: 'We continue to push the boundaries of footwear technology, focusing on sustainable materials and cutting-edge design.', image: 'https://picsum.photos/seed/future/600/400' }
];

const TimelineItem: React.FC<{ event: typeof timelineEvents[0]; index: number }> = ({ event, index }) => {
  const isOdd = index % 2 !== 0;

  const contentVariants = {
    hidden: { opacity: 0, x: isOdd ? 50 : -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };
  
  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, delay: 0.2 } }
  };

  const content = (
    <motion.div variants={contentVariants} className="md:w-1/2 p-8">
      <h3 className="text-3xl font-display text-brand-gold mb-2">{event.year} - {event.title}</h3>
      <p className="text-gray-300">{event.description}</p>
    </motion.div>
  );

  const image = (
    <motion.div variants={imageVariants} className="md:w-1/2 p-4">
      <img src={event.image} alt={event.title} className="rounded-lg shadow-2xl w-full" />
    </motion.div>
  );

  return (
    <motion.div 
        className={`flex flex-col ${isOdd ? 'md:flex-row-reverse' : 'md:flex-row'} items-center`}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
    >
      {content}
      {image}
    </motion.div>
  );
};

const AboutPage: React.FC = () => {
  return (
    <div className="py-24 pt-32 container mx-auto px-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5 }} 
        className="text-center mb-16"
      >
        <h1 className="text-5xl font-display text-white">Our Journey</h1>
        <p className="text-lg text-brand-gold mt-2">Step by Step.</p>
      </motion.div>

      <div className="relative space-y-16">
        <div className="absolute left-1/2 -translate-x-1/2 h-full w-1 bg-gray-800 hidden md:block"></div>
        {timelineEvents.map((event, index) => (
          <TimelineItem key={event.year} event={event} index={index} />
        ))}
      </div>
    </div>
  );
};

export default AboutPage;
